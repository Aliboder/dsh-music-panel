import assert from 'node:assert/strict'

// 使用浏览页的合成曲库。拦截所有收藏请求，确认显式收藏不会翻转已有红心。
export async function checkSelectionBar(page) {
  const row = i => page.locator('.mpv3-row[data-index="' + i + '"]')
  const bar = page.locator('.mpv3-selection-bar')
  await row(0).click()
  await row(3).click({ modifiers: ['Shift'] })
  const paths = () => page.evaluate(() => panel.selectionStore.get().paths)
  assert.equal((await paths()).length, 4)
  await row(3).press('Shift+ArrowUp')
  assert.equal((await paths()).length, 3, '缩短连选时仍以最初点击的歌曲为起点')
  await row(2).press('Control+Space')
  assert.equal((await paths()).length, 2)
  for (const width of [340, 610, 1000, 1220]) {
    await page.setViewportSize({ width, height: 650 })
    assert.ok(await bar.evaluate(el => el.clientHeight <= 38 && el.scrollWidth <= el.clientWidth + 1), width + 'px 选中操作应保持一行')
  }
  await page.setViewportSize({ width: 440, height: 650 })
  const more = bar.getByRole('button', {name: '更多选中操作'})
  await more.click()
  await page.getByRole('menuitem', {name:'批量编辑'}).waitFor()
  await page.keyboard.press('Escape')
  await page.waitForFunction(() => document.activeElement?.getAttribute('aria-label') === '更多选中操作')
  assert.equal((await paths()).length, 2)
  const selected = await paths()
  await page.evaluate(selected => {
    const before = window.fetch
    window.endLikeTest = () => { window.fetch = before }
    window.likeRequests = []
    panel.libraryStore.set({ favorites: [selected[0]] })
    window.fetch = async (url, init) => {
      if (!new URL(url, location.href).pathname.includes('/favorites')) return before(url, init)
      likeRequests.push(JSON.parse(init.body))
      return Response.json({ ok:true, favorites:selected, changed:1, skipped:0 })
    }
  }, selected)
  await bar.getByRole('button', {name:'收藏', exact:true}).click()
  await bar.getByRole('button', {name:'已收藏'}).waitFor()
  assert.deepEqual(await page.evaluate(() => window.likeRequests), [{paths:[selected[1]],favorite:true}])
  assert.ok(await bar.getByRole('button', {name:'已收藏'}).isDisabled())
  await page.evaluate(() => endLikeTest())
  await row(0).press('Control+a')
  assert.equal((await paths()).length, 360)
  await bar.getByRole('button', { name:'完成' }).click()
  await bar.waitFor({state:'detached'})
  await row(0).focus()
}

// 注入的歌单和请求只在本页生效。覆盖输入法、迟到的写入以及账号切换。
export async function checkPlaylistPickers(page) {
  await page.setViewportSize({width:360,height:610})
  await page.evaluate(() => {
    const p = panel
    const before = window.fetch
    const {tracks,playlists} = p.libraryStore.get()
    const providers = p.onlineStore.get().providers
    window.stopPickCheck = () => {
      window.fetch = before
      p.overlayStore.set({ layers:[] })
      p.onlineStore.set({ providers })
      p.libraryStore.set({ playlists })
    }
    const lists = Array.from({length:12}, (_,i) => ({
      id:'demo' + i, name:'歌单示例 ' + i, trackPaths: i === 1 ? [tracks[0].path] : [],
    }))
    p.libraryStore.set({ playlists: lists })
    window.pickPosts = []
    window.pickOffline = true
    window.fetch = async (url,init) => {
      const path = new URL(url,location.href).pathname
      if (path.endsWith('/online/my-playlists')) {
        if (window.pickOffline) return Response.json({ok:false,error:'temporary'},{status:503})
        return Response.json({ok:true,playlists: lists.map((list,i) => ({...list,addable:i!==0}))})
      }
      if (path.endsWith('/playlists/demo3') && init.method === 'PATCH') {
        window.pickPosts.push(JSON.parse(init.body))
        await new Promise(resolve => { window.pickFinish = resolve })
        return Response.json({ok:true})
      }
      if (path.endsWith('/playlists') && (!init || !init.method || init.method === 'GET')) return Response.json({ok:true,playlists:lists})
      if (path.includes('playlist') && init?.method && init.method !== 'GET') window.pickPosts.push(path)
      return before(url,init)
    }
    window.startPicker = online => p.overlayStore.set({layers: [online ?
      {kind:'onlineAddTo', props:{track:{onlineProvider:'netease',onlineId:'1',title:'测试'}}} :
      {kind:'addTo', props:{track:tracks[0]}}]})
    startPicker(false)
  })
  const picker = page.locator('.mp-picker')
  const input = picker.locator('.mp-pick-filter input')
  const rows = picker.locator('.mp-pick-row')
  await input.waitFor()
  assert.equal(await rows.count(),12)
  assert.ok(await rows.nth(1).isDisabled())
  const y = (await input.boundingBox()).y
  await input.fill('海边')
  assert.equal(await rows.count(),0)
  assert.ok(Math.abs((await input.boundingBox()).y - y) <= 2, '无匹配时筛选框不跳动')
  await picker.locator('.mp-pick-new').click()
  const name = picker.locator('.mp-pick-create input')
  assert.equal(await name.inputValue(),'海边')
  await name.dispatchEvent('keydown',{key:'Enter',isComposing:true,bubbles:true})
  assert.deepEqual(await page.evaluate(() => pickPosts),[])
  await name.press('Escape')
  await picker.locator('.mp-pick-new').waitFor()
  await input.press('Escape')
  assert.equal(await input.inputValue(),'')
  await input.fill('示例 3')
  await input.press('ArrowDown')
  assert.ok(await rows.first().evaluate(b => b === document.activeElement))
  await page.keyboard.press('Enter')
  await page.waitForFunction(() => window.pickFinish !== undefined)
  assert.ok(await rows.first().isDisabled())
  await page.evaluate(() => {
    panel.overlayStore.set({layers:[{kind:'confirm',props:{title:'新的操作', text:'另一个弹窗'}}]})
    pickFinish()
  })
  await page.getByText('另一个弹窗',{exact:true}).waitFor()
  assert.equal(await page.evaluate(() => panel.overlayStore.get().layers.at(-1)?.kind),'confirm')
  await page.evaluate(() => startPicker(true))
  const retry = picker.locator('.mp-pick-problem button')
  await retry.waitFor()
  await page.evaluate(() => { window.pickOffline = false })
  await retry.click()
  await input.waitFor()
  assert.equal(await rows.count(),11,'只列出可写歌单')
  assert.equal(await picker.locator('.mp-pick-new').count(),0)
  await page.evaluate(() => {
    const {providers} = panel.onlineStore.get()
    panel.onlineStore.set({ providers: {...providers, netease:{...providers.netease, accountId:'changed'}} })
  })
  await picker.locator('.mp-pick-problem').waitFor()
  assert.equal(await rows.count(),0,'切号后不能继续向上一个账号写入')
  assert.equal(await page.evaluate(() => pickPosts.length),1)
  await page.evaluate(() => stopPickCheck())
  await picker.waitFor({state:'detached'})
}

// 在窄窗从歌单进管理。确认取消和中文输入法不会写入，改名和移动只保存一次。
export async function checkPlaylistHeader(page) {
  await page.setViewportSize({width:345,height:640})
  await page.evaluate(() => {
    browse(['local','playlist','list'])
    const p = panel
    const before = window.fetch
    const {playlists} = p.libraryStore.get()
    const rows = [{...playlists[0], updatedAt:6}, {id:'two',name:'二',trackPaths:[]}, {id:'three',name:'三',trackPaths:[]}]
    p.libraryStore.set({playlists: rows})
    window.listChanges = []
    window.fetch = async (url, init) => {
      const path = new URL(url,location.href).pathname
      if (path.endsWith('/playlists/list') && init?.method) {
        listChanges.push({method:init.method, body:init.body && JSON.parse(init.body)})
        return Response.json({ok:true})
      }
      if (path.endsWith('/playlists')) return Response.json({ok:true, playlists:rows})
      return before(url,init)
    }
    window.endHeaderTest = () => {
      window.fetch = before
      p.libraryStore.set({ playlists })
    }
  })
  const filter = page.locator('.mpv3-list-search input')
  const first = page.locator('.mpv3-row').first()
  await first.click({modifiers:['Control']})
  await first.press('Escape')
  assert.deepEqual(await page.evaluate(() => panel.selectionStore.get().paths), [])
  await first.click({modifiers:['Control']})
  await filter.fill('ZZZ')
  await page.locator('.mpv3-list-search-count').filter({hasText:'0 /'}).waitFor()
  assert.deepEqual(await page.evaluate(() => panel.selectionStore.get().paths), [])
  await filter.press('Escape')
  assert.equal(await filter.inputValue(),'')
  assert.ok(await filter.evaluate(e => e === document.activeElement))
  await filter.fill('1')
  await page.locator('.mpv3-list-search button').click()
  assert.ok(await filter.evaluate(e => e === document.activeElement && !e.value))
  const menu = page.getByRole('button',{name:'更多歌单操作'})
  const dialog = page.locator('.mp-playlist-manage')
  const input = dialog.locator('input')
  const button = name => dialog.getByRole('button',{name,exact:true})
  const open = async () => {
    await menu.click()
    await page.getByRole('menuitem',{name:'调整顺序与修复'}).waitFor()
    await page.getByRole('menuitem',{name:'管理歌单'}).click()
    await input.waitFor()
    assert.equal(await button('上移').isDisabled(),true)
    assert.equal(await button('保存').isDisabled(),true)
    assert.ok(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth + 1 &&
      [...el.querySelectorAll('button')].every(b => b.scrollWidth <= b.clientWidth + 1 && b.scrollHeight <= b.clientHeight + 1)))
  }
  await open()
  await button('下移').click()
  await input.fill('改名草稿')
  await input.dispatchEvent('keydown',{key:'Enter',isComposing:true,bubbles:true})
  await dialog.locator('.mp-playlist-delete').click()
  await button('取消').click()
  assert.equal(await input.inputValue(),'改名草稿')
  await button('取消').click()
  await dialog.waitFor({state:'detached'})
  assert.deepEqual(await page.evaluate(() => listChanges), [])
  await open()
  await button('下移').click()
  await button('下移').click()
  assert.ok(await button('下移').isDisabled())
  await input.fill('  新歌单  ')
  await input.press('Enter')
  await dialog.waitFor({state:'detached'})
  assert.deepEqual(await page.evaluate(() => listChanges), [{
    method:'PATCH', body:{name:'新歌单',expectedUpdatedAt:6, expectedPlaylistIds:['list','two','three'],orderedPlaylistIds:['two','three','list']},
  }])
  await page.evaluate(() => endHeaderTest())
}

// 在只能容纳部分菜单项的矮窗检查滚动、焦点恢复以及从菜单打开下一个弹窗。
export async function checkTrackMenus(page) {
  await page.setViewportSize({width:365,height:310})
  await page.evaluate(() => browse(['local','songs']))
  const row = page.locator('.mpv3-row').first()
  const menu = page.getByRole('menu')
  const waitFocus = () => page.waitForFunction(() => document.activeElement?.closest('[role=menu]') != null)
  const dismissed = () => menu.waitFor({state:'detached'})
  await row.click({button:'right',position:{x:290,y:21}})
  await waitFocus()
  await page.keyboard.press('End')
  await page.waitForFunction(() => {
    const element = document.activeElement
    const rect = element?.closest('[role=menu]')?.getBoundingClientRect()
    return rect && rect.left >= 0 && rect.right <= innerWidth && rect.top >= 0 && rect.bottom <= innerHeight &&
      element.getBoundingClientRect().bottom <= rect.bottom + 1 && element.textContent.includes('从曲库移除')
  })
  await page.keyboard.press('Home')
  await page.keyboard.press('Escape')
  await dismissed()
  await page.waitForFunction(() => document.activeElement?.matches('.mpv3-row'))
  await row.press('Shift+F10')
  await waitFocus()
  await menu.getByRole('menuitem',{name:'添加到本地歌单'}).click()
  await dismissed()
  await page.locator('.mp-picker').waitFor()
  await page.keyboard.press('Escape')
  await page.locator('.mp-picker').waitFor({state:'detached'})
  await row.getByRole('button',{name:'更多',exact:true}).press('Enter')
  await waitFocus()
  await row.evaluate(el => { el.closest('.mpv3-scroll').scrollTop += 45 })
  await dismissed()
  await page.setViewportSize({width:800,height:640})
  for (const label of ['排序','多选']) {
    const button = page.locator('.mpv3-viewbar').getByRole('button',{name:label,exact:true})
    await button.click()
    await waitFocus()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Escape')
    await dismissed()
    assert.ok(await button.evaluate(el => document.activeElement === el))
  }
}

export async function checkReturnPosition(page) {
  await page.setViewportSize({ width: 910, height: 648 })
  await page.evaluate(() => {
    seedMusic()
    panel.p3SelectBrowseTab('songs')
    const { tracks } = panel.libraryStore.get()
    const rows = Array.from({ length: 160 }, (_, i) => ({
      ...tracks[i % tracks.length], path: 'D:/Music/demo-' + i + '.flac',
      title: 'Track ' + String(i).padStart(3, '0'), album: '专辑 ' + String(i).padStart(3, '0'),
    }))
    panel.libraryStore.set({ tracks: rows })
  })
  const list = page.locator('.mpv3-content .mpv3-scroll').first()
  const activeIndex = () => page.evaluate(() => Number(document.activeElement.closest('.mpv3-row')?.dataset.index))
  await page.waitForSelector('.mpv3-row[data-index="0"]')
  await list.press('ArrowDown')
  assert.equal(await activeIndex(), 0, '从列表进入时应落在第一首')
  await page.keyboard.press('PageDown')
  assert.ok(await activeIndex() > 1)
  await page.keyboard.press('PageUp')
  assert.equal(await activeIndex(), 0)
  await list.evaluate(el => { el.scrollTop = 5680 })
  const row = page.locator('.mpv3-row[data-index="76"]')
  await row.locator('.mpv3-artist-link').first().focus()
  const saved = await row.evaluate(el => ({ path: el.dataset.path, top: el.getBoundingClientRect().top }))
  await page.keyboard.press('Enter')
  await page.waitForFunction(() => panel.p3RouteStore.get().page === 'artist')
  await page.evaluate(() => {
    panel.libraryStore.set({ tracks: panel.libraryStore.get().tracks.slice(6) })
    panel.p3GoBack()
  })
  await page.waitForFunction(path => document.activeElement.matches('.mpv3-artist-link')
    && document.activeElement.closest('.mpv3-row').dataset.path === path, saved.path)
  assert.ok(Math.abs(await page.evaluate(() => document.activeElement.closest('.mpv3-row').getBoundingClientRect().top) - saved.top) < 2)
  const index = await activeIndex()
  await page.keyboard.press('Enter')
  await page.waitForFunction(() => panel.p3RouteStore.get().page === 'artist')
  await page.evaluate(path => {
    panel.libraryStore.set({ tracks: panel.libraryStore.get().tracks.filter(t => t.path !== path) })
    panel.p3GoBack()
  }, saved.path)
  await page.waitForFunction(() => document.activeElement.matches('.mpv3-row'))
  assert.equal(await activeIndex(), index, '原曲已移除时焦点落在原位置，避免误触其他歌曲的链接')

  await page.evaluate(() => panel.p3SelectBrowseTab('albums'))
  const card = page.locator('.mpv3-card').nth(48)
  await card.scrollIntoViewIfNeeded()
  const key = await card.getAttribute('data-mp-entry')
  await card.press('Enter')
  await page.waitForFunction(() => panel.p3RouteStore.get().page === 'album')
  await page.setViewportSize({ width: 520, height: 540 })
  await page.evaluate(() => panel.p3GoBack())
  await page.waitForFunction(key => document.activeElement.dataset.mpEntry === key, key)
  assert.ok(await card.evaluate(el => {
    const view = el.closest('.mpv3-scroll').getBoundingClientRect()
    const rect = el.getBoundingClientRect()
    return rect.top >= view.top - 1 && rect.bottom <= view.bottom + 1
  }), '调整列数后仍然能看到原专辑')
  await page.evaluate(() => { seedMusic(); panel.p3SelectBrowseTab('songs') })
}

export async function checkCollectionCards(page) {
  await page.setViewportSize({ width: 750, height: 644 })
  await page.evaluate(() => {
    seedMusic()
    const { tracks, playlists } = panel.libraryStore.get()
    window.savedPlayList = panel.player.playList
    window.cardQueues = []
    panel.player.playList = (queue, at) => { window.cardQueues.push({ queue, at }) }
    const ordered = tracks.map((t, i) => ({ ...t, album: '唱片' + i }))
    ordered[0] = { ...ordered[0], trackNumber: 2 }
    ordered[1] = { ...ordered[1], trackNumber: 1, album: ordered[0].album, artist: ordered[0].artist }
    panel.libraryStore.set({ tracks: ordered, playlists: [
      { ...playlists[0], id: 'test-list', trackPaths: [tracks[3].path, tracks[2].path] },
      { name: '空歌单', id: 'empty-list', trackPaths: [] },
    ] })
    panel.p3SelectBrowseTab('albums')
  })
  try {
    const cards = page.locator('.mpv3-grid-item')
    const active = () => page.evaluate(() => Number(document.activeElement.closest('.mpv3-grid-item')?.dataset.index))
    await cards.first().locator('.mpv3-card').focus()
    const cols = await cards.first().evaluate(el => getComputedStyle(el.parentNode).gridTemplateColumns.split(' ').length)
    await page.keyboard.press('ArrowDown')
    assert.equal(await active(), cols)
    await page.keyboard.press('ArrowRight')
    assert.equal(await active(), cols + 1)
    await page.keyboard.press('End')
    assert.equal(await active(), await cards.count() - 1)
    await page.keyboard.press('Home')
    assert.equal(await active(), 0)
    assert.equal(await page.locator('.mpv3-grid-item:not(:focus-within) button:not([tabindex="-1"])').count(), 0)
    const album = cards.filter({ hasText: '唱片0' })
    await album.locator('.mpv3-card').focus()
    await page.keyboard.press('Tab')
    assert.ok(await album.locator('.mpv3-card-play').evaluate(el => el === document.activeElement))
    await page.keyboard.press('Enter')
    const result = await page.evaluate(() => {
      const { tracks } = panel.libraryStore.get()
      const paths = window.cardQueues.map(({ queue, at }) => [at, ...queue.map(t => t.path)])
      return { paths, expected: [0, tracks[1].path, tracks[0].path], route: panel.p3RouteStore.get().page }
    })
    assert.deepEqual(result.paths, [result.expected])
    assert.equal(result.route, 'albums')
    await page.evaluate(() => panel.p3SelectBrowseTab('playlists'))
    const filled = page.locator('[data-mp-entry="test-list"]')
    await filled.hover()
    await page.locator('.mpv3-card-play').click()
    assert.equal(await cards.filter({ hasText: '空歌单' }).locator('.mpv3-card-play').count(), 0)
    const { queue } = await page.evaluate(() => window.cardQueues[1])
    assert.equal(queue.length, 2)
    assert.ok(queue.every(track => track.sourcePlaylist?.id === 'test-list'))
    assert.equal(await page.evaluate(() => panel.p3RouteStore.get().page), 'playlists')
    await filled.click()
    await page.waitForFunction(() => panel.p3RouteStore.get().page === 'playlist')
    await page.evaluate(() => panel.p3GoBack())
    await page.waitForFunction(() => document.activeElement.dataset.mpEntry === 'test-list')
  } finally {
    await page.evaluate(() => {
      panel.player.playList = window.savedPlayList
      delete window.savedPlayList
      delete window.cardQueues
      seedMusic()
      panel.p3SelectBrowseTab('songs')
    })
  }
}

export async function checkArtistDetails(page) {
  await page.setViewportSize({ width: 790, height: 666 })
  const art = '**/music/library/artwork?id=duet-artwork'
  await page.route(art, route => route.fulfill({ contentType: 'image/svg+xml',
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><circle cx="16" cy="16" r="12"/></svg>' }))
  await page.evaluate(() => {
    seedMusic()
    panel.p3SelectBrowseTab('albums')
    const { tracks } = panel.libraryStore.get()
    const rows = Array.from({ length: 16 }, (_, i) => ({
      ...tracks[i % tracks.length], title: String(i).padStart(2, '0'),
      artist: '南风 / 白川', artistEntityIds: ['n', 'b'], albumEntityId: 'duet',
      album: '二重唱', durationSec: 180, path: 'D:/Music/duet-' + i + '.flac',
      hasCover: i === 0, artworkId: i === 0 ? 'duet-artwork' : '',
    }))
    panel.libraryStore.set({ tracks: [...rows, { ...tracks[0], artist: '白川', artistEntityIds: ['other'] }] })
    window.savedEnqueue = panel.player.enqueueMany
    panel.player.enqueueMany = rows => { window.artistQueue = rows; return rows.length }
  })
  try {
    await page.locator('[data-mp-entry="duet"]').click()
    const artist = page.locator('.mpv3-album-artist').last()
    await artist.waitFor()
    const meta = page.locator('.mpv3-hero-meta')
    assert.match(await meta.innerText(), /48:00/)
    for (const width of [357, 790]) {
      await page.setViewportSize({ width, height: 666 })
      const sizes = await page.locator('.mpv3-album-artist').evaluateAll(links =>
        links.map(link => link.offsetHeight / parseFloat(getComputedStyle(link).lineHeight)))
      assert.ok(sizes.length === 2 && sizes.every(lines => lines < 2), '并排的短歌手名不应折成单字两行')
    }
    await artist.click()
    await page.waitForFunction(() => panel.p3RouteStore.get().param === 'b')
    const preview = page.locator('.mpv3-artist-preview')
    await preview.waitFor()
    assert.equal(await preview.locator('.mpv3-row').count(), 10)
    await page.waitForFunction(() => document.querySelector('.mpv3-artist-preview .mpv3-row-cover img')?.naturalWidth > 0)
    const coverSources = await preview.locator('.mpv3-row-cover img').evaluateAll(nodes => nodes.map(el => el.src))
    assert.equal(coverSources.length, 10, '缺封面的预览歌曲复用本专辑封面')
    assert.equal(new Set(coverSources).size, 1)
    await preview.locator('.mpv3-section-head button').click()
    assert.equal(await page.evaluate(() => window.artistQueue.length), 10)
    await preview.locator('.mpv3-row').first().press('ArrowDown')
    await page.keyboard.press('End')
    assert.equal(await page.evaluate(() => document.activeElement.dataset.index), '9')
    await preview.locator('.mpv3-more button').click()
    await page.waitForFunction(() => panel.p3RouteStore.get().page === 'artistSongs')
    await page.locator('.mpv3-vrow').first().waitFor()
    await page.locator('.mpv3-scroll').first().press('End')
    await page.waitForFunction(() => document.activeElement.dataset.index === '15')
    assert.equal(await page.evaluate(() => panel.p3RouteStore.get().source), 'local')
    await page.evaluate(() => panel.p3GoBack())
    await preview.waitFor()
    await page.evaluate(() => panel.p3GoBack())
    await page.waitForFunction(() => document.activeElement.matches('.mpv3-album-artist') && document.activeElement.title === '白川')
    await page.evaluate(() => panel.libraryStore.set({
      tracks: panel.libraryStore.get().tracks.slice(0, 2).map((row, i) => i ? { ...row, durationSec: 0 } : row),
    }))
    await page.waitForFunction(() => !document.querySelector('.mpv3-hero-meta')?.textContent.includes(':'))
    await artist.click()
    await preview.waitFor()
    assert.equal(await preview.locator('.mpv3-more').count(), 0)
    await page.evaluate(() => {
      panel.p3SelectBrowseTab('songs')
      browse(['netease', 'album', 'netease:1'])
      const { albumSongs } = panel.onlineStore.get()
      panel.onlineStore.set({ albumArtist: '', albumCover: '', albumSongs: albumSongs.map((row, i) =>
        ({ ...row, artist: String(i), coverUrl: i === 1 ? 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>' : '' })) })
    })
    await page.locator('.mpv3-hero-cover img').waitFor()
    assert.doesNotMatch((await meta.innerText()).trim(), /^·/)
    await page.evaluate(() => panel.onlineStore.set({ albumSongs: [] }))
    await page.waitForFunction(() => document.querySelectorAll('.mpv3-hero-actions button:disabled').length >= 2)
  } finally {
    await page.unroute(art)
    await page.evaluate(() => {
      panel.player.enqueueMany = window.savedEnqueue
      delete window.savedEnqueue
      delete window.artistQueue
      seedMusic()
      panel.p3SelectBrowseTab('songs')
    })
  }
}

export async function checkSearchReturn(page) {
  await page.setViewportSize({ width: 628, height: 646 })
  await page.evaluate(() => {
    seedMusic()
    panel.p3SelectBrowseTab('songs')
    const { tracks } = panel.libraryStore.get()
    panel.libraryStore.set({ tracks: Array.from({ length: 34 }, (_, i) => ({
      ...tracks[i % tracks.length], title: '候鸟 ' + i, artist: '候鸟', album: '飞行日志 ' + String(i + 1).padStart(2, '0'),
      path: 'D:/Music/search-' + i + '.flac',
    })) })
    panel.p3SetSearchQuery('候鸟')
  })
  const shelf = page.locator('.mpv3-hrow')
  const cards = shelf.locator('.mpv3-hcard')
  const left = () => shelf.evaluate(el => el.scrollLeft)
  await shelf.evaluate(el => el.scrollTo({ left: el.scrollWidth, behavior: 'instant' }))
  await cards.nth(16).scrollIntoViewIfNeeded()
  await cards.nth(16).focus()
  const title = await cards.nth(16).getAttribute('title')
  const before = await left()
  assert.ok(before > 0)
  await page.keyboard.press('Enter')
  await page.waitForFunction(() => panel.p3RouteStore.get().page === 'album')
  await page.evaluate(() => panel.p3GoBack())
  await page.waitForFunction(title => document.activeElement.title === title, title)
  assert.ok(Math.abs(await left() - before) < 2)
  await page.keyboard.press('ArrowRight')
  assert.ok(await cards.nth(17).evaluate(el => document.activeElement === el))
  await page.locator('.mpv3-album-all').click()
  await page.waitForFunction(() => document.querySelectorAll('.mpv3-grid .mpv3-card').length === 34)
  await page.setViewportSize({ width: 352, height: 646 })
  await page.evaluate(() => panel.p3GoBack())
  await page.waitForFunction(() => document.activeElement.matches('.mpv3-album-all'))
  assert.ok(await left() > 0, '从全部专辑返回保留专辑栏位置')
  await page.evaluate(() => panel.p3SetSearchQuery('飞行日志'))
  await page.waitForFunction(() => document.querySelectorAll('.mpv3-hcard').length === 12)
  assert.equal(await left(), 0, '输入新的搜索词，从第一张专辑开始')
  await page.evaluate(() => { panel.p3SetSearchQuery(''); seedMusic(); panel.p3SelectBrowseTab('songs') })
}

// 实际弹窗走本地、在线两条保存路径。不读写桌面用户的歌曲与账号。
export async function checkFiaEditor(page) {
  await page.setViewportSize({width:760,height:690})
  await page.evaluate(() => {
    const original = window.fetch
    window.stopFiaCheck = () => { window.fetch = original; panel.overlayStore.set({layers:[]}) }
    window.fiaPosts = []
    window.fetch = async (url,init) => {
      const path = new URL(url, location.href).pathname
      if (path.endsWith('/lyrics/import') || path.endsWith('/online/lyric-import')) {
        fiaPosts.push({path, body:JSON.parse(init.body)})
        return Response.json({ok:true})
      }
      return original(url,init)
    }
    window.startFiaCheck = online => panel.overlayStore.set({layers:[{kind:'lyricFile',props:{
      path:online?'online:qq:0000':'demo.mp3', online:online?{provider:'qq',id:'0000'}:null,
      text:'[00:02.000]<00:02.000>A<00:03.000>B\n[00:04.000]C',
    }}]})
  })
  try {
    for (const online of [false,true]) {
      await page.setViewportSize({width:online ? 360 : 760,height:690})
      await page.evaluate(online => startFiaCheck(online), online)
      await page.locator('.mp-fia-open').click({timeout:3000})
      const editor = page.locator('.mp-fia-editor')
      const token = editor.locator('.mp-fia-timeline button').first()
      await token.waitFor({timeout:3000})
      await token.click()
      const fields = editor.locator('input[type=number]')
      assert.equal(await fields.first().inputValue(), '2000')
      await token.press('ArrowRight')
      assert.equal(await fields.first().inputValue(), '2010')
      const rect = await token.boundingBox()
      await page.mouse.move(rect.x+10,rect.y+10)
      await page.mouse.down()
      await page.mouse.move(rect.x+22,rect.y+10,{steps:3})
      await page.mouse.up()
      assert.ok(Number(await fields.first().inputValue())>2010)
      const modal = page.locator('.mp-lym-modal').filter({has:editor})
      assert.ok(await modal.evaluate(el => el.scrollWidth <= el.clientWidth + 1), 'FIA 窗口超出可用宽度')
      await modal.getByText('撤销',{exact:true}).click({timeout:2000})
      assert.equal(await fields.first().inputValue(),'2010')
      const translation = editor.locator('input[aria-label="本句译文"]')
      await translation.fill('译文验证')
      await translation.press('Enter')
      await modal.getByText('保存到本曲',{exact:true}).click({timeout:2000})
      await editor.waitFor({state:'detached',timeout:2500})
      const {path,body} = await page.evaluate(() => fiaPosts.at(-1))
      assert.ok(path.endsWith(online ? '/online/lyric-import' : '/lyrics/import'))
      assert.match(body.name,/\.fia$/)
      if (online) assert.equal(body.id,'0000')
      else assert.equal(body.path,'demo.mp3')
      const line = JSON.parse(body.text).lyrics.lines[0]
      assert.equal(line.startTime,2.01)
      assert.equal(line.translation,'译文验证')
    }
    console.log('FIA 逐字拖动、键盘微调、撤销、改译文与本地 / 在线保存通过')
    // 独立工具用真实浏览器的下载副本回读，文件标识、偏移和扩展字段都应保留。
    await page.evaluate(() => settingsTab('lyrics'))
    await page.locator('.mp-open-fia-file').click({timeout:2600})
    const picker = page.locator('.mp-fia-pick')
    await picker.waitFor({timeout:2300})
    const drop = content => picker.evaluate((el, content) => {
      const dataTransfer = new DataTransfer()
      dataTransfer.items.add(new File([content], 'demo.fia'))
      el.dispatchEvent(new DragEvent('drop',{dataTransfer,bubbles:true,cancelable:true}))
    },content)
    await drop('invalid')
    await picker.getByRole('alert').waitFor({timeout:2300})
    await drop('\uFEFF' + JSON.stringify({format:'folia-lyricdata',version:1,offsetMs:125,
      song:{title:'External'}, extra:{value:2}, lyrics:{lines:[
        {startTime:1,endTime:2,fullText:'Test',words:[],translation:'Before'},
        ...Array.from({length:80},(_,i)=>({
          startTime:i+2,endTime:i+3,fullText:'A'.repeat(90),words:[{text:'A'.repeat(90),startTime:i+2,endTime:i+3}],
        })),
      ]}}))
    const editor = page.locator('.mp-fia-editor')
    await editor.waitFor({timeout:2300})
    assert.equal(await page.getByText('保存到本曲',{exact:true}).count(),0)
    const selector = editor.locator('.mp-select')
    await selector.click()
    const list = editor.locator('[role=listbox]')
    assert.ok(await list.evaluate(el => el.scrollHeight > el.clientHeight && el.scrollWidth <= el.clientWidth + 1))
    await list.getByRole('option').last().click({timeout:2300})
    const word = editor.locator('.mp-fia-word').first()
    assert.ok(await word.evaluate(el => el.scrollWidth > el.clientWidth && getComputedStyle(el).textOverflow === 'ellipsis'))
    assert.equal(await word.textContent(), 'A'.repeat(90))
    await selector.click()
    await list.getByRole('option').first().click({timeout:2300})
    const translation = editor.locator('input[aria-label="本句译文"]')
    await translation.fill('After')
    await translation.press('Enter')
    const [download] = await Promise.all([
      page.waitForEvent('download',{timeout:3800}),
      page.getByText('另存副本',{exact:true}).click({timeout:2500}),
    ])
    assert.equal(download.suggestedFilename(),'demo.edited.fia')
    const copy = JSON.parse(await new Response(await download.createReadStream()).text())
    assert.equal(copy.offsetMs,125)
    assert.equal(copy.extra.value,2)
    assert.equal(copy.song.title,'External')
    assert.equal(copy.lyrics.lines[0].translation,'After')
    assert.equal(copy.lyrics.lines[0].words.length,0)
    assert.equal(await page.evaluate(() => fiaPosts.length),2)
    await download.delete()
    console.log('FIA 独立工具拒绝无效文件，导出副本回读成功，未写入歌曲记录')
  } finally { await page.evaluate(() => stopFiaCheck()) }
}

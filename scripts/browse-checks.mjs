// 由 test-visualizers.mjs --pages 运行。只使用合成数据，所有接口均在浏览器内部响应。
import assert from 'node:assert/strict'
import { checkSelectionBar, checkFiaEditor, checkPlaylistPickers, checkPlaylistHeader, checkTrackMenus, checkReturnPosition, checkCollectionCards, checkArtistDetails, checkSearchReturn } from './interaction-checks.mjs'

const routes = [
  ...['songs','albums','artists','folders','favorites','playlists','stats'].map(key => ['local',key]),
  ['local','album','简晴|漫步海岸'], ['local','artist','简晴'], ['local','playlist','list'],
  ['local','search',null,'海岸'], ['local','search',null,'没有匹配的结果'],
  ...['playlists','discover','explore','daily','userAlbums','cloud','podcasts','recent','stats','albums','artists'].map(key => ['netease',key]),
  ['netease','search',null,'白川'], ['netease','searchAlbums','searchAlbums:白川','白川'],
  ['netease','artist','netease:白川'], ['netease','artistSongs','netease:11'],
  ['netease','album','netease:1'], ['netease','playlist','netease:1'],
  ['navidrome','songs'], ['fnmusic','playlists'], ['lxmusic','search',null,'白川'],
]

export async function mountLibrary(page) {
  await page.evaluate(() => {
    const h = React.createElement
    const p = window.panel
    const names = ['漫步海岸', '夜行列车', '公园的午后', '城市声音', 'Under the Pier', '南岛手记', '一道晚霞']
    const artists = ['简晴', '白川', '顾岸', '叶云', 'Kai', '清和', '林间']
    const tracks = Array.from({ length: 360 }, (_, i) => ({
      path: 'D:/Music/' + i % 7 + '/' + i + '.flac',
      title: names[i % 7] + ' ' + (i + 1), artist: artists[i % 7], album: names[i % 7],
      durationSec: 200 + i, hasCover: i % 7 === 3,
    }))
    const songs = tracks.slice(0, 8).map((row, i) => ({
      provider: 'netease', id: String(i + 1), title: row.title, artist: row.artist,
      album: row.album, durationSec: row.durationSec, coverUrl: '',
    }))
    const playlists = [{ id: '1', name: '晚风', trackCount: 8 }]
    const capabilities = { userPlaylists: true, search: true, searchAlbums: true, browseArtists: true,
      recommendations: true, explore: true, userCloud: true, userAlbums: true, browseAlbums: true }
    const providers = {
      netease: { id: 'netease', name: '网易云', loggedIn: true, configured: true, capabilities },
      fnmusic: { id: 'fnmusic', name: '飞牛音乐', loggedIn: false, status: 'anonymous', configured: false, capabilities },
    }
    const library = {
      phase: 'ready', tracks, roots: ['D:/Music'], favorites: [tracks[0].path],
      playlists: [{ id: 'list', name: '海边', trackPaths: tracks.slice(0, 9).map(t => t.path) }],
    }
    const mock = {
      songs, results: songs, playlists, providers, scripts: [], platforms: [], items: playlists, albums: playlists, collections: playlists, channels: playlists,
      artists: [{ id: '11', name: '白川' }], sections: [{ title: '歌单推荐', items: songs.map(song => ({ kind: 'song', song })) }],
      stats: { [tracks[0].path]: { plays: 2, playSeconds: 350 } },
    }
    const originalFetch = window.fetch.bind(window)
    window.fetch = async url => {
      const path = new URL(url, location.href).pathname
      if (path.includes('/assets/') || String(url).startsWith('blob:')) return originalFetch(url)
      const data = path.endsWith('/stats') ? { tracks: mock.stats }
        : path.endsWith('/online/cache') ? { songs: 0, bytes: 0 }
        : path.endsWith('/online/lxmusic') ? {} // 缺少脚本清单也应能重试
        : path.startsWith('/music/online/') ? mock : library
      return Response.json({ ok: true, ...data })
    }
    localStorage.setItem('music.startupGuide.intro.v1', '1')
    p.prefsStore.set({ onlineRelaunchNoticeAck: '2026-11-online-platforms' })
    window.seedMusic = () => {
      p.libraryStore.set(library)
      p.onlineStore.set({
        providers, providersPhase: 'ready', provider: 'netease',
        playlistsProvider: 'netease', playlistsPhase: 'ready', playlists,
        artistName: '白川', artistProvider: 'netease', artistId: '11', artistPhase: 'ready', artistSongs: songs,
        artistAllProvider: 'netease', artistAllArtistId: '11', artistAllArtist: '白川', artistAllSongs: songs, artistAllPhase: 'ready',
        albumName: '海边', albumId: '1', albumProvider: 'netease', albumSongs: songs, albumPhase: 'ready',
        playlistName: '晚风', playlistId: '1', playlistSongs: songs, playlistPhase: 'ready',
        results: songs, phase: 'ready', searchTotal: 8,
      })
    }
    window.browse = ([source, page, param = null, query = '']) => {
      seedMusic()
      p.p3RouteStore.set({ source, page, query, param, filter: null })
    }
    window.settingsTab = tab => p.overlayStore.set({ layers: tab ? [{ kind: 'settings', props: { tab } }] : [] })
    controlRoot.render(h(p.P3Shell))
  })
  await page.waitForSelector('.mpv3-root')
  await page.evaluate(() => seedMusic())
}

async function inspect(page) {
  return page.evaluate(() => {
    const selector = '.mpv3-topbar,.mpv3-viewbar,.mpv3-scroll,.mpv3-content,.mpv3-page-head,.mpv3-hero,.mpv3-row,.mpv3-entity-row,.mpv3-tab-strip,.mpv3-grid,.mpv3-podcast-toolbar,.mp-sheet-body,.mp-online-card,.mp-settings-results,.mp-settings-find,.mp-setting-result,.mp-set-row,.mpv3-stats-line'
    const overflow = [...document.querySelectorAll(selector)].filter(e => e.clientWidth && e.scrollWidth > e.clientWidth + 2).map(e=>e.className + ' +' + (e.scrollWidth - e.clientWidth))
    return { text: document.querySelector('.mpv3-content')?.innerText.trim().replace(/\s+/g,' ').slice(0,50), overflow: [...new Set(overflow)] }
  })
}

// 等待路由更新、布局测量与异步模拟响应，避免把前一页当成本页。
async function settle(page) {
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => done())))))
}

async function checkDirectoryPicker(page) {
  await page.setViewportSize({width:360,height:625})
  await page.evaluate(()=>{
    const previous = window.fetch
    window.stopPickerTest = () => { window.fetch = previous }
    let broken = true
    window.pickWrites = 0
    window.fetch = async (input, init) => {
      const url = new URL(input, location.href)
      if (url.pathname.endsWith('/config') && init?.method === 'POST') {
        pickWrites++
        return Response.json({ok:true,config:{roots:['D:/Music']}})
      }
      if (!url.pathname.endsWith('/browse')) return previous(input, init)
      const path = url.searchParams.get('path')
      if (path === 'D:/Music' && broken) {
        broken = false
        return Response.json({ok:false,error:'读取目录失败'}, {status:503})
      }
      const names = ['Music','Live','Albums','Soundtracks','Recordings','收藏','每日推荐','现场录音','轻音乐','我的音乐备份']
      const dirs = !path ? [{name:'D:',path:'D:/'}] : path === 'D:/' ? names.map(name => ({name,path:'D:/'+name})) : []
      return Response.json({ok:true, path, parent:path==='D:/'?'':path?'D:/':null, dirs})
    }
    window.panel.libraryStore.set({config:{roots:['d:/Music/'],depth:4}})
    settingsTab('library')
  })
  await page.locator('.mp-root-add button').first().click({timeout:2100})
  const folders = page.locator('.mp-folder-row')
  await folders.first().click({timeout:2100})
  await folders.filter({hasText:'Music'}).first().waitFor({timeout:2100})
  const dialog = page.locator('.mp-folder-picker')
  const up = dialog.locator('.mp-folder-nav button')
  const search = dialog.locator('.mp-folder-filter input')
  const useHere = dialog.getByRole('button',{name:'使用此文件夹'})
  await search.fill('mus')
  assert.equal(await folders.count(),1)
  await search.press('Enter')
  await dialog.locator('.mp-folder-error button').waitFor()
  assert.equal(await useHere.isDisabled(),true)
  assert.equal(await folders.count(),1,'目录打不开时保留原位置和筛选条件')
  await dialog.locator('.mp-folder-error button').click()
  await dialog.locator('.mp-folder-state').filter({hasText:'没有子文件夹'}).waitFor()
  assert.equal(await useHere.isDisabled(),true)
  await up.click()
  await search.fill('Live')
  await search.press('Escape')
  assert.equal(await search.inputValue(),'')
  await folders.filter({hasText:'Live'}).click()
  await dialog.locator('.mp-folder-path').filter({hasText:'Live'}).waitFor()
  assert.ok(await useHere.isEnabled())
  await up.click()
  await folders.nth(2).waitFor()
  await up.click()
  await dialog.locator('.mp-folder-path').filter({hasText:'可用位置'}).waitFor()
  assert.equal(await up.isDisabled(),true)
  await dialog.getByRole('button',{name:'取消'}).click()
  await dialog.waitFor({state:'detached'})
  await page.locator('.mp-root-add input').fill('D:/music')
  await page.locator('.mp-root-add input').press('Enter')
  await page.locator('.mp-root-add .mp-folder-note').waitFor()
  assert.equal(await page.evaluate(() => pickWrites),0,'不能重复添加同一个目录')
  await page.evaluate(() => { stopPickerTest(); settingsTab(null) })
  await page.waitForSelector('.mp-sheet-body', {state:'detached'})
}

async function checkAccountSettings(page) {
  await page.evaluate(() => {
    const before = window.fetch
    window.restoreAccountTest = () => { window.fetch = before }
    window.fetch = async url => {
      if (!new URL(url, location.href).pathname.endsWith('/online/providers')) return before(url)
      const providers = {}
      for (const id of ['qq', 'bodian', 'navidrome', 'fnmusic', 'kugouLite', 'qishui', 'netease']) {
        providers[id] = {
          id, name: id, configured: false, loggedIn: id === 'kugouLite',
          nickname: id === 'kugouLite' ? '很长的账号昵称'.repeat(10) : '',
          status: id === 'bodian' ? 'unknown' : 'anonymous',
          error: id === 'qq' ? 'auth-required' : '',
          capabilities: id === 'navidrome' || id === 'fnmusic' ? {loginPassword:true} : {loginQr:true},
        }
      }
      return Response.json({ok:true, providers})
    }
  })
  const rows = page.locator('.mp-online-grid .mp-online-card')
  const field = page.locator('.mp-settings-field input')
  await page.locator('.mp-online-empty button').click()
  await rows.nth(6).waitFor()
  assert.match(await rows.filter({hasText:'QQ'}).innerText(), /登录已过期/)
  assert.equal(await rows.filter({hasText:'正在确认'}).locator('button').count(),0)
  assert.deepEqual((await inspect(page)).overflow, [])
  await field.fill('飞牛')
  await field.press('Enter')
  const target = page.locator('.mp-online-card.is-setting-hit')
  await target.locator('.mp-online-connect-btn').waitFor()
  assert.equal(await target.getAttribute('data-setting'), 'provider:fnmusic')
  await target.locator('.mp-online-connect-btn').click()
  const address = page.locator('.mp-online-card.is-expanded input[type=url]')
  await settle(page)
  assert.ok(await address.evaluate(el => el === document.activeElement))
  await address.fill('test-server')
  await page.locator('.mp-online-card.is-expanded .mp-navidrome-footer button').last().click()
  assert.match(await page.locator('.mp-online-error').innerText(), /用户名和密码/)
  await field.fill('fps')
  await field.press('Escape')
  assert.equal(await address.inputValue(), 'test-server', '查找设置不能清空服务器草稿')
  assert.deepEqual((await inspect(page)).overflow, [])
  await page.evaluate(() => window.restoreAccountTest())
  // 波点处于核验中，下一轮状态刷新才会读回原来的模拟账号。
  // 等这轮刷新完成，避免在后续歌单选择器重试时恰好切换身份。
  await page.waitForFunction(() => {
    const online = panel.onlineStore.get()
    return online.providersPhase === 'ready' && online.providers.netease?.loggedIn === true &&
      online.providers.bodian?.status !== 'unknown'
  }, null, { timeout: 5000 })
}

async function checkSettingsSearch(page, width) {
  const field = page.locator('.mp-settings-field input')
  const body = page.locator('.mp-sheet-body')
  const hit = body.locator('.is-setting-hit')
  await field.fill('automix')
  await page.locator('.mp-setting-result').first().waitFor()
  assert.equal(await body.isVisible(), false)
  assert.deepEqual((await inspect(page)).overflow, [])
  await field.press('Enter')
  await hit.waitFor()
  assert.match(await hit.innerText(), /智能混音/)
  assert.equal(await hit.locator('[role=switch]').isDisabled(),true,'查找不应打开过渡或自动混音')
  assert.ok(await hit.evaluate(el => {
    const section = el.closest('[data-setting]')
    const head = document.querySelector('.mp-sheet-body>.mp-set-page-head')
    return section.querySelector('.mp-set-row').getBoundingClientRect().top >= head.getBoundingClientRect().bottom
  }), width + 'px 下跳转到智能混音要保留前置开关')
  await page.keyboard.press('Control+f')
  assert.ok(await field.evaluate(el => el === document.activeElement))
  await field.fill('没有这项设置')
  await page.locator('.mp-settings-results .mpv3-empty').waitFor()
  await field.press('Escape')
  await body.waitFor()
  assert.equal(await field.inputValue(), '')
  await field.fill('歌词')
  await field.press('ArrowDown')
  assert.ok(await page.locator('.mp-setting-result').first().evaluate(el => el === document.activeElement))
  await page.keyboard.press('Escape')
  await body.waitFor()
  await field.fill('FPS')
  await page.locator('.mp-setting-result').first().click()
  await hit.filter({hasText:'帧率'}).waitFor()
  await field.fill('独占')
  await field.press('Enter')
  await hit.filter({hasText:'启用原生 HiFi 输出'}).waitFor()
  assert.equal(await hit.locator('[role=switch]').getAttribute('aria-checked'), 'false')
  for (const term of ['FIA', '关键词着色', '歌词图标', '点歌时只播放筛选结果']) {
    await field.fill(term)
    await page.locator('.mp-setting-result').filter({hasText:term}).first().click({timeout:2500})
    await hit.filter({hasText:term}).waitFor({timeout:2500})
  }
  await field.fill('音乐文件夹路径')
  await field.press('Enter')
  await body.locator('.mp-root-add.is-setting-hit').waitFor()
  await field.fill('定时')
  await field.press('Enter')
  await hit.filter({hasText:'定时'}).waitFor()
  assert.ok(await hit.evaluate(el => {
    const box = el.getBoundingClientRect()
    const parent = el.closest('.mp-sheet-body')
    return box.bottom <= parent.getBoundingClientRect().bottom + 1 && box.top >= parent.querySelector('.mp-set-page-head').getBoundingClientRect().bottom
  }), width + 'px 应滚到目标行')
  await field.fill('清空插件')
  await field.press('Enter')
  await body.waitFor()
  assert.equal(await page.locator('.mp-data-danger.is-setting-hit').count(), 1, '仅定位危险操作，不触发确认框')
}

async function checkRecentSearches(page) {
  await page.setViewportSize({width:340, height:610})
  await page.evaluate(() => panel.prefsStore.set({ searchHistory:['简晴','白川','简晴  海岸','Sailing','sailing','雨'.repeat(80)] }))
  const field = page.locator('#p3-search')
  const suggestions = page.locator('.mpv3-history-pick')
  await field.click()
  await suggestions.first().waitFor()
  assert.equal(await suggestions.count(), 5)
  const box = await page.locator('.mpv3-search-history').boundingBox()
  assert.ok(box.x >= 0 && box.x + box.width <= 340 && box.y + box.height <= 610)
  await field.fill('简晴')
  assert.equal(await suggestions.count(), 1, '与输入完全相同的历史词无需重复显示')
  assert.equal(await suggestions.first().innerText(), '简晴 海岸')
  await field.press('ArrowDown')
  assert.equal(await field.getAttribute('aria-activedescendant'), 'p3-recent-0')
  assert.equal(await field.inputValue(), '简晴')
  await field.dispatchEvent('keydown', {key:'Enter',isComposing:true,keyCode:229})
  await settle(page)
  assert.equal(await page.evaluate(() => panel.p3RouteStore.get().page), 'songs')
  await field.press('Enter')
  await page.waitForFunction(() => panel.p3RouteStore.get().query === '简晴 海岸')
  await field.fill('简')
  await field.press('Escape')
  assert.equal(await field.getAttribute('aria-expanded'), 'false')
  await field.press('Escape')
  assert.equal(await field.inputValue(),'简晴 海岸','取消编辑后恢复已提交的查询')
  await page.locator('.mpv3-search-clear').click()
  await suggestions.first().waitFor()
  assert.ok(await field.evaluate(el => el === document.activeElement))
  await field.fill('sai')
  await suggestions.first().click()
  await page.waitForFunction(() => panel.p3RouteStore.get().query === 'Sailing')
  await field.fill('')
  await page.locator('.mpv3-history-remove').first().click()
  assert.ok(await field.evaluate(el => el === document.activeElement))
  assert.equal(await suggestions.filter({hasText:'Sailing'}).count(), 0)
  await page.locator('.mpv3-search-history-clear').click()
  assert.equal(await suggestions.count(), 0)
  assert.deepEqual(await page.evaluate(() => panel.prefsStore.get().searchHistory), [])
}

async function checkSearchLayout(page) {
  const field = page.locator('#p3-search')
  await field.fill('1')
  await field.press('Enter')
  const shelf = page.locator('.mpv3-hrow')
  const controls = page.locator('.mpv3-album-controls button')
  await shelf.waitFor()
  await controls.last().click()
  await page.waitForFunction(() => document.querySelector('.mpv3-hrow')?.scrollLeft > 10)
  await controls.first().click()
  await page.waitForFunction(() => document.querySelector('.mpv3-hrow')?.scrollLeft < 1)
  await shelf.locator('button').first().press('ArrowRight')
  assert.ok(await shelf.locator('button').nth(1).evaluate(el => el === document.activeElement))
  await field.fill('白川')
  await field.press('Enter')
  const row = page.locator('.mpv3-content .mpv3-row').first()
  await row.waitFor()
  for (const width of [340,414,1060]) {
    await page.setViewportSize({ width, height:680 })
    await settle(page)
    assert.deepEqual((await inspect(page)).overflow, [])
    assert.ok(await row.evaluate(el => el.getBoundingClientRect().bottom <= el.closest('.mpv3-scroll').getBoundingClientRect().bottom + 1),
      width + 'px 下单首命中应在首屏完整可见')
  }
  await page.locator('.mpv3-search-artist button').click()
  await page.waitForFunction(() => panel.p3RouteStore.get().page === 'artist')
  await page.evaluate(() => panel.p3GoBack())
  await row.waitFor()
  const kinds = page.locator('.mpv3-kinds')
  const sources = page.locator('.mpv3-sources')
  await kinds.getByText('专辑',{exact:true}).click()
  await page.locator('.mpv3-grid .mpv3-card').first().waitFor()
  await sources.getByText('网易云',{exact:true}).click()
  await page.waitForFunction(() => panel.p3RouteStore.get().source === 'netease')
  assert.equal(await kinds.locator('[aria-selected=true]').innerText(), '专辑')
  await sources.getByText('本地音乐',{exact:true}).click()
  await field.fill('不存在的内容')
  await field.press('Enter')
  const empty = page.locator('.mpv3-empty')
  await empty.waitFor()
  assert.doesNotMatch(await empty.innerText(), /扫描曲库/)
  await kinds.getByText('歌单',{exact:true}).click()
  await empty.waitFor()
  assert.equal(await empty.locator('button').count(),0,'未命中歌单不应显示创建歌单的空库引导')
  await kinds.getByText('歌曲',{exact:true}).click()
  await field.fill('')
  await page.waitForFunction(() => panel.p3RouteStore.get().page !== 'search')
  await page.setViewportSize({ width:440, height:650 })
}

async function checkSearch(page) {
  await page.evaluate(() => {
    const before = window.fetch
    window.pagesRequested = []
    window.albumAttempts = {}
    window.countSongReads = 0
    window.fetch = async input => {
      const url = new URL(input, location.href)
      if (!url.pathname.endsWith('/online/search')) return before(input)
      const q = url.searchParams.get('q')
      const page = Number(url.searchParams.get('page'))
      if (url.searchParams.get('kind') === 'album') {
        if (q.startsWith('失败')) {
          albumAttempts[q] = (albumAttempts[q] || 0) + 1
          if (albumAttempts[q] === 1) return Response.json({ok:false,error:'test'}, {status:503})
          return Response.json({ok:true, collections:[{id:'retry', name:'重试后的专辑'}]})
        }
        if (q === '只有专辑') await new Promise(resolve => { window.finishAlbum = resolve })
        return Response.json({ ok:true, collections:q === '只有专辑' ? [{ id:'1', name:'等待中的专辑' }] : [] })
      }
      if (q.startsWith('失败')) countSongReads++
      if (q === '漫游') await new Promise(resolve => { window.finishOld = resolve })
      if (q === '新关键字') {
        pagesRequested.push(page)
        if (pagesRequested.length === 2) return Response.json({ ok:false, error:'test' }, {status:503})
      }
      const id = String(Math.min(page, 2))
      const row = { id, title:q + id, artist:'歌手', provider:'netease' }
      return Response.json({ ok:true, page, results:q === '只有专辑' || q === '失败空' ? [] : [row, row], hasMore:q === '新关键字' })
    }
    browse(['netease','search',null,'旧关键字'])
  })
  const rows = page.locator('.mpv3-content .mpv3-row')
  await rows.filter({hasText:'旧关键字'}).waitFor()
  await page.evaluate(() => panel.p3RouteStore.set({ query:'漫游' }))
  await page.waitForFunction(() => typeof window.finishOld === 'function')
  assert.equal(await rows.count(), 0, '切换关键词不可残留旧结果')
  await page.evaluate(() => panel.p3RouteStore.set({ query:'新关键字' }))
  const retry = page.locator('.mpv3-list-footer button')
  await retry.filter({hasText:'重试'}).waitFor()
  await page.evaluate(() => finishOld())
  assert.equal(await rows.count(), 1)
  await retry.click()
  await rows.filter({hasText:'新关键字2'}).waitFor()
  await retry.waitFor({state:'detached'})
  assert.equal(await rows.count(), 2)
  assert.deepEqual(await page.evaluate(() => pagesRequested), [1,2,2,3], '分页错误要等手动重试，重复页要停止')
  await page.evaluate(() => panel.p3RouteStore.set({query:'失败有歌'}))
  const shelfRetry = page.locator('.mpv3-album-failed button')
  await shelfRetry.waitFor()
  assert.equal(await rows.count(), 1, '专辑失败不能隐藏歌曲')
  await shelfRetry.click()
  await page.getByText('重试后的专辑').first().waitFor()
  await page.evaluate(() => panel.p3RouteStore.set({query:'失败空'}))
  const error = page.locator('.mpv3-empty').filter({hasText:'专辑加载失败'})
  await error.locator('button').click()
  await page.getByText('重试后的专辑').first().waitFor()
  assert.equal(await page.evaluate(() => countSongReads), 2, '重试专辑不能重复请求歌曲')
  await page.evaluate(() => panel.p3RouteStore.set({ query:'只有专辑' }))
  await page.waitForFunction(() => typeof window.finishAlbum === 'function' && panel.onlineStore.get().phase === 'ready')
  assert.equal(await page.locator('.mpv3-empty').count(), 0, '专辑仍在加载时不应提前显示无结果')
  await page.evaluate(() => finishAlbum())
  await page.getByText('等待中的专辑').first().waitFor()
  await page.evaluate(() => panel.p3RouteStore.set({ query:'新关键字' }))
  await rows.filter({hasText:'新关键字2'}).waitFor()
  assert.deepEqual(await page.evaluate(() => pagesRequested), [1,2,2,3], '返回搜索结果应恢复已加载的页')
}

async function checkPodcasts(page) {
  await page.evaluate(() => {
    const before = window.fetch
    const responses = [{ id: 'a', name: '频道 A' }, { id: 'b', name: '频道 B' }]
    const programs = [
      { id:'skipped', title:'无音频' }, { id:'one', title:'甲', mainTrackId:'1' }, { id:'two', title:'乙', mainTrackId:'2' },
    ]
    let searches = 0
    let pages = 0
    panel.player.playPodcastList = (tracks, index) => { window.selectedEpisode = tracks[index]?.title }
    window.fetch = async input => {
      const url = new URL(input, location.href)
      if (!url.pathname.includes('/podcasts')) return before(input)
      const params = url.searchParams
      if (url.pathname.endsWith('/programs')) {
        if (params.get('id') === 'a') {
          await new Promise(resolve => { window.finishA = resolve })
          return Response.json({ ok:true, programs:[{ id:'old', title:'迟到的旧节目' }] })
        }
        if (Number(params.get('offset'))) {
          if (++pages === 1) return Response.json({ ok:false, error:'test' }, {status:503})
          return Response.json({ ok:true, programs:[programs[2], { id:'three', title:'丙', mainTrackId:'3' }] })
        }
        return Response.json({ ok:true, programs, nextOffset:3, hasMore:true })
      }
      if (params.get('mode') === 'search') {
        if (++searches === 1) return Response.json({ ok:false, error:'test' }, {status:503})
        return Response.json({ ok:true, channels:params.get('q') === '星空' ? responses : [] })
      }
      return Response.json({ ok:true, channels:[] })
    }
    browse(['netease','podcasts'])
  })
  const input = page.locator('.mpv3-podcast-toolbar input')
  await input.fill('星空')
  await input.press('Enter')
  await page.locator('.mpv3-empty-actions button').click()
  const cards = page.locator('.mpv3-grid .mpv3-card')
  await cards.first().click()
  await page.waitForFunction(() => window.finishA !== undefined)
  await page.locator('.mpv3-podcast-head button').first().click()
  assert.equal(await input.inputValue(), '星空')
  await cards.nth(1).click()
  const rows = page.locator('.mpv3-content .mpv3-entity-row')
  await rows.nth(2).click()
  assert.equal(await page.evaluate(() => selectedEpisode), '乙')
  await page.evaluate(() => finishA())
  const more = page.locator('.mpv3-content .mpv3-more button')
  await more.click()
  await page.locator('.mpv3-plain-list [role=status]').waitFor()
  await more.click()
  await rows.nth(3).waitFor()
  assert.deepEqual(await page.locator('.mpv3-entity-title').allTextContents(), ['无音频', '甲', '乙', '丙'])
}

async function checkDuplicateRows(page) {
  await page.setViewportSize({ width: 760, height: 700 })
  await page.evaluate(() => {
    browse(['netease', 'album', 'netease:1'])
    const [first, middle] = panel.onlineStore.get().albumSongs
    panel.onlineStore.set({ albumSongs: [first, middle, { ...first }] })
    panel.player.clear()
    panel.player.setPlayMode('sequence')
  })
  const rows = page.locator('.mpv3-content .mpv3-row')
  await rows.nth(2).waitFor()
  assert.equal(await rows.count(), 3)
  const read = () => page.evaluate(() => panel.player.getSnapshot().index)
  await rows.first().locator('.mpv3-row-play').click()
  assert.equal(await read(), 0, '点第一行不能跳到同一首歌的最后一行')
  await rows.nth(2).focus()
  assert.equal(await page.locator('.mpv3-content .mpv3-row[tabindex="0"]').count(), 1)
  await page.keyboard.press('Enter')
  assert.equal(await read(), 2)
  const current = page.locator('.mpv3-content .mpv3-row[aria-current="true"]')
  assert.equal(await current.count(), 1)
  assert.equal(await current.getAttribute('data-index'), '2')
  await page.evaluate(() => panel.player.setPlayMode('random'))
  assert.equal(await read(), 0)
  assert.equal(await current.getAttribute('data-index'), '2')
  await page.evaluate(() => panel.player.setPlayMode('sequence'))
  assert.equal(await read(), 2)
  await rows.first().dblclick()
  assert.equal(await read(), 0)
  await rows.nth(2).locator('.mpv3-row-play').click()
  assert.equal(await read(), 2)
  // 两处重复曲目同时挂载和只挂载一处时，都必须滚动到实际点播的那行。
  for (const last of [2, 49]) {
    await page.evaluate(last => {
      panel.player.clear()
      browse(['netease', 'playlist', 'netease:1'])
      const [first] = panel.onlineStore.get().playlistSongs
      const playlistSongs = Array.from({ length: last + 1 }, (_, i) =>
        ({ ...first, id: i === last ? first.id : String(i + 1), title: first.title + ' ' + i }))
      panel.onlineStore.set({ playlistSongs, playlistTrackCount: playlistSongs.length, playlistHasMore: false })
    }, last)
    await rows.first().focus()
    await page.keyboard.press('End')
    const lastRow = page.locator('.mpv3-content .mpv3-row[data-index="' + last + '"]')
    await lastRow.press('Enter')
    assert.equal(await read(), last)
    await lastRow.press('Home')
    await page.locator('.mpv3-player-locate').click()
    const highlighted = page.locator('.mpv3-content .mpv3-row.is-located')
    await highlighted.first().waitFor()
    assert.equal(await highlighted.first().getAttribute('data-index'), String(last))
  }
  await page.evaluate(() => { panel.player.clear(); browse(['local', 'songs']) })
  console.log('重复歌曲的点击、双击、键盘点播和当前行标记通过')
}

export async function checkPages(page) {
  page.setDefaultTimeout(4000)
  await mountLibrary(page)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await checkDuplicateRows(page)
  for (const width of [340, 760, 1200]) {
    await page.setViewportSize({ width: 1240, height: 700 })
    await page.evaluate(w => {
      document.body.toggleAttribute('data-ds-dark-theme', w !== 760)
      document.getElementById('stage').style.width = w + 'px'
    }, width)
    for (const route of routes) {
      await page.evaluate(route => browse(route), route)
      await settle(page)
      const result = await inspect(page)
      const note = width + 'px ' + route.join('/')
      assert.ok(result.text, note)
      assert.deepEqual(result.overflow, [], note + ' 不应出现横向溢出')
      if (route[0] === 'fnmusic') {
        assert.equal(await page.locator('.mpv3-content .mpv3-card').count(), 0)
        assert.equal(await page.locator('.mpv3-empty-actions button').count(), 1)
      }
    }
    console.log(width + 'px ' + routes.length + ' 个页面场景通过')
  }
  await page.evaluate(() => { document.getElementById('stage').style.width = '100%'; browse(['local','songs']) })
  await page.setViewportSize({ width: 440, height: 650 })
  await settle(page)
  await checkSelectionBar(page)
  await page.locator('.mpv3-row').nth(3).focus()
  await page.keyboard.press('ArrowDown')
  await page.waitForFunction(() => document.activeElement.dataset.index === '4')
  await page.keyboard.press('End')
  await page.waitForFunction(() => document.activeElement.dataset.index === '359')
  assert.ok(await page.locator('.mpv3-row').count() < 24)
  await page.keyboard.press('Home')
  await page.waitForFunction(() => document.activeElement.dataset.index === '0')
  await page.locator('.mpv3-artist-link').first().press('Enter')
  await page.waitForFunction(() => panel.p3RouteStore.get().page === 'artist')
  assert.equal(await page.evaluate(() => panel.player.getSnapshot().queue.length), 0)
  await page.evaluate(() => { panel.p3GoBack(); panel.p3SelectBrowseTab('stats') })
  await settle(page)
  assert.ok(await page.evaluate(() => {
    const strip = document.querySelector('.mpv3-tabs .mpv3-tab-track')
    const outer = strip.getBoundingClientRect()
    const active = strip.querySelector('[aria-selected=true]').getBoundingClientRect()
    return active.left >= outer.left - 1 && active.right <= outer.right + 1
  }), '选中末尾标签要自动滚入视区')
  await page.evaluate(() => browse(['local','albums']))
  await page.waitForFunction(() => document.querySelectorAll('.mpv3-grid .mpv3-artwork-fallback').length >= 7)
  await page.evaluate(() => browse(['local','album','简晴|漫步海岸']))
  await page.locator('.mpv3-row').first().click({ modifiers: ['Control'] })
  await page.waitForSelector('.mpv3-row.is-selected')
  await page.evaluate(() => {
    panel.selectionStore.set({active:false,paths:[]})
    browse(['local','playlist','list'])
  })
  const filter = page.locator('.mpv3-list-search input')
  await filter.fill('海岸')
  await filter.press('Home')
  assert.equal(await filter.evaluate(el => el === document.activeElement && el.selectionStart === 0), true)
  await page.evaluate(() => {
    browse(['local','albums'])
    panel.libraryStore.set({phase:'loading',tracks:[]})
  })
  await page.waitForSelector('.mpv3-loading-grid[aria-busy=true]')
  await page.evaluate(() => panel.libraryStore.set({phase:'ready'}))
  await page.waitForSelector('.mpv3-empty')
  await page.evaluate(() => panel.libraryStore.set({phase:'error',error:'test'}))
  const empty = page.locator('.mpv3-content .mpv3-empty')
  await empty.filter({hasText:'暂时无法读取本地曲库'}).waitFor()
  await empty.locator('button').click()
  const cards = page.locator('.mpv3-grid .mpv3-card')
  await cards.first().waitFor()
  await page.evaluate(() => panel.libraryStore.set({phase:'error',error:'test'}))
  const status = page.locator('.mpv3-library-status')
  await status.waitFor()
  assert.equal(await cards.count(), 7, '刷新失败时仍能浏览上一次读取的曲库')
  assert.deepEqual((await inspect(page)).overflow, [])
  await status.locator('button').click()
  await status.waitFor({state:'detached'})
  await page.evaluate(() => {
    browse(['local','playlists'])
    panel.libraryStore.set({phase:'error',error:'test',tracks:[]})
  })
  await cards.filter({hasText:'海边'}).first().waitFor()
  await page.evaluate(() => { seedMusic(); panel.p3SelectBrowseTab('songs') })
  await checkRecentSearches(page)
  await checkSearchLayout(page)
  await checkSearch(page)
  await checkPodcasts(page)
  for (const width of [330, 940]) {
    await page.setViewportSize({ width, height: 610 })
    for (const tab of ['appearance','lyrics','playback','online','library','cache','about']) {
      await page.evaluate(tab => settingsTab(tab), tab)
      await settle(page)
      const body = page.locator('.mp-sheet-body')
      await body.waitFor()
      assert.equal(await body.evaluate(el => el.scrollTop), 0, tab + ' 应从顶部打开')
      assert.deepEqual((await inspect(page)).overflow, [], width + 'px ' + tab)
      if (tab === 'online') await checkAccountSettings(page)
      if (tab === 'about') {
        assert.doesNotMatch(await body.innerText(), /已是最新版本/, '缺失线上版本号时不能宣称已是最新')
      }
      await body.evaluate(el => { el.scrollTop = 240 })
    }
    await checkSettingsSearch(page, width)
    await page.evaluate(() => settingsTab(null))
    await page.waitForSelector('.mp-sheet-body', { state:'detached' })
  }
  await checkDirectoryPicker(page)
  await checkPlaylistPickers(page)
  await checkFiaEditor(page)
  await checkPlaylistHeader(page)
  await checkTrackMenus(page)
  await checkReturnPosition(page)
  await checkCollectionCards(page)
  await checkArtistDetails(page)
  await checkSearchReturn(page)
  console.log('返回位置、网格快捷播放、歌手详情、搜索横向定位、长列表键盘操作、选曲、歌单筛选与管理、添加歌单、加载占位、曲库重试、封面失败、搜索分页、播客竞态、搜索历史、七页设置与目录选择通过')
}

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
  await page.evaluate(() => { settingsTab('library'); pickFinish() })
  await page.locator('.mp-sheet-body').waitFor()
  assert.equal(await page.evaluate(() => panel.overlayStore.get().layers.at(-1)?.kind),'settings')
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

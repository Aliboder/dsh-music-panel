import assert from 'node:assert/strict'

export async function checkStageImages(page) {
  await page.evaluate(async () => {
    const key = 'music.prefs.v2'
    const { mpBackupImagePrefs: backup, mpChangeImages: change, mpClearImages: clear, mpRestoreImagePrefs: restore } = panel
    const verify = (ok, message) => { if (!ok) throw Error(message) }
    // A valid PNG with padding larger than a localStorage entry after base64 encoding.
    const canvas = document.createElement('canvas')
    const png = await new Promise(resolve => canvas.toBlob(resolve))
    const migrated = (await backup()).monetPortraitImage
    verify(migrated?.name === 'old' && migrated.url === canvas.toDataURL(), '旧图迁移后内容不符')
    verify(JSON.parse(localStorage.getItem(key)).monetPortraitImage.assetKey, '旧图没有转为图片引用')
    const file = new File([png, new Uint8Array(4 * 1024 * 1024)], 'portrait.png', { type: 'image/png' })
    await change('monetPortraitImage', [file], prefs => ({ monetTuning: { ...prefs.monetTuning, portraitSource:'custom' } }))
    const raw = () => JSON.parse(localStorage.getItem(key))
    const ref = raw().monetPortraitImage
    verify(ref?.size === file.size && !ref.url && ref.assetKey, '大图未独立保存')
    const exported = await backup()
    verify(exported.monetPortraitImage.url.startsWith('data:image/png;base64,'), '不可移植的备份')
    const original = Storage.prototype.setItem
    Storage.prototype.setItem = function (k, value) {
      if (k === key) throw new DOMException('test quota','QuotaExceededError')
      return original.call(this, k, value)
    }
    try {
      await restore({ monetPortraitImage: { name:'small', url:canvas.toDataURL() } })
      throw Error('应当报告配额失败')
    } catch (err) {
      verify(err.name === 'QuotaExceededError', '配额错误没有上报')
    } finally { Storage.prototype.setItem = original }
    verify((await backup()).monetPortraitImage.url === exported.monetPortraitImage.url, '失败覆盖了旧图')
    await clear(false)
    verify(raw().monetPortraitImage === null, '未清空引用')
    await restore(exported)
    verify((await backup()).monetPortraitImage.url === exported.monetPortraitImage.url, '备份恢复不一致')
    await restore({cappellaCustomAvatarImages:[{url:canvas.toDataURL(),name:'one',id:'one'}]})
    verify((await backup()).cappellaCustomAvatarImages[0].name === 'one', '头像未恢复')
    await clear(false)
    verify(!(await indexedDB.databases()).some(item => item.name === 'dsh-music.visual-assets.v1'), '图片库未清空')
  })
  console.log('大图保存、配额失败回滚、备份恢复、分类清理通过')
}

// 逐次刷新文档，只让真正发出的 require.async 请求加载对应脚本。
export async function checkColdStarts(page, setup, modes, errors) {
  for (const mode of modes) {
    await setup(mode)
    await page.evaluate(mode => show(mode), mode)
    const layer = page.locator('[data-visualizer-style="' + mode + '"]')
    await layer.waitFor({ state: 'visible', timeout: 30000 })
    await page.waitForFunction(() => {
      const el = document.querySelector('[data-visualizer-style]')
      return el && (el.innerText.trim() || el.querySelector('canvas,svg,img'))
    }, null, { timeout: 18000 })
    const observation = await page.evaluate(() => ({ fallback: window.usedFallback, chunks: window.chunks.sort() }))
    assert.equal(observation.fallback, false, mode + ' 首次加载出现兜底歌词')
    assert.deepEqual(observation.chunks, ['client.backgrounds.js', mode === 'pendolo' ? 'client.pendolo.js' : 'client.visual.js'])
    assert.deepEqual(errors, [])
    console.log('冷启动通过', mode)
  }
  for (const file of ['client.visual.js', 'client.backgrounds.js', 'client.pendolo.js']) {
    const mode = file === 'client.pendolo.js' ? 'pendolo' : 'classic'
    await setup(mode)
    await page.evaluate(({ mode, file }) => {
      window.failOnce = file
      show(mode)
    }, { mode, file })
    if (file === 'client.backgrounds.js') {
      // 背景包单独失败时仍能直出样式，这种降级不应该出现纯文本。
      await page.waitForFunction(() => document.getElementById('stage').innerText.trim().length > 0, null, { timeout: 15000 })
      assert.equal(await page.evaluate(() => usedFallback), false)
    } else await page.locator('.mp-np-lyrics-inner').waitFor({ timeout: 15000 })
    await page.evaluate(() => window.hideStage())
    await page.waitForFunction(() => !document.getElementById('stage').childElementCount)
    await page.evaluate(mode => show(mode), mode)
    await page.locator('[data-visualizer-style="' + mode + '"]').waitFor({ state: 'visible', timeout: 18000 })
    assert.equal(await page.evaluate(key => chunks.filter(x => x === key).length, file), 2)
    assert.deepEqual(errors, [])
    console.log('分包失败重试通过', file)
  }
}

export async function checkSwitches(page, errors) {
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Performance.enable')
  await page.evaluate(() => {
    window.contextLosses = 0
    document.getElementById('stage').addEventListener('webglcontextlost', () => { window.contextLosses++ }, true)
  })
  const sample = async () => {
    await cdp.send('HeapProfiler.collectGarbage')
    const { metrics } = await cdp.send('Performance.getMetrics')
    return Math.round(metrics.find(m => m.name === 'JSHeapUsedSize').value / 1048576)
  }
  const heaps = []
  for (let cycle = 0; cycle < 4; cycle++) {
    await page.setViewportSize(cycle % 2 ? { width: 520, height: 740 } : { width: 890, height: 480 })
    await page.evaluate(async cycle => {
      const modes = ['classic', 'monet', 'still', 'pendolo', 'fume', 'sonnet', 'tilt', 'classic']
      for (let i = 0; i < 16; i++) {
        const seed = 'fixture-' + cycle + '-' + i
        show(modes[i % modes.length], { bgMode:'common', lyricColorMode: i % 2 ? 'light' : 'dark' }, { trackPath: seed, seed })
        await new Promise(r => requestAnimationFrame(r))
      }
    }, cycle)
    await page.waitForFunction(() => document.querySelectorAll('[data-visualizer-style]').length === 1 &&
      document.querySelector('[data-visualizer-style="classic"]') && document.querySelectorAll('[data-visualizer-background]').length === 1,
      null, { timeout: 20000 })
    await page.evaluate(() => window.hideStage())
    await page.waitForFunction(() => !document.querySelector('#stage canvas, [data-visualizer-style], [data-visualizer-background]'))
    await page.waitForTimeout(500)
    heaps.push(await sample())
    assert.deepEqual(errors, [])
  }
  console.log('64 次切换卸载后 JS 堆大小 (MiB)', heaps, '舞台上下文丢失事件', await page.evaluate(() => contextLosses))
  // 允许运行时字体与解码缓存预热。这里仅拦截明显的持续增长，不能度量物理显存。
  assert.ok(heaps.at(-1) < Math.max(heaps[0], heaps[1]) + 40, '多轮卸载后 JS 堆异常增长')
  await cdp.detach()
}

/** 用编译后的页面检查备份入口和批量入队，全程只用本地模拟数据。 */
export async function checkPanelControls(page) {
  await page.evaluate(() => {
    controlRoot.render(React.createElement(panel.SettingsSheet, { open: true, initialTab: 'cache', onClose() {} }))
  })
  const button = name => page.getByRole('button', { name, exact: true })
  for (const colorScheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme })
    await page.evaluate(s => { document.documentElement.style.colorScheme = s }, colorScheme)
    await button('管理').press('Enter')
    const volume = colorScheme === 'light' ? 0.34 : 0.77
    const backup = { format: 'dsh-music-panel.backup', version: 1, prefs: { volume, unknownSetting: 1 }, host: { depth: 4 } }
    const gate = Promise.withResolvers()
    await page.route('**/music/config', async route => {
      if (route.request().method() !== 'POST') return route.fallback()
      await gate.promise
      await route.fulfill({ json: { ok: true, preview: { changes: {}, skipped: [] } } })
    })
    await page.locator('input[type=file][accept*="json"]').last().setInputFiles({
      name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(backup)),
    })
    try { assert.equal(await button('导入备份').isDisabled(), true) }
    finally { gate.resolve() }
    const select = page.getByRole('switch', { name: '播放与音频' })
    await select.press('Space')
    assert.equal(await button('导入所选项').isDisabled(), true)
    await select.press('Space')
    await button('导入所选项').press('Enter')
    await page.waitForFunction(v => JSON.parse(localStorage.getItem('music.prefs.v2')).volume === v, volume)
    await page.unroute('**/music/config')
    console.log('导入入口、加载、禁用和键盘操作通过', colorScheme)
  }
  await page.evaluate(() => {
    const list = [{ id: 1 }, { id: 2, resourceState: false }, { id: 3 }]
      .map(song => ({ name: 'Sample' + song.id, provider: 'netease', artist: 'Artist', ...song }))
    controlRoot.render(React.createElement(panel.P3OnlineArtistPage, {
      route: { source: 'netease', param: 'netease:Artist' },
      online: { artistProvider: 'netease', artistSongs: list, artistName: 'Artist', artistPhase: 'ready' },
      favoriteSet: new Set(),
    }))
  })
  await button('热门歌曲加入队列').press('Enter')
  await button('热门歌曲加入队列').press('Enter')
  const state = await page.evaluate(() => {
    const snapshot = panel.player.getSnapshot()
    return [snapshot.queue.map(item => item.onlineId), snapshot.playing]
  })
  assert.deepEqual(state, [[1, 3], false])
  console.log('热门歌曲批量入队、去重和跳过不可用曲目通过')
  await checkLibraryControls(page)
  await checkOnlineLists(page)
  await checkPlaylistSwitch(page)
  await checkStatsControls(page)
  await checkPlayerBar(page)
  await checkQueuePanel(page)
}

// 用本机的模拟响应验证真实页面、菜单、自动刷新和分页，不读取用户的收听记录。
async function checkStatsControls(page) {
  let account = 'A'
  const requests = []
  await page.route('**/music/online/cover?*', route => route.fulfill({
    contentType: 'image/svg+xml',
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40"/></svg>',
  }))
  await page.route('**/music/stats?*', async route => {
    const query = new URL(route.request().url()).searchParams
    const source = query.get('source')
    const offset = Number(query.get('offset'))
    requests.push([source, query.get('range'), offset])
    const rows = [
      ['local', 'local-file', 'Local sample', 200],
      ['netease', 'online:netease:1', 'Online ' + account, 120],
      ['legacy:netease', 'legacy:online:netease:1', 'Older sample', 90],
    ].filter(([id]) => id === source || source === 'all')
    const tracks = Object.fromEntries(rows.map(([, path, title, playSeconds]) => [
      path, { title, artist: title + ' artist', plays: 1, playSeconds,
        ...(path.startsWith('online:') ? { coverUrl: 'https://p1.music.126.net/' + account + '.jpg' } : {}) },
    ]))
    const history = rows.map(([, path, , seconds]) => ({ path, startedAt: 1700000000000 - offset, seconds }))
    await route.fulfill({ json: {
      ok: true, tracks, source, offset, history, pageSize: 30, historyTotal: 31, legacySources: ['netease'],
      hours: Array.from({ length: 24 }, (_, hour) => hour === 15 ? 90 : 0),
    } })
  })
  await page.evaluate(() => {
    window.setStatsAccount = id => panel.onlineStore.set({
      providersPhase: 'ready',
      providers: { netease: { loggedIn: true, accountId: id, statsScope: 'netease:' + id } },
    })
    setStatsAccount('A')
    panel.libraryStore.set({ tracks: [{ path: 'local-file', title: 'Local sample', artist: 'Local sample artist' }] })
    function Screen({ source }) {
      const read = store => React.useSyncExternalStore(store.subscribe, store.get)
      return React.createElement(panel.P3PageSwitch, {
        route: { source, page: 'stats' }, prefs: {},
        library: read(panel.libraryStore), online: read(panel.onlineStore),
      })
    }
    window.openStats = source => controlRoot.render(React.createElement(Screen, { source }))
    openStats('local')
  })
  const titles = page.locator('.mpv3-stats-name strong')
  async function expectRows(...expected) {
    await titles.getByText(expected[0], { exact: true }).first().waitFor({ timeout: 4000 })
    assert.deepEqual(await titles.allTextContents(), expected)
  }
  async function choose(label) {
    await page.getByRole('button', { name: '统计来源' }).press('Enter')
    await page.getByRole('option', { name: label, exact: true }).press('Enter')
  }
  async function expectCover(id) {
    const img = page.locator('.mpv3-stats-row').filter({ hasText: 'Online ' + id }).locator('.mpv3-stats-cover img')
    await img.waitFor({ state: 'visible', timeout: 4000 })
    await img.evaluate(el => el.decode())
    const url = new URL(await img.evaluate(el => el.src))
    assert.equal(url.pathname, '/music/online/cover')
    assert.equal(url.searchParams.get('url'), 'https://p1.music.126.net/' + id + '.jpg')
  }
  await expectRows('Local sample')
  await choose('全部音乐')
  await expectRows('Local sample', 'Online A', 'Older sample')
  await expectCover('A')
  account = 'B'
  await page.evaluate(() => setStatsAccount('B'))
  await page.getByText('Online B', { exact: true }).waitFor({ timeout: 4000 })
  await expectRows('Local sample', 'Online B', 'Older sample')
  await expectCover('B')
  await choose('网易云 · 旧记录')
  await expectRows('Older sample')
  const older = page.locator('.mpv3-stats-cover img')
  await older.evaluate(el => el.decode())
  assert.match(await older.getAttribute('src'), /provider=netease&id=1&lookup=cache$/)
  await page.evaluate(() => openStats('netease'))
  await expectRows('Online B')
  await page.getByRole('tab', { name: '近一周' }).press('Enter')
  await expectRows('Online B')
  await page.getByRole('tab', { name: '播放日志' }).press('Enter')
  await expectCover('B')
  await page.getByRole('button', { name: '下一页' }).press('Enter')
  await page.getByText('2 / 2', { exact: true }).waitFor({ timeout: 4000 })
  await expectCover('B')
  const updated = page.waitForResponse(r => r.url().includes('/music/stats?'))
  await page.evaluate(() => window.dispatchEvent(new Event('dsh-music:stats')))
  await updated
  assert.deepEqual(requests.slice(-2), [['netease', 'week', 30], ['netease', 'week', 30]])
  await page.evaluate(() => openStats('local'))
  await expectRows('Local sample')
  assert.deepEqual(requests.at(-1), ['local', 'week', 0])
  console.log('收听统计来源、旧记录、账号切换、日期、翻页和后台刷新通过')
}

async function checkLibraryControls(page) {
  const button = name => page.getByRole('button', { name, exact:true })
  for (const colorScheme of ['light','dark']) {
    await page.emulateMedia({ colorScheme })
    await page.evaluate(s => {
      document.documentElement.style.colorScheme = s
      const items = [{path:'/music/A/1.mp3',title:'Sample',libraryRoot:'/music',name:'1.mp3'}]
      panel.libraryStore.set({ tracks:items, roots:['/music'], config:{ignoredFolders:['/music/ignored']} })
      panel.onlineStore.set({ providersPhase:'ready', providers:{qq:{enabled:true, loggedIn:false}} })
      controlRoot.render(React.createElement(panel.P3FoldersPage, { library:panel.libraryStore.get(),
        route:{source:'local',page:'folders'}, prefs:{}, online:panel.onlineStore.get() }))
    },colorScheme)
    await button('恢复扫描').waitFor()
    await button('/music').press('Enter')
    await button('恢复扫描').waitFor({state:'hidden'})
    await button('/music').press('Space')
    await button('恢复扫描').waitFor()
    await page.evaluate(() => {
      const tracks = panel.libraryStore.get().tracks
      controlRoot.render(React.createElement(panel.P3PlaylistEditor, {
        playlist:{trackPaths:tracks.map(row=>row.path)},items:tracks,tracks,onClose() {},
      }))
    })
    await page.getByText('调整顺序与修复',{exact:true}).first().waitFor()
    assert.equal(await button('保存').isDisabled(),true)
    await page.evaluate(() => {
      const nas = { path:'online:navidrome:42', title:'Legacy', onlineProvider:'navidrome',
        onlineId:'42', unavailable:true, unavailableReason:'account', libraryScope:'' }
      panel.onlineStore.set({providers:{...panel.onlineStore.get().providers,
        navidrome:{enabled:true,loggedIn:true,libraryScope:'a'.repeat(64)}}})
      controlRoot.render(React.createElement(panel.P3PlaylistEditor, {
        key:'legacy', playlist:{trackPaths:[nas.path],onlineEntries:[{provider:'navidrome',id:'42'}]},
        items:[nas], tracks:[], onClose() {},
      }))
    })
    await button('关联当前音乐库').waitFor()
    assert.equal(await button('保存').isDisabled(),true)
    await button('关联当前音乐库').focus()
    assert.equal(await button('关联当前音乐库').evaluate(el=>el===document.activeElement),true)
    const gate = Promise.withResolvers()
    await page.route('**/music/online/playlist-songs?*', async route => {
      await gate.promise
      await route.fulfill({json:{ok:true,trackCount:1,songs:[{provider:'qq',id:'1',title:'Sample'}]}})
    })
    await page.evaluate(() => controlRoot.render(React.createElement(panel.P3TransferAction, {provider:'qq',id:'2',name:'Test'})))
    await button('转存为本地歌单').press('Enter')
    try {
      await page.getByText(/正在读取歌单/).waitFor()
      assert.equal(await button('保存').isDisabled(),true)
    } finally { gate.resolve() }
    await page.getByText(/共 1 首，新增 1 首/).waitFor()
    assert.equal(await button('保存').isEnabled(),true)
    await page.keyboard.press('Escape')
    await page.unroute('**/music/online/playlist-songs?*')
    console.log('文件夹树、顺序编辑与转存预览通过', colorScheme)
    await page.route('**/music/lyric-match/sources', route => route.fulfill({ json: { ok: true, sources: [{ id: 'qq' }] } }))
    await page.evaluate(() => {
      const library = panel.libraryStore.get()
      controlRoot.render(React.createElement(panel.P3LibraryOrganizer, { library, items: library.tracks, close() {} }))
    })
    await button('整理方式').press('Enter')
    await page.getByText('在线补全信息与封面', { exact: true }).click()
    const covers = page.getByRole('switch', { name: '补全封面', exact: true })
    await covers.waitFor()
    await covers.press('Space')
    assert.equal(await page.getByRole('switch', { name: '替换已有封面' }).isDisabled(), true)
    await covers.press('Space')
    await page.waitForFunction(() => document.body.innerText.includes('自动切换来源'))
    const wait = Promise.withResolvers()
    await page.route('**/music/lyric-match/search?*', async route => {
      await wait.promise
      await route.fulfill({ json: { ok: true, candidates: [] } }).catch(() => {})
    })
    try {
      await button('查找缺失信息').press('Enter')
      await button('暂停查找').press('Enter')
      await button('继续查找').press('Enter')
      await button('暂停查找').waitFor()
    } finally { wait.resolve() }
    await button('查找缺失信息').waitFor()
    await page.unroute('**/music/lyric-match/sources')
    await page.unroute('**/music/lyric-match/search?*')
    await page.evaluate(() => {
      controlRoot.render(React.createElement(panel.P3CollectionCoverDialog, { layer: { props: {
        key: 'album:abc', name: 'Sample', saved: 'id', songs: panel.libraryStore.get().tracks,
        target: { type: 'album', id: 'abc' },
      } } }))
    })
    await button('恢复自动封面').waitFor()
    await button('从电脑选择图片').focus()
    assert.equal(await button('从电脑选择图片').evaluate(el => el === document.activeElement), true)
    await button('使用 poster.png').press('Enter')
    await page.getByText(/图片不可用/).waitFor()
    await page.keyboard.press('Escape')
    console.log('批量匹配、封面预览、键盘和禁用状态通过', colorScheme)
  }
}

async function checkOnlineLists(page) {
  const calls = []
  await page.route('**/music/online/cloud?*', async route => {
    const offset = Number(new URL(route.request().url()).searchParams.get('offset'))
    calls.push(offset)
    if (calls.length === 2) return route.fulfill({ status: 503, json: { ok: false } })
    const ids = offset === 0 ? [1,2] : [2,3]
    await route.fulfill({ json: { ok:true, total:4, hasMore:offset === 0, nextOffset:offset+2,
      songs:ids.map(id => ({ provider:'netease', title:'Cloud '+id, id:String(id), artist:'Artist', variant:'cloud' })) } })
  })
  await page.evaluate(() => {
    const providers = { netease: { loggedIn:true, enabled:true, accountId:'a' },
      navidrome: { loggedIn:true, enabled:true, libraryScope:'test' } }
    panel.onlineStore.set({ providers, provider:'netease', providersPhase:'ready' })
    window.openTestList = (source, page) => controlRoot.render(React.createElement(panel.P3PageSwitch, {
      route:{ source, page }, prefs:panel.prefsStore.get(), library:panel.libraryStore.get(),
      online:panel.onlineStore.get(), favoriteSet:new Set(), selectedSet:{},
    }))
    openTestList('netease','cloud')
  })
  await page.getByText('Cloud 3', { exact:true }).waitFor({timeout:6000})
  assert.deepEqual(calls, [0,2,2])
  assert.equal(await page.getByText('Cloud 2', { exact:true }).count(), 1)
  await page.unroute('**/music/online/cloud?*')
  const requested = []
  await page.route('**/music/online/albums?*', async route => {
    const url = new URL(route.request().url())
    requested.push(url.searchParams.get('type'))
    await route.fulfill({json:{ok:true,albums:[{ id:'1',name:'Collection '+requested.length }]}})
  })
  await page.evaluate(() => openTestList('navidrome','albums'))
  await page.getByText('Collection 1', {exact:true}).waitFor({timeout:5000})
  await page.getByRole('button', {name:'专辑范围'}).press('Enter')
  await page.getByText('最近添加', {exact:true}).click()
  await page.getByText('Collection 2', {exact:true}).waitFor({timeout:5000})
  assert.deepEqual(requested,['alphabeticalByName','newest'])
  await page.unroute('**/music/online/albums?*')
  const views = []
  await page.route('**/music/online/songs?*', async route => {
    const view = new URL(route.request().url()).searchParams.get('view')
    views.push(view)
    await route.fulfill({json:{ok:true,total:1,songs:[{id:'1',provider:'navidrome',title:'Song '+view}]}})
  })
  await page.evaluate(() => openTestList('navidrome','songs'))
  await page.getByText('Song library', {exact:true}).waitFor({timeout:5000})
  await page.getByRole('button',{name:'歌曲来源'}).press('Enter')
  await page.getByText('服务器收藏',{exact:true}).click()
  await page.getByText('Song starred',{exact:true}).waitFor({timeout:5000})
  assert.deepEqual(views,['library','starred'])
  await page.unroute('**/music/online/songs?*')
  console.log('云盘同页重试、去重和 Navidrome 专辑、收藏切换通过')
}

// 保留旧平台的快照，验证路由切换的第一帧也不读取旧标题、数量和封面。
async function checkPlaylistSwitch(page) {
  for (const colorScheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme })
    await page.evaluate(scheme => {
      document.documentElement.style.colorScheme = scheme
      panel.onlineStore.set({ provider:'netease', providersPhase:'ready', providers:{
        netease:{ loggedIn:true, status:'authenticated', accountId:'a' },
        fnmusic:{ loggedIn:false, status:'anonymous', configured:true },
        qq:{ loggedIn:true, status:'authenticated', accountId:'b' },
      }, playlistsProvider:'netease', playlistsPhase:'ready',
      playlists:[{provider:'netease',id:'1',name:'Private playlist',trackCount:269}] })
      openTestList('netease','playlists')
    }, colorScheme)
    await page.getByText('Private playlist',{exact:true}).waitFor({timeout:3000})
    await page.evaluate(() => openTestList('fnmusic','playlists'))
    await page.getByText('登录后查看我的歌单',{exact:true}).waitFor({timeout:3000})
    assert.equal(await page.getByText('Private playlist',{exact:true}).count(),0)
    assert.equal(await page.locator('.mpv3-page-count').count(),0)
    await page.getByRole('button',{name:'登录',exact:true}).press('Enter')
    assert.equal(await page.evaluate(() => panel.overlayStore.get().layers.at(-1)?.props?.tab),'online')
    await page.evaluate(() => {
      panel.overlayStore.set({layers:[]})
      openTestList('qq','playlists')
    })
    await page.locator('.mpv3-skeleton-list').waitFor({timeout:3000})
    assert.equal(await page.getByText('Private playlist',{exact:true}).count(),0)
    await page.evaluate(() => {
      panel.onlineStore.set({provider:'qq', playlistsProvider:'qq', playlists:[{provider:'qq',id:'1',name:'New playlist'}]})
      openTestList('qq','playlists')
    })
    await page.getByText('New playlist',{exact:true}).waitFor({timeout:3000})
    console.log('歌单跨平台隔离、未登录提示、键盘登录与新来源加载通过',colorScheme)
  }
}

// 固定窗口宽度，只缩放面板，复现 DSH 多栏布局。真实组件和事件，不启动音频。
async function checkPlayerBar(page) {
  const viewport = page.viewportSize()
  await page.setViewportSize({ width: 1440, height: 540 })
  await page.evaluate(() => {
    const { player, prefsStore } = panel
    const snapshot = player.getSnapshot()
    const saved = prefsStore.get()
    const original = {}
    const calls = window.barCalls = []
    for (const key of ['getSnapshot','getTime','toggle','next','prev','seek','setVolume']) {
      original[key] = player[key]
      player[key] = value => calls.push([key,value])
    }
    window.restoreBar = () => {
      controlRoot.render(null)
      Object.assign(player, original)
      prefsStore.set(saved)
    }
    const track = { path:'bar-demo.flac', title:'很长的播客标题 '.repeat(20), artist:'Artist '.repeat(30), durationSec:44322 }
    window.mountBar = (width, empty, theme) => {
      document.documentElement.style.colorScheme = theme
      player.getSnapshot = () => ({ ...snapshot, index:0, queue:empty?[]:Array(1234).fill(track),
        playing:!empty, muted:false, volume:.6 })
      player.getTime = () => ({ currentTime:3802, duration:44322, buffered:8600 })
      prefsStore.set({sleepTimerMinutes:90,sleepDeadline:Date.now()+5400000})
      controlRoot.render(React.createElement('div',{className:'mpv3-root',style:{width,justifyContent:'end'}},
        React.createElement(panel.P3PlayerBar,{key:[width,empty,theme].join('/'),favoriteSet:{'bar-demo.flac':true},
          onOpenPlayer:()=>calls.push(['open']), onToggleQueue:()=>calls.push(['queue']), onLocate:()=>calls.push(['locate']),
        })))
    }
  })
  try {
    const bar = page.locator('.mpv3-player')
    for (const theme of ['light','dark']) {
      await page.emulateMedia({colorScheme:theme})
      for (const width of [320,360,361,420,421,480,481,760,880,881,1080,1081,1376]) {
        await page.evaluate(([w,t]) => mountBar(w,false,t),[width,theme])
        await page.waitForFunction(w => document.querySelector('.mpv3-player')?.offsetWidth === w,width,{timeout:3000})
        const issues = await bar.evaluate(node => {
          const bounds = el => el.getBoundingClientRect()
          const rect = bounds(node)
          const problems = []
          const fields = [...node.querySelectorAll('button,input,.mpv3-player-meta,.mpv3-player-time')].filter(el=>el.offsetWidth)
          for (const [i,el] of fields.entries()) {
            const a = bounds(el)
            if (a.left < rect.left-1 || a.right > rect.right+1 || a.top < rect.top-1 || a.bottom > rect.bottom+1) problems.push(el.className)
            for (const other of fields.slice(i+1)) {
              const b = bounds(other)
              if (Math.min(a.right,b.right)-Math.max(a.left,b.left)>1 && Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1) {
                problems.push([el.className, other.className])
              }
            }
          }
          const controls = bounds(node.querySelector('.mpv3-player-center'))
          const timeline = bounds(node.querySelector('.mpv3-player-seek'))
          if (controls.right >= timeline.left || Math.abs(controls.y+controls.height/2-timeline.y-timeline.height/2)>1) problems.push('timeline not beside controls')
          if (rect.height > (rect.width > 880 ? 64 : 86)) problems.push('bar too tall')
          if (node.querySelector('.mp-seek').offsetWidth < (rect.width <= 360 ? 78 : 110)) problems.push('seek too short')
          return problems
        })
        assert.deepEqual(issues,[],theme+' '+width+'px '+JSON.stringify(issues))
      }
    }
    assert.deepEqual(await bar.locator('.mpv3-player-time').allTextContents(),['1:03:22','12:18:42'])
    await bar.locator('.mpv3-player-play').press('Enter')
    await bar.locator('.mpv3-player-skip').first().click()
    await bar.locator('.mpv3-player-skip').last().click()
    await bar.locator('.mpv3-player-locate').click()
    await bar.locator('.mpv3-queue-btn').press('Space')
    await bar.locator('.mpv3-player-cover').click()
    await bar.locator('.mp-seek input').press('ArrowRight')
    const percent = await bar.locator('.mp-volume-value').boundingBox()
    await page.mouse.click(percent.x+percent.width/2,percent.y+percent.height/2)
    await page.locator('.mp-volume-pop').waitFor({timeout:3000})
    await page.keyboard.press('Escape')
    await page.locator('.mp-volume-pop').waitFor({state:'hidden',timeout:3000})
    const actions = await page.evaluate(()=>barCalls)
    assert.deepEqual(actions.map(row=>row[0]),['toggle','prev','next','locate','queue','open','seek'])
    assert.equal(actions.at(-1)[1],3802.5)
    await page.evaluate(()=>mountBar(440,true,'dark'))
    await page.locator('.mpv3-player.is-empty').waitFor({timeout:3000})
    assert.equal(await bar.locator('.mpv3-player-play').isDisabled(),true)
    assert.equal(await bar.locator('.mp-seek').count(),0)
    console.log('播放底栏深浅色、横排布局与各档宽度、长播客、键盘、音量和空队列通过')
  } finally {
    await page.evaluate(()=>restoreBar())
    await page.setViewportSize(viewport)
  }
}

async function checkQueuePanel(page) {
  const viewport = page.viewportSize()
  await page.setViewportSize({width: 1200, height: 800})
  await page.evaluate(() => {
    const {player} = panel
    const snapshot = player.getSnapshot()
    const queue = Array.from({length:1200}, (_,i) => ({
      path:'queue-test-'+i+'.flac', title:'曲目 '+i+' · '+ '长标题'.repeat(24), artist:'演唱者', durationSec:44322,
    }))
    const original = {}
    const calls = window.queueCalls = []
    for (const key of ['getSnapshot','getTime','subscribe','select','playNext','removeQueueAt','reorderQueue','clearQueue']) {
      original[key] = player[key]
    }
    window.restoreQueue = () => {
      controlRoot.render(null)
      Object.assign(player, original)
    }
    const listeners = new Set()
    player.subscribe = fn => {
      listeners.add(fn)
      return () => listeners.delete(fn)
    }
    player.getTime = () => ({currentTime:3802,duration:44322,buffered:4000})
    player.select = (_,i) => calls.push(['play',i])
    player.playNext = i => calls.push(['next',i])
    player.removeQueueAt = i => calls.push(['remove',i])
    player.reorderQueue = order => calls.push(['move',order.indexOf(904)])
    player.clearQueue = () => calls.push(['clear'])
    window.mountQueue = (width, theme, index, hidden=false) => {
      document.documentElement.style.colorScheme = theme
      const state = {...snapshot, queue, index, playing:true}
      player.getSnapshot = () => state
      listeners.forEach(fn=>fn())
      controlRoot.render(React.createElement('div',{className:'mpv3-root',style:{width,height:720}},
        React.createElement('div',{className:'mpv3-workspace'},
          React.createElement(panel.QueuePanel,{
            key: width, open:true, hasPlayerBar:width>500, lyricToggle:width<=500, style:hidden?{display:'none'}:{},
            onClose:()=>calls.push(['close']), onLocate:()=>calls.push(['locate']),
          }))))
    }
  })
  try {
    const queue = page.locator('.mpv3-queue')
    const list = queue.locator('.mpv3-queue-list')
    const row = i => queue.locator('.mpv3-queue-row').filter({hasText:'曲目 '+i+' ·'})
    for (const [width,theme] of [[320,'light'],[1100,'dark']]) {
      await page.emulateMedia({colorScheme:theme})
      await page.evaluate(([w,t])=>mountQueue(w,t,902,w===320),[width,theme])
      await page.waitForFunction(w=>document.querySelector('.mpv3-workspace')?.offsetWidth===w,width,{timeout:3000})
      if (width===320) await queue.evaluate(el=>el.style.removeProperty('display'))
      await page.waitForFunction(()=>document.querySelector('.mpv3-queue-list')?.scrollTop>0,null,{timeout:3000})
      const box = await list.boundingBox()
      const current = await row(902).boundingBox()
      assert.equal(current.y-box.y,70,'current track follows the previous row and top padding')
      assert.ok(await queue.locator('.mpv3-queue-row').count()<32,'long queue only mounts visible rows plus overscan')
      assert.equal(await queue.locator('.mpv3-queue-name').first().evaluate(n=>n.scrollWidth>n.clientWidth),true)
      assert.equal(await queue.locator('.mpv3-queue-foot').count(),width===320?1:0)
      assert.equal(await queue.evaluate(el=>[el,...el.querySelectorAll('.mpv3-queue-head,.mpv3-queue-foot,.mpv3-queue-track')].every(n=>n.scrollWidth<=n.clientWidth)),true)
    }
    const title = row(904).locator('.mpv3-queue-name')
    const before = await title.boundingBox()
    await title.hover()
    assert.deepEqual(await title.boundingBox(),before)
    await row(904).locator('.mpv3-queue-next').click()
    await row(904).locator('.mpv3-queue-remove').press('Enter')
    await title.dragTo(row(906).locator('.mpv3-queue-name'))
    const top = await list.evaluate(n=>n.scrollTop)
    await row(905).locator('.mpv3-queue-track').press('Space')
    await page.evaluate(()=>mountQueue(1100,'dark',905))
    await row(905).locator('[aria-current=true]').waitFor({timeout:3000})
    assert.equal(await list.evaluate(n=>n.scrollTop),top,'selecting a visible row keeps the scroll position')
    await list.evaluate(n=>n.scrollTop=0)
    await row(0).locator('.mpv3-queue-track').click({timeout:3000})
    await queue.locator('.mpv3-queue-clear').click()
    await queue.getByRole('alertdialog').getByRole('button').first().click()
    await queue.locator('.mpv3-queue-clear').click()
    await queue.getByRole('alertdialog').getByRole('button').last().click()
    assert.deepEqual(await page.evaluate(()=>queueCalls),[['next',904],['remove',904],['move',906],['play',905],['play',0],['clear'],['close']])
    console.log('播放队列长列表定位、隐藏后显示、拖动、快捷操作和清空确认通过')
  } finally {
    await page.evaluate(()=>restoreQueue())
    await page.setViewportSize(viewport)
  }
}

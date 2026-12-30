import assert from 'node:assert/strict'
import { wavBuffer } from '../test/helpers.mjs'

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
  await checkNativePlayback(page)
  await checkPlaybackFade(page)
  await checkPlaybackFade(page, true)
  await checkQueueAudioInfo(page)
  await checkHifiVolume(page)
  const button = name => page.getByRole('button', { name, exact: true })
  await page.evaluate(() => {
    const descriptor = Object.getOwnPropertyDescriptor(window, 'localStorage')
    window.restoreTestStorage = () => {
      if (descriptor) Object.defineProperty(window, 'localStorage', descriptor)
      else delete window.localStorage
      delete window.restoreTestStorage
    }
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() { throw new DOMException('Storage disabled for fixture', 'SecurityError') },
    })
    controlRoot.render(React.createElement(panel.SettingsSheet, { open: true, initialTab: 'cache', onClose() {} }))
  })
  try {
    await button('管理').waitFor({ timeout: 5000 })
    await page.getByText('清空插件所有数据', { exact: true }).first().waitFor({ timeout: 5000 })
  } finally {
    await page.evaluate(() => window.restoreTestStorage())
  }
  console.log('禁用 localStorage 时存储设置页仍可打开')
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
  await checkSheetMotion(page)
}

async function checkNativePlayback(page) {
  const stream = '**/music/stream?*'
  await page.route(stream, route => route.fulfill({ contentType: 'audio/wav', body: wavBuffer(6, 16000) }))
  await page.evaluate(() => {
    const player = panel.player
    const initial = player.getSnapshot()
    const context = window.AudioContext
    const webkit = window.webkitAudioContext
    const native = document.createElement('audio')
    window.AudioContext = window.webkitAudioContext = undefined
    window.finishNativeCheck = () => {
      player.clear()
      player.attachAudio(null)
      player.setDuck(1, 0)
      player.setVolume(initial.volume)
      player.setMuted(initial.muted)
      window.AudioContext = context
      window.webkitAudioContext = webkit
    }
    player.attachAudio(native)
    player.setVolume(0.4)
    player.setMuted(true)
    player.playList([{ path: '/test/native.wav', title: '静音测试', durationSec: 6 }], 0)
  })
  try {
    await page.waitForFunction(() => panel.player.getActiveAudio()?.currentTime > 0.05, null, { timeout: 4000 })
    const state = await page.evaluate(() => {
      const player = panel.player
      const el = player.getActiveAudio()
      const before = [el.paused, el.muted, el.volume]
      player.setMuted(false)
      player.setDuck(0.5, 0)
      const ducked = [el.muted, el.volume]
      player.pause()
      player.seek(3)
      return { before, ducked, paused: el.paused, time: el.currentTime }
    })
    assert.deepEqual(state, { before: [false, true, 0.4], ducked: [false, 0.2], paused: true, time: 3 })
    await page.evaluate(() => panel.player.play())
    await page.waitForFunction(() => panel.player.getActiveAudio().currentTime > 3.1, null, { timeout: 4000 })
    const detached = await page.evaluate(() => {
      const player = panel.player
      const old = player.getActiveAudio()
      player.attachAudio(null)
      const time = player.getSnapshot().currentTime
      player.attachAudio(document.createElement('audio'))
      return { paused: old.paused, src: old.hasAttribute('src'), time }
    })
    assert.equal(detached.paused, true)
    assert.equal(detached.src, false)
    assert.ok(detached.time >= 3)
    await page.waitForFunction(time => {
      const audio = panel.player.getActiveAudio()
      return audio.paused && audio.readyState >= 1 && Math.abs(audio.currentTime - time) < 0.05
    }, detached.time, { timeout: 4000 })
  } finally {
    await page.evaluate(() => { finishNativeCheck(); delete window.finishNativeCheck })
    await page.unroute(stream)
  }
  console.log('缺少 Web Audio 时，原生音频装载、计时、静音、压低音量、暂停、跳转与重新挂载通过')
}

async function checkPlaybackFade(page, missingSpare = false) {
  const stream = '**/music/stream?*'
  await page.route(stream, route => route.fulfill({ contentType: 'audio/wav', body: wavBuffer(6, 16000) }))
  const initial = await page.evaluate(missingSpare => {
    const player = panel.player
    const initial = { muted: player.getSnapshot().muted, fade: panel.prefsStore.get().playbackFade }
    const primary = document.createElement('audio')
    if (missingSpare) {
      const connect = AudioContext.prototype.createMediaElementSource
      window.spareFailures = 0
      AudioContext.prototype.createMediaElementSource = function (element) {
        if (element === primary) return connect.call(this, element)
        window.spareFailures++
        throw new DOMException('Spare unavailable', 'InvalidStateError')
      }
      window.resetSpare = () => {
        AudioContext.prototype.createMediaElementSource = connect
        delete window.spareFailures
        delete window.resetSpare
      }
    }
    player.attachAudio(primary)
    player.setPlaybackFade(true)
    player.setMuted(true)
    player.playList([{ path: '/test/fade.wav', title: '淡出测试', durationSec: 6 }], 0)
    return initial
  }, missingSpare)
  try {
    await page.waitForFunction(() => panel.player.getActiveAudio()?.currentTime > 0.05, null, { timeout: 4000 })
    if (missingSpare) assert.equal(await page.evaluate(() => window.spareFailures), 1)
    const before = await page.evaluate(() => {
      const player = panel.player
      if (!player.getWave()) throw Error('测试需要 Web Audio')
      const at = player.getActiveAudio().currentTime
      player.toggle()
      player.toggle()
      return at
    })
    await page.waitForFunction(at => panel.player.getActiveAudio().currentTime > at + 0.8, before, { timeout: 4000 })
    await page.evaluate(() => panel.player.pause())
    await page.waitForFunction(() => panel.player.getActiveAudio().paused, null, { timeout: 2000 })
  } finally {
    await page.evaluate(initial => {
      panel.player.clear()
      panel.player.attachAudio(null)
      window.resetSpare?.()
      panel.player.setMuted(initial.muted)
      panel.player.setPlaybackFade(initial.fade === true)
    }, initial)
    await page.unroute(stream)
  }
  console.log('Web Audio 暂停淡出时再次切换可撤销暂停，单按暂停正常生效', missingSpare ? '单轨' : '双轨')
}

async function checkHifiVolume(page) {
  const endpoint = '**/music/hifi/config'
  const sent = []
  await page.route(endpoint, async route => {
    sent.push(route.request().postDataJSON())
    await route.fulfill({ json: { ok: true } })
  })
  const initial = await page.evaluate(() => {
    const { volume, muted } = panel.player.getSnapshot()
    panel.player.setVolume(0)
    controlRoot.render(React.createElement(panel.SettingsSheet, { open: true, initialTab: 'playback', onClose() {} }))
    return { volume, muted }
  })
  const toggle = name => page.getByRole('switch', { name, exact: true })
  const enabled = toggle('启用原生 HiFi 输出')
  await enabled.press('Space')
  const exclusive = toggle('WASAPI 独占')
  const change = async () => {
    const response = page.waitForResponse(r => r.url().endsWith('/music/hifi/config'))
    await exclusive.press('Space')
    await response
    return sent.at(-1)
  }
  const silent = await change()
  assert.equal(silent.exclusive, false)
  assert.equal(silent.softwareVolume, false)
  assert.equal(silent.volume, 0)
  assert.equal(silent.muted, true)
  await page.evaluate(() => { panel.player.setVolume(0.125); panel.player.setMuted(true) })
  const muted = await change()
  assert.equal(muted.exclusive, true)
  assert.equal(muted.volume, 50)
  assert.equal(muted.muted, true)
  await enabled.press('Space')
  await page.evaluate(({ volume, muted }) => {
    panel.player.setVolume(volume)
    panel.player.setMuted(muted)
    controlRoot.render(null)
  }, initial)
  await page.unroute(endpoint)
  console.log('HiFi 设置切换独占模式保留零音量和静音')
}

async function checkQueueAudioInfo(page) {
  const endpoint = '**/music/online/info?*'
  await page.route(endpoint, route => route.fulfill({
    json: { ok: true, cached: true, info: { codec: 'FLAC', sampleRate: 48000, bitrate: 960000 } },
  }))
  await page.evaluate(() => {
    const track = { path: 'online:netease:101', title: '音质测试', onlineProvider: 'netease', onlineId: '101' }
    const append = panel.player.playList([track], 0)
    const { queue } = panel.player.getSnapshot()
    window.checkAudioPage = () => [
      panel.player.getSnapshot().queue === queue,
      append([{ path: '/local/test.mp3', title: '下一页' }]),
      panel.player.getSnapshot().queue.length,
    ]
    controlRoot.render(React.createElement(panel.NowPlaying, { open: false, favoriteSet: new Set() }))
  })
  await page.waitForFunction(() => document.querySelector('.mp-np-quality')?.textContent.includes('FLAC'))
  assert.equal(await page.evaluate(() => navigator.mediaSession.playbackState), 'paused')
  assert.deepEqual(await page.evaluate(() => checkAudioPage()), [true, true, 2], '音质探测不能替换队列或截断分页')
  await page.evaluate(() => {
    controlRoot.render(null)
    panel.player.clearQueue()
    delete window.checkAudioPage
  })
  assert.equal(await page.evaluate(() => navigator.mediaSession.playbackState), 'none')
  await page.unroute(endpoint)
  console.log('在线音质回填后长歌单仍可续页')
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
    // 宿主菜单和独立预览页的列表分别使用 menuitem 和 option。
    await page.getByRole('option', { name: label, exact: true })
      .or(page.getByRole('menuitem', { name: label, exact: true })).press('Enter')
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
    await page.locator('.mpv3-loading-grid[aria-busy=true] .mpv3-skeleton.mpv3-card-cover').first().waitFor({timeout:3000})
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
    assert.equal(await page.locator('.mp-volume-pop .mp-range').evaluate(node => node.style.getPropertyValue('--mp-fill')), '60%')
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
    await checkComposerQueueSearch(page)
  } finally {
    await page.evaluate(()=>restoreQueue())
    await page.setViewportSize(viewport)
  }
}

// 聊天输入框的队列使用浏览器顶层，普通弹窗仅检查 DOM 是否存在无法发现遮挡。
async function checkComposerQueueSearch(page) {
  await page.setViewportSize({width:513, height:781})
  await page.evaluate(() => {
    controlRoot.render(React.createElement('div', {style:{position:'fixed',right:64,bottom:132}},
      React.createElement(musicSlots.get('music-composer-cluster'))))
  })
  await page.locator('.mp-cbtn').click()
  const popover = page.locator('.mp-composer-queue-pop')
  const search = popover.locator('.mpv3-queue-head [aria-haspopup="dialog"]')
  const list = popover.locator('.mpv3-queue-list')
  // 等待 ResizeObserver 完成首次定位，再模拟用户滚到其他歌曲。
  await page.waitForFunction(()=>document.querySelector('.mp-composer-queue-pop:popover-open .mpv3-queue-list')?.scrollTop>0)
  await list.evaluate(el=>el.scrollTop=1751)
  await search.click()
  const dialog = page.locator('.mp-queue-manager')
  const input = dialog.locator('input:not([type=checkbox])').first()
  await input.click({timeout:3000})
  assert.equal(await popover.isVisible(),false,'search must be above the native queue popover')
  for (const [width,height] of [[320,568],[640,480],[513,781]]) {
    await page.setViewportSize({width,height})
    assert.ok(await dialog.evaluate(el=>{
      const frame = el.getBoundingClientRect()
      const content = el.querySelector('.mp-kit-content, .mp-d-body')
      const footer = el.lastElementChild.getBoundingClientRect()
      return frame.width > innerWidth / 2 && frame.top >= 0 && frame.bottom <= innerHeight &&
        content.getBoundingClientRect().bottom <= footer.top && footer.bottom <= frame.bottom &&
        (content.scrollHeight <= content.clientHeight || getComputedStyle(content).overflowY === 'auto')
    }), 'search and actions fit the host at '+width+'×'+height)
  }
  await input.fill('904')
  await dialog.getByText('将队列存为本地歌单').click()
  await page.getByPlaceholder('歌单名称').waitFor()
  assert.equal(await popover.isVisible(),false)
  await page.keyboard.press('Escape')
  await dialog.getByText('将队列存为本地歌单').waitFor()
  assert.equal(await input.inputValue(),'904')
  await page.keyboard.press('Escape')
  await popover.waitFor()
  assert.equal(await list.evaluate(el=>el.scrollTop),1751)
  assert.equal(await search.evaluate(el=>el===document.activeElement),true)
  await page.keyboard.press('Escape')
  await popover.waitFor({state:'detached'})
  console.log('小窗口输入框队列搜索、另存歌单、逐层返回及滚动和焦点恢复通过')
}

// 真实播放页、合成时间和封面。帧间隔只用来比较同机条件，不设不同 GPU 通用的帧率门槛。
export async function checkSheetStress(page, modes) {
  await page.setViewportSize({width:960,height:720})
  await page.evaluate(() => {
    const {player} = panel
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = 'teal'
    ctx.fillRect(0,0,300,150)
    const track = {path:'online:netease:1', onlineProvider:'netease', onlineId:'1', title:'切换测试',
      artist:'Artist', album:'Album', durationSec:280, coverUrl:canvas.toDataURL()}
    const state = {...player.getSnapshot(), queue:Array(1200).fill(track), playing:true, index:902}
    const listeners = new Set()
    let seconds = 120
    player.getSnapshot = () => state
    player.subscribeTime = fn => { listeners.add(fn); return ()=>listeners.delete(fn) }
    player.getTime = player.getPlaybackTime = () => ({currentTime:seconds,duration:280,buffered:240})
    window.tickSheet = () => { seconds++; for (const fn of listeners) fn() }
    const h = React.createElement
    controlRoot.render(h('div',{className:'mpv3-root'},h(panel.NowPlaying,{open:true,favoriteSet:{},onClose(){}})))
  })
  await page.locator('.mp-cap-actions button:last-of-type').click()
  await page.locator('.mp-card-tabs [role=tab]').filter({hasText:'音频'}).click()
  await page.waitForTimeout(700)
  const clock = await page.evaluate(async () => {
    window.sheetCounts = {sheet:0, seek:0}
    for (let i=0;i<12;i++) {
      tickSheet()
      await new Promise(requestAnimationFrame)
    }
    const result = {...sheetCounts, time:document.querySelector('.mp-cap-time').textContent}
    window.sheetCounts = null
    return result
  })
  assert.equal(clock.time,'2:12')
  assert.ok(clock.seek>0 && clock.sheet===0, '播放时钟造成面板重建或进度未更新 '+JSON.stringify(clock))
  console.log('播放时钟更新 12 次',clock)
  for (const mode of modes) {
    await page.evaluate(mode=>panel.prefsStore.set({lyricStyle:mode}),mode)
    await page.waitForFunction(mode=>{
      const layers = document.querySelectorAll('[data-visualizer-style]')
      return layers.length===1 && layers[0].dataset.visualizerStyle===mode && !layers[0].inert
    }, mode, {timeout:24000})
    await page.waitForTimeout(600)
    for (const blur of [false,true]) {
      const override = blur && await page.addStyleTag({content:'.mp-console{backdrop-filter:blur(40px) saturate(1.3);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 95%,transparent)}'})
      const result = await page.evaluate(async () => {
        const tabs = [...document.querySelectorAll('.mp-card-tabs [role=tab]')]
        const nextFrame = () => new Promise(requestAnimationFrame)
        const times = []
        let last = await nextFrame()
        for (const name of ['歌曲','播放列表','歌词','外观','音频']) {
          const start = last
          tabs.find(t=>t.textContent===name).click()
          tickSheet()
          do {
            const now = await nextFrame()
            times.push(now-last)
            last = now
          } while (last-start<380)
          if (!document.querySelector('.mp-console.is-open .mp-card-tabs [role=tab][aria-selected=true]')?.textContent.includes(name)) throw Error('切换失败 '+name+' '+document.querySelector('.mp-console')?.className+' '+document.querySelector('.mp-card-tabs [aria-selected=true]')?.textContent)
        }
        times.sort((a,b)=>a-b)
        const mean = times.reduce((x,y)=>x+y,0)/times.length
        return {frames:times.length,mean:Math.round(mean),p95:Math.round(times[Math.ceil(times.length*0.95)-1])}
      })
      console.log(mode,blur?'原 40px 模糊':'当前主题底色','帧间隔 ms',result)
      if (override) await override.evaluate(n=>n.remove())
    }
  }
  await page.locator('.mp-card-tabs [role=tab]').filter({hasText:'播放列表'}).click()
  await page.keyboard.press('Escape')
  await page.waitForFunction(()=>!document.querySelector('.mp-card-page'))
  assert.ok(await page.evaluate(()=>document.activeElement===document.querySelector('.mp-cap-actions button:last-of-type')),'收起后未返回设置按钮')
  await page.keyboard.press('Enter')
  await page.waitForSelector('.mp-console.is-open .mpv3-queue-row.is-cur')
  await page.evaluate(()=>controlRoot.render(null))
}

// 用浏览器自己的时间轴逐帧检查几何尺寸，慢机器也能捕捉只出现一帧的塌缩。
async function checkSheetMotion(page) {
  const viewport = page.viewportSize()
  await page.evaluate(() => {
    const { player } = panel
    const snapshot = player.getSnapshot()
    const original = {getSnapshot:player.getSnapshot, getTime:player.getTime}
    const cover = document.createElement('canvas').toDataURL()
    const track = { path:'sheet.flac', title:'测试曲目', artist:'测试歌手', album:'专辑', coverUrl:cover, durationSec:240 }
    const state = {...snapshot, playing:true, index:902, queue:Array(1200).fill(track)}
    player.getSnapshot = () => state
    player.getTime = () => ({currentTime:90,duration:240,buffered:100})
    const h = React.createElement
    const el = s => document.querySelector(s)
    const draw = open => ReactDOM.flushSync(() => controlRoot.render(
      h('div',{className:'mpv3-root'},h('div',{className:'mp-np is-open'},h(panel.PlayerSheet,{
        open, integrated:true, track, cover, lyricsPath:track.path, favoriteSet:{}, onClose:()=>draw(false),
        bar:h(panel.NowPlayingCapsule,{embedded:true,sheetOpen:open,onToggleSheet:()=>draw(!open)}),
      })))))
    // 裁切动画在第一帧就排好整张卡，offsetHeight 不能说明用户看见了多少。
    // 在卡片中线找实际能点到的上沿，既检查画面，也检查被遮住的内容不会拦截点击。
    function visibleHeight() {
      const box = el('.mp-console')
      const rect = box.getBoundingClientRect()
      const x = rect.left + rect.width / 2
      let top = rect.top, bottom = rect.bottom - 1
      while (bottom-top > 0.25) {
        const y = (top+bottom)/2
        if (box.contains(document.elementFromPoint(x,y))) bottom = y
        else top = y
      }
      return Math.round(rect.bottom-bottom)
    }
    function checkSeam(anchor, label) {
      const bar = el('.mp-console-transport').getBoundingClientRect()
      const dock = el('.mp-console-dock').getBoundingClientRect()
      if (Math.abs(bar.top-anchor)>1) throw Error(label+' 控制条发生位移')
      if (Math.abs(bar.top-dock.bottom)>1) throw Error(label+' 页签和控制条之间出现空隙 '+Math.round(bar.top-dock.bottom)+'px')
    }
    draw(true)
    window.sheetTest = {
      draw, el, visibleHeight, checkSeam,
      restore() {
        ReactDOM.flushSync(()=>controlRoot.render(null))
        Object.assign(player,original)
        delete window.sheetTest
      },
      async select(name) {
        const box = el('.mp-console')
        const revealing = name === '展开' || name === '收起'
        const anchor = el('.mp-console-transport').getBoundingClientRect().top
        const heights = [revealing ? visibleHeight() : box.offsetHeight]
        if (revealing) {
          el('.mp-cap-actions button:last-of-type').click()
          await Promise.resolve()
        } else {
          const tabs = [...box.querySelectorAll('.mp-card-tabs [role=tab]')]
          tabs.find(t=>t.textContent===name).click()
          await Promise.resolve()
          if (tabs.find(t=>t.getAttribute('aria-selected')==='true')?.textContent!==name) throw Error('页签未选中 '+name)
        }
        const animations = box.getAnimations({subtree:true}).filter(a=>a.effect.getTiming().iterations!==Infinity)
        animations.forEach(a=>a.pause())
        for (const time of [0,16,33,50,66,83,100,133,166,200,250,300,360,420]) {
          for (const a of animations) a.currentTime=time
          if (revealing) checkSeam(anchor, name+' '+time+'ms')
          heights.push(revealing ? visibleHeight() : box.offsetHeight)
          const art = el('.mp-card-art').getBoundingClientRect()
          const meta = el('.mp-card-under').getBoundingClientRect()
          if (meta.top < art.bottom-1) throw Error('歌名与封面重叠 '+name+' '+time+'ms')
        }
        if (revealing) {
          const bar = el('.mp-console-transport').offsetHeight
          const open = name==='展开'
          const low = open ? heights[0] : heights.at(-1)
          const high = open ? heights.at(-1) : heights[0]
          if (Math.abs(low-bar)>1 || high-bar<100) throw Error('展开或收起未到达终点 '+heights)
          for (let i=1;i<heights.length;i++) {
            const step = (heights[i]-heights[i-1])*(open?1:-1)
            if (step < -1 || step > (high-low)*0.4) throw Error(name+' 过程中折返或跳变 '+heights)
          }
        }
        animations.forEach(a=>a.finish())
        return heights
      },
    }
  })
  try {
    for (const [width,height] of [[1376,976],[1060,720],[480,540]]) {
      await page.setViewportSize({width,height})
      await page.waitForTimeout(420)
      const results = await page.evaluate(async () => {
        const {el,select} = sheetTest
        const names = ['歌曲','播放列表','歌词','音频','外观']
        const rows = []
        let from = names[0]
        // 每对页签都走一遍正向和反向，特意重复「歌曲→列表→歌词」来检查上页高度残留。
        for (let i=0;i<names.length;i++) {
          for (const to of [names[i],...names.slice(i+1).flatMap(t=>[t,names[i]])]) {
            if (from===to) continue
            const heights = await select(to)
            const rect = el('.mp-console').getBoundingClientRect()
            rows.push({from,to,heights,top:rect.top,bottom:rect.bottom,scrollTop:el('.mp-card-scroll').scrollTop})
            from=to
            if (to==='歌词') el('.mp-card-scroll').scrollTop=355
          }
        }
        await select('歌曲')
        await select('播放列表')
        rows.push({from:'队列',to:'收起',heights:await select('收起')})
        rows.push({from:'胶囊',to:'展开',heights:await select('展开')})
        await select('歌曲')
        return rows
      })
      for (const {from,to,heights,top,bottom,scrollTop} of results) {
        const context = width+' '+from+'→'+to+' '+heights.join('/')
        const lo = Math.min(heights[0],heights.at(-1)), hi = Math.max(heights[0],heights.at(-1))
        assert.ok(Math.abs(heights[0]-heights[1])<=1, '首帧跳变 '+context)
        assert.ok(Math.min(...heights)>=lo-1 && Math.max(...heights)<=hi+1, '高度越界 '+context)
        if (top!==undefined) {
          assert.ok(top>=69 && Math.abs(bottom-height+32)<=1,'锚点越界 '+context)
          assert.equal(scrollTop,0,'滚动串页 '+context)
        }
      }
    }
    const tab = page.locator('.mp-card-tabs [role=tab]').filter({hasText:'播放列表'})
    await tab.press('Enter')
    await page.waitForTimeout(400)
    await page.evaluate(async () => {
      const {el,select} = sheetTest
      const box = el('.mp-console')
      const list = el('.mpv3-queue-list')
      const current = el('.mpv3-queue-row.is-cur')
      if (!current || !list.scrollTop || list.querySelectorAll('.mpv3-queue-row').length>32) throw Error('长队列定位或虚拟化失效')
      if (current.getBoundingClientRect().top<list.getBoundingClientRect().top-1 ||
          current.getBoundingClientRect().bottom>list.getBoundingClientRect().bottom+1) throw Error('当前曲目被裁切')
      if (!document.activeElement.closest('[role=tab][aria-selected=true]')) throw Error('键盘焦点丢失')
      await select('歌词')
      for (const name of ['外观','音频','播放列表','歌曲','歌词','播放列表','歌词','音频']) {
        const before = box.offsetHeight
        const tabs = [...box.querySelectorAll('.mp-card-tabs [role=tab]')]
        tabs.find(t=>t.textContent===name).click()
        await Promise.resolve()
        const old = box.querySelectorAll('.mp-card-page.is-leaving')
        if (old.length>1 || old[0] && !old[0].inert || box.querySelectorAll('[role=tabpanel]').length!==1) throw Error('过渡中页面重复或仍可交互')
        if (Math.abs(before-box.offsetHeight)>1) throw Error('连点时高度跳变 '+name+' '+before+'→'+box.offsetHeight)
        for (const a of box.getAnimations({subtree:true})) {
          if (a.effect.getTiming().iterations===Infinity) continue
          a.pause()
          a.currentTime=50
        }
        if (name==='外观' && Math.max(...[...box.querySelectorAll('.mp-card-page')].map(n=>Number(getComputedStyle(n).opacity)))<0.4) throw Error('新旧页同时透明')
      }
      for (const a of box.getAnimations({subtree:true})) if (a.effect.getTiming().iterations!==Infinity) a.finish()
    })
    await page.waitForTimeout(220)
    assert.equal(await page.locator('.mp-card-page.is-leaving').count(),0,'连点后残留旧页')
    // 模拟视频中的二次打开。在释放虚拟列表后再点设置，快速反向且在展开途中切页。
    const trigger = page.locator('.mp-cap-actions button:last-of-type')
    await trigger.press('Enter')
    await page.waitForFunction(()=>!sheetTest.el('.mp-card-page'))
    await page.evaluate(async () => {
      const {el,visibleHeight,checkSeam} = sheetTest
      const box = el('.mp-console')
      const anchor = el('.mp-console-transport').getBoundingClientRect().top
      const gear = el('.mp-cap-actions button:last-of-type')
      const toggle = async (time,opening) => {
        const start = visibleHeight()
        gear.click()
        await Promise.resolve()
        const anim = box.getAnimations().find(a=>a.effect.getKeyframes().some(f=>'--mp-console-fold' in f))
        if (!anim || gear.getAttribute('aria-expanded')!==String(opening)) throw Error('齿轮状态和过渡不一致')
        anim.pause()
        anim.currentTime=0
        if (Math.abs(visibleHeight()-start)>1) throw Error('展开途中反向时跳变')
        anim.currentTime=time
        if ((visibleHeight()-start)*(opening?1:-1)<1) throw Error('面板没有跟随点击改变方向')
        checkSeam(anchor, '中途反向')
        return anim
      }
      await toggle(70,true)
      await toggle(112,false)
      const reveal = await toggle(80,true)
      const button = [...box.querySelectorAll('.mp-card-tabs [role=tab]')].find(t=>t.textContent==='歌词')
      const rect = button.getBoundingClientRect()
      const target = document.elementFromPoint(rect.left+rect.width/2,rect.top+rect.height/2)
      if (!button.contains(target)) throw Error('已经露出的页签点击落在遮罩上')
      target.click()
      await Promise.resolve()
      if (button.getAttribute('aria-selected')!=='true') throw Error('展开时没有切换到选中的页面')
      reveal.finish()
    })
    await page.waitForFunction(()=>!sheetTest.el('.mp-console[data-revealing]'))
    assert.equal(await page.locator('.mp-console.is-open #mp-card-panel-1').count(),1,'旧的收起回调卸载了新页面')
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.waitForFunction(()=>sheetTest.el('.mp-console-root').style.getPropertyValue('--st-dur-unfold')==='0s')
    await page.evaluate(async () => {
      const {el,draw} = sheetTest
      const tabs = [...document.querySelectorAll('.mp-card-tabs [role=tab]')]
      tabs.find(t=>t.textContent==='歌曲').click()
      await Promise.resolve()
      if (el('.mp-card-page.is-leaving') || !el('#mp-card-panel-0')) throw Error('减少动效时页签未直接切换')
      draw(false)
      const panel = el('.mp-console-panel')
      if (!panel.inert || panel.offsetHeight || panel.getAnimations({subtree:true}).some(a=>a.effect.getTiming().iterations!==Infinity)) throw Error('减少动效时收起仍有动画或焦点残留')
    })
    console.log('播放卡五页双向切换、滚动、底栏连续展开与中途反向、三档窗口、长队列、键盘、快速连点与减少动效通过')
  } finally {
    await page.emulateMedia({reducedMotion:'no-preference'})
    await page.evaluate(()=>sheetTest.restore())
    await page.setViewportSize(viewport)
  }
}

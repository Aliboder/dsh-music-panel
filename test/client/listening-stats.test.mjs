import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import test from 'node:test'

const source = file => readFileSync(new URL('../../src/client/' + file, import.meta.url), 'utf8')
const model = { t: key => key.slice(3) }
runInNewContext(source('panel-v3/model/stats.js'), model)

test('按 Host 返回的 playSeconds 排名，零和短时长不再显示一分钟', () => {
  const tracks = [{ path: 'a', artist: 'A' }, { path: 'b', artist: 'B' }, { path: 'c', artist: ' B ' }]
  const entries = model.p3LocalStats({
    tracks,
    stats: { b: { playSeconds: 70, plays: 2 }, c: { playSeconds: 50, plays: 1 }, a: { playSeconds: 100, plays: 1 } },
  })
  assert.equal(entries[0].path, 'a')
  assert.equal(model.p3Duration(0), '0 second')
  assert.equal(model.p3Duration(29.6), '30 second')
  assert.equal(model.p3Duration(entries.reduce((sum, row) => sum + row.seconds, 0)), '3 minute 40 second')
  assert.equal(model.p3Duration(72115), '20 hour 1 minute')
  const [first] = model.p3ArtistStats(entries)
  assert.equal(first.name, 'B')
  assert.equal(first.seconds, 120)
  assert.equal(first.plays, 3)
  assert.equal(first.songs, 2)
})

function recorder(item) {
  const audio = { duration: 60, currentTime: 0, paused: false }
  const playback = { playing: true }
  const posts = []
  const context = {
    API: '/music/', playThresholdOf: duration => Math.min(240, duration / 2),
    postJson: async (url, data) => posts.push({ url, ...data }),
    t: key => key, showToast() {},
  }
  runInNewContext(source('services/player/session/listening-stats.js'), context)
  const session = context.createListeningSession({
    getAudio: () => audio, currentItem: () => item, getState: () => playback, savePlaybackState() {},
  })
  session.resetSession(item)
  function tick(seconds) {
    for (let i = 0; i < seconds; i++) {
      audio.currentTime++
      session.trackListening()
    }
  }
  return { audio, session, posts, tick, context, playback }
}

test('在线进度仅写入本机统计，忽略暂停、快进和回退，每次播放只计一次', () => {
  const item = { path: 'online:qq:a', title: 'Song', artist: 'A', onlineProvider: 'qq', onlineId: 'a', onlineUrl: 'secret', coverUrl: 'https://y.gtimg.cn/a.jpg' }
  const { audio, session, posts, tick } = recorder(item)
  tick(4)
  session.flushListening(true)
  assert.equal(posts.length, 0)
  tick(1)
  assert.equal(posts[0].seconds, 5)
  audio.paused = true
  tick(3)
  audio.paused = false
  audio.currentTime += 10
  session.trackListening()
  audio.currentTime -= 8
  session.trackListening()
  tick(25)
  assert.ok(posts.every(row => row.url === '/music/stats/listen' && !row.path && !row.onlineUrl))
  assert.equal(posts.at(-1).onlineProvider, 'qq')
  assert.equal(posts.at(-1).coverUrl, item.coverUrl)
  assert.equal(posts.at(-1).seconds, 30)
  assert.equal(posts.at(-1).counted, true)
  assert.equal(new Set(posts.map(row => row.id)).size, 1)
  session.resetSession(item)
  audio.currentTime = 0
  tick(5)
  assert.notEqual(posts[0].id, posts.at(-1).id)
})

test('本地和 HiFi 共用口径，试听和播客不进日志，MSE 前缀不当试听', () => {
  const { session, posts, tick } = recorder({ path: 'a' })
  tick(6)
  session.flushListening(true)
  assert.equal(posts.at(-1).seconds, 6)
  assert.equal(posts.at(-1).path, 'a')
  for (let i = 7; i <= 15; i++) session.trackListening({ playing: i !== 10, position: i, duration: 60 })
  session.flushListening(true)
  assert.equal(posts.at(-1).seconds, 14)
  const preview = recorder({ path: 'online:qq:b', onlineProvider: 'qq', onlineId: 'b', durationSec: 200 })
  preview.tick(30)
  assert.equal(preview.posts.length, 0)
  const podcast = recorder({ path: 'a', kind: 'podcast' })
  podcast.tick(30)
  assert.equal(podcast.posts.length, 0)
  const mse = recorder({ path: 'online:qq:b', onlineProvider: 'qq', onlineId: 'b', durationSec: 200 })
  mse.context.onlineMse = {}
  mse.tick(30)
  assert.equal(mse.posts.length, 2)
  assert.equal(mse.posts.at(-1).counted, false)
})

test('快速切换日期只使用最后一次响应，清空后在途请求不会恢复日志', async () => {
  const pending = []
  let reset = 0
  const context = {
    API: '/music/', player: { clearListening() { reset++ } },
    getJson: url => new Promise(resolve => pending.push({ url, resolve })),
    createStore: state => ({ get: () => state, set: patch => Object.assign(state, patch) }),
  }
  runInNewContext(source('components/library/library.js'), context)
  const first = context.loadStats('week')
  const second = context.loadStats('year', 30)
  assert.equal(pending[1].url, '/music/stats?range=year&offset=30&source=local')
  pending[1].resolve({ tracks: { b: {} }, history: [{ path: 'b' }], offset: 30, hours: [3] })
  await second
  pending[0].resolve({ tracks: { a: {} } })
  await first
  assert.equal(context.libraryStore.get().statsRange, 'year')
  assert.equal(context.libraryStore.get().statsActivity.history[0].path, 'b')
  const third = context.loadStats('year')
  context.clearListeningStats()
  pending[2].resolve({ tracks: { c: {} }, history: [{ path: 'c' }] })
  await third
  assert.equal(reset, 1)
  assert.equal(Object.keys(context.libraryStore.get().stats).length, 0)
  assert.equal(Object.keys(context.libraryStore.get().statsActivity).length, 0)
})

test('榜单保留缺失的本地文件与跨平台歌曲，合作歌手独立合并且排序互不影响', () => {
  const entries = model.p3LocalStats({
    tracks: [{ path: 'local', artist: 'A / B / A' }],
    stats: {
      local: { plays: 2, playSeconds: 170, lastPlayedAt: 2 },
      offline: { plays: 1, playSeconds: 100, lastPlayedAt: 5 },
      'online:qq:id:1': { plays: 4, playSeconds: 80, lastPlayedAt: 3, title: 'Online', artist: 'b / AC/DC' },
    },
  })
  assert.equal(entries.length, 3)
  assert.equal(entries[1].available, false)
  assert.equal(entries[2].available, true)
  assert.equal(entries[2].track.onlineId, 'id:1')
  assert.equal(model.p3StatsSorted(entries, 'plays')[0].track.title, 'Online')
  assert.equal(model.p3StatsSorted(entries, 'lastPlayedAt')[0].path, 'offline')
  assert.equal(entries[0].path, 'local')
  const artists = model.p3ArtistStats(entries)
  assert.equal(artists[0].name, 'B')
  assert.equal(artists[0].plays, 6)
  assert.equal(artists[1].seconds, 170)
  assert.equal(artists[2].name, 'AC/DC')
})

test('按歌曲榜排序点播或播放全部，离线和缺失曲目跳过，在线地址只在点播时创建', () => {
  const queues = []
  const requests = []
  const api = {
    onlineStreamUrl(provider, id) { requests.push([provider, id]); return 'stream/' + id },
    p3PlayList(queue, index) { queues.push({ queue, index }) },
  }
  runInNewContext(source('services/api/online-shape.js') + '\n' + source('panel-v3/model/stats.js'), api)
  const entries = api.p3LocalStats({
    tracks: [{ path: 'a' }, { path: 'disk', unavailable: true }, { path: 'b' }],
    stats: {
      'online:qq:id:1': { playSeconds: 200, plays: 6, title: 'Online' },
      a: { playSeconds: 90, plays: 8 }, disk: { playSeconds: 40, plays: 9 },
      missing: { playSeconds: 30, plays: 7 }, b: { playSeconds: 20, plays: 1 },
    },
  })
  const ranked = api.p3StatsSorted(entries, 'plays')
  api.p3PlayStats(ranked, ranked[0])
  api.p3PlayStats(ranked.filter(row => !row.available))
  assert.equal(queues.length, 0)
  assert.equal(requests.length, 0)
  api.p3PlayStats(ranked, ranked[3])
  assert.deepEqual(Array.from(queues[0].queue, item => item.path), ['a', 'online:qq:id:1', 'b'])
  assert.equal(queues[0].index, 1)
  assert.equal(queues[0].queue[1].onlineUrl, 'stream/id:1')
  assert.deepEqual(requests, [['qq', 'id:1']])
  api.p3PlayStats(ranked)
  assert.equal(queues[1].index, 0)
  assert.equal(queues[1].queue[0].path, 'a')
})

test('日志中多次播放同一首歌，定位点中的记录，按当前页顺序续播', () => {
  const api = { p3PlayList(queue, index) { api.queue = queue; api.index = index } }
  runInNewContext(source('panel-v3/model/stats.js'), api)
  const entries = api.p3LocalStats({ tracks: [{ path: 'a' }, { path: 'b' }], stats: { a: {}, b: {}, gone: {} } })
  const rows = api.p3StatsHistoryRows(entries, ['a', 'gone', 'a', 'b'].map((path, i) => ({ path, startedAt: 50 - i })))
  api.p3PlayStats(rows, rows[2])
  assert.deepEqual(Array.from(api.queue, item => item.path), ['a', 'a', 'b'])
  assert.equal(api.index, 1)
  assert.equal(api.p3StatsCurrent(rows[2], api.queue[1]), true)
  assert.equal(api.p3StatsCurrent(rows[0], api.queue[1]), false)
  assert.equal(api.p3StatsCurrent(entries[0], api.queue[1]), true)
  assert.equal(entries[0].track.statsLogAt, undefined)
})

test('Navidrome 单独授权，拖动不计入阈值，暂停再播不重复提交', () => {
  const { context, audio, posts, tick } = recorder({ path: 'online:navidrome:1', onlineProvider: 'navidrome', onlineId: '1', durationSec: 180 })
  audio.duration = 180
  const prefs = { navidromeReports: false, playbackReports: true }
  context.prefsStore = { get: () => prefs }
  runInNewContext(source('components/library/tools.bundle.js'), context)
  context.mpLibraryTools = context.createLibraryTools
  const reports = () => posts.filter(row => row.url.endsWith('report-playback')).map(row => row.kind)
  tick(2)
  assert.deepEqual(reports(), [])
  prefs.navidromeReports = true
  tick(1)
  audio.currentTime = 90
  tick(1)
  tick(56)
  assert.deepEqual(reports(), ['now-playing'])
  tick(1)
  audio.paused = true
  tick(5)
  audio.paused = false
  tick(8)
  assert.deepEqual(reports(), ['now-playing','submission'])
})

test('收听按开始时的账号上报，临时缺失身份时等待就绪', () => {
  const item = { path: 'online:qq:x', onlineProvider: 'qq', onlineId: 'x' }
  const { context, session, posts, tick } = recorder(item)
  const providers = { qq: { statsScope: null } }
  context.onlineStore = { get: () => ({ providers }) }
  session.resetSession(item)
  tick(6)
  assert.equal(posts.length, 0)
  providers.qq.statsScope = 'qq:A'
  tick(1)
  assert.equal(posts[0].statsScope, 'qq:A')
  providers.qq.statsScope = 'qq:B'
  tick(16)
  assert.equal(posts.at(-1).statsScope, 'qq:A')
  session.resetSession(item)
  tick(6)
  assert.equal(posts.at(-1).statsScope, 'qq:B')
})

test('切换来源、账号及全部音乐时拦截在途结果，保留当前来源翻页', async () => {
  const providers = { qq: { statsScope: 'qq:A' } }
  const pending = []
  const context = {
    API: '/music/', onlineStore: { get: () => ({ providers }) },
    getJson: url => new Promise(resolve => pending.push({ url, resolve })),
    createStore: state => ({ get: () => state, set: patch => Object.assign(state, patch) }),
  }
  runInNewContext(source('components/library/library.js'), context)
  const first = context.loadStats('week', 0, false, 'qq')
  providers.qq.statsScope = 'qq:B'
  pending.shift().resolve({ tracks: { a: {} } })
  await first
  const state = context.libraryStore.get()
  assert.equal(state.stats.a, undefined)
  const second = context.loadStats('week', 0, false, 'all')
  providers.qq.statsScope = 'qq:'
  pending.shift().resolve({ tracks: { b: {} } })
  await second
  assert.equal(state.stats.b, undefined)
  const local = context.loadStats('week', 0, false, 'local')
  const legacy = context.loadStats('week', 0, false, 'legacy:qq')
  pending[1].resolve({ tracks: { old: {} }, legacySources: ['qq'] })
  await legacy
  pending[0].resolve({ tracks: { local: {} } })
  await local
  assert.deepEqual(Object.keys(state.stats), ['old'])
  assert.equal(state.statsLegacySources[0], 'qq')
  const page = context.loadStats('week', 30)
  assert.match(pending.at(-1).url, /offset=30&source=legacy%3Aqq$/)
  pending.at(-1).resolve({ offset: 30 })
  await page
  assert.equal(state.statsActivity.offset, 30)
})

test('本地和当前账号的榜单、日志及播放全部都排除其他来源，旧私有库只读', () => {
  const stats = {
    a: { playSeconds: 100 }, 'online:qq:1': { playSeconds: 80 },
    'legacy:online:qq:1': { playSeconds: 60 }, 'legacy:online:navidrome:1': { playSeconds: 40 },
  }
  const api = { onlineStreamUrl: () => 'stream', p3PlayList(queue) { api.queue = queue } }
  runInNewContext(source('services/api/online-shape.js') + '\n' + source('panel-v3/model/stats.js'), api)
  const rows = statsSource => api.p3LocalStats({ stats, statsSource, tracks: [{ path: 'a' }] })
  for (const [source, path] of [['local', 'a'], ['qq', 'online:qq:1'], ['legacy:qq', 'legacy:online:qq:1']]) {
    const list = rows(source)
    const history = api.p3StatsHistoryRows(list, Object.keys(stats).map(path => ({ path })))
    assert.deepEqual(Array.from(history, row => row.path), [path])
    api.p3PlayStats(list)
    assert.deepEqual(Array.from(api.queue, item => item.path), [path.replace(/^legacy:/, '')])
    assert.equal(api.p3StatsCurrent(list[0], api.queue[0]), true)
  }
  assert.equal(api.p3StatsCurrent(rows('qq')[0], api.queue[0]), false)
  assert.equal(rows('all').length, 4)
  assert.equal(rows('legacy:navidrome')[0].available, false)
})

test('歌曲榜和日志按相同的歌曲标识传递封面，点播后队列、底栏仍走同一个代理', () => {
  const api = {
    API: '/music/', onlineStreamUrl: () => 'stream', subsonicCoverUrl: id => 'subsonic/' + id,
    p3PlayList(queue) { api.queue = queue },
  }
  runInNewContext(source('services/api/online-shape.js') + '\n' + source('panel-v3/model/stats.js'), api)
  const stats = {
    'online:netease:1': { playSeconds: 90, coverUrl: 'https://p1.music.126.net/cover.jpg' },
    'online:navidrome:1': { playSeconds: 60, coverArtId: 'mf-1' },
    'online:fnmusic:1': { playSeconds: 30, coverUrl: 'folia-mod://fnmusic/_media/cover?coverId=101' },
  }
  const rows = api.p3LocalStats({ stats })
  const logs = api.p3StatsHistoryRows(rows, Object.keys(stats).map(path => ({ path })))
  for (const list of [rows, logs]) {
    api.p3PlayStats(list)
    for (const [index, row] of list.entries()) {
      const src = api.trackCoverSrc(row.track, 128)
      assert.equal(api.trackCoverSrc(api.queue[index]), src)
      const { onlineProvider, coverUrl } = row.track
      assert.equal(src, index === 1 ? 'subsonic/mf-1'
        : '/music/online/cover?provider=' + onlineProvider + '&id=1&url=' + encodeURIComponent(coverUrl))
    }
  }
  const nav = recorder({ ...rows[1].track, coverUrl: 'https://private.example/cover', durationSec: 60 })
  nav.context.prefsStore = { get: () => ({ navidromeReports: false }) }
  nav.tick(5)
  assert.equal(nav.posts[0].coverArtId, 'mf-1')
  assert.equal(nav.posts[0].coverUrl, undefined)
  const transient = recorder({ ...rows[0].track, coverUrl: 'data:image/svg+xml,huge' })
  transient.tick(5)
  assert.equal(transient.posts[0].coverUrl, undefined)
})

test('缺图统计按账号读取 Folia 最近播放，旧平台记录仅查缓存，不借用当前私有库', () => {
  const reads = []
  const api = {
    API: '/music/', onlineStreamUrl: () => 'stream', p3PlayList(queue) { api.queue = queue },
    mpPlaysAccountOf: provider => provider + '-owner',
    mpRecentPlaysOf(provider, account) {
      reads.push(account)
      return provider === 'navidrome' ? [{ id: '1', coverArtId: 'mf-same' }]
        : [{ id: 1, coverUrl: 'https://p1.music.126.net/a.jpg' }]
    },
    mpReplayedSongsOf: () => [{ id: 2, coverUrl: 'https://p1.music.126.net/b.jpg' }],
  }
  runInNewContext(source('services/api/online-shape.js') + '\n' + source('panel-v3/model/stats.js'), api)
  const rows = api.p3LocalStats({ stats: {
    'online:netease:1': { playSeconds: 60 },
    'online:netease:2': { playSeconds: 50 },
    'online:netease:3': { playSeconds: 40 },
    'legacy:online:netease:1': { playSeconds: 30 },
    'online:navidrome:1': { playSeconds: 20 },
    'legacy:online:navidrome:1': { playSeconds: 10 },
  } })
  assert.deepEqual(reads, ['netease-owner', 'navidrome-owner'])
  assert.equal(rows[0].track.coverUrl, 'https://p1.music.126.net/a.jpg')
  assert.equal(rows[1].track.coverUrl, 'https://p1.music.126.net/b.jpg')
  assert.equal(rows[4].track.coverArtId, 'mf-same')
  assert.equal(rows[5].track.coverArtId, '')
  api.p3PlayStats(rows)
  assert.equal(api.queue.length, 5)
  for (const [i, address] of [[2, '3&lookup=song'], [3, '1&lookup=cache']]) {
    assert.equal(api.trackCoverSrc(rows[i].track), '/music/online/cover?provider=netease&id=' + address)
    assert.equal(api.trackCoverSrc(api.queue[i]), api.trackCoverSrc(rows[i].track))
  }
})

function providerRecorder() {
  const item = { path: 'online:netease:1', title: 'A', artist: 'X', onlineProvider: 'netease', onlineId: '1', durationSec: 180 }
  const state = recorder(item)
  const { audio, context, posts, tick } = state
  let now = 0
  const prefs = { playbackReports: true }
  audio.duration = 180
  context.Date = { now: () => now }
  context.readPrefs = () => prefs
  context.supports = (source, capability) => source === 'netease' && capability === 'playbackReports'
  context.trackTitleOf = row => row.title
  context.trackArtistOf = row => row.artist
  runInNewContext(source('components/library/tools.bundle.js'), context)
  const tools = context.createLibraryTools()
  context.mpLibraryTools = () => tools
  const reports = () => posts.filter(row => row.url.endsWith('/report-playback'))
  const listen = (seconds, interval = 1000) => {
    for (let i = 0; i < seconds; i++) { now += interval; tick(1) }
  }
  return { ...state, reports, listen, prefs, item }
}

test('Folia 平台上报跨暂停累加，跳转不计时，交接只结算一次且归属原曲', () => {
  const { session, listen, audio, reports } = providerRecorder()
  listen(35)
  audio.paused = true
  session.flushListening(true)
  listen(8)
  assert.equal(reports().length, 0)
  audio.paused = false
  audio.currentTime += 90
  session.trackListening()
  session.get().lastTime = NaN
  audio.currentTime++
  session.trackListening()
  listen(20)
  session.reportProviderPlayback()
  session.reportProviderPlayback()
  assert.deepEqual(reports().map(r => [r.id, r.playedSeconds, r.totalSeconds]), [['1', 55, 180]])
  const code = source('services/player/core.js')
  assert.doesNotMatch(code.slice(code.indexOf('function onPause('), code.indexOf('function onEnded(')), /reportProviderPlayback/)
  assert.match(code.slice(code.indexOf('function adoptIncoming(')), /reportProviderPlayback\(\)[^]*?swapDecks\(\)/)
})

test('上报沿用本次取流的音质，跨淡结束时旧歌使用交接前保存的档位', () => {
  const { session, item, prefs, playback, posts, reports, listen } = providerRecorder()
  prefs.onlineCacheEnabled = true
  prefs.onlineQuality = 'hires'
  playback.qualityRequested = 'lossless'
  playback.quality = 'high'
  listen(35)
  session.reportProviderPlayback()
  assert.equal(reports()[0].quality, 'high')
  session.reportPlayed(item, 'standard')
  assert.equal(posts.at(-1).quality, 'standard')
  playback.quality = ''
  session.reportPlayed(item)
  assert.equal(posts.at(-1).quality, 'lossless')
})

test('播放报告仅在真实听满阈值后结算，重播单独计时，换号、试听和关闭授权不发送', () => {
  for (const mode of ['fast', 'preview', 'off', 'account', 'replay']) {
    const { item, session, listen, prefs, audio, reports, context } = providerRecorder()
    const provider = { statsScope: 'first' }
    context.onlineStore = { get: () => ({ providers: { netease: provider } }) }
    session.resetSession(item)
    listen(35, mode === 'fast' ? 10 : 1000)
    if (mode === 'off') prefs.playbackReports = false
    if (mode === 'preview') session.get().preview = true
    if (mode === 'account') provider.statsScope = 'second'
    if (mode === 'replay') {
      audio.currentTime = 0
      session.trackListening()
      assert.equal(reports()[0].playedSeconds, 35)
      listen(32)
    }
    session.reportProviderPlayback()
    assert.deepEqual(reports().map(row => row.playedSeconds), mode === 'replay' ? [35, 32] : [], mode)
  }
})

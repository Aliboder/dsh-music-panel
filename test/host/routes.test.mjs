import assert from 'node:assert/strict'
import { dirname } from 'node:path'
import { readFileSync } from 'node:fs'
import { get as httpGet } from 'node:http'
import { createHifiSession } from '../../src/host/services/hifi/session.js'
import { gunzipSync } from 'node:zlib'
import { createLibrary } from '../../src/host/services/media/library.js'
import { createPlaylists } from '../../src/host/stores/playlists.js'
import { createStats } from '../../src/host/stores/stats.js'
import { createRoutes, onlineSongId, parseRange, resolveTrack } from '../../src/host/http/routes.js'
import { fakeReq, fakeRes, tempWav } from '../helpers.mjs'

const file = await tempWav('song.wav', 1)
const root = dirname(file)
const outside = await tempWav('outside.wav', 1)

const settings = {
  read: async () => ({ roots: [root], depth: 2, extensions: ['wav'] }),
  write: async (patch) => ({ roots: [], depth: 4, extensions: ['wav'], ...patch }),
  home: 'C:/dsh-home',
  file: 'C:/dsh-home/music/settings.json',
}
const library = {
  scan: async () => ({
    tracks: [{ path: file, title: 'song' }],
    roots: [root],
    warnings: [],
    truncated: false,
    empty: false,
    scannedAt: 0,
  }),
}
const hifi = {
  async detect() { return { supported: true, path: 'C:/tools/mpv.exe', version: '0.42.0' } },
  status() { return null },
  async runtimeDir() { return 'C:/dsh-home/music/hifi-runtime/mpv' },
}
let hifiInstallCalls = 0
let hifiCancelCalls = 0
const hifiInstaller = {
  async install() { hifiInstallCalls += 1; return { ok: true } },
  async cancel() { hifiCancelCalls += 1; return null },
  isInstalling() { return false },
}
let lastHifiConfig = null
let lastHifiLoad = null
const hifiSession = {
  async devices() { return [{ name: 'auto', description: '自动', driver: 'auto', direct: false }] },
  async configure(config) { lastHifiConfig = config },
  async load(request) { lastHifiLoad = request; return { ok: true } },
  async play() {},
  async pause() {},
  async seek() {},
  async stop() {},
  snapshot() { return { status: 'idle' } },
  clock() { return null },
  error() { return null },
}
const handle = createRoutes({ settings, library, hifi, hifiInstaller, hifiSession })

// Exercise the real dispatcher. Calling the playlist handler directly would
// miss dependencies dropped between createRoutes and the individual route.
{
  const local = createLibrary({ getSettings: settings.read })
  const playlists = createPlaylists({ dir: root })
  const route = createRoutes({ settings, library: local, playlists })
  async function write(method, id, body, expected = 200) {
    const response = fakeRes()
    const url = '/music/playlists' + (id ? '/' + id : '')
    await route(fakeReq(url, method, { 'content-type': 'application/json' }, JSON.stringify(body)), response)
    assert.equal(response.status, expected, JSON.stringify(response.json()))
    return response.json().playlist
  }
  const empty = await write('POST', '', { name: 'Existing' })
  const added = await write('PATCH', empty.id, { add: [file], expectedUpdatedAt: empty.updatedAt })
  assert.deepEqual(added.trackPaths, [file])
  const mixed = await write('POST', '', {
    name: 'Mixed', trackPaths: [file, 'online:qq:42'], onlineEntries: [{ provider: 'qq', id: '42' }],
  })
  assert.deepEqual(mixed.trackPaths, [file, 'online:qq:42'])
  await write('POST', '', { name: 'Outside', trackPaths: [outside] }, 409)
  await write('PATCH', empty.id, { add: [outside] }, 409)
  const reopened = await createPlaylists({ dir: root }).list()
  assert.equal(reopened.length, 2)
  assert.deepEqual(reopened.find(row => row.id === empty.id).trackPaths, [file])
  assert.deepEqual(reopened.find(row => row.id === mixed.id).trackPaths, mixed.trackPaths)
}

// config
let res = fakeRes()
await handle(fakeReq('/music/config'), res)
assert.equal(res.status, 200)
assert.equal(res.json().ok, true)
assert.equal(res.json().config.depth, 2)

// hifi runtime status (refresh forces a probe)
res = fakeRes()
await handle(fakeReq('/music/hifi/status?refresh=1'), res)
assert.equal(res.status, 200)
assert.equal(res.json().status.version, '0.42.0')
assert.equal(res.json().runtimeDir, 'C:/dsh-home/music/hifi-runtime/mpv')

res = fakeRes()
await handle(fakeReq('/music/hifi/install', 'POST'), res)
assert.equal(res.status, 202)
assert.equal(res.json().installing, true)
await new Promise((resolve) => setTimeout(resolve, 0))
assert.equal(hifiInstallCalls, 1)

res = fakeRes()
await handle(fakeReq('/music/hifi/install/cancel', 'POST'), res)
assert.equal(res.status, 200)
assert.equal(hifiCancelCalls, 1)

res = fakeRes()
await handle(fakeReq('/music/hifi/devices'), res)
assert.equal(res.status, 200)
assert.equal(res.json().devices[0].name, 'auto')

res = fakeRes()
await handle(fakeReq('/music/hifi/session'), res)
assert.equal(res.status, 200)
assert.equal(res.json().state.status, 'idle')

res = fakeRes()
await handle(fakeReq('/music/hifi/config', 'POST', {}, JSON.stringify({ audioDevice: 'wasapi/{x}', exclusive: true })), res)
assert.equal(res.status, 200)
assert.equal(lastHifiConfig.audioDevice, 'wasapi/{x}')
assert.equal(lastHifiConfig.exclusive, true)

res = fakeRes()
await handle(fakeReq('/music/hifi/load', 'POST', {}, JSON.stringify({ path: file, songKey: 'song-1' })), res)
assert.equal(res.status, 200)
assert.equal(lastHifiLoad.source.kind, 'local')
assert.equal(lastHifiLoad.source.path, file)
assert.ok(lastHifiLoad.source.size > 0)

// 本地文件载入前还要读配置、校验路径。后到的命令可以在这段等待里超车。
for (const action of ['load', 'stop']) {
  const reading = Promise.withResolvers()
  const resume = Promise.withResolvers()
  let reads = 0
  const loads = []
  const route = createRoutes({
    library,
    settings: { ...settings, async read() {
      if (++reads === 1) { reading.resolve(); await resume.promise }
      return settings.read()
    } },
    hifiSession: { ...hifiSession, async load(request) { loads.push(request.trackKey); return { ok: true } } },
  })
  const invoke = async (command, trackKey) => {
    const result = fakeRes()
    await route(fakeReq('/music/hifi/' + command, 'POST', {}, JSON.stringify({ path: file, trackKey })), result)
    assert.equal(result.status, 200)
    return result.json()
  }
  const late = invoke('load', 'old')
  await reading.promise
  assert.equal((await invoke(action, 'new')).ok, true)
  resume.resolve()
  const body = await late
  assert.deepEqual(loads, action === 'load' ? ['new'] : [], '旧文件在解析期间已被切歌或停止取代')
  assert.equal(body.ok, false)
  assert.equal(body.result.detail, 'superseded')
}

// 用实际的 Folia 回环来源桥和临时 WAV 文件，仅替换最终的 mpv 进程。
{
  const registrations = []
  const host = createHifiSession({
    runtime: hifi,
    createSession: ({ bridge }) => ({
      async configure() {},
      async load({ source }, { ownerId } = {}) {
        await bridge.start()
        const { url, token } = bridge.registerLocal({ ...source, ownerId })
        registrations.push({ url, revoke: () => bridge.revoke(token) })
        return { ok: true }
      },
      async dispose() { bridge.revokeAll() },
    }),
  })
  // 回环端口由来源桥分配，使用与 mpv 一样的普通 HTTP Range 请求。
  function readHeader(url) {
    return new Promise((resolve, reject) => {
      httpGet(url, { headers: { Range: 'bytes=0-43' } }, response => {
        const chunks = []
        response.on('data', data => chunks.push(data))
        response.on('error', reject)
        response.on('end', () => resolve([response.statusCode, Buffer.concat(chunks)]))
      }).on('error', reject)
    })
  }
  const later = await tempWav('later.wav', 2)
  try {
    for (const path of [file, later]) {
      const source = { ...lastHifiLoad.source, path, size: readFileSync(path).length }
      await host.load({ ...lastHifiLoad, source })
    }
    const [first, second] = registrations
    assert.deepEqual(await readHeader(first.url), [206, readFileSync(file).subarray(0, 44)], '同一源编号再次登记后，原连接仍属于原文件')
    first.revoke()
    assert.equal((await readHeader(first.url))[0], 404)
    assert.deepEqual(await readHeader(second.url), [206, readFileSync(later).subarray(0, 44)])
  } finally {
    await host.dispose()
  }
}

res = fakeRes()
await handle(fakeReq('/music/hifi/load', 'POST', {}, JSON.stringify({
  url: 'http://127.0.0.1:1234/music/online/stream?provider=navidrome&id=7',
  fileName: 'Navidrome song',
  songKey: 'nav-7',
})), res)
assert.equal(res.status, 200)
assert.equal(lastHifiLoad.source.kind, 'navidrome')
assert.ok(lastHifiLoad.source.url.indexOf('/music/online/stream') > 0)

res = fakeRes()
await handle(fakeReq('/music/hifi/load', 'POST', {}, JSON.stringify({ url: 'https://example.com/evil' })), res)
assert.equal(res.status, 400)

// library
res = fakeRes()
await handle(fakeReq('/music/library'), res)
assert.equal(res.status, 200)
assert.equal(res.json().tracks.length, 1)

// stream outside every configured root is refused
res = fakeRes()
await handle(fakeReq('/music/stream?path=' + encodeURIComponent(outside)), res)
assert.equal(res.status, 404)
assert.equal(res.json().error.code, 'NOT_FOUND')

// cover for a file with no artwork
res = fakeRes()
await handle(fakeReq('/music/cover?path=' + encodeURIComponent(file)), res)
assert.equal(res.status, 404)

// online like accepts the client's onlineId as the song id
assert.equal(onlineSongId({ onlineId: '42' }), '42')
assert.equal(onlineSongId({ id: '7' }), '7')
assert.equal(onlineSongId(null), '')

// AutoEQ device preset library: search is served from the bundled dataset.
res = fakeRes()
await handle(fakeReq('/music/eq/presets?q=airpods&limit=5'), res)
assert.equal(res.status, 200)
const eqBody = res.json()
assert.equal(eqBody.ok, true)
assert.ok(eqBody.total > 5000, 'the whole library is advertised')
assert.ok(eqBody.results.length > 0 && eqBody.results.length <= 5, 'the limit is respected')
assert.equal(eqBody.results[0].bands.length, 10, 'each result carries ten bands')
assert.ok(eqBody.results.every((row) => /airpods/i.test(row.name)), 'results match the query')
assert.ok(Array.isArray(eqBody.sources) && eqBody.sources.length > 3, 'sources are listed')

// The lazy font URL resolves to the exact upstream FPX1 glyphs, with no arbitrary asset reads.
res = fakeRes()
res.end = function (bytes) { this.body = bytes; this.writableEnded = true }
await handle(fakeReq('/music/assets/tune/fusion-pixel-10px.fpx'), res)
assert.equal(res.status, 200)
assert.equal(res.headers['content-type'], 'application/octet-stream')
assert.equal(res.headers['content-encoding'], 'gzip')
const font = gunzipSync(res.body)
assert.equal(font.toString('ascii', 0, 4), 'FPX1')
assert.deepEqual(font, readFileSync(new URL('../../folia/src/components/visualizer/tune/fonts/fusion-pixel-10px.fpx', import.meta.url)))
res = fakeRes()
await handle(fakeReq('/music/assets/tune/nope.fpx'), res)
assert.equal(res.status, 404)

res = fakeRes()
await handle(fakeReq('/music/assets/lyric-style-thumbs/tune.webp'), res)
assert.equal(res.status, 200)
assert.equal(res.headers['content-type'], 'image/webp')
assert.ok(res.body.startsWith('RIFF'))

// icu-folia data: gzipped assets shipped with the plugin, served with Content-Encoding.
res = fakeRes()
await handle(fakeReq('/music/assets/icu-folia/dict.json.gz'), res)
assert.equal(res.status, 200)
assert.equal(res.headers['content-encoding'], 'gzip', 'the browser decodes it transparently')
assert.ok(Number(res.headers['content-length']) > 1_000_000, 'the real dictionary, not a stub')

res = fakeRes()
await handle(fakeReq('/music/assets/icu-folia/nope.json.gz'), res)
assert.equal(res.status, 404, 'only the two known payloads are served')

// unknown route
res = fakeRes()
await handle(fakeReq('/music/nope'), res)
assert.equal(res.status, 404)

// non-loopback peers are rejected
res = fakeRes()
const remote = fakeReq('/music/config')
remote.socket.remoteAddress = '10.0.0.8'
await handle(remote, res)
assert.equal(res.status, 403)

// Playback state, listening time and stats endpoints.
const statsMock = {
  playSeconds: 0,
  position: null,
  plays: 0,
  async addPlayTime(path, seconds) {
    this.playSeconds += seconds
    return { playSeconds: this.playSeconds, plays: this.plays }
  },
  async setPosition(path, seconds) {
    this.position = seconds
    return { lastPositionSec: seconds }
  },
  async summarize(range) {
    return { [file]: { plays: 1, playSeconds: 60, lastPlayedAt: 1, range } }
  },
  async get(path) {
    return { lyricOffsetMs: 0 }
  },
  async setLyricOffset(path, offsetMs) {
    return { lyricOffsetMs: offsetMs }
  },
}
const playbackState = { value: null }
const playbackMock = {
  async read() {
    return playbackState.value
  },
  async write(state) {
    playbackState.value = state
    return state
  },
}
const favoritesMock = {
  async list() {
    return [{ path: file, addedAt: 1 }]
  },
  async toggle(path) {
    return { favorite: true, favorites: [{ path, addedAt: 2 }] }
  },
}
const full = createRoutes({ settings, library, stats: statsMock, playback: playbackMock, favorites: favoritesMock })

res = fakeRes()
await full(fakeReq('/music/state'), res)
assert.equal(res.status, 200)
assert.equal(res.json().state, null)

res = fakeRes()
await full(
  fakeReq('/music/state', 'POST', {}, JSON.stringify({ queue: [file], index: 0, positionSec: 12 })),
  res,
)
assert.equal(res.status, 200)
assert.equal(res.json().state.positionSec, 12)

res = fakeRes()
await full(fakeReq('/music/playback', 'POST', {}, JSON.stringify({ path: file, seconds: 12.5 })), res)
assert.equal(res.status, 200)
assert.equal(res.json().playSeconds, 12.5)
assert.equal(statsMock.playSeconds, 12.5)

res = fakeRes()
await full(fakeReq('/music/position', 'POST', {}, JSON.stringify({ path: file, seconds: 33 })), res)
assert.equal(res.status, 200)
assert.equal(statsMock.position, 33)

res = fakeRes()
await full(fakeReq('/music/stats?range=week'), res)
assert.equal(res.status, 200)
assert.equal(res.json().range, 'week')
assert.equal(res.json().tracks[file].playSeconds, 60)

// 专用统计端口校验本地根目录，在线键不经过 resolveTrack。
{
  const stats = createStats({ dir: root })
  const route = createRoutes({ settings, library, stats })
  async function listen(data) {
    const response = fakeRes()
    await route(fakeReq('/music/stats/listen', 'POST', {}, JSON.stringify(data)), response)
    return response.status
  }
  const local = { path: file, id: 'test_1', seconds: 18.5, counted: true }
  assert.equal(await listen({ ...local, path: outside }), 404)
  assert.equal(await listen({ ...local, id: '../x' }), 400)
  assert.equal(await listen({ ...local, seconds: -1 }), 400)
  assert.equal(await listen(local), 200)
  const online = { id: 'test_2', seconds: 9, onlineProvider: 'qq', onlineId: 'a1', artist: 'A' }
  assert.equal(await listen({ ...online, onlineId: 'http://localhost' }), 400)
  assert.equal(await listen(online), 200)
  res = fakeRes()
  await route(fakeReq('/music/stats?range=year'), res)
  const result = res.json()
  assert.equal(result.range, 'year')
  assert.equal(result.tracks[file].playSeconds, 18.5)
  assert.equal(result.tracks['online:qq:a1'].artist, 'A')
  assert.equal(result.historyTotal, 2)
  assert.equal(result.hours.length, 24)
  const scoped = async (handler, source) => {
    const response = fakeRes()
    await handler(fakeReq('/music/stats?range=all&source=' + source), response)
    assert.equal(response.status, 200)
    return response.json()
  }
  assert.deepEqual(Object.keys((await scoped(route, 'local')).tracks), [file])
  assert.equal((await scoped(route, 'local')).historyTotal, 1)
  assert.equal((await scoped(route, 'qq')).historyTotal, 1)

  let user = 'one'
  let server = 'https://one.example.org'
  const providerStore = {
    summary: async () => Object.fromEntries(['qq','fnmusic','navidrome'].map(id => [id, { loggedIn: !!user }])),
    session: async () => ({ server, username: user, accountId: user }),
  }
  const accountStore = { summary: async () => ({ qq: { user: { id: user } } }) }
  const active = createRoutes({ settings, library, stats, providerStore, accountStore })
  for (const provider of ['qq', 'fnmusic', 'navidrome']) {
    const post = async extra => {
      const response = fakeRes()
      await active(fakeReq('/music/stats/listen', 'POST', {}, JSON.stringify({
        ...online, id: 'session-' + provider, onlineProvider: provider, ...extra,
      })), response)
      return response.status
    }
    assert.equal(await post({ statsScope: 'obsolete' }), 409)
    const fn = 'folia-mod://fnmusic/_media/cover?coverId=abc-123'
    assert.equal(await post({
      coverUrl: provider === 'fnmusic' ? fn + '&size=600&token=secret' : 'https://user:secret@y.gtimg.cn/a.jpg',
      coverArtId: 'mf-123',
    }), 200)
    const own = await scoped(active, provider)
    assert.equal(own.historyTotal, 1)
    const track = own.tracks['online:' + provider + ':a1']
    assert.equal(track.coverUrl, provider === 'fnmusic' ? fn : undefined)
    assert.equal(track.coverArtId, provider === 'navidrome' ? 'mf-123' : undefined)
    assert.equal(JSON.stringify(own).includes('secret'), false)
    user = 'two'
    assert.equal((await scoped(active, provider)).historyTotal, 0)
    user = ''
    assert.equal((await scoped(active, provider)).historyTotal, provider === 'qq' ? 1 : 0)
    user = 'one'
    server = 'https://two.example.org'
    assert.equal((await scoped(active, provider)).historyTotal, provider === 'qq' ? 1 : 0)
    server = 'https://one.example.org'
    assert.equal((await scoped(active, provider)).historyTotal, 1)
  }
  user = 'two'
  assert.deepEqual(Object.keys((await scoped(active, 'all')).tracks), [file])
  user = 'one'
  assert.equal((await scoped(active, 'all')).historyTotal, 4)
}

// Favourites and lyrics calibration.
res = fakeRes()
await full(fakeReq('/music/favorites'), res)
assert.equal(res.status, 200)
assert.equal(res.json().favorites.length, 1)

res = fakeRes()
await full(fakeReq('/music/favorites', 'POST', {}, JSON.stringify({ path: file })), res)
assert.equal(res.status, 200)
assert.equal(res.json().favorite, true)

res = fakeRes()
await full(fakeReq('/music/lyrics/calibrate', 'POST', {}, JSON.stringify({ path: file, offsetMs: 500 })), res)
assert.equal(res.status, 200)
assert.equal(res.json().offsetMs, 500)

// Invalid seconds / unknown path are rejected.
res = fakeRes()
await full(fakeReq('/music/playback', 'POST', {}, JSON.stringify({ path: file, seconds: 0 })), res)
assert.equal(res.status, 400)
res = fakeRes()
await full(fakeReq('/music/playback', 'POST', {}, JSON.stringify({ path: outside, seconds: 5 })), res)
assert.equal(res.status, 404)

// resolveTrack: inside vs outside, and extension filtering
assert.equal(await resolveTrack(file, [root]), file)
assert.equal(await resolveTrack(outside, [root]), null)
assert.equal(await resolveTrack('', [root]), null)

// Range parsing, including the edge cases browsers actually send
assert.deepEqual(parseRange('bytes=0-99', 1000), { start: 0, end: 99 })
assert.deepEqual(parseRange('bytes=500-', 1000), { start: 500, end: 999 })
assert.deepEqual(parseRange('bytes=-100', 1000), { start: 900, end: 999 })
assert.deepEqual(parseRange('bytes=2000-', 1000), { invalid: true })
assert.equal(parseRange('', 1000), null)
assert.equal(parseRange('pages=1', 1000), null)

// 版本检查路由：有 checker 时返回 Host 的答案，force 透传；没有 checker 时明确拒绝。
{
  const calls = []
  const checker = {
    read: async (options) => {
      calls.push(options)
      return {
        current: '0.47.1',
        latest: '0.47.2',
        updateAvailable: true,
        checkedAt: 1,
        failed: false,
        source: 'npm',
        disabled: false,
        intervalHours: 1,
      }
    },
  }
  const withUpdate = createRoutes({ settings, library, updateChecker: checker })
  res = fakeRes()
  await withUpdate(fakeReq('/music/update'), res)
  assert.equal(res.status, 200)
  assert.equal(res.json().ok, true)
  assert.equal(res.json().latest, '0.47.2')
  assert.deepEqual(calls[0], { force: false })
  res = fakeRes()
  await withUpdate(fakeReq('/music/update?force=1'), res)
  assert.deepEqual(calls[1], { force: true })
  res = fakeRes()
  await handle(fakeReq('/music/update'), res)
  assert.equal(res.status, 503, 'without a checker the route refuses instead of guessing')
}

// /config POST 接受版本检查的两个配置项。
{
  res = fakeRes()
  await handle(fakeReq('/music/config', 'POST', {}, JSON.stringify({ updateCheck: false, updateCheckIntervalHours: 6 })), res)
  assert.equal(res.status, 200)
  assert.equal(res.json().config.updateCheck, false)
  assert.equal(res.json().config.updateCheckIntervalHours, 6)
}

console.log('routes.test.mjs ok')


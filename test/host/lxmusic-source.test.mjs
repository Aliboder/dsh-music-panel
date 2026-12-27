import assert from 'node:assert/strict'
import { mkdtemp, readdir, rm } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createRoutes } from '../../src/host/http/routes.js'
import { inspectLxPlatform } from '../../src/host/http/routes/online/lxmusic.js'
import { registry, omni } from '../../src/host/providers/sources/index.js'
import { activateSourceModules } from '../../src/host/providers/sources/modules.js'
import { sourceModule } from '../../src/host/providers/sources/lxmusic-folia/index.js'
import { inspectData } from '../../src/host/services/media/plugin-data.js'
import { fakeReq, fakeRes } from '../helpers.mjs'

const dir = await mkdtemp(join(tmpdir(), 'dsh-lxmusic-'))
const settings = { dir, read: async () => ({ roots: [] }) }
const options = { settings, resetData: async () => {} }
const original = registry.get('qq')
const requests = []
const calls = []
let closed = 0
// Deterministic stand-in for the window surface. The separate --browser test runs the real script.
const windows = {
  session: () => ({ intercept() {}, refusePermissions() {}, setProxy() {} }),
  hidden: () => ({
    isDestroyed: () => false, destroy() {}, loadURL() {},
    webContents: {
      setWindowOpenHandler() {}, setWebRTCIPHandlingPolicy() {}, setAudioMuted() {}, on() {}, session: { on() {} },
      async executeJavaScript(code) {
        if (code.startsWith('globalThis.__lxHost.load(')) {
          return { sources: { kw: { actions: ['musicUrl', 'lyric'], qualitys: ['128k', '320k', 'flac'] },
            tx: { actions: ['musicUrl'], qualitys: ['320k'] }, wy: { actions: ['musicUrl'], qualitys: ['128k'] } } }
        }
        if (code.startsWith('globalThis.__lxHost.call(')) {
          calls.push(code)
          const { info } = JSON.parse(code.slice(code.indexOf('(') + 1, code.lastIndexOf(',')))
          switch (info.musicInfo.songmid) {
            case '51':
              if (info.type !== '128k') throw Error('page.evaluate: Error: unsupported quality\n    at test.js:15')
              break
            case '52': throw Error('当前音质不可用')
            case '53': throw Error('private https://example.org/?token=secret')
            case '54': throw Error('egress blocked (private)')
            case '55': return 'http://127.0.0.1/private'
            case '56': return ''
            case '57': throw Error('rate limited (host)')
            case '58': throw Error('the script did not answer in time')
            case '59': throw Error('HTTP 403: unsupported quality')
            case '60': throw Error('当前歌曲未找到可播链接：a: HTTP 403；b: 返回的是短片段或提示音')
            case '61': throw Error('当前歌曲未找到可播链接：a: 接口超时；b: 返回的不是音频')
            case '62': throw Error('HTTP 503 https://example.org/?token=secret')
            case '63': throw Error('取链超过 12 秒，已停止等待')
            case '64': throw Error('没有可用候选：接口已停用或冷却中')
            case '65': throw Error('LX_BROWSER_UNAVAILABLE')
            case '66': throw Error('后端失败: 获取服务器令牌失败，请检查网络后重试')
            case '67': throw Error('too many requests')
            case '68': throw Error('block ip')
            case '69': throw Error('internal server error')
          }
          return code.includes('"action":"lyric"') ? { lyric: '[00:01.00]Hello' } : 'https://media.example/audio'
        }
      },
    },
  }),
  mainWindowPresent: () => true, onMainWindowChanged() {}, async dispose() { closed++ },
}
const fetchCatalog = async (url, opts) => {
  requests.push(url)
  assert.equal(opts.credentials, 'omit')
  if (url.toLowerCase().includes('1khz')) {
    return Response.json({ TOTAL: '2', abslist: [
      { MUSICRID: 'MUSIC_40', SONGNAME: 'Unrelated', ARTIST: 'LX' },
      { MUSICRID: 'MUSIC_41', SONGNAME: '1kHz UL实验室专用', ARTIST: 'LX' },
    ] })
  }
  if (url.startsWith('https://c.y.qq.com/')) return new Response('', { status: 500 })
  if (url.startsWith('https://kbangserver.kuwo.cn/')) {
    return Response.json({ num: 1, musiclist: [{ MUSICRID: 'MUSIC_42', SONGNAME: 'Test Song', ARTIST: 'LX' }] })
  }
  if (url.includes('type=1000')) {
    return Response.json({ result: { playlists: Array.from({ length: 20 }, (_, i) => ({ id: i + 42, name: 'List ' + i })) } })
  }
  return Response.json({ TOTAL: '1', abslist: [{ MUSICRID: 'MUSIC_42', SONGNAME: 'Test Song', ARTIST: 'LX', ALBUM: 'DSH' }] })
}
function start(realBrowser = false) {
  return activateSourceModules({
    dir, registry,
    modules: {
      lxmusic: () => ({
        ...sourceModule,
        activate: ctx => sourceModule.activate({ ...ctx, windows: realBrowser ? undefined : windows, fetchCatalog }),
      }),
    },
  })
}
let sourceModules = start()
let handle = createRoutes({ ...options, sourceModules })
const endpoint = '/online/lxmusic'
async function request(path, body, headers = {}) {
  const res = fakeRes()
  await handle(fakeReq('/music' + path, body ? 'POST' : 'GET', { 'content-type': 'application/json', ...headers }, body ? JSON.stringify(body) : ''), res)
  return res.json()
}
const upload = { action: 'importScript', fileName: 'test.js', content: '/** @name Test */\nlx.send("inited", {sources: {}}); // private raw text' }
try {
  assert.equal((await request(endpoint)).enabled, false)
  assert.equal((await request(endpoint, { action: 'probe', scriptId: 'old', platform: 'kw' })).error.code, 'LX_disabled')
  assert.equal((await request(endpoint, upload)).ok, false)
  assert.equal((await request(endpoint, { action: 'enable', enabled: true }, { origin: 'https://example.org', host: 'localhost' })).ok, false)
  assert.deepEqual(await readdir(dir), [])
  assert.equal((await request(endpoint, { action: 'enable', enabled: true })).enabled, true)
  assert.equal(registry.get('lxmusic'), null)
  assert.equal((await request(endpoint, { ...upload, fileName: 'test.exe' })).ok, false)
  assert.equal((await request(endpoint, { action: 'audio' })).ok, false)
  const state = await request(endpoint, upload)
  assert.deepEqual(state.platforms, ['kw', 'tx', 'wy'])
  assert.equal((await request(endpoint, { action: 'probe', scriptId: 'old', platform: 'kw' })).error.code, 'LX_disabled')
  assert.equal((await request(endpoint, { action: 'probe', scriptId: state.activeId, platform: 'kg' })).error.code, 'LX_invalid')
  assert.ok(!JSON.stringify(state).includes('private raw text'))
  assert.equal(requests.length, 0)
  const row = (await request('/online/providers')).providers.lxmusic
  assert.equal(row.platform, 'kw')
  assert.deepEqual(row.searchKinds, ['song'])
  assert.ok(row.capabilities.playback && row.capabilities.search && row.capabilities.playlistSongs && row.capabilities.explore)
  assert.ok(!row.capabilities.auth && !row.capabilities.playlistAdd)
  assert.deepEqual(row.qualityLevels, ['standard', 'high', 'lossless', 'hires'])
  const search = await request('/online/search?provider=lxmusic&q=test')
  assert.equal(search.results?.[0].id, 'kw:42', JSON.stringify(search))
  const info = '/online/stream-info?provider=lxmusic&id=kw%3A42&quality=hires'
  const playback = await request(info)
  assert.equal(playback.quality, 'lossless', JSON.stringify(playback))
  assert.equal(playback.url, undefined)
  assert.match(calls[0], /Test Song/)
  assert.match(calls[0], /"singer":"LX"/)
  // #50: only an explicit quality failure may trigger a second, different, declared level.
  const probe = (id, platform = 'kw') => request(info.replace('kw%3A42', platform + '%3A' + id))
  const beforeProbe = calls.length
  assert.equal((await probe(51)).quality, 'standard')
  assert.match(calls.at(-2), /"type":"flac"/)
  assert.match(calls.at(-1), /"type":"128k"/)
  assert.equal((await probe(51)).quality, 'standard')
  assert.equal(calls.length, beforeProbe + 2, 'share successful fallback with the player')
  assert.equal((await probe(52)).case, 'lx-quality')
  assert.equal(calls.length, beforeProbe + 4)
  assert.equal((await probe(52, 'tx')).case, 'lx-quality')
  assert.equal(calls.length, beforeProbe + 5, 'only one advertised level')
  assert.equal((await probe(52, 'kg')).case, 'lx-platform')
  assert.equal(calls.length, beforeProbe + 5, 'never call a platform missing from this script')
  for (const [id, expected] of [[53, 'lx-script'], [54, 'lx-blocked'], [55, 'lx-blocked'], [56, 'lx-address'],
    [57, 'retry-later'], [58, 'lx-timeout'], [59, 'lx-refused'], [60, 'lx-short'], [61, 'lx-non-audio'],
    [62, 'lx-upstream'], [63, 'lx-timeout'], [64, 'retry-later'], [65, 'lx-browser'],
    [66, 'lx-upstream'], [67, 'retry-later'], [68, 'lx-refused'], [69, 'lx-upstream']]) {
    const count = calls.length
    const failure = await probe(id)
    assert.equal(failure.case, expected, JSON.stringify(failure))
    assert.equal(calls.length, count + 1)
    assert.doesNotMatch(JSON.stringify(failure), /example\.org|secret|127\.0\.0\.1/)
  }
  const lyric = await request('/online/lyric?provider=lxmusic&id=kw%3A42')
  assert.match(JSON.stringify(lyric), /Hello/)
  const feed = await request('/online/explore?provider=lxmusic')
  const chart = feed.sections?.[0].items[0].collection
  assert.match(chart?.id ?? '', /^kw:c:/, JSON.stringify(feed).slice(0, 350))
  const list = await request('/online/playlist-songs?provider=lxmusic&id=' + encodeURIComponent(chart.id))
  assert.equal(list.songs?.[0]?.id, 'kw:42', JSON.stringify(list))
  assert.equal(list.name, chart.name)
  assert.equal((await request(endpoint, { action: 'setPlatform', value: 'wy' })).platform, 'wy')
  assert.deepEqual((await request('/online/providers')).providers.lxmusic.searchKinds, ['song', 'album', 'playlist'])
  const playlists = await request('/online/search?provider=lxmusic&kind=playlist&q=Test&page=2')
  assert.equal(playlists.collections?.[0]?.id, 'wy:p:42', JSON.stringify(playlists).slice(0, 350))
  assert.ok(playlists.hasMore)
  assert.match(requests.at(-1), /limit=20&offset=20/)
  const ticket = await omni.stream('lxmusic', 'kw:42', {}, 'high')
  assert.equal(typeof ticket.open, 'function')
  assert.equal((await request(endpoint, { action: 'setPlatform', value: 'tx' })).platform, 'tx')
  assert.deepEqual((await request('/online/providers')).providers.lxmusic.searchKinds, ['song'])
  const originalFetch = globalThis.fetch
  try {
    globalThis.fetch = async (url, init) => {
      assert.equal(url, 'https://u.y.qq.com/cgi-bin/musicu.fcg')
      assert.equal(init.credentials, 'omit')
      assert.equal(init.headers.cookie, undefined)
      const { param } = JSON.parse(init.body).request
      assert.equal(param.page_num, 2)
      assert.equal(param.num_per_page, 20)
      return Response.json({ code: 0, request: { code: 0, data: { body: { item_song: [{
        album: { name: 'Test Album', mid: '000MkMni19ClKG' },
        id: 77, mid: '0039MnYb0qxYhV', title: 'Test', singer: [{ name: 'LX' }], file: { media_mid: 'media-id' },
      }] } } } })
    }
    const fallback = await request('/online/search?provider=lxmusic&q=test&page=2')
    const item = fallback.results?.[0]
    assert.equal(item?.id, 'tx:0039MnYb0qxYhV', JSON.stringify(fallback))
    assert.equal(item.data.songId, '77')
    assert.equal(item.data.mediaMid, 'media-id')
    assert.match(item.coverUrl, /000MkMni19ClKG/)
  } finally { globalThis.fetch = originalFetch }
  assert.equal((await request(endpoint, { action: 'enable', enabled: false })).enabled, false)
  assert.equal((await ticket.open(ticket.url)).status, 410)
  assert.equal(registry.get('lxmusic'), null)
  await sourceModules.dispose()
  sourceModules = start()
  handle = createRoutes({ ...options, sourceModules })
  assert.equal((await request(endpoint)).enabled, false)
  assert.equal((await request(endpoint, { action: 'enable', enabled: true })).platform, 'tx')
  assert.equal((await request(info)).quality, 'lossless')
  const second = await request(endpoint, upload)
  assert.equal((await request(endpoint, { action: 'removeScript', value: second.activeId })).activeId, state.activeId)
  assert.deepEqual(await readdir(join(dir, 'lxmusic')), ['state.json'])
  assert.equal((await inspectData(dir)).categories[0].id, 'settings')
  const before = closed
  assert.equal((await request('/data/clear', { confirm: 'clear-all' })).ok, true)
  assert.ok(closed > before)
  assert.equal(registry.get('lxmusic'), null)
  assert.deepEqual((await request(endpoint)).scripts, [])
  assert.deepEqual(await readdir(dir), [])
  assert.equal(registry.get('qq'), original)
  await exerciseChecks()
  if (process.argv.includes('--browser')) {
    await sourceModules.dispose()
    await exerciseDesktop()
  }
} finally {
  await sourceModules.dispose()
  await rm(dir, { recursive: true, force: true })
}
console.log('lxmusic-source.test.mjs ok')

async function exerciseChecks() {
  let items = [], bytes = '<html>service unavailable'
  let opened = 0
  const fixture = {
    definition: { capabilities: {
      'search@1': { searchSongs: async () => ({ items }) },
      'playback.audio@1': { getAudioSource: async () => ({ url: 'private', quality: 'standard' }) },
    } },
    open: async (_, options) => {
      opened++
      assert.equal(options.headers.Range, 'bytes=0-4095')
      return new Response(new ReadableStream({
        start(c) { c.enqueue(Buffer.from(bytes.slice(0, 2))); c.enqueue(Buffer.from(bytes.slice(2))); c.close() },
      }))
    },
  }
  const check = () => inspectLxPlatform(fixture, 'kg', new AbortController().signal)
  items = [{ id: 'kw:1', title: '1KHz正弦波 0dB' }, { id: 'kg:2', title: 'other' }]
  assert.deepEqual(await check(), { stage: 'search', case: 'no-sample' })
  assert.equal(opened, 0)
  items.push({ id: 'kg:3', title: '1KHz正弦波 0dB' })
  assert.deepEqual(await check(), { stage: 'stream', case: 'lx-non-audio' })
  bytes = 'ID3\x04test data'
  assert.deepEqual(await check(), { stage: 'ready', quality: 'standard' })
}

// Real Chromium → Folia sandbox and media token → DSH /stream, no accounts or internet.
async function exerciseDesktop() {
  const previous = process.defaultApp
  const allowance = process.env.FOLIA_LXMUSIC_DEV_ALLOW
  const lookups = []
  const server = createServer((req, res) => {
    if (req.url.startsWith('/lookup/')) {
      lookups.push(req.url)
      return res.end(JSON.stringify({ url: origin + '/sample' }))
    }
    assert.equal(req.url, '/sample')
    if (req.headers.range === 'bytes=0-4095') {
      res.writeHead(206, { 'content-range': 'bytes 0-15/200000', 'content-type': 'audio/mpeg' })
      return res.end('ID3\x04' + '0'.repeat(12))
    }
    assert.equal(req.headers.range, 'bytes=1-3')
    res.writeHead(206, { 'content-range': 'bytes 1-3/5', 'content-type': 'audio/mpeg' })
    res.end('123')
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const origin = 'http://127.0.0.1:' + server.address().port
  try {
    process.defaultApp = true
    process.env.FOLIA_LXMUSIC_DEV_ALLOW = new URL(origin).host
    sourceModules = start(true)
    handle = createRoutes({ ...options, sourceModules })
    await request(endpoint, { action: 'enable', enabled: true })
    const content = `/** @name Local callback test */
      const support = { actions: ['musicUrl'], qualitys: ['128k', '320k'] }
      lx.on('request', function ({source, info}, done) {
        if (info.type === '320k') throw Error('unsupported quality')
        return this.request('${origin}/lookup/' + source + '/' + info.musicInfo.songmid, {},
          (err, res) => done(err, res?.body.url))
      })
      lx.send('inited', { sources: { kw: support, kg: support, tx: support, wy: support } })`
    const state = await request(endpoint, { ...upload, content })
    assert.deepEqual(state.platforms, ['kw', 'kg', 'tx', 'wy'])
    for (const platform of state.platforms) {
      assert.equal((await request(endpoint, { action: 'setPlatform', value: platform })).platform, platform)
      const query = '?provider=lxmusic&id=' + platform + '%3A42&quality=high'
      const info = await request('/online/stream-info' + query)
      assert.equal(info.quality, 'standard', JSON.stringify(info))
      assert.ok(!JSON.stringify(info).includes(origin))
      const res = fakeRes()
      const chunks = []
      res.write = bytes => { chunks.push(Buffer.from(bytes)); return true }
      await handle(fakeReq('/music/online/stream' + query, 'GET', { range: 'bytes=1-3' }), res)
      assert.equal(res.status, 206)
      assert.equal(res.headers['content-range'], 'bytes 1-3/5')
      assert.equal(res.headers['x-music-quality'], 'standard')
      assert.equal(Buffer.concat(chunks).toString(), '123')
    }
    assert.deepEqual(lookups, state.platforms.map(platform => '/lookup/' + platform + '/42'))
    const check = { action: 'probe', platform: 'kw', scriptId: state.activeId }
    const before = await request(endpoint)
    const originalSource = registry.get('lxmusic')
    const result = await request(endpoint, check)
    assert.equal(result.result?.stage, 'ready', JSON.stringify(result))
    assert.equal(result.result.quality, 'standard')
    assert.ok(result.result.elapsedMs > 0)
    assert.ok(!JSON.stringify(result).includes(origin))
    assert.equal(lookups.at(-1), '/lookup/kw/41')
    assert.deepEqual(await request(endpoint), before)
    assert.equal(registry.get('lxmusic'), originalSource)
    const controller = sourceModules.get('lxmusic')
    let started
    const entered = new Promise(resolve => { started = resolve })
    const pending = controller.withProbe(state.activeId, 'kw', new AbortController().signal, () => {
      started()
      return new Promise(() => {})
    })
    await entered
    assert.equal((await request(endpoint, check)).error.code, 'LX_busy')
    const cancelled = assert.rejects(pending, { reason: 'disabled' })
    await request(endpoint, { action: 'enable', enabled: false })
    await cancelled
  } finally {
    if (previous === undefined) delete process.defaultApp
    else process.defaultApp = previous
    if (allowance === undefined) delete process.env.FOLIA_LXMUSIC_DEV_ALLOW
    else process.env.FOLIA_LXMUSIC_DEV_ALLOW = allowance
    server.close()
  }
}

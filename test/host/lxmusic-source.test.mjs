import assert from 'node:assert/strict'
import { mkdtemp, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createRoutes } from '../../src/host/http/routes.js'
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
  if (url.startsWith('https://c.y.qq.com/')) return new Response('', { status: 500 })
  if (url.startsWith('https://kbangserver.kuwo.cn/')) {
    return Response.json({ num: 1, musiclist: [{ MUSICRID: 'MUSIC_42', SONGNAME: 'Test Song', ARTIST: 'LX' }] })
  }
  if (url.includes('type=1000')) {
    return Response.json({ result: { playlists: Array.from({ length: 20 }, (_, i) => ({ id: i + 42, name: 'List ' + i })) } })
  }
  return Response.json({ TOTAL: '1', abslist: [{ MUSICRID: 'MUSIC_42', SONGNAME: 'Test Song', ARTIST: 'LX', ALBUM: 'DSH' }] })
}
function start() {
  return activateSourceModules({
    dir, registry,
    modules: {
      lxmusic: () => ({
        ...sourceModule,
        activate: ctx => sourceModule.activate({ ...ctx, windows, fetchCatalog }),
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
  assert.equal((await request(endpoint, upload)).ok, false)
  assert.equal((await request(endpoint, { action: 'enable', enabled: true }, { origin: 'https://example.org', host: 'localhost' })).ok, false)
  assert.deepEqual(await readdir(dir), [])
  assert.equal((await request(endpoint, { action: 'enable', enabled: true })).enabled, true)
  assert.equal(registry.get('lxmusic'), null)
  assert.equal((await request(endpoint, { ...upload, fileName: 'test.exe' })).ok, false)
  assert.equal((await request(endpoint, { action: 'audio' })).ok, false)
  const state = await request(endpoint, upload)
  assert.deepEqual(state.platforms, ['kw', 'tx', 'wy'])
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
} finally {
  await sourceModules.dispose()
  await rm(dir, { recursive: true, force: true })
}
console.log('lxmusic-source.test.mjs ok')

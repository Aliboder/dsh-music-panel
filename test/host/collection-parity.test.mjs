import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { createFoliaSource } from '../../src/host/providers/sources/folia-bridge/bridge.js'
import { omni } from '../../src/host/providers/sources/index.js'
import { handleLibraryRoutes } from '../../src/host/http/routes/online/library.js'
import { fakeRes } from '../helpers.mjs'
import { albums } from '../../src/host/providers/navidrome/api.js'

const read = path => readFileSync(new URL('../../src/client/' + path, import.meta.url), 'utf8')
const tools = runInNewContext(read('components/library/tools.bundle.js') + '\ncreateLibraryTools()', { setTimeout })
const total = 241
let account = '123'
const lyrics = []
const source = createFoliaSource({ sourceId: 'netease', definition: { capabilities: {
  'catalog@1': { getCloudTracks: async (size, offset) => ({
    items: Array.from({ length: Math.min(total - offset, size) }, (_, i) =>
      ({ id: String(offset + i), variant: 'cloud', title: 'Demo', artists: [] })),
    total, nextOffset: offset + size, hasMore: offset + size < total,
  }) },
  'lyrics@1': { getLyrics: async (song, ctx) => { lyrics.push([song.variant, ctx?.userId]); return null } },
} } })
source.profile = async () => ({ accountId: account })
omni.cloudSongs = (provider, ...args) => source.cloudSongs(...args)
async function page(offset) {
  const res = fakeRes()
  await handleLibraryRoutes({ isOnlineSource: () => true }, {}, res, {
    pathname: '/online/cloud', method: 'GET', params: new URLSearchParams({ provider: 'netease', offset }),
  })
  return res.json()
}
const first = await page(0)
assert.equal(first.songs.length, 100)
assert.equal(first.hasMore, true)
assert.equal(first.total, total)
assert.equal((await page(200)).hasMore, false)
const track = first.songs[1]
await source.lyric(track.id, track)
assert.deepEqual(lyrics, [['cloud', '123'], [undefined, undefined]])
account = '456'
await source.lyric(track.id, track)
assert.equal(lyrics.length, 3)
assert.equal(lyrics[2][1], undefined)

const calls = []
let fail = true
const sync = (items, offset) => tools.syncRemainingCollectionPages({
  initialItems: items, startOffset: offset, wait: async () => {}, retryDelaysMs: [0],
  onPage() {}, getKey: item => item.id, isCancelled: () => false,
  fetchPage: async from => {
    calls.push(from)
    if (fail && from === 100) throw Error('timeout')
    const result = await page(from)
    return { ...result, items: result.songs }
  },
})
const partial = await sync([], 0)
assert.equal(partial.offset, 100)
fail = false
assert.equal((await sync(partial.items, partial.offset)).items.length, 241)
assert.deepEqual(calls, [0, 100, 100, 100, 200])

const server = Array.from({ length: 1201 }, (_, id) => ({ id: String(id + 1), name: 'Album' + id }))
const offsets = []
globalThis.fetch = async url => {
  const params = new URL(String(url)).searchParams
  const start = Number(params.get('offset'))
  offsets.push(start)
  return Response.json({ 'subsonic-response': { status: 'ok', version: '1.16.1',
    albumList2: { album: server.slice(start, start + Number(params.get('size'))) } } })
}
const options = { server: 'https://example.test', username: 'tester', salt: 's', token: 't' }
const all = await tools.loadAllNavidromeAlbums({ getAlbumList2: (config, type, size, offset) =>
  albums(config, size, offset, type) }, options)
assert.equal(all.length, 1201)
assert.deepEqual(offsets, [0, 500, 1000])
console.log('cloud, pagination, lyrics and Navidrome OK')

const profile = { accountId: 'u', avatarUrl: 'avatar' }
const call = async (pathname, id) => {
  const res = fakeRes()
  await handleLibraryRoutes({ isOnlineSource: () => true, profileState: async () => profile }, {}, res,
    { pathname: '/online/' + pathname, method: 'GET', params: new URLSearchParams({ provider: 'netease', id }) })
  return res.json()
}
omni.myPlaylists = async () => []
omni.capabilities = () => ({ listeningRank: true })
let reads = 0
omni.listeningRank = async () => { reads++; return [{ id: '1', provider: 'netease', listenCount: 13 }] }
const cards = (await call('my-playlists', '')).playlists
assert.equal(reads, 0)
assert.equal(cards[0].addable, false)
const rank = await call('playlist-songs', cards[0].id)
assert.equal(rank.cover, 'avatar')
assert.equal(reads, 1)
const shape = runInNewContext(read('services/api/online-shape.js') + '\nonlineTrackOf', { onlineStreamUrl: () => '' })
assert.equal(shape(rank.songs[0]).listenCount, 13)
assert.equal(shape({ provider: 'netease', id: 1 }).listenCount, undefined)
profile.accountId = 'v'
assert.equal((await call('playlist-songs', cards[0].id)).songs, undefined)
assert.equal(reads, 1)
omni.songReplacement = async () => ({ song: { id: '2', provider: 'netease' } })
assert.equal((await call('replacement', '1')).replacement.song.id, '2')
assert.equal((await call('replacement', '2')).replacement, null)
omni.songReplacement = async () => ({ song: { id: '2', resourceState: false } })
assert.equal((await call('replacement', '1')).replacement, null)
console.log('listening ranks and replacement OK')

const { starredSongs } = await import('../../src/host/providers/navidrome/api.js')
const types = []
globalThis.fetch = async url => {
  const parsed = new URL(String(url))
  const album = parsed.pathname.includes('getAlbumList2')
  types.push(album ? parsed.searchParams.get('type') : 'starred')
  return Response.json({ 'subsonic-response': { status: 'ok', version: '1.16.1',
    albumList2: { album: [] }, starred2: { song: [{ id: '9', title: 'Demo', coverArt: 'img' }] } } })
}
for (const type of ['recent', 'newest']) await albums(options, 500, 0, type)
assert.equal((await starredSongs(options))[0].id, '9')
assert.deepEqual(types, ['recent', 'newest', 'starred'])

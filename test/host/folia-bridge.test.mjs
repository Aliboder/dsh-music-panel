/**
 * folia-bridge 的映射契约：上游音源定义 → 本插件的 source 对象。
 *
 * 四平台（网易云 / QQ / 酷狗 / 波点 / 汽水）共用一个映射层，重放的原测试意图都在这里：
 *   - 取流带着上游的 preview 标记（不把试听当整首缓存）
 *   - 排行行把上游 row.listenCount 带出来，行本身可进队列（provider / 时长 / 封面）
 *   - 搜索、歌手页与歌单页按 Folia 的页形状前进（hasMore / nextOffset / total）
 *   - 专辑详情 + 曲目合成同一个返回（同一次上游读取）
 *   - reports@1 的 canReport 先挡一刀，report 才真正上报
 *   - 逐字歌词的时间轴转成秒，行级歌词保留
 *
 * 定义是手写的替身：不加载 bundle、不连网。
 */

import assert from 'node:assert/strict'
import { createFoliaSource } from '../../src/host/providers/sources/folia-bridge/bridge.js'
import { createOmni } from '../../src/host/providers/sources/omni.js'
import { playlistRowOf } from '../../src/host/providers/sources/folia-bridge/dto.js'

const texts = { resolveText: (value) => String(value ?? '') }
const song = (id, extra = {}) => ({
  id,
  title: 'Song ' + id,
  artists: [{ id: 'ar-1', name: 'Artist' }],
  album: { id: 'al-1', name: 'Album', coverUrl: 'https://cover/' + id },
  durationMs: 200000,
  data: { hash: id },
  ...extra,
})

const calls = []
let reported = null
let canReport = true

const definition = {
  capabilities: {
    'songs@1': {
      getAvailability(row) {
        return row.data.hash === 's100'
          ? { state: 'unavailable', reason: 'taken-down', label: 'removed' }
          : { state: 'unknown', reason: 'restricted' }
      },
    },
    'search@1': {
      async searchSongs(query, limit, offset) {
        calls.push(['searchSongs', query, limit, offset])
        const items = [song('s' + offset), song('s' + (offset + 1))]
        return { items, total: 250, hasMore: offset + items.length < 250, nextOffset: offset + items.length }
      },
      async searchAlbums(query, limit, offset) {
        return { items: [{ id: 'al-1', name: 'Album', coverUrl: 'https://c', artists: [{ name: 'Artist' }], trackCount: 2 }], total: 1, hasMore: false, nextOffset: 1 }
      },
      async searchPlaylists(query, limit, offset) {
        return { items: [{ id: 'pl-1', name: 'List', coverUrl: 'https://p', trackCount: 9 }], total: 1, hasMore: false, nextOffset: 1 }
      },
    },
    'playback.audio@1': {
      async getAudioSource(target, quality) {
        return { url: 'https://cdn.example/' + quality + '.flac', quality, preview: true }
      },
    },
    'lyrics@1': {
      async getChorusRanges(songId) {
        return [[1000, 2000]]
      },
      async getLyrics(target) {
        // 上游契约：{ format, text }。KRC：`[行起点, 行时长]`，字是 `<相对行首的偏移, 时长, ?>`。
        return {
          main: { format: 'krc', text: '[1000,1500]<0,500,0>a<500,1000,0>b' },
          wordByWord: { format: 'krc', text: '[1000,1500]<0,500,0>a<500,1000,0>b' },
        }
      },
    },
    // 桥只在问过登录态之后才知道「自己」是谁；上游按 selfParam 自动填，这里给替身一个账号。
    'auth@1': {
      async getLoginStatus() {
        return { id: 'self-123', nickname: 'Me', avatarUrl: 'https://a/me' }
      },
    },
    'reports@1': {
      canReport: () => canReport,
      async report(target, report) { reported = { target, report } },
    },
    'catalog@1': {
      async getArtistSongs(artistId, limit, offset) {
        calls.push(['getArtistSongs', artistId, limit, offset])
        const count = Math.max(0, Math.min(limit, 250 - offset))
        const items = Array.from({ length: count }, (_, index) => song('a' + (offset + index)))
        return { items, total: 250, hasMore: offset + items.length < 250, nextOffset: offset + items.length }
      },
      async getArtistDetail(id) {
        return { id, name: 'Artist', coverUrl: 'https://a', description: 'bio' }
      },
      async getArtistAlbums(id, limit, offset) {
        return { items: [{ id: 'al-2', name: 'Album 2', coverUrl: 'https://a2', artists: [{ name: 'Artist' }], trackCount: 3 }], hasMore: false }
      },
      async getAlbumDetail(id) {
        return { id, name: 'Album', coverUrl: 'https://cover', artists: [{ name: 'Artist' }], trackCount: 1 }
      },
      async getAlbumTracks(id, limit, offset) {
        return { items: [song('t1')], hasMore: false, total: 1, nextOffset: 1 }
      },
      async getPlaylistDetail(id) {
        calls.push(['getPlaylistDetail', id])
        return { id, name: 'List', coverUrl: 'https://cover/pl', trackCount: 30, description: 'A\nB' }
      },
      async getPlaylistTracks(id, limit, offset) {
        const items = Array.from({ length: Math.min(limit, 30 - offset) }, (_, index) => song('p' + (offset + index)))
        return { items, total: 30, hasMore: offset + items.length < 30, nextOffset: offset + items.length }
      },
      async getListeningRankTracks(range, limit, offset, collection) {
        // 上游按 collection.creator.id 认「这是谁的排行」。
        calls.push(['getListeningRankTracks', range, collection?.creator?.id])
        return {
          items: [song('r1', { row: { listenCount: 42 }, coverUrl: 'https://cover/rank' })],
          hasMore: false,
        }
      },
    },
  },
}

const source = createFoliaSource({ definition, sourceId: 'netease', texts, qualityLevels: ['standard'] })

// ── 取流：上游标了 preview 就必须带出去（试听不是整首） ─────────────────────
{
  const stream = await source.stream('s1', {}, 'lossless')
  assert.equal(stream.url, 'https://cdn.example/lossless.flac')
  assert.equal(stream.preview, true, 'the source marks a preview clip')
}

// ── 排行：row.listenCount 带出来，行可进队列 ───────────────────────────────
{
  calls.length = 0
  const [row] = await source.listeningRank('week')
  // 冷启动时桥里还没有账号 id：先问登录态，再带着 creator.id 去读排行。
  assert.deepEqual(calls[0], ['getListeningRankTracks', 'week', 'self-123'])
  assert.equal(row.provider, 'netease')
  assert.equal(row.id, 'r1')
  assert.equal(row.durationSec, 200)
  assert.equal(row.listenCount, 42)
  assert.match(String(row.coverUrl), /rank/)
}

// ── 搜索分页：按第几页换 offset，hasMore 原样 ──────────────────────────────
{
  calls.length = 0
  const page = await source.searchPage('q', {}, 2)
  assert.deepEqual(calls[0], ['searchSongs', 'q', 100, 100])
  assert.equal(page.page, 2)
  assert.equal(page.total, 250)
  assert.equal(page.hasMore, true)
  assert.deepEqual(page.results.map((row) => row.id), ['s100', 's101'])
  assert.equal(page.results[0].resourceState, false)
  assert.equal(page.results[0].unavailableLabel, 'removed')
  assert.equal(page.results[0].unavailableReason, 'taken-down')
  assert.equal(page.results[1].resourceState, null)
}

// ── 歌手页：一页一页读到尾，游标按上游给的行数前进 ────────────────────────
{
  calls.length = 0
  const first = await source.artistSongs('Artist', { artistId: 'ar-9', page: { limit: 10, offset: 0 } })
  assert.deepEqual(calls.splice(0), [['getArtistSongs', 'ar-9', 10, 0]])
  assert.equal(first.songs.length, 10)
  assert.equal(first.hasMore, true)
  assert.equal(first.nextOffset, 10)
  const answered = await source.artistSongs('Artist', { artistId: 'ar-9' })
  assert.equal(answered.songs.length, 250)
  assert.equal(answered.hasMore, false)
  assert.equal(answered.nextOffset, 250)
  assert.deepEqual(calls, [
    ['getArtistSongs', 'ar-9', 100, 0],
    ['getArtistSongs', 'ar-9', 100, 100],
    ['getArtistSongs', 'ar-9', 100, 200],
  ])
}

// ── 专辑：详情与曲目同一次读取合成一个返回 ────────────────────────────────
{
  const album = await source.albumSongs('al-1', {}, {})
  assert.equal(album.id, 'al-1')
  assert.equal(album.name, 'Album')
  assert.equal(album.cover, 'https://cover')
  assert.equal(album.songs[0].id, 't1')
}

// ── 歌单页：Folia 的页形状，nextOffset 由上游这一页吃掉的行决定 ────────────
{
  await source.searchPlaylists('List', {}, 1)
  calls.length = 0
  const head = await source.playlistSongsPage('pl-1', {}, { limit: 10, offset: 0 })
  assert.equal(head.name, 'List')
  assert.equal(head.description, 'A\nB')
  assert.equal(head.trackCount, 30)
  assert.equal(head.songs.length, 10)
  assert.equal(head.hasMore, true)
  assert.equal(head.nextOffset, 10)
  const next = await source.playlistSongsPage('pl-1', {}, { limit: 10, offset: head.nextOffset })
  assert.equal(next.songs[0].id, 'p10')
  assert.deepEqual(calls.filter(row => row[0] === 'getPlaylistDetail'), [['getPlaylistDetail', 'pl-1']])
}

// ── 播放上报：canReport 先挡（云盘/非数字 id），挡下就不上报 ──────────────
{
  canReport = false
  assert.equal(await source.reportPlayback({ id: 'cloud-track' }, { playedSeconds: 40 }), false)
  assert.equal(reported, null, 'a refused report never reaches upstream')
  canReport = true
  assert.equal(await source.reportPlayback({ id: 'r-ok', title: 'T' }, { playedSeconds: 35 }), true)
  assert.equal(reported.report.playedSeconds, 35)
}

// ── 歌词：逐字时间轴转秒，副歌窗口保留 ────────────────────────────────────
{
  const lyric = await source.lyric('s1')
  assert.equal(lyric.wordLevel, true)
  assert.equal(lyric.lines[0].text, 'ab')
  assert.equal(lyric.lines[0].words[0].t, 1)
  assert.equal(lyric.lines[0].words[0].end, 1.5)
  assert.deepEqual(await source.chorus('s1'), [[1000, 2000]])
}

{
  const provider = createFoliaSource({
    definition: { capabilities: { 'library@1': {
      async getLikedSongIds() { return { ids: ['1'], whole: false } },
      async getLikedSongCount() { return 45 },
      async areSongsLiked(ids) { return Object.fromEntries(ids.map(id => [id, id === '2'])) },
    } } }, sourceId: 'qq', texts,
  })
  const omni = createOmni({ get: () => provider })
  assert.deepEqual(await omni.likedSnapshot('qq', {}), {
    ids: ['online:qq:1'], whole: false, canCheck: true, canCount: true,
  })
  assert.deepEqual(await omni.likedIds('qq', {}), ['online:qq:1'])
  assert.equal(await omni.likedCount('qq', {}), 45)
  assert.deepEqual(await omni.areSongsLiked('qq', ['1', '2'], {}), { 1: false, 2: true })
  assert.equal(await omni.liked('qq', '2', {}), true)
  const stars = createOmni({ get: () => ({ likedIds: async () => ['online:navidrome:s'] }) })
  assert.deepEqual(await stars.likedSnapshot('navidrome', {}), {
    ids: ['online:navidrome:s'], whole: true, canCheck: false, canCount: false,
  })
  assert.equal(playlistRowOf({ id: 1, name: '我喜欢的摇滚' }, 'netease', texts).isLike, false)
  assert.equal(playlistRowOf({ id: 2, name: 'Favorites', isLiked: true }, 'netease', texts).isLike, true)
}
console.log('folia-bridge.test ok')

// ── 没登录时读个人数据：报 auth-required，不是「Invalid id: undefined」 ──────────
{
  const anonymous = createFoliaSource({
    definition: {
      capabilities: {
        // 有登录能力、但读登录态说没人登录：这才该抛 auth-required。
        'auth@1': { async getLoginStatus() { return null } },
        'catalog@1': {
          async getListeningRankTracks() {
            throw new Error('上游不该被调用：没有账号 id 之前就该拦住')
          },
        },
        'library@1': {
          async getLikedSongIds() {
            throw new Error('上游不该被调用：没有账号 id 之前就该拦住')
          },
        },
      },
    },
    sourceId: 'netease',
    texts,
    qualityLevels: ['standard'],
  })
  for (const [what, run] of [
    ['likedIds', () => anonymous.likedIds()],
    ['listeningRank', () => anonymous.listeningRank('all')],
  ]) {
    let caught = null
    try { await run() } catch (error) { caught = error }
    assert.ok(caught !== null, what + ' 应该抛错')
    assert.equal(caught.code, 'auth-required', what + ' 的 code 是 auth-required')
  }
}

// ── 登录失效：auth@1 声明了 signInRanOut 才挂，没有就不挂（波点） ──────────────
{
  let called = 0
  const owned = createFoliaSource({
    definition: {
      capabilities: {
        'auth@1': {
          async getLoginStatus() { return null },
          async signInRanOut() { called += 1 },
        },
      },
    },
    sourceId: 'netease',
    texts,
    qualityLevels: ['standard'],
  })
  assert.equal(typeof owned.signInRanOut, 'function')
  await owned.signInRanOut()
  assert.equal(called, 1, '交给上游自己那份清理')

  const plain = createFoliaSource({
    definition: { capabilities: { 'auth@1': { async getLoginStatus() { return null } } } },
    sourceId: 'bodian',
    texts,
    qualityLevels: ['standard'],
  })
  assert.equal(plain.signInRanOut, undefined, '没有这一步的平台就不挂')
}

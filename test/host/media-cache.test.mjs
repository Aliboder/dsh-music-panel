/**
 * The media cache store: layout, migration, per-song entries, covers, LRU pruning and
 * the categorised stats/clear the storage page reads.
 */

import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, readdir, rename, symlink, writeFile } from 'node:fs/promises'
import { PassThrough } from 'node:stream'
import { handleCoversRoutes } from '../../src/host/http/routes/online/covers.js'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createMediaCache, MIN_CACHEABLE_AUDIO_BYTES } from '../../src/host/stores/media-cache.js'

const audioBytes = (size) => Buffer.alloc(size, 7)
const PROVIDER = 'netease'
const ID = '1473228889'

const dataDir = await mkdtemp(join(tmpdir(), 'dsh-music-media-cache-'))

// The old layout this store replaces: written while streaming, with URL-keyed covers and
// lyric bodies. It must disappear on the first ensure() and never come back.
await mkdir(join(dataDir, 'cache', 'online', PROVIDER), { recursive: true })
await writeFile(join(dataDir, 'cache', 'online', PROVIDER, ID + '.mp3'), audioBytes(2048))

const cache = createMediaCache({ dir: join(dataDir, 'cache') })
await cache.ensure()

assert.equal(
  await readdir(join(dataDir, 'cache', 'online')).then(() => true, () => false),
  false,
  'the legacy cache directory is removed',
)
const version = JSON.parse(await readFile(join(dataDir, 'cache', 'version.json'), 'utf8'))
assert.equal(version.v, 2)

// ── audio entries ──────────────────────────────────────────────────────────

assert.equal(await cache.lookup(PROVIDER, ID), null, 'nothing is cached yet')

const stored = await cache.store({
  provider: PROVIDER,
  id: ID,
  quality: 'high',
  mime: 'audio/mpeg',
  buffer: audioBytes(MIN_CACHEABLE_AUDIO_BYTES + 4096),
  durationSec: 299,
  replayGain: { trackGain: -7.5, trackPeak: 0.9, ignored: 'x' },
})
assert.ok(stored && stored.file.endsWith('.mp3'))

const hit = await cache.lookup(PROVIDER, ID)
assert.ok(hit, 'the stored song is found')
assert.equal(hit.quality, 'high')
assert.equal(hit.durationSec, 299)
assert.equal(hit.mime, 'audio/mpeg')
assert.deepEqual(hit.replayGain, { trackGain: -7.5, trackPeak: 0.9 }, 'cache keeps only numeric gain fields')
assert.ok(hit.size >= MIN_CACHEABLE_AUDIO_BYTES)

// A file below the floor is not stored at all.
assert.equal(
  await cache.store({
    provider: PROVIDER,
    id: 'tiny',
    quality: 'high',
    mime: 'audio/mpeg',
    buffer: audioBytes(100),
  }),
  null,
)

// Unusable ids never reach the disk.
assert.equal(await cache.store({ provider: '', id: ID, quality: 'high', mime: 'audio/mpeg', buffer: audioBytes(20000) }), null)
assert.equal(await cache.lookup('', ID), null)

// ── LRU: touch then prune ──────────────────────────────────────────────────

const other = await cache.store({
  provider: 'qq',
  id: 'song-2',
  quality: 'standard',
  mime: 'audio/flac',
  buffer: audioBytes(MIN_CACHEABLE_AUDIO_BYTES + 2048),
})
assert.ok(other)

const before = await cache.lookup(PROVIDER, ID)
await new Promise((resolve) => setTimeout(resolve, 15))
await cache.touch(PROVIDER, ID)
const after = await cache.lookup(PROVIDER, ID)
assert.ok(after.usedAt >= before.usedAt, 'touching makes it the most recently played')

let stats = await cache.stats()
assert.equal(stats.songs, 2)
assert.equal(stats.categories.audio.files, 2)
assert.equal(stats.files, stats.categories.audio.files + stats.categories.cover.files)

// Limit 0 means no ceiling: nothing is thrown away.
assert.equal(await cache.prune(0), 0)

// A ceiling smaller than one song prunes from the least recently played.
const pruned = await cache.prune(audioBytes(MIN_CACHEABLE_AUDIO_BYTES + 4096).length + 1024)
assert.ok(pruned >= 1, 'pruning removes at least the oldest entry')
const survivors = await cache.entries()
assert.equal(survivors.length, 1)
assert.equal(survivors[0].id, ID, 'the song played most recently survives')

// ── covers ─────────────────────────────────────────────────────────────────

assert.equal(await cache.hasCover(PROVIDER, ID), false)
await cache.writeCover({ provider: PROVIDER, id: ID, mime: 'image/png', ext: 'png', buffer: audioBytes(4096) })
const cover = await cache.coverFile(PROVIDER, ID)
assert.ok(cover && cover.mime === 'image/png')
assert.ok(await cache.hasCover(PROVIDER, ID))

// 旧统计只知道歌曲 ID。先读既有缓存，未绑定账号的历史不能用新账号请求歌曲详情。
{
  const reads = []
  const downloads = []
  const ctx = {
    mediaCache: cache, storageId: (_, id) => id, isOnlineSource: () => true,
    async readSongDetail(provider, id) {
      reads.push(id)
      if (id === 'offline') throw new Error('offline')
      return { provider, id: id === 'wrong' ? 'another' : id,
        coverUrl: id === 'bad' ? 'http://localhost/file' : 'https://p1.music.126.net/example.jpg' }
    },
  }
  async function load(id, lookup = 'song', provider = PROVIDER) {
    const res = new PassThrough()
    res.writeHead = status => { res.status = status }
    await handleCoversRoutes(ctx, {}, res, {
      pathname: '/online/cover', method: 'GET', params: new URLSearchParams({ provider, id, lookup }),
    })
    const chunks = []
    for await (const chunk of res) chunks.push(chunk)
    return { status: res.status, body: Buffer.concat(chunks) }
  }
  const previous = globalThis.fetch
  globalThis.fetch = async url => {
    downloads.push(url)
    return new Response('cover', { headers: { 'content-type': 'image/jpeg' } })
  }
  try {
    assert.deepEqual((await load(ID, 'cache')).body, audioBytes(4096))
    assert.equal((await load('missing', 'cache')).status, 404)
    for (const provider of ['navidrome', 'fnmusic']) assert.equal((await load('private', 'song', provider)).status, 404)
    assert.deepEqual(reads, [])
    assert.equal((await load('offline')).status, 404)
    assert.equal((await load('wrong')).status, 404)
    assert.equal((await load('bad')).status, 400)
    assert.deepEqual(downloads, [])
    assert.equal((await load('123')).body.toString(), 'cover')
    assert.equal((await load('123')).body.toString(), 'cover')
    assert.deepEqual(reads, ['offline', 'wrong', 'bad', '123'])
    assert.deepEqual(downloads, ['https://p1.music.126.net/example.jpg'])
  } finally {
    globalThis.fetch = previous
  }
}

// Covers without audio are covered by the same ceiling: a cover-only entry is pruned
// by age instead of growing the cache without limit.
await cache.writeCover({ provider: 'qq', id: 'cover-only', mime: 'image/jpeg', ext: 'jpg', buffer: audioBytes(8192) })
assert.ok(await cache.hasCover('qq', 'cover-only'))
await cache.prune(1024)
assert.equal(await cache.hasCover('qq', 'cover-only'), false, 'the cover-only entry is pruned')
// The tight ceiling also took the audio entry and its cover; put one back for the stats
// assertions below.
await cache.writeCover({ provider: PROVIDER, id: ID, mime: 'image/png', ext: 'png', buffer: audioBytes(4096) })

stats = await cache.stats()
assert.equal(stats.categories.cover.files, 1)
assert.ok(stats.bytes > stats.categories.audio.bytes, 'cover bytes are counted in the total')

// ── stats and clears ───────────────────────────────────────────────────────

const removedAudio = await cache.clear('audio')
assert.ok(removedAudio > 0)
assert.equal((await cache.stats()).categories.audio.files, 0)
assert.ok(await cache.hasCover(PROVIDER, ID), 'clearing audio leaves the cover category alone')

// A cleared store can still be used.
await cache.store({ provider: PROVIDER, id: ID, quality: 'high', mime: 'audio/mpeg', buffer: audioBytes(MIN_CACHEABLE_AUDIO_BYTES + 4096) })
assert.ok(await cache.lookup(PROVIDER, ID))

const removedAll = await cache.clear('all')
assert.ok(removedAll > 0)
stats = await cache.stats()
assert.equal(stats.songs, 0)
assert.equal(stats.bytes, 0)

// Removing one song's entry takes its cover with it.
await cache.store({ provider: PROVIDER, id: ID, quality: 'high', mime: 'audio/mpeg', buffer: audioBytes(MIN_CACHEABLE_AUDIO_BYTES + 4096) })
await cache.writeCover({ provider: PROVIDER, id: ID, mime: 'image/jpeg', ext: 'jpg', buffer: audioBytes(2048) })
const removedOne = await cache.remove(PROVIDER, ID)
assert.ok(removedOne >= 2)
assert.equal(await cache.lookup(PROVIDER, ID), null)
assert.equal(await cache.hasCover(PROVIDER, ID), false)

// A meta that is not ours (another version) is ignored, not trusted.
const metaDir = join(dataDir, 'cache', 'audio', PROVIDER)
await mkdir(metaDir, { recursive: true })
await writeFile(join(metaDir, 'stale.json'), JSON.stringify({ v: 99, id: 'stale' }))
assert.equal(await cache.lookup(PROVIDER, 'stale'), null)

// 同一首歌的两次下载可能同时完成，文件与元数据必须来自最后一次写入。
{
  const local = createMediaCache({ dir: join(dataDir, 'parallel-cache') })
  await local.ensure()
  const entries = Array.from({ length: 8 }, (_, index) => ({
    provider: PROVIDER, id: 'same-track', mime: 'audio/mpeg', quality: index % 2 ? 'high' : 'standard',
    buffer: Buffer.alloc(MIN_CACHEABLE_AUDIO_BYTES + index, index),
  }))
  await Promise.all(entries.map(item => local.store(item)))
  const latest = await local.lookup(PROVIDER, 'same-track')
  assert.equal(latest.quality, 'high')
  assert.deepEqual(await readFile(latest.file), entries.at(-1).buffer)
  await Promise.all(entries.map(item => local.writeCover({ ...item, mime: 'image/jpeg' })))
  const cover = await local.coverFile(PROVIDER, 'same-track')
  assert.deepEqual(await readFile(cover.file), entries.at(-1).buffer)
  await Promise.all([local.store(entries[0]), local.clear('all')])
  assert.equal((await local.stats()).files, 0)
}

// 自选路径是用户的目录。即便文件名和旧缓存完全相同，插件也无权接管这些文件。
{
  const chosen = await mkdtemp(join(tmpdir(), 'dsh-music-custom-parent-'))
  const local = createMediaCache({ dir: join(dataDir, 'private-cache') })
  for (const folder of ['online', 'audio', 'cover']) {
    await mkdir(join(chosen, folder, PROVIDER), { recursive: true })
    await writeFile(join(chosen, folder, PROVIDER, ID + (folder === 'cover' ? '.jpg' : '.mp3')), 'personal')
  }
  await writeFile(join(chosen, 'version.json'), '{"notes":"personal"}')
  local.setDir(chosen)
  await local.ensure()
  assert.equal(await readFile(join(chosen, 'online', PROVIDER, ID + '.mp3'), 'utf8'), 'personal')
  assert.equal(await readFile(join(chosen, 'version.json'), 'utf8'), '{"notes":"personal"}')
  await local.store({ provider: PROVIDER, id: ID, mime: 'audio/mpeg', buffer: audioBytes(MIN_CACHEABLE_AUDIO_BYTES) })
  await local.writeCover({ provider: PROVIDER, id: ID, mime: 'image/jpeg', buffer: audioBytes(2048) })
  assert.ok(await local.lookup(PROVIDER, ID))
  assert.ok(await local.hasCover(PROVIDER, ID))
  assert.equal((await local.stats()).files, 2)
  await local.clear('audio')
  assert.equal(await local.lookup(PROVIDER, ID), null)
  assert.ok(await local.hasCover(PROVIDER, ID))
  await local.clear('all')
  assert.equal((await local.stats()).files, 0)
  assert.equal(await readFile(join(chosen, 'audio', PROVIDER, ID + '.mp3'), 'utf8'), 'personal')
  assert.equal(await readFile(join(chosen, 'cover', PROVIDER, ID + '.jpg'), 'utf8'), 'personal')
  const folder = local.dir()
  assert.equal(folder, join(chosen, 'dsh-music-panel-cache'))
  await rename(folder, join(chosen, 'previous'))
  await mkdir(join(folder, 'audio'), { recursive: true })
  await writeFile(join(folder, 'audio', 'personal.txt'), 'untouched')
  await assert.rejects(local.clear('all'), { code: 'CACHE_DIR_CONFLICT' })
  await assert.rejects(local.store({ provider: PROVIDER, id: ID, buffer: audioBytes(MIN_CACHEABLE_AUDIO_BYTES) }),
    { code: 'CACHE_DIR_CONFLICT' })
  assert.equal(await readFile(join(folder, 'audio', 'personal.txt'), 'utf8'), 'untouched')
}

{
  const chosen = await mkdtemp(join(tmpdir(), 'dsh-cache-link-'))
  const outside = join(chosen, 'unrelated')
  await mkdir(outside)
  await writeFile(join(outside, 'original.txt'), 'keep')
  await symlink(outside, join(chosen, 'dsh-music-panel-cache'), process.platform === 'win32' ? 'junction' : 'dir')
  const local = createMediaCache({ dir: join(dataDir, 'cache') })
  local.setDir(chosen)
  await assert.rejects(local.ensure(), { code: 'CACHE_DIR_CONFLICT' })
  await assert.rejects(local.clear('all'), { code: 'CACHE_DIR_CONFLICT' })
  assert.deepEqual(await readdir(outside), ['original.txt'])
}

console.log('media-cache.test.mjs ok')

for (const [n, id] of ['a:b', 'a.b', 'ab', 'a/b', '云盘', 'a'.repeat(300)].entries()) {
  const buffer = audioBytes(MIN_CACHEABLE_AUDIO_BYTES + 1 + n)
  await cache.store({ provider: PROVIDER, id, buffer, mime: 'audio/mpeg' })
  await cache.writeCover({ provider: PROVIDER, id, ext: 'png', buffer })
}
for (const [n, id] of ['a:b', 'a.b', 'ab', 'a/b', '云盘', 'a'.repeat(300)].entries()) {
  const entry = await cache.lookup(PROVIDER, id)
  assert.equal(entry.id, id)
  assert.equal(entry.size, MIN_CACHEABLE_AUDIO_BYTES + 1 + n)
  assert.equal((await cache.coverFile(PROVIDER, id)).size, entry.size)
  await cache.remove(PROVIDER, id)
  assert.equal(await cache.lookup(PROVIDER, id), null)
}

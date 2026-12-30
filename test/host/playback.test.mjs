import assert from 'node:assert/strict'
import { mkdtemp } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createPlayback, sanitizePlayback } from '../../src/host/services/playback/playback.js'

const dir = await mkdtemp(join(tmpdir(), 'dsh-music-playback-'))
const playback = createPlayback({ dir })
assert.equal(await playback.read(), null, 'missing file reads as null')

const written = await playback.write({
  queue: ['D:/a.flac', 'D:/b.flac'],
  index: 1,
  positionSec: 42.36,
  durationSec: 200,
  loop: 'one',
  order: 'random',
})
assert.equal(written.queue.length, 2)
assert.equal(written.index, 1)
assert.equal(written.positionSec, 42.4)
assert.ok(written.updatedAt > 0)

const reopened = createPlayback({ dir })
const again = await reopened.read()
assert.deepEqual(again.queue, ['D:/a.flac', 'D:/b.flac'])
assert.equal(again.loop, 'one')
assert.equal(again.order, 'random')

// Invalid payloads are rejected or clamped instead of crashing.
assert.equal(await reopened.write(null), null)
assert.equal(sanitizePlayback({ queue: ['x'], index: 99 }).index, 0)
assert.equal(sanitizePlayback({ queue: ['x'], positionSec: 500, durationSec: 100 }).positionSec, 100)
assert.equal(sanitizePlayback({ queue: ['', 1, 'a'], index: 0 }).queue.join(','), 'a')
assert.equal(sanitizePlayback({ queue: [], index: 3 }).index, -1)
assert.equal(sanitizePlayback({ queue: ['a'], loop: 'bogus' }).loop, 'none', 'an unknown loop falls back to the play mode')
assert.equal(sanitizePlayback({ queue: ['a'], order: 'bogus' }).order, 'list')
assert.equal(sanitizePlayback('nope'), null)

// 播放模式：顺序 / 单曲 / 随机；随机时 queue 是随机表、baseQueue 是原顺序。
assert.equal(sanitizePlayback({ queue: ['a'] }).playMode, 'sequence')
assert.equal(sanitizePlayback({ queue: ['a'], loop: 'one' }).playMode, 'one', 'old saves migrate by loop')
assert.equal(sanitizePlayback({ queue: ['a'], order: 'random' }).playMode, 'random', 'old saves migrate by order')
assert.equal(sanitizePlayback({ queue: ['a'], playMode: 'bogus' }).playMode, 'sequence')
assert.deepEqual(sanitizePlayback({ queue: ['a'] }).baseQueue, ['a'], 'baseQueue defaults to the queue')
const randomState = sanitizePlayback({ queue: ['c', 'a'], baseQueue: ['a', 'c'], playMode: 'random' })
assert.equal(randomState.playMode, 'random')
assert.deepEqual(randomState.queue, ['c', 'a'], 'the random table is kept for a restart')
assert.deepEqual(randomState.baseQueue, ['a', 'c'], 'the original order comes back with it')
assert.equal(sanitizePlayback({ queue: ['a'], baseQueue: 'nope' }).baseQueue.length, 1)

// Queue is capped so a runaway client cannot bloat the file.
const many = Array.from({ length: 600 }, (_, index) => `p${index}`)
assert.equal(sanitizePlayback({ queue: many }).queue.length, 500)

// Queue entries with online metadata survive a write/read cycle.
const objectState = sanitizePlayback({
  queue: [
    { path: 'D:/a.flac', title: 'A', artist: 'Artist', durationSec: 180 },
    {
      path: 'online:kugou:abc',
      title: 'Online',
      artist: 'Provider',
      durationSec: 200,
      onlineProvider: 'kugou',
      onlineId: 'abc',
      qualityHint: 'VIP',
    },
  ],
  index: 1,
})
assert.equal(objectState.queue.length, 2)
assert.equal(objectState.queue[1].onlineProvider, 'kugou')
assert.equal(objectState.queue[1].onlineId, 'abc')
assert.equal(objectState.queue[1].qualityHint, 'VIP')

// Locate provenance survives the host sanitizer and a real playback.json round trip.
const provenance = {
  type: 'playlist',
  source: 'online',
  provider: 'netease',
  id: 'pl-42',
  param: 'pl-42',
  name: 'Road Trip',
  cover: 'https://example.invalid/cover.jpg',
  trackCount: 127,
  isOwned: true,
  kind: 'normal',
}
const storedProvenance = Object.assign({}, provenance, { onlineProvider: 'netease' })
const stamped = sanitizePlayback({
  queue: [{ path: 'online:netease:abc', onlineProvider: 'netease', onlineId: 'abc', sourcePlaylist: provenance }],
  index: 0,
})
assert.deepEqual(stamped.queue[0].sourcePlaylist, storedProvenance, 'the host keeps the playlist descriptor')
assert.equal(sanitizePlayback({ queue: [{ path: 'x', sourcePlaylist: { id: '' } }] }).queue[0].sourcePlaylist, undefined, 'an empty playlist id is dropped')
await playback.write({ queue: stamped.queue, index: 0 })
const restored = await createPlayback({ dir }).read()
assert.deepEqual(restored.queue[0].sourcePlaylist, storedProvenance, 'provenance survives a fresh read after restart')

console.log('playback.test.mjs ok')


{
  const initial = await playback.sync({ queue: ['a', 'b'], index: 1, durationSec: 200 })
  const { readFile } = await import('node:fs/promises')
  const file = await readFile(playback.file, 'utf8')
  const delta = { progressOnly: true, revision: initial.revision, positionSec: 62, durationSec: 200 }
  await playback.sync(delta)
  assert.equal(await readFile(playback.file, 'utf8'), file)
  assert.equal((await createPlayback({ dir }).read()).positionSec, 62)
  await playback.sync({ queue: ['new'], index: 0 })
  assert.equal((await playback.sync(delta)).needsSnapshot, true)
  assert.equal((await createPlayback({ dir }).read()).positionSec, 0)
  const { clearDataCategory } = await import('../../src/host/services/media/plugin-data.js')
  await clearDataCategory(dir, 'playback')
  assert.equal(await createPlayback({ dir }).read(), null)
  await assert.rejects(readFile(join(dir, 'playback-progress.json')), { code: 'ENOENT' })
}

{
  const latest = createPlayback({dir})
  const start = await latest.sync({format:2,queue:['a','b'],index:0,writer:'one',serial:1})
  await latest.sync({progressOnly:true,revision:start.revision,index:1,positionSec:9,writer:'one',serial:2})
  assert.equal((await createPlayback({dir}).read()).index,1)
  await latest.sync({format:2,queue:[],index:-1,writer:'one',serial:4})
  assert.equal((await latest.sync({queue:['old'],writer:'one',serial:3})).stale,true)
  assert.equal((await createPlayback({dir}).read()).queue.length,0)
}

{
  const saved = createPlayback({ dir })
  const qq = { path: 'online:qq:a', onlineProvider: 'qq', onlineId: 'a' }
  const talk = { path: 'online:netease:podcast:1', onlineProvider: 'netease', onlineId: '1', kind: 'podcast' }
  const music = { format: 2, queue: [qq, 'same', 'other', 'same'], index: 3, playMode: 'random',
    baseOrder: [2, 0, 3, 1], positionSec: 33, durationSec: 210 }
  const before = await saved.sync({ format: 2, queue: [talk], index: 0, podcastMode: true, music })
  const progress = { progressOnly: true, revision: before.revision, positionSec: 120, durationSec: 380 }
  await saved.dropProviderSongs('navidrome')
  assert.equal((await saved.sync(progress)).revision, before.revision, '无关来源不使现有进度写入失效')
  await saved.dropProviderSongs('qq')
  const after = await createPlayback({ dir }).read()
  assert.equal(after.podcastMode, true)
  assert.equal(after.positionSec, 120)
  assert.deepEqual(after.music.queue, ['same', 'other', 'same'])
  assert.deepEqual(after.music.baseOrder, [1, 2, 0])
  assert.equal(after.music.index, 2)
  assert.equal(after.music.positionSec, 33)
  assert.equal((await saved.sync(progress)).needsSnapshot, true, '旧节目进度不能覆盖已清理的版本')
  await saved.dropProviderSongs('netease')
  const restored = await createPlayback({ dir }).read()
  assert.equal(restored.podcastMode, false)
  assert.equal(restored.index, 2)
  assert.equal(restored.positionSec, 33)
  assert.deepEqual(restored.baseOrder, [1, 2, 0])

  await saved.write({ queue: ['a', 'online:qq:1', 'b'], baseQueue: ['b', 'a', 'online:qq:1'],
    index: 1, playMode: 'random', positionSec: 88, durationSec: 300 })
  await saved.dropProviderSongs('qq')
  const legacy = await createPlayback({ dir }).read()
  assert.deepEqual(legacy.queue, ['a', 'b'])
  assert.deepEqual(legacy.baseQueue, ['b', 'a'])
  assert.equal(legacy.index, -1)
  assert.equal(legacy.positionSec, 0)
  assert.equal(legacy.durationSec, 0)
}

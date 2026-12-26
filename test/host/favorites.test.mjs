import { Readable } from 'node:stream'
import { handleDataFavoritesRoutes } from '../../src/host/http/routes/data/favorites.js'
import assert from 'node:assert/strict'
import { mkdtemp, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createFavorites, sanitizeFavorites } from '../../src/host/stores/favorites.js'

const dir = await mkdtemp(join(tmpdir(), 'dsh-music-fav-'))
const favorites = createFavorites({ dir })

assert.deepEqual(await favorites.list(), [])
assert.equal(await favorites.has('D:/a.flac'), false)

const added = await favorites.toggle('D:/a.flac')
assert.equal(added.favorite, true)
assert.equal(added.favorites.length, 1)
assert.equal(await favorites.has('D:/a.flac'), true)

const removed = await favorites.toggle('D:/a.flac')
assert.equal(removed.favorite, false)
assert.equal(removed.favorites.length, 0)

await favorites.toggle('D:/b.flac')
const reopened = createFavorites({ dir })
const list = await reopened.list()
assert.equal(list.length, 1)
assert.equal(list[0].path, 'D:/b.flac')
assert.ok(list[0].addedAt > 0)

// 并发提交的批次有共同曲目，重复提交不会取消已收藏的歌或更新原时间。
const concurrent = createFavorites({ dir })
await Promise.all([
  concurrent.setMany(['D:/a.flac', 'D:/b.flac'], true),
  concurrent.setMany(['D:/a.flac', 'D:/c.flac'], true),
])
assert.equal((await concurrent.list()).length, 3)
assert.equal((await concurrent.snapshot())['D:/b.flac'], list[0].addedAt)
assert.equal((await concurrent.setMany(['D:/a.flac'], true)).changed, 0)
assert.equal((await createFavorites({ dir }).list()).length, 3)
async function setBatch(body) {
  const ctx = {
    favorites: concurrent, settings: { read: async () => ({ roots: ['D:/'] }) },
    resolveTrack: async (value, roots) => value.startsWith(roots[0]) ? value : null,
  }
  const req = Readable.from([Buffer.from(JSON.stringify(body))])
  const res = { writeHead(status) { this.status = status }, end(json) { this.data = JSON.parse(json) } }
  await handleDataFavoritesRoutes(ctx, req, res, { pathname: '/favorites/set', method: 'POST' })
  return res
}
const batch = await setBatch({ paths: ['D:/a.flac', 'D:/a.flac', 'E:/other', 'D:/d.flac'], favorite: true })
assert.equal(batch.status, 200)
assert.equal(batch.data.changed, 1)
assert.equal(batch.data.skipped, 1)
assert.equal(batch.data.favorites.length, 4)
assert.equal((await setBatch({ paths: ['D:/a.flac'] })).status, 400)
assert.equal((await setBatch({ paths: Array(257).fill('D:/b.flac'), favorite: false })).status, 400)
for (const changed of [2, 0]) {
  const result = await setBatch({ paths: ['D:/a.flac', 'D:/c.flac'], favorite: false })
  assert.equal(result.data.changed, changed)
}
assert.deepEqual(Object.keys(await concurrent.snapshot()).sort(), ['D:/b.flac', 'D:/d.flac'])

// Garbage entries are dropped or normalised instead of crashing.
const badDir = await mkdtemp(join(tmpdir(), 'dsh-music-fav-bad-'))
await writeFile(
  join(badDir, 'favorites.json'),
  JSON.stringify({ favorites: { 'D:/x.flac': 1, 'D:/y.flac': 0, 'D:/z.flac': null, '': 5 } }),
)
const bad = createFavorites({ dir: badDir })
const badList = await bad.list()
assert.equal(badList.length, 3)
assert.ok(badList.every((entry) => typeof entry.addedAt === 'number' && entry.addedAt > 0))
assert.equal(sanitizeFavorites('nope') && Object.keys(sanitizeFavorites('nope')).length, 0)

console.log('favorites.test.mjs ok')


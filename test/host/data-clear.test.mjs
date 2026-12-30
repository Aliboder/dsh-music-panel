/** 「清空插件数据」唯一真源（host/app/data-clear.js）的单测。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { fakeReq, fakeRes } from '../helpers.mjs'
import { handleDataRoutes } from '../../src/host/http/routes/data.js'
import { createMediaCache, MIN_CACHEABLE_AUDIO_BYTES } from '../../src/host/stores/media-cache.js'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  STORE_OF_CATEGORY,
  categoriesCovered,
  clearAllPluginData,
  clearOneCategory,
} from '../../src/host/app/data-clear.js'
import { CLEARABLE_CATEGORIES } from '../../src/host/services/media/plugin-data.js'

test('plugin-data 允许单独清的每个类别都被映射表解释过（防漂移）', () => {
  assert.deepEqual(categoriesCovered(), [], '新增类别必须在 STORE_OF_CATEGORY 里登记（没有 store 就写 null）')
  for (const category of CLEARABLE_CATEGORIES) {
    assert.ok(category in STORE_OF_CATEGORY, category + ' 没登记')
  }
})

test('分类与全部清理覆盖自定义目录下的插件缓存，保留用户文件', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-clear-'))
  const parent = await mkdtemp(join(tmpdir(), 'dsh-custom-cache-'))
  const mediaCache = createMediaCache({ dir: join(dir, 'cache') })
  mediaCache.setDir(parent)
  await writeFile(join(parent, 'personal.txt'), 'keep')
  try {
    for (const category of ['cache', 'all']) {
      const item = { provider: 'qq', id: 'fixture', buffer: Buffer.alloc(MIN_CACHEABLE_AUDIO_BYTES, 1) }
      await mediaCache.store(item)
      await mediaCache.writeCover(item)
      assert.equal((await mediaCache.stats()).files, 2)
      if (category === 'cache') {
        await clearOneCategory({ dir, category, stores: { mediaCache } })
      } else {
        await clearAllPluginData({ dir, resetData: () => mediaCache.clear('all') })
      }
      assert.equal((await mediaCache.stats()).files, 0)
      assert.equal(await readFile(join(parent, 'personal.txt'), 'utf8'), 'keep')
    }
  } finally {
    await rm(dir, { recursive: true, force: true })
    await rm(parent, { recursive: true, force: true })
  }
})

test('未知类别被拒绝，不做任何删除', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-clear-'))
  try {
    await writeFile(join(dir, 'favorites.json'), '[]', 'utf8')
    const result = await clearOneCategory({ dir, roots: [], category: 'settings', stores: {} })
    assert.equal(result.ok, false)
    assert.equal(result.reason, 'BAD_CATEGORY')
    const { readFile } = await import('node:fs/promises')
    assert.equal(await readFile(join(dir, 'favorites.json'), 'utf8'), '[]', '文件必须还在')
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('清一个类别：删文件并让对应 store 失效（顺序不能反）', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-clear-'))
  try {
    await writeFile(join(dir, 'favorites.json'), '[]', 'utf8')
    const calls = []
    const stores = {
      favorites: {
        invalidate() {
          calls.push('invalidate')
        },
      },
    }
    const result = await clearOneCategory({ dir, roots: [], category: 'favorites', stores })
    assert.equal(result.ok, true)
    assert.equal(result.category, 'favorites')
    assert.deepEqual(calls, ['invalidate'])
    assert.deepEqual(result.cleared.removed, ['favorites.json'])
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('没有对应 store 的类别只删文件', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-clear-'))
  try {
    await writeFile(join(dir, 'trash', 'a.mp3').replace(/\\trash.*$/, 'trash.json'), 'x', 'utf8').catch(() => {})
    const result = await clearOneCategory({ dir, roots: [], category: 'trash', stores: {} })
    assert.equal(result.ok, true)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('全量清空后调用 resetData', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-clear-'))
  try {
    await writeFile(join(dir, 'stats.json'), '{}', 'utf8')
    let reset = 0
    const cleared = await clearAllPluginData({ dir, roots: [], resetData: async () => { reset += 1 } })
    assert.equal(reset, 1)
    assert.ok(Array.isArray(cleared.removed))
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('已下线的笔记接口不再读写旧文件，完整重置仍能清理遗留数据', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-legacy-data-'))
  try {
    const ctx = { settings: { dir }, trash: { dir: join(dir, 'trash') } }
    const names = ['song-notes.json', 'song-notes.json.bak']
    for (const name of names) await writeFile(join(dir, name), '{}')
    for (const method of ['GET', 'POST']) {
      const req = fakeReq('/music/notes', method, {}, '{}')
      const res = fakeRes()
      assert.equal(await handleDataRoutes(ctx, req, res, { method, pathname: '/notes' }), false)
      assert.equal(res.writableEnded, false)
    }
    assert.equal(CLEARABLE_CATEGORIES.includes('notes'), false)
    await clearOneCategory({ dir, roots: [], category: 'playlists', stores: {} })
    for (const name of names) assert.equal(await readFile(join(dir, name), 'utf8'), '{}')
    await clearAllPluginData({ dir, roots: [], resetData: async () => {} })
    for (const name of names) await assert.rejects(readFile(join(dir, name)), { code: 'ENOENT' })
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('整理封面按内容去重，归入设置，全部清空删除文件和记录', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-artwork-'))
  try {
    const { default: sharp } = await import('sharp')
    const { createLibraryArtwork } = await import('../../src/host/services/media/library-artwork.js')
    const { inspectData, clearData } = await import('../../src/host/services/media/plugin-data.js')
    const { createLibraryLabels } = await import('../../src/host/stores/library-labels.js')
    const art = createLibraryArtwork(dir)
    const image = (await sharp({ create: { width: 9, height: 9, channels: 3, background: 'red' } }).png().toBuffer()).toString('base64')
    const id = await art.save({ image })
    assert.equal(await art.save({ image }), id)
    assert.equal((await art.read(id)).subarray(8, 12).toString(), 'WEBP')
    assert.equal(await art.read('../bad'), null)
    await assert.rejects(art.save({ url: 'http://localhost/a.png' }))
    assert.equal((await inspectData(dir)).categories[0].id, 'settings')
    const labels = createLibraryLabels(dir)
    const tracks = async () => new Map([['a', { path: 'a', mtime: 1, hasCover: true }]])
    const row = { path: 'a', mtime: 1, artworkId: id }
    assert.equal(await labels.update({ version: '', changes: [row] }, tracks), 0)
    await labels.update({ version: '', changes: [{ ...row, replaceCover: true }] }, tracks)
    assert.equal((await labels.read()).values.a.artworkId, id)
    const set = async image => labels.update({ version: (await labels.read()).version, collection: { key: 'album:abc', id: image } })
    await set(id)
    const saved = await labels.read()
    assert.equal(saved.covers['album:abc'], id)
    await labels.update({ version: saved.version, undo: true }, tracks)
    assert.equal((await labels.read()).covers['album:abc'], id)
    await set(null)
    assert.deepEqual((await labels.read()).covers, {})
    await set(id)
    await clearData(dir)
    assert.equal(await art.read(id), null)
    assert.deepEqual((await labels.read()).values, {})
  } finally { await rm(dir, { recursive: true, force: true }) }
})

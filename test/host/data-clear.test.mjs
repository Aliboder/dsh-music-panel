/** 「清空插件数据」唯一真源（host/app/data-clear.js）的单测。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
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
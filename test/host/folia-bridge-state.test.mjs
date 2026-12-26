/** Folia 桥的运行时状态（folia-bridge/state.js）的单测。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { PAGE_SIZE, createBridgeState } from '../../src/host/providers/sources/folia-bridge/state.js'

const make = () => createBridgeState({ sourceId: 'qq' })

test('集合：记住的整对象能取回，没记住的给一个最小形状', () => {
  const state = make()
  const remembered = state.rememberCollection({ id: 42, type: 'playlist', name: '周杰伦', data: { cover: 'x' } })
  assert.equal(remembered.name, '周杰伦')
  assert.equal(state.collectionOf(42).name, '周杰伦')
  assert.equal(state.collectionOf('42').name, '周杰伦', 'id 按字符串存取')
  const missing = state.collectionOf('nope')
  assert.deepEqual(missing, { id: 'nope', type: 'playlist', name: '', data: {} })
})

test('歌曲：只给 id 时造最小形状，有字段就带上', () => {
  const state = make()
  assert.deepEqual(state.foliaSongOf('abc'), {
    id: 'abc',
    title: '',
    artists: [],
    durationMs: 0,
    data: {},
  })
  const song = state.foliaSongOf({
    id: 'abc',
    title: '晴天',
    durationSec: 269,
    coverUrl: 'https://img/1.jpg',
    variant: 'cloud',
    lyricIds: { qq: 'lx' },
    data: { songMid: 'm1' },
  })
  assert.equal(song.durationMs, 269000, 'durationSec 折算成毫秒')
  assert.equal(song.coverUrl, 'https://img/1.jpg')
  assert.equal(song.variant, 'cloud')
  assert.deepEqual(song.lyricIds, { qq: 'lx' })
  assert.deepEqual(song.data, { songMid: 'm1' })
})

test('账号 id 只能经 get / forget 读写', () => {
  const state = make()
  assert.equal(state.getAccountId(), '')
  state.rememberAccount({ id: 12345, nickname: '我' })
  assert.equal(state.getAccountId(), '12345')
  state.forgetAccount()
  assert.equal(state.getAccountId(), '')
  assert.equal(state.rememberAccount(null), null, 'null 原样返回')
})

test('翻页：读到 hasMore=false 就停，并把总量带回来', async () => {
  const state = make()
  const pages = [
    { items: [1, 2], hasMore: true, nextOffset: 2, total: 4 },
    { items: [3, 4], hasMore: false, total: 4 },
  ]
  let seen = 0
  const result = await state.allPages(async (limit) => {
    assert.equal(limit, PAGE_SIZE)
    const page = pages[seen]
    seen += 1
    return page
  })
  assert.deepEqual([...result.items], [1, 2, 3, 4])
  assert.equal(result.hasMore, false)
  assert.equal(result.total, 4)
  assert.equal(seen, 2)
})

test('翻页：空页立即收尾，避免死循环', async () => {
  const state = make()
  const result = await state.allPages(async () => ({ items: [], hasMore: true }))
  assert.deepEqual([...result.items], [])
  assert.equal(result.hasMore, false)
})
test('切换账号后迟到的旧登录态不能写回侧车', () => {
  const state = make()
  state.rememberAccount({ id: 'first' })
  const pending = state.getAccountRevision()
  state.forgetAccount()
  state.rememberAccount({ id: 'second' })
  assert.equal(state.rememberAccount({ id: 'first' }, pending), null)
  assert.equal(state.getAccountId(), 'second')
})

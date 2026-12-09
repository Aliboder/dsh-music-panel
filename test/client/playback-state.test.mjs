/** 播放状态容器（createPlaybackState）的单测。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragment } from './helpers/fragment.mjs'

const { createPlaybackState } = loadFragment('src/client/services/player/engine/playback-state.js')

const make = () => createPlaybackState({ initial: { playing: false, index: -1, volume: 1 } })

test('merge 换新对象但不通知（内部改写不该触发渲染）', () => {
  const store = make()
  let notified = 0
  store.subscribe(() => { notified += 1 })
  const before = store.get()
  const after = store.merge({ index: 2 })
  assert.equal(notified, 0)
  assert.notEqual(after, before, 'state is replaced, not mutated')
  assert.equal(before.index, -1, 'the old snapshot is untouched')
  assert.equal(store.get().index, 2)
  assert.equal(store.get().playing, false, 'merge keeps the other fields')
})

test('patch 合并并通知一次（playing 不再由容器记录，由元素现算）', () => {
  const store = make()
  let notified = 0
  let timeNotified = 0
  store.subscribe(() => { notified += 1 })
  store.subscribeTime(() => { timeNotified += 1 })
  const result = store.patch({ index: 1 })
  // 重做后容器只存事实与意图：是否在播由 core 的 snapshot() 从元素现算，
  // 所以这里不该再冒出第二份「playing 变了没」的判定。
  assert.equal(result.playingChanged, undefined)
  assert.equal(store.get().index, 1)
  assert.equal(notified, 1)
  assert.equal(timeNotified, 1, '整体订阅与时间订阅都在 patch 里收到一次')
})

test('订阅可以退订，且互不干扰', () => {
  const store = make()
  let a = 0
  let b = 0
  const offA = store.subscribe(() => { a += 1 })
  store.subscribe(() => { b += 1 })
  store.emit()
  assert.deepEqual([a, b], [1, 1])
  offA()
  store.emit()
  assert.deepEqual([a, b], [1, 2])
})

test('emitTime 只通知时间订阅者', () => {
  const store = make()
  let whole = 0
  let time = 0
  store.subscribe(() => { whole += 1 })
  store.subscribeTime(() => { time += 1 })
  store.emitTime()
  assert.deepEqual([whole, time], [0, 1])
})

test('emitError 把失败信息交给错误订阅者', () => {
  const store = make()
  const seen = []
  store.subscribeError((payload) => seen.push(payload))
  store.emitError({ track: { path: '/a.mp3' }, streak: 2, reason: '坏了' })
  assert.equal(seen.length, 1)
  assert.equal(seen[0].streak, 2)
  assert.equal(seen[0].reason, '坏了')
})
/** 队列纯运算（PlayerQueueOps）的单测。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragment } from './helpers/fragment.mjs'

const { PlayerQueueOps } = loadFragment('src/client/services/player/engine/queue-ops.js')

test('move 返回新数组，且不改原数组', () => {
  const list = ['a', 'b', 'c', 'd']
  assert.deepEqual({ ...PlayerQueueOps.move(list, 0, 2) }, { 0: 'b', 1: 'c', 2: 'a', 3: 'd' })
  assert.deepEqual({ ...list }, { 0: 'a', 1: 'b', 2: 'c', 3: 'd' })
  assert.equal(PlayerQueueOps.move(list, 1, 1), null, 'no-op moves are rejected')
  assert.equal(PlayerQueueOps.move(list, -1, 2), null)
  assert.equal(PlayerQueueOps.move(list, 0, 9), null)
  assert.equal(PlayerQueueOps.move(list, 0.5, 1), null)
})

test('indexAfterMove 与「跟着那首歌走」的结果一致（穷举小数组）', () => {
  for (let length = 1; length <= 5; length += 1) {
    const labels = Array.from({ length }, (_, at) => at)
    for (let from = 0; from < length; from += 1) {
      for (let to = 0; to < length; to += 1) {
        for (let index = 0; index < length; index += 1) {
          const moved = PlayerQueueOps.move(labels, from, to)
          const actual = PlayerQueueOps.indexAfterMove(index, from, to)
          if (moved === null) {
            assert.equal(actual, index, `no-op keeps the index (${length}/${from}/${to}/${index})`)
            continue
          }
          const expected = moved.indexOf(labels[index])
          assert.equal(actual, expected, `length=${length} from=${from} to=${to} index=${index}`)
        }
      }
    }
  }
})

test('reorder 拒绝不完整、越界与重复的下标', () => {
  const list = ['a', 'b', 'c']
  assert.deepEqual([...PlayerQueueOps.reorder(list, [2, 0, 1])], ['c', 'a', 'b'])
  assert.equal(PlayerQueueOps.reorder(list, [0, 1]), null, 'length mismatch')
  assert.equal(PlayerQueueOps.reorder(list, [0, 1, 3]), null, 'out of range')
  assert.equal(PlayerQueueOps.reorder(list, [0, 0, 2]), null, 'duplicate')
  assert.equal(PlayerQueueOps.reorder(list, 'nope'), null)
})

test('indexAfterReorder 把当前歌带到新位置', () => {
  assert.equal(PlayerQueueOps.indexAfterReorder([2, 0, 1], 0), 1)
  assert.equal(PlayerQueueOps.indexAfterReorder([2, 0, 1], 2), 0)
  assert.equal(PlayerQueueOps.indexAfterReorder([2, 0, 1], -1), -1)
  assert.equal(PlayerQueueOps.indexAfterReorder([0, 1], 5), -1, 'a missing track has no position')
})
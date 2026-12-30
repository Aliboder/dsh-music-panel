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
import { readFileSync } from 'node:fs'
test('按歌手、专辑与序号检索，同一对象排两次也只保护正在播放的位置', () => {
  const tools = Function(readFileSync('src/client/components/library/tools.bundle.js', 'utf8') + '\nreturn createLibraryTools()')()
  const x = { path: 'x', name: '甲', artist: '林 甲', album: 'Morning' }
  const y = { path: 'y', name: '乙', artist: 'B', album: 'Night' }
  const z = { path: 'z', name: '丙', artist: 'C', album: 'Rain' }
  const queue = [x, y, x, z]
  const search = tools.buildQueueSearchIndex(queue.map((row,id) => ({ ...row, id })))
  for (const q of ['林', 'morning','@album:Morning']) {
    const result = tools.evaluateQueueSearch(search, search[2].song, q)
    assert.deepEqual(result.eligibleTargetIndices, [0])
    assert.equal(result.skippedCurrentCount, 1)
  }
  assert.deepEqual(tools.evaluateQueueSearch(search, null, '4').eligibleTargetIndices, [3])
  const state = { queue, index: 2, playMode: 'random', baseQueue: [x, x, z, y] }
  const run = (action, targets) => PlayerQueueOps.batch(state, targets, action, tools.applyQueueBatchOperation)
  const removed = run('remove', [0, 2, 0])
  assert.deepEqual(Array.from(removed.queue), [y, x, z])
  assert.deepEqual(Array.from(removed.baseQueue), [x, z, y])
  assert.equal(removed.index, 1)
  assert.deepEqual(Array.from(run('next', [1, 0]).queue), [x, x, y, z])
  assert.equal(run('end', [1]).baseQueue, state.baseQueue)
  state.playMode = 'sequence'
  assert.deepEqual(Array.from(run('end', [1]).baseQueue), [x, x, z, y])
})

test('删除时先按行匹配，再按旧存档的路径和次数补齐', () => {
  const rows = [1, 2, 3, 4].map(id => ({ path: 'x', id }))
  const base = [rows[0], rows[1], rows[2], rows[3], rows[3]]
  const left = PlayerQueueOps.leftInBase(base, [{ path: 'x' }, rows[2], rows[3]])
  assert.deepEqual(Array.from(left), [rows[1], rows[3]])
  assert.equal(base.length, 5)
})

test('播放面板下一首播放与 Folia 一致，覆盖前移、后移、当前项和末尾', async () => {
  const { readFileSync } = await import('node:fs')
  const source = readFileSync(new URL('../../src/client/services/player/core.js', import.meta.url), 'utf8')
  const method = source.slice(source.indexOf('playNext: function (at) {')).split('    },')[0] + '}'
  const tools = loadFragment('src/client/components/library/tools.bundle.js').createLibraryTools()
  for (let n = 1; n <= 7; n++) for (let index = 0; index < n; index++) for (let at = 0; at < n; at++) {
    const queue = Array.from({ length: n }, (_, i) => i)
    let order = queue
    const api = { reorderQueue: indices => { order = Array.from(indices) } }
    Function('api', 'state', 'mpLibraryTools', 'mpCanPlayTrack', 'return ({' + method + '}).playNext')(api, { queue, index }, () => tools, () => true)(at)
    const expected = queue.filter(i => i !== at)
    if (at !== index) expected.splice(expected.indexOf(index) + 1, 0, at)
    assert.deepEqual(order, at === index ? queue : expected)
  }
})

test('保存混合队列只传可携带的字段并报告重复项和播客', () => {
  const tools = loadFragment('src/client/components/library/tools.bundle.js').createLibraryTools()
  const { mpPortableEntry } = loadFragment('src/client/components/library/portable.js', { mpLibraryTools: () => tools })
  const { queuePlaylistDraft } = loadFragment('src/client/components/ui/shared/queue-manager.js', { mpPortableEntry })
  const song = { path: 'online:netease:1', onlineProvider: 'netease', onlineId: '1', onlineUrl: 'private', data: { cookie: 'private' } }
  const result = queuePlaylistDraft([{ path: 'a' }, song, song, { kind: 'podcast', path: 'p' }])
  assert.deepEqual(Array.from(result.trackPaths), ['a', song.path])
  assert.equal(result.skipped, 2)
  assert.equal(result.onlineEntries.length, 1)
  assert.ok(!JSON.stringify(result).includes('private'))
})

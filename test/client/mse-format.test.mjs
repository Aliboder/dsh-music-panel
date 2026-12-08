/** MediaSource 的两条纯规则（engine/mse-format.js）的单测。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragment } from './helpers/fragment.mjs'

const sandbox = loadFragment('src/client/services/player/engine/mse-format.js', {})
const mseMimeFor = sandbox.mseMimeFor
const timeRangesCover = sandbox.timeRangesCover

test('mp4 的几种写法都换成带编解码串的类型', () => {
  for (const value of ['audio/mp4', 'audio/m4a', 'audio/x-m4a', 'AUDIO/MP4', 'audio/mp4; codecs=mp4a.40.2']) {
    assert.equal(mseMimeFor(value), 'audio/mp4; codecs="mp4a.40.2"', value)
  }
})

test('其它类型原样交回，去掉参数并转小写', () => {
  assert.equal(mseMimeFor('audio/mpeg'), 'audio/mpeg')
  assert.equal(mseMimeFor('AUDIO/OGG; charset=utf-8'), 'audio/ogg')
  assert.equal(mseMimeFor(''), 'audio/mpeg', '缺头时按 mp3 处理')
  assert.equal(mseMimeFor(null), 'audio/mpeg')
})

function ranges(list) {
  return {
    length: list.length,
    start: (i) => list[i][0],
    end: (i) => list[i][1],
  }
}

test('时间点落在某段缓冲里就算覆盖（闭区间）', () => {
  const buffered = ranges([[10, 20], [30, 40]])
  assert.equal(timeRangesCover(buffered, 10), true, '左端点')
  assert.equal(timeRangesCover(buffered, 20), true, '右端点')
  assert.equal(timeRangesCover(buffered, 15), true)
  assert.equal(timeRangesCover(buffered, 25), false, '段与段之间')
  assert.equal(timeRangesCover(buffered, 41), false)
})

test('空缓冲区或没有 ranges 时返回 false', () => {
  assert.equal(timeRangesCover(ranges([]), 5), false)
  assert.equal(timeRangesCover(null, 5), false)
  assert.equal(timeRangesCover(undefined, 5), false)
})
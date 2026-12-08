/** 播放页歌词来源键（now-playing/lyric-sources.js）的单测：四项设置拼成可比较的键。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragment } from './helpers/fragment.mjs'

const sandbox = loadFragment('src/client/components/ui/now-playing/lyric-sources.js', {})
const keyOf = sandbox.nowPlayingLyricPriorityKey

test('默认设置得到一个非空键', () => {
  const key = keyOf({})
  assert.equal(typeof key, 'string')
  assert.ok(key.length > 0)
  assert.equal(key.split('\u0000').length, 4, '四项设置各占一段')
})

test('任一项变化都会改变键（触发重读）', () => {
  const base = keyOf({})
  assert.notEqual(keyOf({ lyricLocalPriority: 'online' }), base)
  assert.notEqual(keyOf({ lyricPreferredSource: 'qq' }), base)
  assert.notEqual(keyOf({ lyricKeepProviderWordTiming: false }), base)
  assert.notEqual(keyOf({ lyricFormatOrder: ['yrc', 'lrc'] }), base)
})

test('用 \u0000 分隔，取值拼接不会撞键', () => {
  const a = keyOf({ lyricPreferredSource: 'a', lyricFormatOrder: ['bc'] })
  const b = keyOf({ lyricPreferredSource: 'ab', lyricFormatOrder: ['c'] })
  assert.notEqual(a, b)
})

test('同样的设置得到同样的键', () => {
  const prefs = { lyricLocalPriority: 'online', lyricPreferredSource: 'netease', lyricFormatOrder: ['lrc'] }
  assert.equal(keyOf(prefs), keyOf({ ...prefs }))
})
/**
 * 播放状态判据：只认元素本身。
 *
 * 背景：`playing` 曾经是事件推断出来的缓存，换源/跳曲后会与元素脱节，图标就停在
 * 「正在播」。重做后 state 不存它，渲染时现算——所以这里只钉住这一个纯函数。
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..', '..')
const source = readFileSync(join(ROOT, 'src/client/services/player/rules/playing.js'), 'utf8')
const factory = new Function(source + '; return { playingOfElement }')
const { playingOfElement } = factory()

assert.equal(playingOfElement(null), null, '没有元素：判断不了')
assert.equal(playingOfElement(undefined), null)
assert.equal(playingOfElement({}), null, '不是媒体元素：判断不了')
assert.equal(playingOfElement({ paused: false, ended: false }), true, 'paused=false 就是在放')
assert.equal(playingOfElement({ paused: true, ended: false }), false)
assert.equal(playingOfElement({ paused: false, ended: true }), false, 'ended 优先于 paused')

// 换源时元素被静默置成 paused（没有 pause 事件）：判据必须返回 false，
// 这正是旧实现里图标停在「暂停键」的那一幕。
assert.equal(playingOfElement({ paused: true, ended: false, src: '' }), false, '换源后不算在播')

console.log('playing-sync.test ok')

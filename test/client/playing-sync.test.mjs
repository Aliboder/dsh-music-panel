/**
 * 播放按钮的判据：元素的实际状态说了算。
 *
 * 起因：界面出现过「元素在放、按钮却是播放图标」。图标/跳动条/系统媒体会话都只认
 * state.playing，所以这里钉住「从元素读出真实状态」和「什么时候需要纠正」两张表。
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..', '..')
const source = readFileSync(join(ROOT, 'src/client/services/player/rules/playing.js'), 'utf8')
const factory = new Function(source + '; return { playingOfElement, playingNeedsResync, playingResyncNote }')
const { playingOfElement, playingNeedsResync, playingResyncNote } = factory()

assert.equal(playingOfElement(null), null, '没有元素：判断不了')
assert.equal(playingOfElement({}), null, '不是媒体元素：判断不了')
assert.equal(playingOfElement({ paused: false, ended: false }), true, 'paused=false 就是在放')
assert.equal(playingOfElement({ paused: true, ended: false }), false)
assert.equal(playingOfElement({ paused: false, ended: true }), false, '结束也算停（ended 优先）')

assert.equal(playingNeedsResync(true, true), false, '一致就不动')
assert.equal(playingNeedsResync(false, false), false)
assert.equal(playingNeedsResync(false, true), true, '元素在放而状态是暂停：要纠正')
assert.equal(playingNeedsResync(true, false), true, '元素停了而状态是在播：也要纠正')
assert.equal(playingNeedsResync(true, null), false, '判断不了就别乱动')

assert.match(playingResyncNote(true), /元素在播/)
assert.match(playingResyncNote(false), /元素已停/)

console.log('playing-sync.test ok')

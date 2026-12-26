/** 在线统计走专用端口，位置与旧版 /play 和 /playback 仍只接受本地文件。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { playerSrc } from './helpers/player-src.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const player = playerSrc()

test('isLocalTrack 排除在线曲目', () => {
  assert.match(player, /function isLocalTrack\(item\)/)
  assert.match(player, /if \(item\.onlineProvider\) return false/)
  assert.match(player, /item\.path\.indexOf\('online:'\) !== 0/)
})

test('统计使用专用端口，位置上报仍先判断本地曲目', () => {
  assert.doesNotMatch(player, /postJson\(API \+ '(play|playback)'/)
  assert.match(player, /postJson\(API \+ 'stats\/listen'/)
  assert.match(player, /function flushSessionPosition\(\) \{[\s\S]*?episodePosition\(current,[\s\S]*?if \(deps\.sessionPath\(\) === '' \|\| deps\.sessionPath\(\)\.indexOf\('online:'\) === 0/)
})

test('三处 position 读取都只在本地曲目上发生', () => {
  const reads = [...player.matchAll(/getJson\(API \+ 'position\?path='/g)]
  assert.equal(reads.length, 3)
  for (const match of reads) {
    const before = player.slice(Math.max(0, match.index - 320), match.index)
    assert.match(before, /isLocalTrack\(item\)/, 'position read must be guarded by isLocalTrack')
  }
})

console.log('online-stats-guard.test.mjs ok')

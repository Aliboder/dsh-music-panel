/**
 * 在线曲目只走平台播放，不写本地统计。
 * /music/play、/music/playback、/music/position 只接受曲库目录里的本地文件；
 * 在线曲目的 online:<provider>:<id> 会让 Host 返回 404，DevTools 里就是一片红。
 */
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

test('播放统计与进度上报都先判本地曲目', () => {
  assert.match(player, /function recordStatsPlay\(item\) \{\n    if \(!isLocalTrack\(item\)\) return/)
  assert.match(player, /function flushListening\(force\) \{\n    if \(session\.preview === true\) return\n    if \(session\.path\.indexOf\('online:'\) === 0\) \{/)
  assert.match(player, /function flushSessionPosition\(\) \{\n    if \(deps\.sessionPath\(\) === '' \|\| deps\.sessionPath\(\)\.indexOf\('online:'\) === 0/)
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

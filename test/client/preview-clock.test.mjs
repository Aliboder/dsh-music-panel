/**
 * 试听片段的时钟：Folia 的舞台时长来自媒体元素本身，歌词时钟是 `currentTime + clipStart`。
 * 这里锁住三个事实：媒体时长在试听时优先、片段起点加进各处时钟、试听时不恢复整曲位置。
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { playerSrc } from './helpers/player-src.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (path) => readFileSync(join(root, path), 'utf8')

test('effectivePlayerDuration follows the clip while previewing', () => {
  const source = read('src/client/services/player/engine/duration.js')
  // The fragment is a plain script: evaluate it to test the real function.
  const fn = new Function(source + '; return effectivePlayerDuration')()
  assert.equal(fn(30, 299, true), 30, 'preview wins over the catalogue length')
  assert.equal(fn(30, 299, false), 299, 'a growing MediaSource still cannot shrink the song')
  assert.equal(fn(0, 299, true), 299, 'no media duration yet: fall back to the catalogue')
  assert.equal(fn(30, 0, false), 30)
})

test('the player reads its duration and clip start from the media', () => {
  const player = playerSrc()
  assert.match(player, /if \((?:session\.|sessionApi\.get\(\)\.)preview === true\) {\s*var mediaDuration = Number\((?:deps\.getAudio\(\)\.)?audio\.duration\)/)
  assert.match(player, /buffered\.end\(buffered\.length - 1\)/, 'MSE reports only appended data')
  assert.match(player, /(?:session\.|sessionApi\.get\(\)\.)clipStartMs = Math\.max\(0, Number\(info\.clipStartMs\) \|\| 0\)/)
  assert.match(player, /preview: (?:session\.|sessionApi\.get\(\)\.)preview === true,\s*clipStartMs: Number\((?:session\.|sessionApi\.get\(\)\.)clipStartMs\) \|\| 0,/)
  // A preview has its own short timeline: never resume at a whole-song position.
  assert.match(player, /function isPreviewSession\(\)/)
  assert.match(player, /if \(isPreviewSession\(\)\) {\s*pendingResumeSeconds = null/)
})

test('every lyric surface adds the clip start to its clock', () => {
  // The page and the DSH shells share now-playing/visuals.js: the clock lives there now.
  const index =
    read('src/client/components/ui/now-playing/index.js')
    + '\n' + read('src/client/components/ui/now-playing/lyricControls.js')
    + '\n' + read('src/client/components/ui/now-playing/visuals.js')
  assert.match(index, /var clipStartSec = \(Number\(time\.clipStartMs\) \|\| 0\) \/ 1000/)
  assert.match(index, /lyricClock\(time\.currentTime \+ clipStartSec, offsetMs, lyricGlobalOffsetMs\)/)
  assert.match(read('src/client/render/folia/folia-pendolo.js'), /h\(FoliaStyleStage,/)
  const file = 'src/client/render/folia/folia-stage.js'
  const source = read(file)
  assert.match(source, /playback\.clipStartMs\) \|\| 0\) \/ 1000/, file + ' shifts the visualizer clock')
  assert.match(source, /- clipStartSec \+ offsetRef\.current/, file + ' maps a lyric seek back onto the clip')
})

test('the host hands out the clip start with the preview flag', () => {
  const online = read('src/host/http/routes/online.js') + '\n' + read('src/host/http/routes/online/search.js') + '\n' + read('src/host/http/routes/online/streaming.js')
  assert.match(online, /clipStartMs: stream !== null && Number\(stream\.clipStartMs\) > 0 \? Math\.round\(stream\.clipStartMs\) : 0/)
  assert.match(online, /x-music-preview-start-ms/)
  // 取流的预览片段处理在 folia-bridge/families/playback.js。
const bridge = read('src/host/providers/sources/folia-bridge/families/playback.js')
  assert.match(bridge, /answered\.clipStartMs > 0/)
  const kugou = read('src/host/providers/sources/kugou-folia/playback.js')
  assert.match(kugou, /source\.clipStartMs > 0/)
})

test('the client reads preview and quality from the stream answer as well', () => {
  const player = playerSrc()
  assert.match(player, /function syncOnlineStreamInfo\(headers\)/)
  assert.match(player, /headers\.get\('x-music-quality'\)/)
  assert.match(player, /headers\.get\('x-music-preview'\) === '1'/)
  assert.match(player, /headers\.get\('x-music-preview-start-ms'\)/)
  const calls = player.match(/syncOnlineStreamInfo\(response\.headers\)/g) || []
  assert.ok(calls.length >= 2, 'MSE and blob answers are synced')
  assert.match(player, /function startOnlineDirect\(item, token, loudness, headers\) \{\s*if \(token !== loadToken\) return\s*syncOnlineStreamInfo\(headers\)/)
  const host = read('src/host/http/routes/online/streaming.js') + '\n' + read('src/host/http/routes/online.js')
  assert.match(host, /headers\['x-music-quality'\] = servedQuality/)
  assert.match(host, /baseHeaders\['x-music-quality'\] = cached\.quality/)
})

console.log('preview-clock.test.mjs ok')

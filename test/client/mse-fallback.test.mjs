/**
 * Issue #31 guard: long online audio must not be appended into MediaSource, and a
 * failed MSE session must keep the listener's play intent and position.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import { playerSrc } from './helpers/player-src.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (file) => readFileSync(join(root, file), 'utf8')
const helpers = read('src/client/services/player/rules/online-fallback.js')
const player = playerSrc()
const host = read('src/host/http/routes/online.js') + '\n' + read('src/host/http/routes/online/streaming.js')
// api 层按职责分为 http / urls / online-shape 三个片段。
const api = ['http.js', 'urls.js', 'online-shape.js']
  .map((name) => read('src/client/services/api/' + name))
  .join('\n')

function headersOf(values) {
  return { get: (key) => (values[key] === undefined ? null : String(values[key])) }
}

test('the MSE size guard reads the Host size header before the connection-level ones', () => {
  const sandbox = { isFinite }
  vm.runInNewContext(helpers, sandbox)
  // The desktop shell strips content-length from every answer it relays; the Host repeats the
  // real total as x-music-total-bytes, and that is what the player must size a file by.
  assert.equal(sandbox.mpStreamTotalBytes(headersOf({ 'x-music-total-bytes': '23922235' })), 23922235)
  assert.equal(
    sandbox.mpStreamTotalBytes(headersOf({ 'x-music-total-bytes': '23922235', 'content-range': 'bytes 0-4095/4096' })),
    23922235,
    'the Host header is the declared whole-resource size',
  )
  assert.equal(sandbox.mpStreamTotalBytes(headersOf({ 'x-music-total-bytes': '0' })), null, 'a zero is not a size')
  assert.equal(sandbox.mpStreamTotalBytes(headersOf({ 'content-length': '15409154' })), 15409154)
  assert.equal(
    sandbox.mpStreamTotalBytes(headersOf({ 'content-length': '4096', 'content-range': 'bytes 0-4095/15409154' })),
    15409154,
    'a partial Content-Length must not hide the real file size',
  )
  assert.equal(sandbox.mpStreamTotalBytes(headersOf({ 'content-range': 'bytes 0-99/*' })), null)
  assert.equal(sandbox.mpMseStreamTooLarge(headersOf({ 'content-length': '15409154' })), true)
  assert.equal(sandbox.mpMseStreamTooLarge(headersOf({ 'content-length': String(9 * 1024 * 1024) })), false)
})

test('an MSE fallback never buffers a big or unknown-size stream into a Blob', () => {
  const sandbox = { isFinite }
  vm.runInNewContext(helpers, sandbox)
  // The Host header arrives on every proxied answer, so a lossless file falls back to direct.
  assert.equal(sandbox.mpMseFallbackRoute(headersOf({ 'x-music-total-bytes': '23922235' })), 'direct')
  // Unknown size: the session already had to drop what it appended, so the file is big.
  // A Blob that big never finishes behind the desktop shell (23.9 MB lossless track).
  assert.equal(sandbox.mpMseFallbackRoute(headersOf({})), 'direct')
  // A known small file keeps the historical Blob route: local media seeks reliably.
  assert.equal(sandbox.mpMseFallbackRoute(headersOf({ 'x-music-total-bytes': String(3 * 1024 * 1024) })), 'blob')
})

test('a fallback keeps play intent and the position where MSE stopped', () => {
  const sandbox = { isFinite }
  vm.runInNewContext(helpers, sandbox)
  assert.equal(JSON.stringify(sandbox.mpFallbackPlaybackState({ pendingAutoplay: true, playing: false, paused: true, ended: false, currentTime: 0 })), JSON.stringify({ shouldResume: true, resumeAt: null }))
  assert.equal(JSON.stringify(sandbox.mpFallbackPlaybackState({ pendingAutoplay: false, playing: true, paused: false, ended: false, currentTime: 42.5 })), JSON.stringify({ shouldResume: true, resumeAt: 42.5 }))
  assert.equal(JSON.stringify(sandbox.mpFallbackPlaybackState({ pendingAutoplay: false, playing: false, paused: true, ended: false, currentTime: 42.5 })), JSON.stringify({ shouldResume: false, resumeAt: 42.5 }), 'a deliberate pause stays paused but keeps the position')
  assert.equal(sandbox.mpFallbackPlaybackState({ pendingAutoplay: false, playing: false, paused: true, currentTime: 0.2 }).resumeAt, null)
})

test('the player uses the guard and preserves state on every MSE fallback', () => {
  assert.match(player, /mpMseStreamTooLarge\(response\.headers\)/)
  assert.match(player, /function startOnlineBlob\(item, token, loudness, headers\)/)
  assert.match(player, /function playOnlineEntry\(item, token, loudness, prepared\)/)
  assert.match(player, /cached && cached\.cached === true/)
  assert.match(player, /loadActiveSource\(objectUrl\)/)
  assert.match(api, /direct === true \? '&direct=1'/)
  assert.match(player, /if \(captureMseFallbackIntent\(\)\) pendingAutoplay = true/)
  assert.match(player, /mpMseFallbackRoute\(response\.headers\) === 'direct'/, 'the fallback asks the route rule')
  assert.match(player, /totalBytes: mpStreamTotalBytes\(response\.headers\)/, 'the plan is told the real size')
  assert.match(player, /mpMseStreamTooLarge\(response\.headers\)\)[\s\S]{0,200}?startOnlineDirect\(item, token, loudness, response\.headers\)/, 'startOnlineBlob upgrades a big file to direct')
  assert.match(player, /sourceBuffer\.addEventListener\('error'/)
  assert.match(player, /fallbackToDirect\(error\)/)
  assert.match(player, /var fallbackPlaying = captureMseFallbackIntent\(/)
})

test('a Range request never drops quality mid-resource', () => {
  assert.match(host, /const fixedQuality = hasRange \|\| params\.get\('direct'\) === '1' \|\| !!req\.desktopTrack/)
  assert.match(host, /const nextQuality = refreshed === 0 \|\| fixedQuality \? quality : nextLowerOnlineQuality\(quality, omni\.qualityLevels\(provider\)\)/)
})
console.log('mse-fallback.test.mjs ok')

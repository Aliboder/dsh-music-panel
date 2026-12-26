/**
 * Issue #26 guard: a refused stream must reach the listener as the Host's reason, not as
 * Chromium's demuxer text.
 *
 * The Host answers `{ ok:false, error:{ code, message, upstreamStatus } }`. The player used to
 * throw that answer away, hand the same URL to the media element, and let the kernel report
 * `DEMUXER_ERROR_COULD_NOT_OPEN` — the error answer was treated as audio.
 */

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { playerSrc } from './helpers/player-src.mjs'
import { i18nText } from './helpers/i18n-dict.mjs'

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..', '..')
const read = (path) => readFileSync(join(ROOT, ...path.split('/')), 'utf8')

// ── the classifier the player runs over browser text ────────────────────────
const baseSource = read('src/client/styles/base.js')
const base = new Function(baseSource + '\nreturn { isBrowserMediaFailureText };')()

assert.equal(
  base.isBrowserMediaFailureText(
    'PipelineStatus::DEMUXER_ERROR_COULD_NOT_OPEN: MediaSource endOfStream before demuxer initialization completes (before HAVE_METADATA) is treated as an error. This may also occur as consequence of other MediaSource errors before HAVE_METADATA.',
  ),
  true,
  'the exact text from the issue is browser pipeline text',
)
assert.equal(base.isBrowserMediaFailureText('MEDIA_ERR_SRC_NOT_SUPPORTED'), true)
assert.equal(base.isBrowserMediaFailureText('MEDIA_ERR_DECODE'), true)
assert.equal(base.isBrowserMediaFailureText('音乐平台 CDN 节点拒绝了取流请求（HTTP 403）'), false, 'a Host reason is not browser text')
assert.equal(base.isBrowserMediaFailureText('该曲目暂不可播（可能需要登录或 VIP）'), false)
assert.equal(base.isBrowserMediaFailureText(''), false)
assert.equal(base.isBrowserMediaFailureText(undefined), false)

// ── the player reads the Host's answer before deciding anything ────────────
const player = playerSrc()

assert.match(player, /function onlineStreamFailure\(response\)/, 'the refusal answer is read into an error')
assert.match(player, /body\.error\.message/, 'the Host writes the reason in error.message')
assert.match(player, /failure\.onlineStreamRefused = true/, 'the error says it is a refused stream, not a media failure')
assert.match(
  player,
  /if \(!response\.ok\) return onlineStreamFailure\(response\)\.then\(function \(failure\) \{ throw failure \}\)/,
  'a non-2xx answer is parsed before it can reach the media element',
)

// The refused branch reports and returns; only a media-level failure may fall back to the
// element. Falling back here is what turned a 502 body into DEMUXER_ERROR_COULD_NOT_OPEN.
const catchStart = player.indexOf('.catch(function (error) {')
const catchEnd = player.indexOf('startOnlineBlob(item, token, loudness)', catchStart)
assert.ok(catchStart >= 0 && catchEnd > catchStart, 'the MSE catch handles a refusal before the direct fallback')
const refusalBranch = player.slice(catchStart, catchEnd)
assert.match(refusalBranch, /error\.onlineStreamRefused === true/, 'the catch distinguishes a refused stream')
assert.match(refusalBranch, /reportOnlineFailure\(item, error\)/, 'report the refusal before falling back')
assert.equal(player.match(/reportOnlineFailure\(item, error\)/g)?.length, 2, 'both Blob and MSE handle the case')
assert.match(refusalBranch, /loudness\.resolve\(\)/, 'the loudness gate is released on the refusal path')

// Run the actual response reader and policy dispatch without a media element.
function playerFunction(name) {
  const start = player.indexOf('function ' + name + '(')
  assert.ok(start >= 0, name)
  return player.slice(start, player.indexOf('\n  }', start) + 4)
}
const policy = read('src/client/services/player/engine/online-failure.js')
const events = []
const handlers = new Function('showToast', 'onlineFailureSkipOrStop', 'onError', 'sourceLabelOf', 't',
  [policy, 'let onlineLoad = {target: 42}, retryAt, loadToken = 8; const active = {onlineProvider:"qq"}, currentItem = () => active', ...['onlineStreamFailure', 'onlineFailureText', 'reportOnlineFailure'].map(playerFunction),
    'return { onlineStreamFailure, reportOnlineFailure, active, retry: () => retryAt }'].join('\n'))(
  msg => events.push(msg), id => events.push(id), reason => events.push(reason), id => id, key => key,
)
for (const info of [{ case: 'sign-in-needed', message: 'QQMusicApi login required' }, { message: 'CDN 403' }]) {
  const refusal = await handlers.onlineStreamFailure({ status: 502, json: async () => ({ error: info }) })
  handlers.reportOnlineFailure(info.case ? handlers.active : { onlineProvider: 'qq' }, refusal)
  assert.deepEqual(handlers.retry(), {token: 8, item: handlers.active, seconds: 42})
}
assert.deepEqual(events, ['online.failSignIn', 'sign-in-needed', 'CDN 403'])

// ── kernel text never reaches the toast ────────────────────────────────────
assert.match(player, /if \(isBrowserMediaFailureText\(reason\)\)/, 'onError filters browser pipeline text')
assert.match(player, /console\.warn\('\[Player\] Media pipeline failure:', reason\)/, 'the kernel text still reaches the log')
assert.match(player, /page\.playbackFailedMedia/, 'an online track with no reason says it could not decode')

const i18n = i18nText()
const mediaKey = (i18n.match(/'page\.playbackFailedMedia':/g) ?? []).length
assert.equal(mediaKey, 2, 'the fallback sentence exists in both locales')

// The Host half: a CDN refusal is retried with a fresh address and then reported with its status.
const route = read('src/host/http/routes/online.js') + '\n' + read('src/host/http/routes/online/stream.js') + '\n' + read('src/host/http/routes/online/streaming.js')
assert.match(route, /function retriableCdnStatus\(status\)/)
assert.match(route, /function cdnFailureMessage\(status\)/, 'the status is turned into a sentence')
assert.match(route, /upstreamStatus: Number\(upstream\.status\) \|\| 0/, 'the CDN status travels to the client')
assert.match(route, /retryUrl\.searchParams\.set\('refresh'/, 'a refusal is retried with a fresh signature')

console.log('online-stream-errors.test.mjs ok')

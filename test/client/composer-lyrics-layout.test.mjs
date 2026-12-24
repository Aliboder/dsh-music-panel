/**
 * The composer lyric strip must survive the host's hero (empty-session) layout.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import vm from 'node:vm'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { themeCss } from './helpers/theme-css.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const theme = themeCss()
const rule = theme.slice(theme.indexOf('.mp-composer-lyrics{'), theme.indexOf('.mp-composer-lyric-icon{'))

test('the strip keeps its own height in a tight composer stack', () => {
  assert.match(rule, /flex:0 0 auto/, 'flex: none prevents the hero stack from squeezing it')
  assert.match(rule, /min-height:calc\(24px \+ var\(--dsh-content-font-delta,0px\)\)/)
  assert.doesNotMatch(rule, /[^-]height:calc\(24px/, 'no fixed height that a flex parent can shrink')
  assert.match(rule, /overflow:visible/, 'the outer box does not clip the line')
})

test('the viewport still owns the horizontal clip', () => {
  const viewport = theme.slice(theme.indexOf('.mp-composer-lyric-viewport{'), theme.indexOf('.mp-composer-lyric-layer{'))
  assert.match(viewport, /height:calc\(22px \+ var\(--dsh-content-font-delta,0px\)\)/)
  assert.match(viewport, /padding-inline:5px/, 'stable horizontal insets at entry and exit')
  const mainAt = theme.indexOf('.mp-composer-lyric-main{')
  const mainRule = theme.slice(mainAt, theme.indexOf('}', mainAt) + 1)
  assert.doesNotMatch(mainRule, /overflow:hidden/, 'only the viewport clips the original')
  assert.match(viewport, /overflow:hidden/)
})

test('a narrow strip lets the translation yield instead of overlapping the original', () => {
  const mainAt = theme.indexOf('.mp-composer-lyric-main{')
  const mainRule = theme.slice(mainAt, theme.indexOf('}', mainAt) + 1)
  assert.match(mainRule, /flex:0 0 auto/, 'the original keeps its own box: a shrunk nowrap box paints over its neighbour')
  const transAt = theme.indexOf('.mp-composer-lyric-trans{')
  const transRule = theme.slice(transAt, theme.indexOf('}', transAt) + 1)
  assert.match(transRule, /flex:0 1 auto/, 'the translation is the one that shrinks')
  assert.match(transRule, /overflow:hidden/)
  assert.match(transRule, /text-overflow:ellipsis/)
})
function composerRuntime() {
  const ctx = vm.createContext({ console, Intl, TextDecoder, TextEncoder, URL, setTimeout, clearTimeout, atob })
  ctx.window = ctx
  for (const file of [
    'render/lyrics/lyrics.bundle.js', 'services/lyrics/folia-bridge.js', 'services/lyrics/prepare.js',
    'components/ui/now-playing/lyrics-timing.js', 'components/ui/composer/text.js',
    'components/ui/composer/clock.js', 'components/ui/composer/lyric-text.js',
  ]) vm.runInContext(readFileSync(join(root, 'src/client', file), 'utf8'), ctx, { filename: file })
  return ctx
}

test('plain LRC stays whole, even when the parser supplied estimated words', async () => {
  const api = composerRuntime()
  const doc = await api.MPFoliaLyrics.parse({ type: 'local', lrcContent: '[00:01.00]雨过长街\n[00:03.00]远处的灯' })
  assert.ok(doc.lines[0].words.length)
  const rows = api.composerLyricRows({ lyrics: doc.lines, isWordByWord: doc.isWordByWord })
  assert.equal(rows[0].text, '雨过长街')
  assert.equal(api.composerSegments(rows[0]).length, 0)
})

test('Folia segments keep QRC spaces, split multiword phrases and write only changed fills', () => {
  const api = composerRuntime()
  const row = api.composerLyricRows({ lyrics: [{
    fullText: 'A B文', startTime: 0, endTime: 3,
    words: [{ text: 'A B ', startTime: 0, endTime: 2 }, { text: '文', startTime: 2, endTime: 3 }],
  }], isWordByWord: true })[0]
  const segments = api.composerSegments(row)
  assert.equal(segments.map(s => s.text).join(''), 'A B 文')
  assert.equal(segments[0].endTime, 1)
  const writes = []
  const nodes = segments.map((s, i) => s.timed ? { style: { setProperty: (key, value) => writes.push([i, key, value]) } } : null)
  const painted = []
  api.composerPaintSegments(segments, nodes, painted, 0.25, false)
  assert.deepEqual(writes[0], [0, '--remote-fill', '25%'])
  writes.length = 0
  api.composerPaintSegments(segments, nodes, painted, 0.266, false)
  assert.deepEqual(writes, [[0, '--remote-fill', '26.6%']])
  api.composerPaintSegments(segments, nodes, painted, 0.266, true)
  assert.equal(painted[0], 100)
  assert.equal(api.composerSegments({ ...row, text: 'wrong' }).length, 0)
})

test('the composer samples the active deck with clip and both offsets, or the external clock', () => {
  const api = composerRuntime()
  api.player = { getPlaybackTime: () => ({ currentTime: 1.25, clipStartMs: 30000 }) }
  api.mpExternalSeconds = () => 7.25
  assert.equal(api.composerPlaybackSeconds(false, 300, -50), 31)
  assert.equal(api.composerPlaybackSeconds(true, 300, -50), 7)
})

test('the single layer hands off at the 50 ms line boundary without changing horizontal layout', () => {
  const api = composerRuntime()
  const rows = [{ time: 1 }, { time: 4 }]
  assert.equal(api.lyricActiveIndex(rows, 3.94), 0)
  assert.equal(api.lyricActiveIndex(rows, 3.95), 1)
  assert.ok(api.composerLineMotion(3.94, 1, 4).y < 0)
  assert.ok(api.composerLineMotion(3.96, 4, 7).y > 0)
  assert.equal(api.composerLineMotion(4.12, 4, 7).opacity, 1)
  assert.equal(api.composerLineMotion(3.96, 4, 4.6).y, 0)
  assert.equal(api.composerLineMotion(3.96, 4, 7, false, true).opacity, 1)
  assert.doesNotMatch(theme, /mp-composer-lyric-(?:leave|enter)|mp-composer-lyric-word\.is-current/)
})

test('long lyrics follow the sung word, clamp at the last glyph and page without word timing', () => {
  const api = composerRuntime()
  const geometry = { travel: 200, width: 100, boxes: [{ start: 1, end: 4, left: 0, right: 300 }] }
  const position = (time, reduced = false) => api.composerScrollPosition(geometry, time, 1, 4, reduced)
  assert.equal(api.composerScrollPosition(null, 3, 1, 4, false), 0)
  assert.equal(position(1.5), 0)
  assert.equal(position(2.5), 84)
  assert.equal(position(2.5, true), 80)
  assert.equal(position(4.5), 200)
  geometry.boxes = []
  assert.equal(position(1.2), 0)
  assert.equal(position(2.1), position(2.3))
  assert.equal(position(3.99), 200)
})

test('a sustained word can lift, and typing or reduced motion cancels it without changing the clock', () => {
  const api = composerRuntime()
  const node = { style: { setProperty() {} } }
  const paint = (duration, enabled, reduced) => {
    api.composerPaintSegments([{ timed: true, startTime: 0, endTime: duration }], [node], [], duration / 2, reduced, enabled)
    return node.style.transform
  }
  assert.equal(paint(0.419, true, false), '')
  assert.equal(paint(0.42, true, false), 'translateY(-1.300px)')
  assert.equal(paint(0.6, false, false), '')
  assert.equal(paint(0.6, true, true), '')
  assert.equal(api.composerLineMotion(3.97, 4, 7, true).y, 0)
})

test('input and IME activity are scoped to the composer and release their timer/listeners', () => {
  const api = composerRuntime()
  const handlers = new Map()
  let timer = null
  api.setTimeout = (fn, ms) => { assert.equal(ms, 1200); timer = fn; return 1 }
  api.clearTimeout = () => { timer = null }
  const seat = {
    addEventListener: (name, fn) => handlers.set(name, fn),
    removeEventListener: name => handlers.delete(name),
  }
  const clock = { typing: false }
  const stop = api.composerTypingActivity({ closest: () => seat }, clock)
  const dispatch = (type, input = true) => handlers.get(type)({ type, target: { closest: () => input } })
  dispatch('input', false)
  assert.equal(clock.typing, false)
  dispatch('compositionstart')
  dispatch('input')
  assert.equal(timer, null)
  assert.equal(clock.typing, true)
  dispatch('compositionend')
  timer()
  assert.equal(clock.typing, false)
  dispatch('input')
  stop()
  assert.equal(timer, null)
  assert.equal(handlers.size, 0)
  assert.equal(clock.typing, false)
})

console.log('composer-lyrics-layout.test.mjs ok')

/**
 * 输入框歌词：逐词 span 之间要回填原文的空格。
 * 回归：Folia 的 words 不含空格，inline-block 直接相邻会把英文单词粘成一片。
 */
import assert from 'node:assert/strict'
import test from 'node:test'

global.window = {
  __ModuleLoader__: { load(definition) { globalThis.__dshMusicDef = definition } },
  localStorage: { getItem: () => null, setItem() {} },
  addEventListener() {}, removeEventListener() {}, dispatchEvent() {},
  setTimeout: (callback) => setTimeout(callback, 0), clearTimeout: (id) => clearTimeout(id),
  matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
  requestAnimationFrame: (callback) => setTimeout(callback, 16), cancelAnimationFrame: (id) => clearTimeout(id),
}
global.document = {
  head: { appendChild() {} },
  createElement() { return { dataset: {}, textContent: '', style: {}, remove() {}, appendChild() {} } },
  documentElement: { getAttribute: () => 'zh-CN' },
  visibilityState: 'visible', addEventListener() {}, removeEventListener() {}, querySelector: () => null,
}
if (typeof global.navigator === 'undefined') global.navigator = { language: 'zh-CN' }
const React = {
  createElement: (type, props, ...children) => ({ type, props, children }),
  useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
  useEffect() {}, useLayoutEffect() {}, useRef: (initial) => ({ current: initial }),
  useMemo: (factory) => factory(), useCallback: (factory) => factory, useContext: () => null,
  createContext: (value) => ({ Provider: (props) => props.children, Consumer: () => null, _currentValue: value }),
  lazy: () => () => null, Suspense: (props) => (props && props.children) || null,
  memo: (component) => component, forwardRef: (render) => render,
  Component: class Component { constructor(props) { this.props = props; this.state = {} } setState() {} },
}
await import('../../client.js')
const api = globalThis.__dshMusicDef.factory(() => React)
const chunksOf = api.__internals.composerWordChunks
assert.equal(typeof chunksOf, 'function', 'the composer exposes its chunk helper to tests')

function joinChunks(chunks) {
  return chunks.map((chunk) => (chunk.word === undefined ? chunk.glue : chunk.word.text)).join('')
}

test('English words keep the original spaces between them', () => {
  const words = [
    { text: 'I', start: 0, end: 0.2 },
    { text: 'should', start: 0.2, end: 0.5 },
    { text: 'get', start: 0.5, end: 0.8 },
  ]
  const chunks = chunksOf(words, 'I should get')
  assert.ok(chunks, 'chunks resolve when every word is found in the line')
  assert.equal(joinChunks(chunks), 'I should get', 'reconstructed text keeps every original space')
  assert.deepEqual(chunks.filter((chunk) => chunk.word === undefined).map((chunk) => chunk.glue), [' ', ' '], 'each inter-word space is its own glue chunk')
})

test('CJK characters stay contiguous (no spaces invented)', () => {
  const words = [
    { text: '你', start: 0, end: 0.2 },
    { text: '好', start: 0.2, end: 0.4 },
  ]
  const chunks = chunksOf(words, '你好')
  assert.equal(joinChunks(chunks), '你好')
  assert.equal(chunks.some((chunk) => chunk.word === undefined), false, 'no glue between CJK characters')
  assert.deepEqual(chunks.filter((chunk) => chunk.word !== undefined).map((chunk) => chunk.word.latin), [false, false], 'CJK characters do not get extra margins')
})

test('punctuation outside the words is preserved', () => {
  const words = [
    { text: 'Sakura', start: 0, end: 0.4 },
    { text: 'Tears', start: 0.4, end: 0.8 },
    { text: '樱花泪', start: 0.8, end: 1.2 },
  ]
  const chunks = chunksOf(words, 'Sakura Tears (樱花泪)')
  assert.equal(joinChunks(chunks), 'Sakura Tears (樱花泪)')
})

test('falls back to the whole line when a word cannot be located', () => {
  const chunks = chunksOf([{ text: 'missing', start: 0, end: 1 }], 'a different line')
  assert.equal(chunks, null, 'the caller must fall back rather than render a wrong order')
})


test('word-internal trailing spaces survive an inline-block span (QRC style)', () => {
  const words = [
    { text: "Don't ", start: 0, end: 0.4 },
    { text: 'back ', start: 0.4, end: 0.8 },
    { text: 'down', start: 0.8, end: 1.2 },
  ]
  const chunks = chunksOf(words, "Don't back down")
  assert.ok(chunks)
  assert.equal(joinChunks(chunks), "Don't back down")
  assert.deepEqual(chunks.filter((chunk) => chunk.word !== undefined).map((chunk) => chunk.word.text), ["Don't", 'back', 'down'])
  assert.deepEqual(chunks.filter((chunk) => chunk.word !== undefined).map((chunk) => chunk.word.latin), [true, true, true], 'Latin words carry the breathing-room flag')
})

test('word-internal spaces are restored even when fullText has none', () => {
  const words = [
    { text: "Don't ", start: 0, end: 0.4 },
    { text: 'back ', start: 0.4, end: 0.8 },
    { text: 'down ', start: 0.8, end: 1.2 },
  ]
  const chunks = chunksOf(words, "Don'tbackdown")
  assert.ok(chunks)
  assert.equal(joinChunks(chunks), "Don't back down")
})

test('whitespace-only words are not double counted', () => {
  const text = 'a b'
  const words = Array.from(text).map((char, index) => ({ text: char, start: index * 0.1, end: index * 0.1 + 0.1 }))
  const chunks = chunksOf(words, text)
  assert.equal(joinChunks(chunks), text)
})

test('accent colour prefers the picked hex and falls back to the theme', () => {
  const accentOf = api.__internals.composerLyricAccent
  assert.equal(accentOf('#ff7ab6', null), '#ff7ab6')
  assert.equal(accentOf('', null), '')
  assert.equal(accentOf('not-a-colour', null), '')
})

test('follow mode turns the cover accent into a readable hsl colour', () => {
  const accentOf = api.__internals.composerLyricAccent
  const colour = accentOf('follow', { h: 210, s: 20, l: 30 })
  assert.match(colour, /^hsl\(210 (45|90)% (60|78)%\)$/)
  assert.equal(accentOf('follow', null), '')
})
console.log('composer-lyric-spacing.test.mjs ok')
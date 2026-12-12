/**
 * The composer lyric strip must survive the host's hero (empty-session) layout.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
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
  assert.match(viewport, /padding-inline:5px/, 'room for the enlarged word on both sides')
  const mainAt = theme.indexOf('.mp-composer-lyric-main{')
  const mainRule = theme.slice(mainAt, theme.indexOf('}', mainAt) + 1)
  assert.doesNotMatch(mainRule, /overflow:hidden/, 'the content box must not clip a scaled word')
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
console.log('composer-lyrics-layout.test.mjs ok')

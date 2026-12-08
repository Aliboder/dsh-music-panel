/**
 * The player chrome auto-hide is a port of Folia's usePlayerChromeAutoHide:
 * window-level mouseout/mousemove, with the idle delay configurable at 1–5 s.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { themeCss } from './helpers/theme-css.mjs'
import { playerSheetSrc } from './helpers/player-sheet-src.mjs'

const ROOT = join(import.meta.dirname, '..', '..')
// 自动隐藏在 now-playing/chrome-autohide.js（批次 5 从 index.js 提出）。
const source = [
  'src/client/components/ui/now-playing/index.js',
  'src/client/components/ui/now-playing/chrome-autohide.js',
  'src/client/components/ui/now-playing/lyricControls.js',
].map((file) => readFileSync(join(ROOT, file), 'utf8')).join('\n')
const sheet = playerSheetSrc()
const theme = themeCss()

test('player chrome follows Folia auto-hide timing', () => {
  assert.match(source, /window\.addEventListener\('mouseout'/, 'leaving the window is observed')
  assert.match(source, /window\.addEventListener\('mousemove'/, 'movement wakes the chrome')
  assert.match(source, /window\.addEventListener\('wheel'/, 'wheel wakes the chrome')
  assert.match(source, /playerChromeAutoHideSeconds/, 'the idle delay comes from the preference')
  assert.match(source, /schedule\(autoHideDelayMs\)/, 'the configured delay schedules the hide')
  assert.match(source, /function onOut[\s\S]{0,220}schedule\(autoHideDelayMs\)/, 'leaving the window also waits the configured delay')
  assert.match(source, /var held = false/, 'pointer hold keeps the chrome up')
})

test('always-hidden is gone so the settings button cannot disappear forever', () => {
  assert.doesNotMatch(source, /always-hidden/, 'the player no longer has a pinned-hidden mode')
  assert.doesNotMatch(sheet, /always-hidden/, 'the settings control no longer offers it')
  assert.match(sheet, /playerChromeAutoHideSeconds/, 'the delay control is rendered')
})

test('hidden chrome targets the controls that actually render', () => {
  assert.match(theme, /\.mp-np\.is-chrome-hidden \.mp-np-pill/, 'the transport pill hides')
  assert.match(theme, /\.mp-np\.is-chrome-hidden \.mp-np-secondary/, 'the secondary actions hide')
})

test('player chrome no longer listens on the page root only', () => {
  assert.doesNotMatch(source, /root\.addEventListener\('pointermove'/, 'Folia listens on window, not the stage root')
})

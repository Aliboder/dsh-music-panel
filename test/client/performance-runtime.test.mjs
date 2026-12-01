/** Folia runtime guardrails: hidden work, frame cap, render quality. */
import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (path) => readFileSync(join(root, path), 'utf8')

test('performance defaults follow Folia', () => {
  const prefs = read('src/client/stores/prefs.js')
  assert.match(prefs, /visualizerFrameRate: 'off'/)
  assert.match(prefs, /lyricRenderScale: 1/)
  assert.match(prefs, /lyricAntialias: 'auto'/)
})

test('the hidden player does not drive time or mount GPU stages', () => {
  const page = read('src/client/components/ui/now-playing/index.js')
  assert.match(page, /usePlayerTime\(props\.open === true && pageHidden !== true\)/)
  assert.match(page, /var foliaBackdrop = props\.open === true && pageHidden !== true/)
  assert.match(page, /var lyricStage = props\.open === true && staged === true && pageHidden !== true/)
})

test('the sidebar waveform pauses while hidden and runs at 10 Hz', () => {
  const plugin = read('src/client/app/plugin.js')
  assert.match(plugin, /pageHidden === true \|\| snap\.playing !== true/)
  assert.match(plugin, /now - last >= 100/)
  assert.match(plugin, /\[snap\.playing, snap\.queue\.length, pageHidden\]/)
})

test('lyric canvases read the shared quality prefs', () => {
  const canvas = read('src/client/render/canvas-stage.js')
  const pixi = read('src/client/render/pixi-stage.js')
  const three = read('src/client/render/three-stage.js')
  assert.match(canvas, /mpLyricPixelRatio\(Math\.min\(2, window\.devicePixelRatio \|\| 1\), mpLyricRenderScale\(\)\)/)
  assert.match(pixi, /antialias: mpLyricAntialias\(true\)/)
  assert.match(pixi, /resolution: mpLyricPixelRatio/)
  assert.match(three, /antialias: mpLyricAntialias\(true\)/)
  assert.match(three, /setPixelRatio\(mpLyricPixelRatio/)
})

test('the performance settings expose all three Folia controls', () => {
  const settings = read('src/client/components/ui/settings.js')
  assert.match(settings, /settings\.visualizerFrameRate/)
  assert.match(settings, /settings\.lyricRenderScale/)
  assert.match(settings, /settings\.lyricAntialias/)
  assert.match(settings, /mpSetGlobalFrameRate\(next\)/)
})

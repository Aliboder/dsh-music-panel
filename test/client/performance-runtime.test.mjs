/** Folia runtime guardrails: hidden work, frame cap, render quality. */
import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { prefsSrc } from './helpers/prefs-src.mjs'
import { settingsSrc } from './helpers/settings-src.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (path) => readFileSync(join(root, path), 'utf8')

test('performance defaults follow Folia', () => {
  const prefs = prefsSrc()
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
const settings = settingsSrc()
  assert.match(settings, /settings\.visualizerFrameRate/)
  assert.match(settings, /settings\.lyricRenderScale/)
  assert.match(settings, /settings\.lyricAntialias/)
  assert.match(settings, /mpSetGlobalFrameRate\(next\)/)
})
test('the lyric parser runs in a worker when the browser allows it', () => {
  const source = read('src/client/render/lyrics/worker-inline.ts')
  const worker = read('src/client/render/lyrics/worker-source.js')
  assert.match(source, /new Worker\(url\)/)
  assert.match(source, /MP_LYRIC_WORKER_SOURCE/)
  assert.ok(worker.length > 1000, 'worker source is bundled')
  assert.match(worker, /parseLyricsByFormat|normalizeWorkerFormat/)
})

test('the performance ladder follows Folia order', () => {
  const source = read('src/client/utils/perf-check.js')
  assert.match(source, /if \(antialiased\) next\(\{ antialias: 'off' \}\)/)
  assert.match(source, /if \(current\.scale > 0\.75\) next\(\{ scale: 0\.75 \}\)/)
  assert.match(source, /next\(\{ frameRate: 60 \}\)/)
  assert.match(source, /if \(steps\[steps\.length - 1\]\.settings\.scale > 0\.5\) next\(\{ scale: 0\.5 \}\)/)
})

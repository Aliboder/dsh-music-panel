/**
 * Folia shell backgrounds: boundary contract.
 *
 * The six background renderers are Folia's files; what this plugin owns is the config
 * the host builds (mode, URL list, defaults) and the registry the picker reads. The test
 * loads client.js with the same React mock as the smoke test and checks both.
 */

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chunkRequire } from './helpers/chunk-require.mjs'

global.window = {
  __ModuleLoader__: {
    load(definition) {
      globalThis.__dshMusicDef = definition
    },
  },
  localStorage: {
    getItem() {
      return null
    },
    setItem() {},
  },
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent() {},
  setTimeout(callback) {
    return setTimeout(callback, 0)
  },
  clearTimeout(id) {
    clearTimeout(id)
  },
  matchMedia() {
    return { matches: false, addEventListener() {}, removeEventListener() {} }
  },
}

global.document = {
  head: { appendChild() {} },
  createElement() {
    return { dataset: {}, textContent: '', remove() {} }
  },
  documentElement: { getAttribute: () => 'zh-CN' },
  visibilityState: 'visible',
  addEventListener() {},
  removeEventListener() {},
}

if (typeof global.navigator === 'undefined') {
  global.navigator = { language: 'zh-CN' }
}

const React = {
  createElement: (type, props, ...children) => ({ type, props, children }),
  useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
  useEffect() {},
  useRef: (initial) => ({ current: initial }),
  useMemo: (factory) => factory(),
  useCallback: (factory) => factory,
  Component: class Component {
    constructor(props) {
      this.props = props
      this.state = {}
    }

    setState() {}
  },
}

await import('../../client.js')

const definition = globalThis.__dshMusicDef
const api = definition.factory(chunkRequire((name) => {
  assert.equal(name, 'react')
  return React
}))

api.apply({
  effect(factory) {
    return factory()
  },
  slots: {
    inject(name, callback) {
      callback()
      return () => {}
    },
    register() {
      return () => {}
    },
  },
})

const internals = api.__internals
assert.ok(internals, 'client exposes its internals to tests')
await internals.loadFoliaVisual()

const bg = internals.FOLIA_BG
assert.ok(bg, 'the compiled Folia backgrounds bundle must load')
assert.equal(typeof bg.VisualizerBackgroundRenderer, 'function')
assert.ok(bg.FirstFrameContext.Provider, '播放页能接收 Folia 背景的首帧通知')
assert.deepEqual(
  [...bg.VISUALIZER_BACKGROUND_MODE_IDS].sort(),
  ['common', 'latent', 'monet', 'nomand', 'sora', 'url'],
)
assert.equal(bg.DEFAULT_VISUALIZER_BACKGROUND_MODE, 'latent')
assert.ok(bg.DEFAULT_LATENT_BACKGROUND_TUNING)
assert.ok(bg.DEFAULT_MONET_BACKGROUND_TUNING)
assert.ok(bg.DEFAULT_NOMAND_BACKGROUND_TUNING)
assert.ok(bg.DEFAULT_SORA_BACKGROUND_TUNING)

// Every registry entry is Folia's and carries a renderer.
assert.equal(bg.VISUALIZER_BACKGROUND_REGISTRY.length, 6)
for (const entry of bg.VISUALIZER_BACKGROUND_REGISTRY) {
  assert.equal(typeof entry.mode, 'string')
  assert.equal(typeof entry.render, 'function')
  assert.ok(entry.labelFallback)
}

const config = internals.foliaBackgroundConfig('latent', '', false)
assert.equal(config.mode, 'latent')
assert.equal(config.transparent, false)
assert.equal(config.latent.tuning.displayMode, bg.DEFAULT_LATENT_BACKGROUND_TUNING.displayMode)
assert.deepEqual(config.url.items, [])

const urlConfig = internals.foliaBackgroundConfig('url', 'https://example.com', false)
assert.equal(urlConfig.mode, 'url')
assert.equal(urlConfig.url.items.length, 1)
assert.equal(urlConfig.url.selectedId, 'custom')

const custom = internals.foliaBackgroundConfig('monet', '', false, 'mesh', 'cover-only', {
  commonBackgroundTuning: { opacity: 0, disableVignette: true }, monetBackgroundImage: { id: 'a', url: 'blob:example' },
  monetBackgroundTuning: { backgroundSource: 'uploaded-global', backgroundBlurPx: 100, backgroundDriftEnabled: false },
  nomandBackgroundTuning: { effect: 'lens-distortion', lensDistortionBulge: -2 },
  latentBackgroundTuning: { meshSpeed: 0, dynamicOnlyInPlayer: false }, soraBackgroundTuning: { blank: true },
  bgUrls: [{ id:'x', url:'ftp://bad' }, { id:'one', url:'example.com' }, { id:'two', url:'example.org' }], bgUrlSelectedId:'two',
})
assert.equal(custom.common.opacity, 0)
assert.equal(custom.common.disableVignette, true)
assert.equal(custom.customImage.id, 'a')
assert.equal(custom.monet.tuning.backgroundSource, 'uploaded-global')
assert.equal(custom.monet.tuning.backgroundBlurPx, 60)
assert.equal(custom.monet.tuning.backgroundDriftEnabled, false)
assert.equal(custom.nomand.tuning.lensDistortionBulge, -1)
assert.equal(custom.latent.tuning.meshSpeed, 0)
assert.equal(custom.latent.tuning.dynamicOnlyInPlayer, false)
assert.equal(custom.latent.tuning.displayMode, 'mesh')
assert.equal(custom.sora.tuning.blank, true)
assert.deepEqual(custom.url.items.map(item => item.url), ['https://example.com/', 'https://example.org/'])
assert.equal(custom.url.selectedId, 'two')

const none = internals.foliaBackgroundConfig('none', '', false)
assert.equal(none.transparent, true)
assert.equal(none.mode, 'latent', 'none falls back to Folia default but draws nothing')

const transparent = internals.foliaBackgroundConfig('sora', '', true)
assert.equal(transparent.transparent, true)

// React 18 host: Folia runs React 19, where a function component receives `ref` as a
// normal prop. Under React 18 the vendored paper-shaders wrappers would drop it, so
// latent's paperShaderMount stays null and the per-frame speed/distortion (the audio
// response and the pause slowdown) never run. The committed bundle must carry the
// forwardRef wrappers.
const backgroundsSource = readFileSync(
  new URL('../../src/folia-build/backgrounds.bundle.js', import.meta.url),
  'utf8',
)
assert.match(
  backgroundsSource,
  /forwardRef\(function DitheringImpl\(/,
  'the paper-shaders Dithering wrapper forwards its ref under React 18',
)
assert.match(
  backgroundsSource,
  /forwardRef\(function MeshGradientImpl\(/,
  'the paper-shaders MeshGradient wrapper forwards its ref under React 18',
)
assert.match(
  backgroundsSource,
  /forwardRef\(function FlutedGlassImpl\(/,
  'the paper image shaders used by nomand forward their refs under React 18',
)

console.log('folia-backgrounds.test.mjs ok')

assert.equal(typeof bg.VisualizerRenderer, 'function')
const styles = internals.FOLIA_STYLES.FOLIA_STYLE_ENTRIES
const background = internals.foliaBackgroundConfig('common', '', false)
for (const id of ['machi', 'metaphor', 'still', 'tune']) assert.equal(styles[id].background, false)
for (const disabled of [true, false]) {
  assert.equal(styles.fume.background({ background, fumeTuning: { disableGeometricBackground: disabled } }).common.disableGeometricBackground, disabled)
}
for (const behind of ['street', 'aquarium', 'backdrop']) {
  const props = { background, visualizerTunings: { nebbia: { behind } } }
  assert.equal(styles.nebbia.background(props).transparent, behind !== 'backdrop')
}

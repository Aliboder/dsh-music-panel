/**
 * Folia lyric styles: registry contract.
 *
 * The style renderers are Folia's files; the plugin owns the explicit registry, the
 * mode/label metadata and the host adapter. This test loads client.js with the mock
 * React used by the smoke tests and checks that every compiled entry is registered and
 * that Folia classic is the default/fallback style.
 */

import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chunkRequire } from './helpers/chunk-require.mjs'
import { loadFragments } from './helpers/fragment.mjs'
import { i18nText } from './helpers/i18n-dict.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

global.window = {
  __ModuleLoader__: {
    load(definition) {
      globalThis.__dshMusicDef = definition
    },
  },
  localStorage: {
    // 旧版首次拖动只写强度，首次关掉效果只写开关。播放页启动时尚未打开设置面板。
    getItem: key => key === 'music.prefs.v2' ? JSON.stringify({
      lyricBeatEffects: { 'hanabi.beatBursts': { strength: 0.7 }, 'hanabi.beatPulse': { on: false } },
    }) : null,
    setItem() {},
  },
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent() {},
  setTimeout: (callback) => setTimeout(callback, 0),
  clearTimeout: (id) => clearTimeout(id),
  matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
  requestAnimationFrame: (callback) => setTimeout(callback, 16),
  cancelAnimationFrame: (id) => clearTimeout(id),
}

global.document = {
  head: { appendChild() {} },
  createElement() {
    return { dataset: {}, textContent: '', style: {}, remove() {}, appendChild() {} }
  },
  documentElement: { getAttribute: () => 'zh-CN' },
  visibilityState: 'visible',
  addEventListener() {},
  removeEventListener() {},
  querySelector: () => null,
}

if (typeof global.navigator === 'undefined') {
  global.navigator = { language: 'zh-CN' }
}

const React = {
  createElement: (type, props, ...children) => ({ type, props, children }),
  useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
  useEffect() {},
  useLayoutEffect() {},
  useRef: (initial) => ({ current: initial }),
  useMemo: (factory) => factory(),
  useCallback: (factory) => factory,
  useContext: () => null,
  createContext: (value) => ({ Provider: (props) => props.children, Consumer: () => null, _currentValue: value }),
  lazy: () => () => null,
  Suspense: (props) => (props && props.children) || null,
  memo: (component) => component,
  forwardRef: (render) => render,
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
// 首次渲染时尚未执行 effect，歌词分包和样式自己的 React.lazy 都不能用纯文本占位。
const monet = internals.mpStyleOf('monet').render({ lines: [{ text: 'First line' }] })
const pendolo = internals.mpStyleOf('pendolo').render({ lines: [{ text: 'First line' }] })
const pending = monet.type(monet.props)
assert.equal(pending.type, React.Suspense)
assert.equal(pending.props.fallback, null)
assert.equal(pending.children[0], null)
assert.equal(pendolo.type, monet.type)
assert.equal(pendolo.type(pendolo.props).children[0], null)
await internals.loadFoliaVisual()
const loaded = monet.type(monet.props)
assert.equal(loaded.type, pending.type, 'the same boundary stays mounted while the style loads')
assert.equal(loaded.children[0].props.mode, 'monet')
assert.ok(pendolo.type(pendolo.props))
const styles = internals.FOLIA_STYLES

test('20 个样式的上游参数、偏好归一化、舞台入口与独立画质不能失配', () => {
  const prefs=structuredClone(internals.prefsStore.get())
  const read = file => readFileSync(join(ROOT, 'src/client', file), 'utf8')
  const normalize = new Function('PREF_DEFAULTS', [
    read('render/render-quality.js'), read('components/library/tools.bundle.js'), read('stores/prefs/tuning-normalize.js'),
    'return normalizeTuningPrefs',
  ].join('\n'))(structuredClone(prefs))
  const quality = new Function(read('render/render-quality.js') + '\nreturn MP_QUALITY_STYLES')()
  const panels = join(ROOT, 'folia/src/components/visualizer')
  const controls = readdirSync(panels, { recursive: true })
    .filter(file => /(?:settings.*|entry)[.]tsx$/i.test(file))
    .map(file => readFileSync(join(panels, file), 'utf8'))
    .concat(readFileSync(join(ROOT, 'src/folia-build/studio-entry.tsx'), 'utf8')).join('\n')
  const stage = read('render/folia/folia-stage.js')
  const all = styles.FOLIA_TUNING_DEFAULTS
  const modes = Object.keys(styles.FOLIA_STYLE_ENTRIES)
  const missing = []
  normalize(prefs)
  for (const id of modes) {
    if (id === 'still') continue
    const target = prefs[id + 'Tuning'] || {}
    assert.ok(all[id], id + ' 缺少上游默认值')
    for (const option of Object.keys(all[id])) {
      const key = ({ translationScale: 'translationFontScale', colorMode: id + 'ColorMode' })[option] || option
      if (key === 'render') {
        if (!quality.includes(id)) missing.push(id + '.render')
        continue
      }
      if (!(key in target)) missing.push('prefs ' + id + '.' + key)
      // 心象的原版面板也不暴露宽度和旧光束参数。上游读入时固定关闭光束。
      if (id === 'cadenza' && ['widthRatio', 'beamIntensity'].includes(key)) continue
      if (!controls.includes(option)) missing.push('panel ' + id + '.' + key)
    }
    if (!stage.includes('prefs.' + id + 'Tuning')) missing.push('stage ' + id)
  }
  assert.equal(modes.length, 20)
  assert.equal(Object.keys(all).length, 19)
  assert.deepEqual(missing, [])
  prefs.miroTuning = { transparent: true, snowNight: true, themeColorMix: 2, swapTranslation: true }
  prefs.nebbiaTuning.directWrite = true
  for (const id of ['classic', 'partita', 'cadenza', 'fume']) prefs[id + 'Tuning'].handwriting = true
  normalize(prefs)
  assert.deepEqual(prefs.miroTuning, { transparent: true, snowNight: false, themeColorMix: 1, swapTranslation: true, keywordColors: true })
  assert.equal(prefs.nebbiaTuning.directWrite, true)
  for (const id of ['classic', 'partita', 'cadenza', 'fume']) assert.equal(prefs[id + 'Tuning'].handwriting, true)
  const decorate = internals.FOLIA_BG.applyAiThemeDecorationPreference
  const original = { wordColors: ['a'], lyricsIcons: ['Moon'] }
  assert.deepEqual(decorate(original, false, true), { wordColors: [], lyricsIcons: ['Moon'] })
  assert.deepEqual(decorate(original, true, false), { wordColors: ['a'], lyricsIcons: [] })
  assert.equal(decorate(original, true, true), original)
  for (const id of quality) {
    const value = { scale: 0.75, antialias: 'off' }
    prefs[id + 'Tuning'].render = value
    normalize(prefs)
    normalize(prefs)
    assert.deepEqual(prefs.lyricStyleQuality[id], value)
    assert.equal('render' in prefs[id + 'Tuning'], false)
  }
})

test('随机样式待解析和分包未到时不查空注册项，已显示的花火可单独关闭推镜', () => {
  const code = readFileSync(join(ROOT, 'src/client/render/folia/folia-stage.js'), 'utf8')
  const effects = new Function('FOLIA_BG', 'foliaStyleEntry', 'mpLookId', 'MP_BG_MODES',
    code.slice(0, code.indexOf('function foliaSongHandoff')) + '\nreturn mpStageBeatEffects')(
    internals.FOLIA_BG, id => styles.FOLIA_STYLE_ENTRIES[id], () => 'common', [])
  const prefs = { lyricStyle: 'random', lyricBeatEffects: internals.prefsStore.get().lyricBeatEffects }
  assert.deepEqual(prefs.lyricBeatEffects['hanabi.beatBursts'], { on: true, strength: 0.7 })
  assert.deepEqual(prefs.lyricBeatEffects['hanabi.beatPulse'], { on: false, strength: 1 })
  assert.deepEqual(effects('random', prefs, true), [])
  assert.deepEqual(effects('hanabi', prefs, false).map(e => e.id), ['hanabi.beatBursts'])
  assert.equal(effects('hanabi', prefs, true).length, 2)
})

test('原版节拍注册表按可见场景筛选，轻量模式只取节拍表，不启用分轨或退役效果', () => {
  const active = (mode, behind) => internals.FOLIA_BG.liveBeatEffects({
    smartBeat: { mode: 'on', effects: {} }, visualizerMode: mode,
    visualizerBackgroundMode: 'latent', nebbiaTuning: { behind },
  }).filter(effect => effect.source === 'beats').map(effect => effect.id)
  assert.deepEqual(Object.keys(styles.FOLIA_STYLE_ENTRIES).flatMap(mode => active(mode, 'aquarium')).sort(), [
    'diorama.ripple', 'hanabi.beatBursts', 'hanabi.beatPulse', 'machi.neonPulse', 'metaphor.annihilation',
    'nebbia.aquaBeat', 'sonnet.lensTear', 'tune.actorBeat',
  ])
  assert.deepEqual(active('nebbia', 'snowNight'), [])
})

test('HiFi 无浏览器频谱时复用节拍表，独立强度与总强度叠加并限幅', () => {
  const fx = styles.beatFx
  const clock = styles.createStageBeatClock('hifi', false, ['hanabi.beatBursts','hanabi.beatPulse'], 1.5,
    () => ({ bpm: 120, beatOffset: 0, downbeatOffset: 0, beatsPerBar: 4 }),
    { 'hanabi.beatBursts': { strength: 0.5 }, 'hanabi.beatPulse': { strength: 2 } })
  try {
    clock.tick({ currentTime: 30.4 }, null, null)
    clock.tick({ currentTime: 30.51 }, null, null)
    assert.equal(styles.getStageBeatSource(), 'profile')
    assert.equal(fx.getBeatFxLastBeat().t, 30.5)
    assert.equal(fx.getBeatEffectStrength('hanabi.beatBursts'), 0.75)
    assert.equal(fx.getBeatEffectStrength('hanabi.beatPulse'), 2)
  } finally { clock.stop() }
  assert.equal(styles.getStageBeatSource(), null)
})

test('自动混音结果接入 Folia 节拍时钟，按输出延迟触发，暂停、拖动和换歌时不补发', () => {
  const fx = styles.beatFx
  const clock = styles.createStageBeatClock('track', false, ['machi.neonPulse'], 0.75, () => ({
    bpm: 120, beatOffset: 0, downbeatOffset: 0, beatsPerBar: 4,
  }))
  const tick = (currentTime, extra) => clock.tick({ currentTime, ...extra }, { outputLatency: 0.04, baseLatency: 0.01 }, {})
  try {
    const before = fx.getBeatFxFiredCounts().beats
    tick(0.49)
    assert.equal(fx.getBeatEffectStrength('machi.neonPulse'), 0.75)
    assert.equal(fx.getBeatEffectStrength('machi.drumRipple'), 0)
    tick(0.53)
    assert.equal(fx.getBeatFxFiredCounts().beats, before)
    tick(0.56)
    assert.equal(fx.getBeatFxLastBeat().t, 0.5)
    tick(0.56, { paused: true })
    assert.equal(fx.isBeatFxHearing(), false)
    tick(1.99)
    tick(2.06)
    assert.equal(fx.getBeatFxLastDownbeat().t, 2)
    const count = fx.getBeatFxFiredCounts().beats
    tick(2.1, { seeking: true })
    assert.equal(fx.isBeatFxReady(), false)
    tick(36000.3)
    assert.equal(fx.getBeatFxFiredCounts().beats, count)
    assert.ok(fx.getBeatFxEvents().length < 300 && fx.getBeatFxEvents()[0].t > 35995)
    const ambient = styles.createStageBeatClock('other', true, ['tune.actorBeat'], 1, () => null)
    ambient.tick({ currentTime: 1 }, null, null)
    ambient.stop()
    assert.equal(fx.getBeatFxHeard().key, 'track')
  } finally {
    clock.stop()
  }
  assert.equal(fx.getBeatEffectStrength('machi.neonPulse'), 0)
  assert.equal(fx.isBeatFxReady(), false)
  assert.equal(fx.getBeatFxHeard().key, null)
})

test('未缓存音频只接受真实频谱连续起音，静音和跳转退回原画面', () => {
  const fx = styles.beatFx
  const driver = styles.createStageBeatClock('stream', false, ['tune.actorBeat'], 1, () => null)
  function frame(i, real = true, sound = true) {
    const power = sound && i % 10 === 1 ? 130 : 0
    driver.tick({ currentTime: i * 0.05 }, null, { bass: power, power, spectrum: new Uint8Array(real ? 64 : 0) })
  }
  try {
    for (let i = 0; i < 40; i++) frame(i, false)
    assert.equal(fx.isBeatFxReady(), false)
    for (let i = 40; i < 71; i++) frame(i)
    assert.equal(fx.isBeatFxReady(), false)
    for (let i = 71; i < 89; i++) frame(i)
    assert.equal(fx.isBeatFxReady(), true)
    assert.equal(fx.getBeatFxBeatPeriod(), 0.5)
    assert.ok(fx.getBeatFxLastBeat())
    for (let i = 89; i < 106; i++) frame(i, true, false)
    assert.equal(fx.isBeatFxReady(), false)
    for (let i = 106; i < 150; i++) frame(i)
    assert.equal(fx.isBeatFxReady(), true)
    frame(444)
    assert.equal(fx.isBeatFxReady(), false)
  } finally {
    driver.stop()
  }
})
assert.ok(styles, 'the compiled Folia styles bundle must load')
// The host merges each style's prefs over the bundle's exported defaults; metaphor
// (and any future style) is unusable without its defaults reaching the client.
assert.equal(styles.DEFAULT_METAPHOR_TUNING.cutPace, 1, 'metaphor defaults ride along with the bundle')
const entries = styles.FOLIA_STYLE_ENTRIES
assert.ok(entries, 'styles bundle exports FOLIA_STYLE_ENTRIES')

const expected = [
  'classic',
  'cappella',
  'machi',
  'still',
  'tilt',
  'partita',
  'pendolo',
  'claddagh',
  'cadenza',
  'fume',
  'monet',
  'lumiere',
  'sonnet',
  'tempera',
  'hanabi',
  'nebbia',
  'miro',
  'diorama',
  'metaphor',
  'tune',
]
assert.deepEqual(Object.keys(entries).sort(), [...expected].sort())
for (const mode of expected) {
  assert.equal(entries[mode].mode, mode)
  assert.equal(typeof entries[mode].render, 'function')
}

// A line-level source has no parser words; the legacy bridge must synthesize them,
// otherwise the word-driven styles (partita/cadenza) draw nothing.
{
  const converted = internals.legacyLinesToFolia([
    { time: 1, text: 'Fly, broken wings' },
    { time: 4, text: 'I know you are still with me' },
  ])
  assert.ok(converted[0].words.length > 1, 'line-level English gets parser-style words')
  assert.equal(converted[0].words[0].text, 'Fly,')
  const styleLines = internals.foliaStyleLines([
    { fullText: 'Fly, broken wings', startTime: 1, endTime: 4, words: [] },
  ], 'Fly', 'Mili')
  assert.ok(styleLines[0].words.length > 1, 'the style boundary repairs a missing word timeline')
}

// Folia's line index comes from the same lyric clock as the word sweep; gaps return -1.
{
  const lines = [
    { startTime: 1, endTime: 2 },
    { startTime: 3, endTime: 4, renderHints: { renderEndTime: 4.5 } },
  ]
  assert.equal(internals.foliaLineIndex(lines, 1.5), 0, 'inside the first line')
  assert.equal(internals.foliaLineIndex(lines, 2.5), -1, 'between lines is not the previous line')
  assert.equal(internals.foliaLineIndex(lines, 4.2), 1, 'renderEndTime extends the line')
  assert.equal(internals.foliaLineIndex(lines, 5), -1, 'after the last line')
}

assert.ok(Array.isArray(internals.FOLIA_STYLE_META))
assert.deepEqual(
  internals.FOLIA_STYLE_META.map((item) => item.id),
  ['tune', 'sonnet', 'tempera', 'lumiere', 'hanabi', 'machi', 'nebbia', 'miro', 'metaphor', 'classic', 'cadenza', 'partita', 'fume', 'tilt', 'claddagh', 'monet', 'cappella', 'diorama', 'still'],
  'style order follows the upstream entry order values',
)
assert.deepEqual(
  internals.FOLIA_STYLE_META.map((item) => item.id).filter((id) => id !== 'pendolo').sort(),
  [...expected].filter((id) => id !== 'pendolo').sort(),
)

// Folia's classic, monet and the machi engine all register through the same catalog.
const catalog = internals.mpStyleCatalog()
assert.equal(catalog[0].id, 'tune')
assert.equal(catalog[0].order, entries.tune.order)
assert.deepEqual(styles.DEFAULT_TUNE_TUNING, { character: 'original', scene: 'auto', keywordColors: true })
assert.equal(entries.tune.background, false)
assert.equal(entries.tune.beatEffects[0].id, 'tune.actorBeat')
assert.equal(typeof styles.TunePortrait, 'function')
const selected = { character: 'deepseek', scene: 'snow', keywordColors: false }
const view = entries.tune.render({ visualizerTunings: { tune: selected } })
for (const [key, value] of Object.entries(selected)) assert.equal(view.props[key], value, 'forward tune option ' + key)
for (const id of ['classic', 'monet', 'pendolo', ...expected]) {
  assert.ok(
    catalog.some((style) => style.id === id),
    `style ${id} is registered`,
  )
}
assert.equal(internals.mpStyleOf('classic').id, 'classic')

// ── the boundary helpers the renderers rely on ───────────────────────────────
// Folia's compiled Tailwind sheet is written against its theme variables. They now live in
// the generated sheet (scripts/build-folia-tw.mjs); without them every utility that uses one
// (spacing, blur, radii, text sizes) is dropped by the browser.
const foliaTailwind = readFileSync(join(ROOT, 'src/folia-build/folia-tailwind.js'), 'utf8')
assert.match(foliaTailwind, /--spacing:\s*0\.25rem/, 'the Tailwind spacing scale is defined')
assert.match(foliaTailwind, /--blur-2xl:\s*40px/, 'the blur scale the subtitle glow uses is defined')
assert.match(foliaTailwind, /--radius-2xl:\s*1rem/, 'the radius scale is defined')
assert.match(foliaTailwind, /--text-sm:\s*0\.875rem/, 'the text scale is defined')
assert.match(foliaTailwind, /--container-6xl:\s*72rem/, 'the container scale max-w-6xl needs is defined')
// The preflight equivalent is what makes ported DOM boxes (cappella bubbles) lay out.
const foliaBase = readFileSync(join(ROOT, 'src/folia-build/folia-base.js'), 'utf8')
assert.match(foliaBase, /\.mp-folia-visualizer/, 'the base layer is scoped to the visualizer subtree')
assert.match(foliaBase, /box-sizing:border-box/, 'border-box sizing is restored for ported components')

// The style host passes Folia's subtitle-background setting through.
const stylesHost = readFileSync(join(ROOT, 'src/client/render/folia/folia-styles.js'), 'utf8') + '\n' + readFileSync(join(ROOT, 'src/client/render/folia/folia-stage.js'), 'utf8')
assert.match(stylesHost, /subtitleOverlayBackground/, 'the subtitle background setting reaches the styles')
assert.match(stylesHost, /prefs\.subtitleOverlayBackground !== false/, 'it is on unless the listener turns it off')
const pendoloHost = readFileSync(join(ROOT, 'src/client/render/folia/folia-pendolo.js'), 'utf8')
assert.match(pendoloHost, /return h\(FoliaLazyStyle,/, 'pendolo uses the same clock and settings')

// Folia leaves `ui.waitingForMusic` empty; the renderers must not print the raw key.
const i18nShim = readFileSync(join(ROOT, 'src/folia-adapters/shims/i18n.ts'), 'utf8')
assert.match(i18nShim, /MP_FOLIA_T/, 'the ported styles translate through the plugin dictionary')
assert.doesNotMatch(i18nShim, /t: \(key: string\) => key/, 'the identity translation is gone')
  const i18nSource = i18nText()
assert.equal(
  (i18nSource.match(/'ui\.waitingForMusic': ''/g) || []).length,
  2,
  'both dictionaries define it as empty, as Folia does',
)
assert.match(i18nSource, /globalThis\.MP_FOLIA_T = t/, 'the dictionary is exposed to the styles bundle')

// The shared bottom subtitle clears the player page's transport pill. The plugin shim used to
// return 0, which parked the translation line on the page edge, under the pill.
const subtitleLayout = readFileSync(join(ROOT, 'src/folia-adapters/hooks/usePlayerBottomBarBottomPx.ts'), 'utf8')
assert.match(subtitleLayout, /stiffness: 280, damping: 28/)
assert.match(subtitleLayout, /resolvePlayerSubtitleBottomFromPresence\(16, value\)/)
const stylesBundle = readFileSync(join(ROOT, 'src/folia-build/styles.bundle.js'), 'utf8')
assert.match(stylesBundle, /resolvePlayerSubtitleBottomFromPresence/, 'shared bottom subtitle carries the clearance')
assert.match(stylesHost, /isPlayerChromeHidden: props.chromeVisible !== true/)

console.log('folia-styles.test.mjs ok')







test('styles merge the full Folia tuning defaults', () => {
  const host = readFileSync(join(ROOT, 'src/client/render/folia/folia-styles.js'), 'utf8') + '\n' + readFileSync(join(ROOT, 'src/client/render/folia/folia-stage.js'), 'utf8')
  assert.match(host, /function foliaTuning\(defaults, override, extra\)/)
  assert.match(host, /DEFAULT_TEMPERA_TUNING/)
  assert.match(host, /DEFAULT_NEBBIA_TUNING/)
})

test('进场预取与舞台共用请求，失败后才显示纯文本，重开可以重试', async () => {
  for (const [mode, name] of [['monet', 'visual'], ['pendolo', 'pendolo']]) {
    const requests = []
    let resolveChunk
    let effect
    let state
    const context = loadFragments([
      'src/client/app/client-chunks.js',
      'src/client/render/folia/folia-visual.js',
      'src/client/render/folia/folia-styles.js',
      'src/client/render/folia/folia-stage.js',
      'src/client/render/folia/folia-pendolo.js',
    ], {
      React: {
        ...React,
        useState(initial) { return [state ?? initial, value => { state = value }] },
        useEffect(fn) { effect = fn },
      },
      h: React.createElement,
      mpRegisterStyle() {},
      useMotionValue() {}, useLayoutEffect() {}, useRef: current => ({ current }),
      require: Object.assign(() => {}, {
        async(path) {
          requests.push(path)
          return new Promise(resolve => { resolveChunk = resolve })
        },
      }),
    })
    const props = { mode, lines: [{ text: 'First line' }] }
    function render() {
      context.FOLIA_BG = {}
      const host = context.FoliaLazyStyle(props).children[0]
      return host && host.type(host.props)
    }
    for (const success of [false, true]) {
      state = undefined
      const prefetch = context.mpLoadChunk(context.foliaStyleChunk(mode))
      assert.equal(render(), null)
      const unmount = effect()
      await Promise.resolve()
      assert.equal(render(), null, '请求仍在进行')
      const bundle = mode === 'pendolo' ? { pendolo: { VisualizerPendolo: {} } } : { styles: {} }
      resolveChunk(success ? bundle : null)
      await prefetch
      await new Promise(resolve => setImmediate(resolve))
      const result = render()
      if (!success) assert.equal(result.props.className, 'mp-np-lyrics is-full')
      else assert.equal(result.children[0].type, context.FoliaStyleStage)
      unmount()
    }
    assert.deepEqual(requests, ['./client.' + name + '.js', './client.' + name + '.js'])
  }
})

test('时计和普通样式共享封面、歌词时钟、动效强度和控制栏状态', () => {
  const context = loadFragments([
    'src/client/render/folia/folia-styles.js',
    'src/client/render/folia/folia-stage.js',
    'src/client/render/folia/folia-pendolo.js',
  ], {
    React, h: React.createElement, mpRegisterStyle() {}, useEffect() {}, useLayoutEffect() {},
    useMemo: fn => fn(), useCallback: fn => fn, useRef: current => ({ current }), usePlayerSnapshot: () => ({ playing: true }),
    useState: initial => [typeof initial === 'function' ? initial() : initial, () => {}],
    useMotionValue: value => ({ get: () => value }),
    useFoliaCoverTheme: () => ({}), mpStyleQuality: () => ({}), MP_QUALITY_STYLES: ['pendolo'],
    FOLIA_PENDOLO: { VisualizerPendolo: () => null }, FOLIA_BG: null,
    FOLIA_STYLES: { FOLIA_STYLE_ENTRIES: { classic: { render: props => ({ props }) } } },
  })
  for (const mode of ['pendolo', 'classic']) {
    const { props } = context.FoliaStyleStage({
      mode, coverUrl: 'https://example.test/cover', now: 8, active: 0, chromeVisible: false,
      lines: [{ fullText: '甲', startTime: 0, endTime: 3 }, { fullText: '乙', startTime: 7, endTime: 10 }],
      prefs: { lyricIntensity: 'calm', pendoloTuning: { showCoverOnWatchFace: true } },
    })
    assert.equal(props.currentLineIndex, 1)
    assert.equal(props.currentTime.get(), 8)
    assert.equal(props.coverUrl, 'https://example.test/cover')
    assert.equal(props.theme.animationIntensity, 'calm')
    assert.equal(props.isPlayerChromeHidden, true)
    assert.equal(props.pendoloTuning.showCoverOnWatchFace, true)
  }
})

test('莫奈只交接正在淡出的歌曲，重复播放不交接，拖动不覆盖其他参数', () => {
  let saved
  const { foliaSongHandoff, saveFoliaTuning } = loadFragments(['src/client/render/folia/folia-stage.js'], {
    prefsStore: { get: () => ({ monetTuning: { fontScale: 1.1 } }) }, setPrefs: patch => { saved = patch },
  })
  const last = { path: 'a', shared: { seed: 'a', lines: [] } }
  const next = { seed: 'b', songTitle: 'B', lines: [{}], currentLineIndex: 0, currentTime: {} }
  const progress = {}
  const incoming = foliaSongHandoff(last, { path: 'a' }, next, progress)
  assert.equal(incoming.currentTime, next.currentTime)
  assert.equal(incoming.progress, progress)
  assert.equal(incoming.lines, next.lines)
  assert.equal(foliaSongHandoff(last, null, next, progress), null)
  assert.equal(foliaSongHandoff(last, { path: 'c' }, next, progress), null)
  assert.equal(foliaSongHandoff(last, { path: 'a' }, last.shared, progress), null)
  saveFoliaTuning('monet', { fontScale: 1.54, portraitOffsetX: -50 })
  assert.equal(saved.monetTuning.fontScale, 1.1)
  assert.equal(saved.monetTuning.portraitOffsetX, -50)
})

test('雾笺预热沿用当前场景和玻璃，缺失或损坏时仍有默认值', async () => {
  const { buildSync } = await import('esbuild')
  const compiled = buildSync({
    entryPoints: [join(ROOT, 'src/folia-adapters/stores/visualizerSettingsPersistence.ts')],
    write: false, bundle: true, format: 'esm',
  }).outputFiles[0].text
  const { connectTuningReader, readStoredTuning } = await import('data:text/javascript,' + encodeURIComponent(compiled))
  const defaults = { behind: 'night', glass: 'rain' }
  const storage = { key: 'nebbia_tuning', read: value => ({ ...defaults, ...value }) }
  const read = () => readStoredTuning({ defaults, storage })
  assert.equal(read(), defaults)
  let saved = { behind: 'snowNight', glass: 'snow' }
  connectTuningReader(key => key === storage.key ? saved : undefined)
  assert.deepEqual(read(), saved)
  saved = { behind: 'aquarium' }
  assert.deepEqual(read(), { behind: 'aquarium', glass: 'rain' })
  storage.read = () => { throw new Error('invalid tuning') }
  assert.equal(read(), defaults)
})

/**
 * Fresh-install preferences: the defaults a new user gets before touching any switch.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import vm from 'node:vm'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { prefsSrc } from './helpers/prefs-src.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const source = prefsSrc()
const context = vm.createContext({
  window: { localStorage: { getItem: () => null, setItem() {} } },
  createStore: function (state) {
    return { get: () => state, set() {}, subscribe: () => () => {} }
  },
  console,
})
vm.runInContext(source, context)
const defaults = vm.runInContext('PREF_DEFAULTS', context)

test('调谐保留有效选择，异常偏好恢复为 Folia 默认值', () => {
  const normalize = (tuneTuning) => {
    const prefs = { tuneTuning }
    context.normalizeTuningPrefs(prefs)
    return { ...prefs.tuneTuning }
  }
  const initial = { character: 'original', scene: 'auto', keywordColors: true }
  assert.deepEqual({ ...defaults.tuneTuning }, initial)
  assert.deepEqual(normalize(null), initial)
  assert.deepEqual(normalize({ character: 'other', scene: 'fake', keywordColors: 0 }), initial)
  const selected = { character: 'kimi', scene: 'room', keywordColors: false }
  assert.deepEqual(normalize(selected), selected)
})

test('look defaults', () => {
  assert.equal('layout' in defaults, false, 'the left-rail layout preference is gone')
  assert.equal(defaults.composerListButton, true, 'composer list button')
  assert.equal(defaults.lyricStyle, 'classic', 'Folia classic lyrics')
  assert.equal(defaults.bgMode, 'latent', 'latent background')
  assert.equal(defaults.lyricIntensity, 'normal', 'standard lyric motion')
  assert.equal(defaults.themeSource, 'default', 'default theme source')
})

test('lyric defaults', () => {
  assert.equal(defaults.autoUseBestLyric, true)
  assert.equal(defaults.lyricPreferredSource, 'kugouLite', 'KuGou first')
  assert.equal(defaults.lyricKeepProviderWordTiming, true)
  assert.equal(defaults.lyricLocalPriority, 'online')
  assert.equal(defaults.showTranslation, true)
  assert.equal(defaults.subtitleOverlayBackground, true)
  assert.equal(defaults.lyricsFontScale, 1, 'global lyrics size starts at 100%')
  assert.equal(defaults.subtitleFontScale, 1, 'translation starts at Folia’s 100%')
  assert.equal(defaults.composerLyrics, true)
  assert.equal(defaults.composerTranslation, true)
})

test('ambient lyrics defaults', () => {
  assert.equal(defaults.idleLyricsEnabled, false, 'idle fullscreen is opt-in')
  assert.equal(defaults.idleLyricsDelaySec, 30, 'idle waits 30 s by default')
  assert.equal(defaults.chatLyricsBackgroundEnabled, false, 'chat background is opt-in')
})

test('playback defaults', () => {
  assert.equal(defaults.crossfadeEnabled, false, 'page/track transition off')
  assert.equal(defaults.replayGainMode, 'off', 'loudness balance off')
  assert.equal(defaults.normalizeVolume, false)
  assert.equal(defaults.playbackFade, false)
  assert.equal(defaults.queueAddBehavior, 'append')
  assert.equal(defaults.autoSkipUnplayable, false, 'Folia default: stop on an unplayable song')
  assert.equal(defaults.autoHidePlayerChrome, true, 'player chrome auto-hides by default')
  assert.equal(defaults.playerChromeVisibilityMode, 'auto-hide', 'player chrome auto-hides by default')
  assert.equal(defaults.playerChromeAutoHideSeconds, 3, 'auto-hide waits 3 s by default')
  assert.equal(defaults.classicTuning.wordSpacing, 0.7, 'Folia classic tuning defaults')
  assert.equal(defaults.tiltTuning.splitProbability, 0.75, 'Folia tilt tuning defaults')
  assert.equal(defaults.partitaTuning.staggerMin, 20, 'Folia partita tuning defaults')
  assert.equal(defaults.fumeTuning.cameraSpeed, 1, 'Folia fume tuning defaults')
  assert.equal(defaults.claddaghTuning.radiusScale, 1, 'Folia claddagh defaults')
  assert.equal(defaults.claddaghTuning.ellipseTiltDeg, 45)
  assert.equal(defaults.claddaghTuning.showTranslation, false)
  assert.equal(defaults.claddaghTuning.translationLetterSpacingOffset, 0)
  assert.equal(defaults.hanabiTuning.sparkAmount, 1, 'Folia hanabi defaults')
  assert.equal(defaults.hanabiTuning.ornamentAmount, 1)
  assert.equal(defaults.hanabiTuning.glow, 1)
  assert.equal(defaults.hanabiTuning.bloom, 0.8)
  assert.equal(defaults.hanabiTuning.chorusBloom, 1.3)
  assert.equal(defaults.hanabiTuning.sky, 0.85)
  assert.equal(defaults.cadenzaTuning.fontScale, 1.12, 'Folia cadenza tuning defaults')
  assert.equal(defaults.sonnetTuning.cameraIntensity, 1, 'Folia sonnet defaults')
  assert.equal(defaults.sonnetTuning.mgDensity, 1)
  assert.equal(defaults.sonnetTuning.postProcessEnabled, false)
  assert.equal(defaults.sonnetTuning.postProcessRgbShift, 0)
  assert.equal(defaults.sonnetTuning.postProcessHalftone, 0)
  assert.equal(defaults.sonnetTuning.postProcessVignette, 0.85)
  assert.equal(defaults.monetTuning.fontScale, 1.2, 'Folia monet defaults')
  assert.equal(defaults.machiTuning.aperture, 8, 'Folia machi tuning defaults')
  assert.equal(defaults.lumiereTuning.lightIntensity, 1, 'Folia lumiere defaults')
  assert.equal(defaults.lumiereTuning.audioResponse, 1)
  assert.equal(defaults.lumiereTuning.fogDensity, 1)
  assert.equal(defaults.lumiereTuning.darkField, 0.75)
  assert.equal(defaults.lumiereTuning.moteAmount, 1)
  assert.equal(defaults.lumiereTuning.bloom, 1)
  assert.equal(defaults.lumiereTuning.textBloom, 1)
  assert.equal(defaults.lumiereTuning.unlitOpacity, 0.22)
  assert.equal(defaults.lumiereTuning.decay, 1)
  assert.equal(defaults.lumiereTuning.echo, 1)
  assert.equal(defaults.lumiereTuning.fogOctaves, 5)
  assert.equal(defaults.lumiereTuning.themeColorMix, 0.3)
  assert.equal(defaults.pendoloTuning.arcRadius, 0.42, 'Folia pendolo defaults')
  assert.equal(defaults.pendoloTuning.arcAngleDeg, 100)
  assert.equal(defaults.pendoloTuning.wheelCenterX, 0)
  assert.equal(defaults.pendoloTuning.wheelCenterY, 0.5)
  assert.equal(defaults.pendoloTuning.tickSnappiness, 2)
  assert.equal(defaults.pendoloTuning.activeScale, 1.25)
  assert.equal(defaults.pendoloTuning.tiltDeg, 0)
  assert.equal(defaults.pendoloTuning.parallaxDepth, 1)
  assert.equal(defaults.pendoloTuning.mirrorLayout, false)
  assert.equal(defaults.pendoloTuning.hubView, false)
  assert.equal(defaults.pendoloTuning.showGearDecor, 'subtle')
  assert.equal(defaults.dioramaTuning.cameraSpeed, 1, 'Folia diorama defaults')
  assert.equal(defaults.dioramaTuning.motionAmount, 1)
  assert.equal(defaults.dioramaTuning.audioReactivity, 1)
  assert.equal(defaults.dioramaTuning.soulActiveEnabled, false)
  assert.equal(defaults.dioramaTuning.gradientEnabled, false)
  assert.equal(defaults.temperaTuning.cameraIntensity, 1, 'Folia tempera tuning defaults')
  assert.equal(defaults.temperaTuning.glyphDepth, 1)
  assert.equal(defaults.temperaTuning.postProcessGrain, 0.2)
  assert.equal(defaults.temperaTuning.postProcessContrast, 0)
  assert.equal(defaults.nebbiaTuning.mist, 0.75, 'Folia nebbia tuning defaults')
  assert.equal(defaults.metaphorTuning.cutPace, 1, 'Folia metaphor tuning defaults')
  assert.equal(defaults.metaphorTuning.negative, true, 'metaphor negative shots default on')
  assert.equal(defaults.resumeOnStart, true)
  assert.equal(defaults.onlineQuality, 'standard')
})

test('storage defaults', () => {
  assert.equal(defaults.onlineCacheEnabled, true, 'song cache on')
  // Lyrics have no switch: resolved lyrics are written to the cache unconditionally.
  assert.equal(Object.prototype.hasOwnProperty.call(defaults, 'lyricCacheEnabled'), false)
})
test('legacy lyric variants migrate to Folia classic', () => {
  const raw = JSON.stringify({ lyricStyle: 'glow' })
  const legacy = vm.createContext({
    window: { localStorage: { getItem: (key) => (key === 'music.prefs.v2' ? raw : null), setItem() {} } },
    createStore: function (state) {
      return { get: () => state, set() {}, subscribe: () => () => {} }
    },
    console,
  })
  vm.runInContext(source, legacy)
  assert.equal(vm.runInContext('readPrefs().lyricStyle', legacy), 'classic')
})

test('old default Monet migrates once', () => {
  const raw = JSON.stringify({ lyricStyle: 'monet' })
  const legacy = vm.createContext({
    window: { localStorage: { getItem: (key) => (key === 'music.prefs.v2' ? raw : null), setItem() {} } },
    createStore: function (state) {
      return { get: () => state, set() {}, subscribe: () => () => {} }
    },
    console,
  })
  vm.runInContext(source, legacy)
  const migrated = vm.runInContext('readPrefs()', legacy)
  assert.equal(migrated.lyricStyle, 'classic')
  assert.equal(migrated.lyricStyleChosen, true)
})

console.log('install-defaults.test.mjs ok')

test('old always-visible profile migrates to auto-hide once', () => {
  const stored = JSON.stringify({ playerChromeVisibilityMode: 'always-visible', autoHidePlayerChrome: false })
  const context = vm.createContext({
    window: {
      localStorage: {
        getItem: (key) => key === 'music.prefs.v2' ? stored : null,
        setItem() {},
      },
    },
    createStore: function (state) {
      return { get: () => state, set() {}, subscribe: () => () => {} }
    },
    console,
  })
  vm.runInContext(source, context)
  const prefs = vm.runInContext('readPrefs()', context)
  assert.equal(prefs.playerChromeVisibilityMode, 'auto-hide')
  assert.equal(prefs.autoHidePlayerChrome, true)
  assert.equal(prefs.playerChromeModeChosen, true)
})

test('old always-hidden profile migrates to auto-hide so the panel can reopen', () => {
  const stored = JSON.stringify({ playerChromeVisibilityMode: 'always-hidden', autoHidePlayerChrome: true, playerChromeModeChosen: true })
  const context = vm.createContext({
    window: {
      localStorage: {
        getItem: (key) => key === 'music.prefs.v2' ? stored : null,
        setItem() {},
      },
    },
    createStore: function (state) {
      return { get: () => state, set() {}, subscribe: () => () => {} }
    },
    console,
  })
  vm.runInContext(source, context)
  const prefs = vm.runInContext('readPrefs()', context)
  assert.equal(prefs.playerChromeVisibilityMode, 'auto-hide', 'always-hidden would hide the settings button itself')
  assert.equal(prefs.autoHidePlayerChrome, true)
  assert.equal(prefs.playerChromeAutoHideSeconds, 3)
})

test('auto-hide seconds clamp to 1–5', () => {
  const stored = JSON.stringify({ playerChromeVisibilityMode: 'auto-hide', playerChromeAutoHideSeconds: 99 })
  const context = vm.createContext({
    window: {
      localStorage: {
        getItem: (key) => key === 'music.prefs.v2' ? stored : null,
        setItem() {},
      },
    },
    createStore: function (state) {
      return { get: () => state, set() {}, subscribe: () => () => {} }
    },
    console,
  })
  vm.runInContext(source, context)
  assert.equal(vm.runInContext('readPrefs().playerChromeAutoHideSeconds', context), 3)
})

test('旧播放页的 12 款画质覆盖在读取、改色和重新打开后仍然一致', () => {
  const ids = ['tune','cadenza','hanabi','fume','lumiere','nebbia','metaphor','diorama','monet','pendolo','tempera','sonnet']
  const saved = JSON.parse(JSON.stringify(defaults))
  ids.forEach(id => { saved[id+'Tuning'].render = {scale:0.5, antialias:'off'} })
  saved.lyricStyleQuality.monet = {scale:1.5, antialias:'on'}
  let raw = JSON.stringify(saved)
  const sandbox = vm.createContext({
    window:{localStorage:{getItem:()=>raw, setItem:(_,value)=>{raw=value}}},
    createStore:state=>({get:()=>state, set(next){state=next}}),
  })
  vm.runInContext(source,sandbox)
  sandbox.setPrefs({lyricColorMode:'light'})
  const restored = sandbox.readPrefs()
  for (const id of ids) {
    assert.equal(restored.lyricStyleQuality[id].scale,id==='monet'?1.5:0.5,id)
    assert.equal(restored[id+'Tuning'].render,undefined)
  }
})

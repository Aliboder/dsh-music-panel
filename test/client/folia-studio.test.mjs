import assert from 'node:assert/strict'
import { test } from 'node:test'
import React from 'react'
import React18 from 'react18'
import * as MPFramer from 'framer-motion'
import { loadFragments } from './helpers/fragment.mjs'

test('禁用设置的 inert 只在 React 18 原生元素上转换，组件仍接收布尔值', async () => {
  const previous = globalThis.__MP_REACT__
  try {
    for (const host of [React18, React]) {
      globalThis.__MP_REACT__ = host
      const { jsx } = await import('../../src/client/vendor/jsx-runtime-shim.js?host=' + host.version)
      for (const inert of [true, false]) {
        const expected = host === React18 ? (inert ? '' : undefined) : inert
        assert.equal(jsx('div', { inert }).props.inert, expected)
        assert.equal(jsx(() => null, { inert }).props.inert, inert)
      }
    }
  } finally {
    if (previous === undefined) delete globalThis.__MP_REACT__
    else globalThis.__MP_REACT__ = previous
  }
})

function studio() {
  const disk = new Map()
  const sandbox = loadFragments([
    'src/client/render/frame-rate-limiter.js',
    'src/client/components/library/tools.bundle.js',
    'src/client/stores/prefs/defaults.js',
    'src/client/stores/prefs/migrations.js',
    'src/client/stores/prefs/tuning-normalize.js',
    'src/client/stores/prefs/io.js',
    'src/client/stores/visual-assets.js',
    'src/client/render/render-quality.js',
    'src/client/render/folia/folia-studio.js',
    'src/folia-build/studio.bundle.js',
  ], {
    __MP_REACT__: React, MPFramer, TextEncoder, TextDecoder, URL, setTimeout, clearTimeout,
    window: { localStorage: { getItem: key => disk.get(key) ?? null, setItem: (key, value) => disk.set(key, value) } },
    prefsStore: { set() {} }, MP_RANDOM_STYLE_ID: 'random', mpStyleRandomPool: ids => ids ?? ['classic'],
  })
  const host = { toast: () => {},
    entry: () => ({ render: () => null }), Renderer: () => null, cover: () => '', language: 'zh', translate: key => key,
  }
  const api = sandbox.__mpStudioBundle()(host)
  const state = () => host.settings = sandbox.mpStudioSettings(api, sandbox.readPrefs(), 'sonnet', () => {})
  return { api, state, sandbox, disk }
}

test('歌词样式原版登记表的 20 款样式和所有可存储调节使用同一份偏好', () => {
  const { api, state, sandbox, disk } = studio()
  assert.equal(new Set(api.VISUALIZER_REGISTRY.map(entry => entry.mode)).size, 20)
  assert.equal(api.getStoredVisualizerTunings().length, 23)
  for (const def of api.getStoredVisualizerTunings()) {
    const before = state()
    assert.ok(sandbox.prefKeys().includes(def.settingsKey))
    assert.equal(typeof before[def.settingsResetterKey], 'function')
    before[def.settingsSetterKey]({})
    const after = state()[def.settingsKey]
    for (const key of Object.keys(def.defaults)) {
      assert.deepEqual(after[key], before[def.settingsKey][key], def.mode + '.' + key)
    }
  }
  assert.deepEqual([...disk.keys()], ['music.prefs.v2'])
})

test('两个入口合并旧键、单样式渲染覆盖、背景和节拍，重置只影响所选项', () => {
  const { state, sandbox, disk } = studio()
  const edit = state()
  edit.handleSetSonnetTuning({ cameraIntensity: 1.25 })
  edit.handleSetSonnetTuning({ textureResolution: 2, render: { antialias: 'off' } })
  edit.handleSetHanabiTuning({ colorMode: 'theme' })
  edit.handleSetTemperaTuning({ colorMode: 'gradient' })
  edit.handleSetCladdaghTuning({ translationScale: 1.3 })
  edit.handleSetLatentBackgroundTuning({ displayMode: 'mesh' })
  edit.handleSetSmartBeat({ mode: 'cached', effects: { 'sonnet.lensTear': { on: false } } })
  edit.handleSetSmartBeat({ effects: { 'sonnet.lensTear': { strength: 0.7 } } })
  const next = state()
  assert.equal(next.sonnetTuning.cameraIntensity, 1.25)
  assert.equal(next.sonnetTuning.textureResolution, 2)
  assert.equal(next.sonnetTuning.render.antialias, 'off')
  assert.equal(next.hanabiTuning.colorMode, 'theme')
  assert.equal(next.temperaTuning.colorMode, 'gradient')
  assert.equal(next.claddaghTuning.translationScale, 1.3)
  assert.equal(next.latentBackgroundTuning.displayMode, 'mesh')
  assert.equal(next.smartBeat.mode, 'cached')
  assert.equal(next.smartBeat.effects['sonnet.lensTear'].on, false)
  assert.equal(next.smartBeat.effects['sonnet.lensTear'].strength, 0.7)
  next.handleResetSonnetTuning()
  assert.equal(state().sonnetTuning.textureResolution, 1.5)
  assert.equal(state().sonnetTuning.render.antialias, 'global')
  assert.equal(sandbox.readPrefs().hanabiTuning.hanabiColorMode, 'theme')
  sandbox.savePrefs({ lyricFontWeight: 700, subtitleFontInheritsLyrics: false, subtitleFontStyle: 'mono', visualizerOpacity: 0.75 })
  assert.equal(sandbox.readPrefs().subtitleFontStyle, 'mono')
  disk.delete('music.prefs.v2')
  assert.equal(state().smartBeat.mode, 'off')
  assert.equal(state().lyricFontWeight, null)
  assert.equal(state().subtitleFontInheritsLyrics, true)
  assert.equal(state().visualizerOpacity, 1)
})

test('镜台、绘光、隐喻、时计的旧档先按各自的 Folia 规则读取，画质覆盖独立保留', () => {
  const { api, state, sandbox, disk } = studio()
  const keys = ['dioramaTuning', 'lumiereTuning', 'metaphorTuning', 'pendoloTuning']
  const render = { scale: 0.75, antialias: 'off' }
  for (const limit of [-100, 100]) {
    const saved = {}
    for (const key of keys) {
      const def = api.getStoredVisualizerTunings().find(item => item.settingsKey === key)
      const numbers = Object.entries(def.defaults).filter(([, value]) => typeof value === 'number')
      saved[key] = { ...Object.fromEntries(numbers.map(([k]) => [k, limit])), render }
    }
    disk.set('music.prefs.v2', JSON.stringify(saved))
    const playback = sandbox.readPrefs()
    const panel = state()
    for (const key of keys) {
      const def = api.getStoredVisualizerTunings().find(item => item.settingsKey === key)
      const expected = def.storage.read(saved[key])
      assert.deepEqual(panel[key], expected, key + ' 面板回读')
      const { render: quality, ...tuning } = expected
      assert.deepEqual({ ...playback[key] }, tuning, key + ' 播放页回读')
      assert.deepEqual(playback.lyricStyleQuality[def.mode], quality)
    }
  }
})

test('旧设置里的无效数值不能传到画布，合法的零、关闭和镜台几何选项要保留', () => {
  const { sandbox, disk } = studio()
  disk.set('music.prefs.v2', JSON.stringify({
    dioramaTuning: { cameraSpeed: 'bad', audioReactivity: 0, showParticles: false,
      geometryVisibility: { mode: 'corridor', strands: false, rings: 'bad' } },
    lumiereTuning: { lightIntensity: null, audioResponse: 0.65, bloom: 0.4, textBloom: 0.2, fogOctaves: 9 },
    metaphorTuning: { flow: 'bad', flip: 'bad' },
    cadenzaTuning: { beamIntensity: 1 },
    cappellaTuning: { showEmoMessages: null, emojiPackSource: 'bad', avatarSource: 'color' },
  }))
  const prefs = sandbox.readPrefs()
  assert.equal(prefs.dioramaTuning.cameraSpeed, 1)
  assert.equal(prefs.dioramaTuning.audioReactivity, 0)
  assert.equal(prefs.dioramaTuning.showParticles, false)
  assert.deepEqual({ ...prefs.dioramaTuning.geometryVisibility }, {
    enabled: true, mode: 'corridor', strands: false, blobs: true, ribbons: true, rings: true,
  })
  assert.equal(prefs.lumiereTuning.lightIntensity, 1)
  assert.equal(prefs.lumiereTuning.audioResponse, 0.65)
  assert.equal(prefs.lumiereTuning.bloom, 0.4)
  assert.equal(prefs.lumiereTuning.textBloom, 0.2)
  assert.equal(prefs.lumiereTuning.fogOctaves, 6)
  assert.equal(prefs.metaphorTuning.flow, 1)
  assert.equal(prefs.metaphorTuning.flip, false)
  assert.equal(prefs.cadenzaTuning.beamIntensity, 0)
  assert.deepEqual({ ...prefs.cappellaTuning }, { showEmoMessages: true, emojiPackSource: 'builtin', avatarSource: 'color' })
})

test('导入旧版单样式画质和雾笺旧选项，保留未选样式的画质及主动清空的窗外元素', async () => {
  const { sandbox, disk } = studio()
  const keep = { scale: 2, antialias: 'on' }
  const imported = { scale: 0.75, antialias: 'off' }
  sandbox.savePrefs({ lyricStyleQuality: { diorama: keep, lumiere: keep } })
  await sandbox.mpRestoreImagePrefs({
    dioramaTuning: { render: imported, cameraSpeed: 1.25 },
    nebbiaTuning: { appearMode: 'fade', fadeMode: 'fingers', resolution: 1.5, scenery: [] },
  }, new Map())
  const saved = JSON.parse(disk.get('music.prefs.v2'))
  assert.deepEqual(saved.lyricStyleQuality, { diorama: imported, lumiere: keep, nebbia: { scale: 1.5, antialias: 'global' } })
  assert.equal(saved.dioramaTuning.cameraSpeed, 1.25)
  assert.equal('render' in saved.dioramaTuning, false)
  assert.deepEqual(saved.nebbiaTuning.appear, ['fade'])
  assert.deepEqual(saved.nebbiaTuning.fade, ['fingers'])
  assert.deepEqual(saved.nebbiaTuning.scenery, [])
  await sandbox.mpRestoreImagePrefs({ nebbiaTuning: { behind: 'snowNight' } }, new Map())
  const next = sandbox.readPrefs()
  assert.equal(next.nebbiaTuning.glass, 'snow')
  assert.ok(next.nebbiaTuning.scenery.length > 0)
  assert.equal(next.lyricStyleQuality.nebbia.scale, 1.5)
  await sandbox.mpRestoreImagePrefs({
    dioramaTuning: { render: keep }, lyricStyleQuality: { diorama: imported },
  }, new Map())
  assert.deepEqual({ ...sandbox.readPrefs().lyricStyleQuality.diorama }, imported)
})

test('首次调整随拍强度保留默认开启状态，连续调节不覆盖其他效果和分项', () => {
  const { state, disk } = studio()
  const edit = state()
  edit.handleSetSmartBeat({ mode: 'cached' })
  edit.handleSetSmartBeat({ effects: { 'tune.actorBeat': { strength: 1.05 } } })
  edit.handleSetSmartBeat({ effects: { 'diorama.ripple': { on: false } } })
  edit.handleSetSmartBeat({ effects: { 'hanabi.beatPulse': { parts: { light: 0.4 } } } })
  edit.handleSetSmartBeat({ effects: { 'hanabi.beatPulse': { parts: { zoom: 1.2 } } } })
  const saved = JSON.parse(disk.get('music.prefs.v2'))
  assert.deepEqual(saved.lyricBeatEffects['tune.actorBeat'], { on: true, strength: 1.05 })
  assert.deepEqual(saved.lyricBeatEffects['diorama.ripple'], { on: false, strength: 1 })
  assert.deepEqual(saved.lyricBeatEffects['hanabi.beatPulse'], { on: true, strength: 1, parts: { light: 0.4, zoom: 1.2 } })
  assert.equal(state().smartBeat.mode, 'cached')
})

test('旧档和导入的随拍设置补全缺项，保留关闭和零强度，沿用 Folia 的范围与效果键校验', () => {
  const { state, sandbox, disk } = studio()
  const effects = {
    'machi.neonPulse': { strength: 0 },
    'sonnet.lensTear': { on: false },
    'diorama.ripple': { strength: 5 },
    invalid: { strength: 1 },
  }
  const expected = {
    'machi.neonPulse': { on: true, strength: 0 },
    'sonnet.lensTear': { on: false, strength: 1 },
    'diorama.ripple': { on: true, strength: 2 },
  }
  disk.set('music.prefs.v2', JSON.stringify({ lyricBeatEffects: effects }))
  assert.deepEqual(JSON.parse(JSON.stringify(sandbox.readPrefs().lyricBeatEffects)), expected)
  assert.equal(state().smartBeat.effects['machi.neonPulse'].on, true)
  sandbox.savePrefs({ lyricBeatEffects: effects })
  assert.deepEqual(JSON.parse(disk.get('music.prefs.v2')).lyricBeatEffects, expected)
})

test('心象仅重置面板上的渲染和笔画，群唱校验已上传的表情包', () => {
  const { state, sandbox } = studio()
  sandbox.savePrefs({ cadenzaTuning: { fontScale: 1.25, handwriting: true } })
  state().handleResetCadenzaTuning()
  assert.equal(state().cadenzaTuning.handwriting, false)
  assert.equal(state().cadenzaTuning.fontScale, 1.25)
  state().handleSetCappellaTuning({ emojiPackSource: 'custom' })
  assert.equal(state().cappellaTuning.emojiPackSource, 'builtin')
  sandbox.savePrefs({ cappellaCustomEmojiImages: [{ id: 'custom.png' }] })
  state().handleSetCappellaTuning({ emojiPackSource: 'custom' })
  assert.equal(state().cappellaTuning.emojiPackSource, 'custom')
})

test('面板以音乐工作区为边界，优先留出底部控制，宽高不足时切单列', () => {
  const { sandbox: { mpStudioBounds: bounds } } = studio()
  for (const [w, h, dock, split] of [[1370,960,153,true], [1020,960,153,true], [650,960,153,false],
    [1200,620,152,false], [375,674,0,false], [320,400,0,false]]) {
    const box = bounds(w, h, dock)
    assert.ok(box.width < w && box.width > 0 && box.top > 0 && box.height > 0)
    assert.ok(box.top + box.height < h - dock)
    assert.equal(box.wide, split)
  }
})

test('统一面板复用旧的隐现背景，不改其他图层，恢复默认只重置当前背景', () => {
  const { sandbox, state } = studio()
  const before = { ditheringSpeed: 0.1, ditheringAudioSpeed: 1.2, ditheringSize: 2.5, ditheringOpacity: 0.55,
    meshSpeed: 0.3, meshAudioSpeed: 2, meshDistortion: 0.8, meshSwirl: 0.1 }
  sandbox.savePrefs({ latentBackgroundTuning: before, latentColorSource: 'cover-only', latentDisplayMode: 'mesh' })
  const original = state()
  for (const [key, value] of Object.entries(before)) assert.equal(original.latentBackgroundTuning[key], value)
  original.handleSetLatentBackgroundTuning({ ditheringSpeed: 0.7 })
  const updated = state()
  assert.equal(updated.latentBackgroundTuning.ditheringSpeed, 0.7)
  assert.equal(updated.latentBackgroundTuning.meshSpeed, 0.3)
  assert.equal(updated.latentBackgroundTuning.colorSource, 'cover-only')
  assert.equal(updated.latentBackgroundTuning.displayMode, 'mesh')
  updated.handleResetLatentBackgroundTuning()
  assert.equal(state().latentBackgroundTuning.ditheringSpeed, 0.1)
  assert.deepEqual(state().sonnetTuning, original.sonnetTuning)
})

test('排序后再增减勾选，保留用户的展示顺序', () => {
  const { state } = studio()
  state().handleSetRandomVisualizerModes(['tune', 'sonnet', 'classic'])
  state().handleSetRandomVisualizerModes(['classic', 'sonnet', 'tune'])
  assert.deepEqual([...state().randomVisualizerModes], ['classic', 'sonnet', 'tune'])
  state().handleSetRandomVisualizerModes(['tune', 'classic'])
  assert.deepEqual([...state().randomVisualizerModes], ['classic', 'tune'])
  state().handleSetRandomVisualizerModes(['tune', 'sonnet', 'classic'])
  assert.deepEqual([...state().randomVisualizerModes], ['classic', 'tune', 'sonnet'])
})

test('实时预览由舞台帧调度器推进，按播放时钟追帧并在退出时取消', () => {
  const pending = new Map()
  let id = 0
  let currentTime = 1
  const { mpStudioFollow } = loadFragments(['src/client/render/folia/folia-studio.js'], {
    mpRequestVisualFrame(callback) { pending.set(++id, callback); return id },
    mpCancelVisualFrame(handle) { pending.delete(handle) },
    player: { getPlaybackTime: () => ({ currentTime, clipStartMs: 500 }) },
    foliaAudioIsPlaying: () => true, foliaAudioBands: () => null,
    lyricClock: time => time - 0.1, foliaLineIndex: (_, time) => Math.floor(time),
  })
  const received = []
  const host = { playback: { lyrics: { lines: [] }, currentLineIndex: -1 } }
  const stop = mpStudioFollow(host, () => received.push(host.playback.currentLineIndex), {
    currentTime: MPFramer.motionValue(0), lyricCurrentTime: MPFramer.motionValue(0),
  })
  function advance(time) {
    assert.equal(pending.size, 1)
    currentTime = time
    const tick = pending.get(id)
    pending.delete(id)
    tick()
  }
  advance(1)
  advance(1.2)
  advance(17.55)
  assert.deepEqual(received, [1, 17])
  stop()
  assert.equal(pending.size, 0)
})

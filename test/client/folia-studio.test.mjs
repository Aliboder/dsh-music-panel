import assert from 'node:assert/strict'
import { test } from 'node:test'
import React from 'react'
import * as MPFramer from 'framer-motion'
import { loadFragments } from './helpers/fragment.mjs'

function studio() {
  const disk = new Map()
  const sandbox = loadFragments([
    'src/client/components/library/tools.bundle.js',
    'src/client/stores/prefs/defaults.js',
    'src/client/stores/prefs/migrations.js',
    'src/client/stores/prefs/tuning-normalize.js',
    'src/client/stores/prefs/io.js',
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
  edit.handleSetSmartBeat({ mode: 'cached', effects: { test: { on: false } } })
  edit.handleSetSmartBeat({ effects: { test: { strength: 0.7 } } })
  const next = state()
  assert.equal(next.sonnetTuning.cameraIntensity, 1.25)
  assert.equal(next.sonnetTuning.textureResolution, 2)
  assert.equal(next.sonnetTuning.render.antialias, 'off')
  assert.equal(next.hanabiTuning.colorMode, 'theme')
  assert.equal(next.temperaTuning.colorMode, 'gradient')
  assert.equal(next.claddaghTuning.translationScale, 1.3)
  assert.equal(next.latentBackgroundTuning.displayMode, 'mesh')
  assert.equal(next.smartBeat.mode, 'cached')
  assert.equal(next.smartBeat.effects.test.on, false)
  assert.equal(next.smartBeat.effects.test.strength, 0.7)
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

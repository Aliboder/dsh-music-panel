// 播放页「外观」只负责导航。用真实卡片构造函数验证入口和显示值。
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragments } from './helpers/fragment.mjs'
import { prefsSrc } from './helpers/prefs-src.mjs'

test('prefs exposes a deep-copied factory default', () => {
  const prefs = prefsSrc()
  assert.match(prefs, /function prefDefaultOf\(key\)/)
  assert.match(prefs, /var value = PREF_DEFAULTS\[key\]/)
  assert.match(prefs, /return JSON\.parse\(JSON\.stringify\(value\)\)/, 'the default is copied, never shared')
})

test('外观显示当前样式与背景，两个入口打开对应页签，不改偏好', () => {
  const layers = []
  const links = []
  const { createLookPane } = loadFragments(['src/client/components/ui/player-sheet/panes/look-pane.js'], {
    h: (type, props, ...children) => ({ type, props, children }),
    IconButton: 'settings', t: key => key, MP_BG_MODES: [], MP_THEME_SOURCES: ['cover'],
    mpStyleLabelOf: id => id, mpLookLabel: (_, id) => id,
    pushLayer: (name, data) => layers.push([name, data.player, data.section]),
  })
  const prefs = Object.freeze({ bgMode: 'latent', lyricStyle: 'random', themeSource: 'cover' })
  const pane = createLookPane({
    prefs, props: {}, localThemeState: {}, mpNavRow: (label, value, glyph, go) => links.push({ label, value, go }),
    mpPanelRow: label => label, cardButton: label => label, mpCard: id => id, segmented: () => null,
  })
  assert.deepEqual(pane.cardLookPane().children, ['look-studio', 'look-theme'])
  assert.deepEqual(links.map(link => [link.label, link.value]), [['studio.open', 'random'], ['sheet.background', 'latent']])
  assert.equal(layers.length, 0)
  links.forEach(link => link.go())
  assert.deepEqual(layers, [['lyricStudio', true, 'visualizer'], ['lyricStudio', true, 'background']])
})

test('町景保留直接打开取景条的动作，切换其他样式后隐藏', () => {
  const calls = []
  const { createLookPane } = loadFragments(['src/client/components/ui/player-sheet/panes/look-pane.js'], {
    h: () => null, IconButton: 'settings', t: key => key, MP_BG_MODES: [], MP_THEME_SOURCES: [],
    mpStyleLabelOf: id => id, mpLookLabel: (_, id) => id,
    FOLIA_STYLES: { openMachiCameraBar: () => calls.push('camera') },
  })
  for (const activeStyleId of ['classic', 'machi']) {
    const pane = createLookPane({
      prefs: {}, props: { activeStyleId }, integrated: true, localThemeState: {},
      onClose: () => calls.push('close'), mpNavRow: (label, value, glyph, go) => {
        if (label === 'settings.machiOpenBar') go()
      },
      mpPanelRow: () => null, cardButton: () => null, mpCard: () => null, segmented: () => null,
    })
    pane.cardLookPane()
  }
  assert.deepEqual(calls, ['close', 'camera'])
})

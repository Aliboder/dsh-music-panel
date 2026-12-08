/**
 * Headphone preset browser is shared by the EQ panel and the audio-effects window.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { themeCss } from './helpers/theme-css.mjs'
import { i18nText } from './helpers/i18n-dict.mjs'
import { eqPanelSrc } from './helpers/ui-src.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (file) => readFileSync(join(root, file), 'utf8')
const browser = read('src/client/components/ui/eq-device-browser.js')
const panel = eqPanelSrc()
const window = read('src/client/components/ui/audio-equalizer.js')
const strings = i18nText()
const theme = themeCss()

test('the AutoEQ browser owns search, paging and selection', () => {
  assert.match(browser, /function EqDeviceBrowser\(props\)/)
  assert.match(browser, /eq\/presets\?q=/)
  assert.match(browser, /EQ_DEVICE_PAGE/)
  assert.match(browser, /props\.onChange\(entry\)/)
})

test('both equalizer surfaces mount the shared browser', () => {
  assert.match(panel, /h\(EqDeviceBrowser, \{/)
  assert.match(panel, /tab === 'device'/)
  assert.match(window, /h\(EqDeviceBrowser, \{/)
  assert.match(window, /eq\.headphonePresets/)
  assert.match(window, /AUDIO_EQ_BUILTIN_PRESET_IDS[\s\S]{0,40}\.concat\(\['device'\]\)/)
  assert.match(window, /id === 'device' \? deviceTab/)
})

test('the search field stays inside its rounded panel', () => {
  assert.match(theme, /\.mp-eq-search\{box-sizing:border-box/)
})

test('a device click survives a stale or unrelated prefs write', () => {
  const sync = window.slice(window.indexOf("useEffect(function () {", window.indexOf('var selectedDevice')), window.indexOf('function setEnabled'))
  assert.match(sync, /if \(eq\.preset !== 'device'\) return/)
  assert.doesNotMatch(sync, /setSelectedDevice\(''\)/)
})

test('the light-aware window re-themes its nested device controls', () => {
  for (const selector of ['.mp-eqwin .mp-eq-search', '.mp-eqwin .mp-eq-preset', '.mp-eqwin .mp-eq-device-current', '.mp-eqwin .mp-eq-curve']) {
    assert.ok(theme.includes(selector), 'missing scoped override ' + selector)
  }
  assert.match(theme, /\.mp-eqwin \.mp-eq-preset\{[^}]*var\(--dsw-alias-label-primary/)
  assert.match(theme, /\.mp-eqwin \.mp-eq-curve-line\{[^}]*var\(--dsw-alias-state-business-primary/)
})

test('the window labels the headphone preset section in both languages', () => {
  assert.match(strings, /'eq\.headphonePresets': '耳机预设'/)
  assert.match(strings, /'eq\.headphonePresets': 'Headphone presets'/)
  assert.match(strings, /'eq\.devicePresets': '设备预设'/)
  assert.match(strings, /'eq\.devicePresets': 'Device presets'/)
})
console.log('eq-headphone-presets.test.mjs ok')

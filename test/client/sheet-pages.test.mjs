/**
 * The player card is five pages, one subject each.
 *
 * The card renders only the open page, so this guard reads the pane functions themselves:
 * a control that was moved must be in exactly one page, and the pages that lost it must not
 * still carry it. It is the cheapest way to catch a move that was half done.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { p3ShellSrc } from './helpers/p3-src.mjs'
import { playerSheetSrc } from './helpers/player-sheet-src.mjs'
import { themeCss } from './helpers/theme-css.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const sheet = playerSheetSrc()

function paneSource(name) {
  const start = sheet.indexOf('function ' + name + '(')
  assert.ok(start >= 0, name + ' still exists')
  const next = sheet.indexOf('\n  function ', start + 1)
  return sheet.slice(start, next > start ? next : sheet.length)
}

const lyrics = paneSource('cardLyricsPane')
const audio = paneSource('cardAudioPane')
const look = paneSource('cardLookPane')
const queue = paneSource('cardQueuePane')
const tuning = paneSource('lyricTuningBlocks')

test('five tabs, one subject each', () => {
  assert.match(
    sheet,
    /var TABS = \['sheet\.queue', 'sheet\.song', 'sheet\.lyrics', 'sheet\.audio', 'sheet\.look'\]/,
    'the dock is 队列 / 歌曲 / 歌词 / 音频 / 外观',
  )
  assert.match(sheet, /var TAB_PAGES = \[2, 0, 1, 3, 4\]/, 'the tab order maps back to the page indices')
  assert.doesNotMatch(sheet, /var bodies = /, 'no eager build of every pane')
  assert.match(sheet, /if \(!showPage \|\| index === 0\) return null/, 'cover page bypasses pane construction')
  assert.match(sheet, /h\(KitSegmentedTabs, \{/, 'the dock is the official SegmentedTabs')
})

test('队列 page: Folia row, move and remove actions', () => {
  assert.match(queue, /mpv3-queue-row/, 'the queue renders the playback queue rows')
  assert.match(sheet, /mpv3-queue-list/, 'the queue scrolls long lists')
  assert.match(queue, /h\(QueueTrackInfo,/, 'the queue uses the same track and title as the popover')
  assert.match(queue, /player\.playNext\(at\)/, 'move next uses the shared Folia reordering rule')
  assert.match(queue, /player\.moveQueue\(at, queue\.length - 1\)/, 'move to end uses the player queue')
  assert.match(queue, /player\.removeQueueAt/, 'remove uses the player queue')
  for (const token of ['cyclePlayMode', 'page.locateCurrent']) {
    assert.ok(queue.includes(token), 'the queue tab carries ' + token)
  }
  assert.match(queue, /props\.onAction\('locate'\)/, 'the queue tab locate closes the player page through the shell')
  for (const token of ['mp-queue-viewport', 'QueueScrollHint', "'data-current'"]) {
    assert.ok(queue.includes(token), 'the queue carries ' + token)
  }
  assert.match(sheet, /mp-card-page-queue/, 'the queue page is a flex page')
  assert.doesNotMatch(sheet, /height: String\(cardMaxH\)/, 'queue must not override the outer card height')
  assert.match(sheet, /initialIndex: current/, 'open near the current queue position')
  assert.match(sheet, /mp-card-body-wrap' \+ \(index === 2 \? ' is-queue'/, 'the body switches to the queue flex layout')
  assert.match(sheet, /function QueueVirtualList\(/, 'the queue renders a window of rows')
  assert.match(sheet, /var P3_QUEUE_ROW_H = 64/, 'virtual rows use the real 64px row height')
  assert.match(sheet, /renderRow: function \(at, position\)/, 'the virtual list delegates row rendering')
  assert.match(sheet, /function QueueScrollHint\(/, 'the pointer is a stable component')
  assert.match(queue, /mpv3-grow[\s\S]{0,500}QueueScrollHint/, 'the pointer sits in the queue header')
  assert.match(sheet, /list\.scrollTo\(\{ top: Math\.max\(0, target\), behavior: 'smooth' \}\)/, 'clicking the pointer scrolls the list')
  assert.match(sheet, /direction === 'up' \? 'chevronUp' : 'chevronDown'/, 'the hint has only up/down directions')
  assert.doesNotMatch(sheet, /chevronLeft/, 'no sideways arrow state remains')
  assert.doesNotMatch(queue, /mpv3-queue-foot|P3QueueSeek|VolumeControl/, 'the transport footer stays out of the queue tab')
})

test('歌词 page: source, timeline, match/file, word split and style', () => {
  for (const key of ['sheet.lyrics', 'sheet.lyricOffset', 'sheet.matchOnline', 'sheet.lyricFile']) {
    assert.ok(lyrics.includes("t('" + key + "')"), key + ' stays on the lyrics page')
  }
  assert.match(lyrics, /lyricSegRow\(\)/, 'the word split is on the lyrics page')
  assert.match(lyrics, /lyricStyleBlock\(\)/, 'the lyric style is on the lyrics page')
  assert.doesNotMatch(lyrics, /sheet\.audioGain/, 'the gain control left the lyrics page')
})

test('歌词显示 has named controls, not glyph-only buttons', () => {
  const style = paneSource('lyricDisplayBlock')
  for (const key of ['settings.lyricIntensity', 'sheet.showTranslation', 'sheet.subtitleFontScale']) {
    assert.ok(style.includes("t('" + key + "')"), key + ' is labelled in the lyric display group')
  }
  assert.match(style, /segmented\(/, '歌词动态 is a segmented choice (KitSegmented)')
  assert.match(style, /mpScaleStepper\(/, 'the translation size row is a stepper with a percentage')
  assert.match(style, /prefs\.subtitleFontScale/, 'it reads Folia’s subtitle font scale, not the lyric size')
  assert.match(style, /patchDisplay\(\{ subtitleFontScale: Math\.min\(140, Math\.max\(85, next\)\) \/ 100 \}\)/, 'it writes the 0.85–1.4 multiplier')
  assert.match(style, /prefs\.lyricsFontScale/, 'shared lyric font scale is editable')
  assert.doesNotMatch(style, /TuningBlock\(\)/, 'Folia tunings live in the look page now')
  assert.doesNotMatch(style, /mpSmallButton\('≡'/, 'the wired ≡ glyph is gone')
  assert.doesNotMatch(style, /mpSmallButton\('≋'/, 'the wired ≋ glyph is gone')
})

test('style tuning sliders are one stable component on the shared wheel contract', () => {
  assert.match(sheet, /mp-range mp-tuning-range-input/, 'the slider uses the native range')
  assert.match(sheet, /onPointerDown: function \(event\) \{ event\.stopPropagation\(\) \}/, 'the slider stops parent pointer capture')
  assert.match(sheet, /useWheelStep\(rootRef,/, 'the wheel is the shared contract (primitives.js), not a local listener')
  assert.match(sheet, /mpSliderWheelValue\(/, 'one notch is 5% of the range, snapped to step')
  assert.match(sheet, /mp-tuning-range-value/)
  const inner = sheet.indexOf('function PlayerSheetInner(')
  const slider = sheet.indexOf('function TuningRange(')
  assert.ok(slider > 0 && slider < inner, 'TuningRange is declared once at module scope, so a re-render never replaces the <input>')
})

test('style option labels are translated', () => {
  assert.doesNotMatch(sheet, /label: '[A-Za-z]/, 'no hardcoded English option labels')
  assert.doesNotMatch(sheet, /text: '[A-Za-z]/, 'no hardcoded English option text')
})

test('a tuning range row gives its track the whole column', () => {
  const theme = themeCss()
  const at = theme.indexOf('.mp-tuning-grid .mp-set-row.mp-tuning-range{')
  assert.ok(at >= 0, 'the range row rule exists')
  const rule = theme.slice(at, theme.indexOf('}', at) + 1)
  assert.match(rule, /flex-direction:column/, 'the label sits above the slider; the track then owns the column width')
  assert.match(
    theme,
    /\.mp-tuning-grid \.mp-set-row \.mp-set-control\{max-width:none\}/,
    'the sheet card 68% cap must not squeeze the grid controls',
  )
  assert.match(theme, /\.mp-tuning-slider \.mp-tuning-range-input\{width:100%/, 'the track fills the control')
})

test('外观 page exposes the selected style tuning', () => {
  for (const name of ['classic', 'tilt', 'partita', 'fume', 'claddagh', 'hanabi', 'cadenza', 'sonnet', 'monet', 'machi', 'lumiere', 'pendolo', 'diorama', 'tempera', 'nebbia', 'metaphor', 'tune']) {
    assert.match(tuning, new RegExp(name + 'TuningBlock\\(\\)'), name + ' tuning is routed from the look page')
  }
})

test('音频 page: quality, volume, fade, gain and the effects window', () => {
  for (const key of ['settings.onlineQuality', 'sheet.smartFade', 'sheet.effects']) {
    assert.ok(audio.includes("t('" + key + "')"), key + ' is on the audio page')
  }
  // 播放模式只有底栏那一颗按钮；音频页不再放第二套控件（第 124 条踩坑）。
  assert.doesNotMatch(audio, /sheet\.playMode|player\.setLoop/, 'the play mode has one entry point')
  assert.match(audio, /volumeBlock\(\)/, 'the volume row is on the audio page')
  assert.match(audio, /gainBlock\(\)/, 'the gain block is the one the lyrics page used to hold')
  assert.match(sheet, /function gainBlock\(\)[\s\S]{0,600}sheet\.audioGain/, 'the gain block keeps its label')
  assert.match(audio, /autoHidePlayerChrome/, 'the chrome auto-hide switch is on the audio page')
  assert.match(sheet, /function volumeBlock\(\)/, 'the volume block exists')
  assert.doesNotMatch(audio, /sheet\.lyricSegmentation/, 'the word split left the audio page')
  assert.doesNotMatch(audio, /sheet\.provider|sheet\.account/, 'platform and account facts left the card')
})

test('外观 page: background and theme, and nothing that makes sound', () => {
  for (const key of ['sheet.background', 'sheet.theme', 'sheet.backgroundSection']) {
    assert.ok(look.includes("t('" + key + "')"), key + ' is on the look page')
  }
  assert.doesNotMatch(look, /sheet\.volume/, 'the volume row is on the audio page, not here')
  assert.match(look, /sheet\.lyricStyleParams/, 'the style tuning moved into the look page')
  assert.match(look, /lyricTuningBlocks\(\)/, 'the look page routes the selected style tuning')
  assert.match(look, /TuningGrid/, 'the look page renders our own tuning controls')
  assert.doesNotMatch(look, /renderStyleSettingsPanel|FoliaPanelBoundary|FoliaStyleSettingsPanel/, 'the look page does not mount a Folia settings panel')
  assert.doesNotMatch(look, /t\('sheet\.lyricStyle'\)/, 'the style selector stayed on the lyrics page')
  assert.doesNotMatch(look, /sheet\.smartFade|sheet\.effects/, 'sound controls left the look page')
  assert.doesNotMatch(look, /player\.setLoop/, 'the play mode left the look page')
})

test('opening the queue locates the playing row without jumping under a click', () => {
  const shell = p3ShellSrc()
  assert.match(shell, /h\(QueueVirtualList, \{[^}]+initialIndex: snap.index/, 'the popover passes the current position')
  assert.match(sheet, /useRef\(props.initialIndex\)/, 'only the initial index sets the opening position')
  assert.match(sheet, /P3_QUEUE_PAD_TOP \+ \(index \+ 1\) \* rowHeight > height/, 'an already visible row stays in place')
  assert.match(sheet, /if \(!height\) return[\s\S]+observer\.observe\(list\)/, 'a hidden popover is measured when visible')
})

test('the cover header reserves the measured title block, not a fixed guess', () => {
  assert.match(sheet, /underHForLayout = underH > 0 \? underH : 114/, 'the one-line fallback is explicit')
  assert.match(sheet, /headerH = \(isCover[\s\S]{0,220}underHForLayout/, 'the header uses the measured height')
  assert.doesNotMatch(sheet, /\+ 108px\)/, 'the old fixed reserve that slid a wrapped title onto the cover is gone')
  assert.match(sheet, /underRef = useRef\(null\)/, 'the under block is measured through a ref')
  assert.match(sheet, /MPPanelKit.useMeasuredSize\(underRef\).height/, 'its real height feeds the header')
})

test('the song page keeps its actions and drops the settings gear', () => {
  const actions = sheet.slice(sheet.indexOf('function actionsRow()'), sheet.indexOf('function actionsRow()') + 4200)
  assert.match(actions, /iconButton\(\s*'favorite'/, 'the heart stays')
  assert.match(actions, /iconButton\(\s*'addToPlaylist'/, 'the star stays')
  assert.match(actions, /'locate'/, 'the locate control stays')
  assert.match(actions, /iconButton\(\s*'outputDevice'/, 'the output device is the fourth action')
  assert.doesNotMatch(actions, /iconButton\(\s*'settings'/, 'the gear moved to the panel header')
  assert.doesNotMatch(actions, /iconButton\(\s*'home'/, 'the home button gave its place to the device button')
})

test('lyrics, audio and look pages use grouped cards', () => {
  assert.ok(lyrics.includes("mpCard('lyrics-source'"), 'lyrics source card')
  assert.ok(lyrics.includes("mpCard('lyrics-sync'"), 'lyrics sync card')
  assert.ok(lyrics.includes("mpCard('lyrics-style'"), 'lyric style is its own card')
  assert.ok(lyrics.includes("mpCard('lyrics-display'"), 'lyric display is its own card')
  for (const key of ['audio-quality', 'audio-playback', 'audio-ui', 'audio-effects']) {
    assert.ok(audio.includes("mpCard('" + key + "'"), key + ' card')
  }
  for (const key of ['look-background', 'look-theme', 'look-tuning']) {
    assert.ok(look.includes("'" + key + "'"), key + ' card')
  }
  assert.ok(look.includes('collapsible: true'), 'the style tuning card starts folded')
})

console.log('sheet-pages.test.mjs ok')

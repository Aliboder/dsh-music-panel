/**
 * Volume control surfaces and the wheel contract.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import { gallerySrc } from './helpers/ui-src.mjs'
import { p3ShellSrc } from './helpers/p3-src.mjs'
import { playerSheetSrc } from './helpers/player-sheet-src.mjs'
import { primitivesSrc } from './helpers/ui-src.mjs'
import { themeCss } from './helpers/theme-css.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (file) => readFileSync(join(root, file), 'utf8')
const control = read('src/client/components/ui/volume-control.js')
const primitives = primitivesSrc()
const sheet = playerSheetSrc()
const p3 = p3ShellSrc()
const player = read('src/client/components/ui/now-playing/index.js')
const gallery = gallerySrc()
const theme = themeCss()

test('shared range scales the filled track to bounds and retains input props', () => {
  const sandbox = vm.createContext({ h: (type, props) => ({ type, props }) })
  vm.runInContext(primitives, sandbox)
  const onChange = () => {}
  for (const [min, max, value, expected] of [
    [-12, 12, 0, '50%'], [1, 9, 3, '25%'], ['0', '1', '0.54', '54%'],
    [1, 1, 1, '0%'], [1, 4, 9, '100%'], [0, 100, NaN, '0%'], [-10, 10, -12, '0%'],
  ]) {
    const { type, props } = sandbox.mpRange({ min, max, value, onChange, className: 'sample', style: { '--mp-buffer': '94%' } })
    assert.equal(type, 'input')
    assert.equal(props.type, 'range')
    assert.equal(props.className, 'mp-range sample')
    assert.equal(props.style['--mp-fill'], expected)
    assert.equal(props.style['--mp-buffer'], '94%')
    assert.equal(props.onChange, onChange)
  }
})

test('one wheel contract feeds the volume slider and the appearance sliders', () => {
  assert.match(primitives, /MP_SLIDER_WHEEL_RATIO = 0\.05/)
  assert.match(primitives, /function useWheelStep\(nodeRef, onStep\)/)
  assert.match(primitives, /addEventListener\('wheel', onWheel, \{ passive: false \}\)/, 'the listener is native and non-passive')
  assert.match(primitives, /event\.preventDefault\(\)/, 'the slider owns the wheel, the page never scrolls')
  assert.match(control, /useWheelStep\(rootRef,/, 'the volume row uses the shared hook')
  assert.match(sheet, /useWheelStep\(rootRef,/, 'the appearance tuning rows use the same hook')
})

test('the queue and player page use the shared control', () => {
  assert.match(p3, /h\(VolumeControl, \{/)
  assert.match(p3, /className: 'mpv3-queue-foot'/)
  assert.match(player, /h\(VolumeControl, \{/)
})

test('the gallery case and layout hooks exist', () => {
  assert.match(gallery, /gallery\.caseVolume/)
  assert.match(theme, /'\.mp-volume\{display:inline-flex/)
  assert.match(theme, /'\.mp-np-meta-volume\{/)
  assert.match(theme, /'\.mp-volume-pop\{/)
})

test('the button opens a vertical slider; the bars keep no resident track', () => {
  assert.doesNotMatch(control, /className: cx\('mp-range', 'mp-volume-range'\)/, 'no inline horizontal range in the row')
  assert.match(control, /onClick: togglePanel/, 'the trigger opens the panel')
  assert.match(control, /haspopup: 'dialog'/, 'the trigger says it opens a dialog')
  assert.match(control, /expanded: open/, 'the trigger reports its expanded state')
  assert.match(control, /mpRange\(\{\s*ref: sliderRef,\s*className: 'mp-volume-slider'/, 'the panel owns the one slider')
  assert.match(control, /className: 'mp-volume-pop-mute'/, 'mute moved into the panel')
  assert.match(control, /role: 'dialog'/, 'the panel is a dialog for the outside-click guards')
  assert.match(theme, /'\.mp-volume-pop \.mp-range\.mp-volume-slider\{[^']*rotate\(-90deg\)/, 'the vertical axis is the rotated range')
  assert.match(theme, /pointer-events:auto/, 'the top-layer card stays clickable inside a pointer-events:none overlay')
})
test('one wheel notch is exactly 5% at the edges and from muted', () => {
  const sandbox = { clamp: (v, low, high) => Math.min(high, Math.max(low, v)) }
  vm.createContext(sandbox)
  vm.runInContext(primitives, sandbox)
  vm.runInContext(control, sandbox)
  assert.equal(sandbox.mpVolumeWheelNext(0.5, false, 1), 0.55)
  assert.equal(sandbox.mpVolumeWheelNext(0.5, false, -1), 0.45)
  assert.equal(sandbox.mpVolumeWheelNext(0.98, false, 1), 1)
  assert.equal(sandbox.mpVolumeWheelNext(0.02, false, -1), 0)
  assert.equal(sandbox.mpVolumeWheelNext(0.7, true, 1), 0.05, 'scrolling up from muted starts at 5%')
})

test('the tuning rows take 5% of their own range per notch, snapped to step', () => {
  const sandbox = { clamp: (v, low, high) => Math.min(high, Math.max(low, v)) }
  vm.createContext(sandbox)
  vm.runInContext(primitives, sandbox)
  assert.equal(sandbox.mpSliderWheelValue(1.05, 0, 2, 0.05, 1), 1.15, '5% of a 0..2 range is two 0.05 steps')
  assert.equal(sandbox.mpSliderWheelValue(0.95, 0, 2, 0.05, -1), 0.85)
  assert.equal(sandbox.mpSliderWheelValue(0, 0, 1, 0.01, 1), 0.05, 'a 0..1 range steps by 0.05, not 0.01')
  assert.equal(sandbox.mpSliderWheelValue(0.99, 0, 1, 0.01, 1), 1)
  assert.equal(sandbox.mpSliderWheelValue(180, 0, 180, 1, 1), 180, 'the range is clamped')
  assert.equal(sandbox.mpSliderWheelValue(0, 0, 180, 1, -1), 0)
  assert.equal(sandbox.mpSliderWheelValue(1, 0, 24, 1, 1), 2, 'a notch is at least one step')
  assert.equal(sandbox.mpSliderWheelValue(0.8, 0.5, 4, 0.1, 1), 1, '0.2-ish of a 0.5..4 range snaps to 0.1 steps')
})

test('the trigger toggles the panel and Escape closes only the innermost one', () => {
  assert.match(control, /triggerNode\.contains\(target\)/, 'a pointerdown on the trigger is not an outside click')
  assert.match(control, /window\.addEventListener\('keydown', onKey, true\)/, 'Escape listens on window capture')
  assert.doesNotMatch(control, /document\.addEventListener\('keydown'/, 'the document-capture listener is gone')
  assert.match(
    control,
    /onClick: function \(event\) \{ event\.stopPropagation\(\) \},/,
    'the card still keeps clicks inside, without cancelling them',
  )
  const menu = read('src/client/panel-v3/ui/menu.js')
  assert.match(menu, /anchor\.contains\(event\.target\)/, 'the panel menus keep the trigger as part of themselves')
})

console.log('volume-control.test.mjs ok')

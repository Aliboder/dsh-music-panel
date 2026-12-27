import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import vm from 'node:vm'

// 保留两次渲染之间的 hook 状态，模拟原生 range 在切歌后才收到松手事件。
function mount(name) {
  let snap = { queue: [{ path: 'a' }, { path: 'b' }], index: 0 }
  let time = { currentTime: 12, duration: 200, buffered: 150 }
  const seeks = []
  const slots = []
  let cursor, effects, move, preview = null
  const context = vm.createContext({
    player: { getSnapshot: () => snap, seek: value => seeks.push(value) },
    usePlayerSnapshot: () => snap, usePlayerTime: () => time,
    usePrefs: () => ({}), useCoverAccent: () => null, useChorusStart: () => null,
    mpChorusFractionOf: () => null, readSavedLyricOffset: () => 0,
    effectivePlayerDuration: value => value, clamp: (v, a, b) => Math.min(b, Math.max(a, v)),
    h: (type, props, ...children) => ({ type, props, children }), t: key => key, cx: () => '',
    useRef(value) { return slots[cursor++] ??= { current: value } },
    useState(value) {
      const i = cursor++
      if (!(i in slots)) slots[i] = value
      return [slots[i], next => { slots[i] = next }]
    },
    useLayoutEffect(fn, deps) {
      const before = slots[cursor]
      slots[cursor++] = deps
      if (!before || deps.some((v, i) => before[i] !== v)) effects.push(fn)
    },
    useEffect() {}, // 不创建画布和动画循环
  })
  for (const file of ['primitives/slider.js', 'primitives/player-controls.js', 'now-playing/seek-bar.js']) {
    vm.runInContext(readFileSync(new URL('../../src/client/components/ui/' + file, import.meta.url), 'utf8'), context)
  }
  function render() {
    cursor = 0
    effects = []
    const bar = context[name]({ onPreview: value => { preview = value } })
    effects.forEach(fn => fn())
    const input = bar.children.find(child => child?.type === 'input').props
    move = bar.props.onPointerMove ?? input.onPointerMove
    return input
  }
  return {
    seeks, render, preview: () => preview,
    change(path, index = 1) {
      snap = { queue: index === 0 ? [{ path }] : [{ path: 'a' }, { path }], index }
      time = { currentTime: 3, duration: 130 }
    },
    hover() {
      move({ clientX: 73, currentTarget: { getBoundingClientRect: () => ({ left: 0, width: 100 }) } })
    },
  }
}

function pointer(value) {
  return { button: 0, pointerId: 7, currentTarget: { value: String(value), setPointerCapture(id) { assert.equal(id, 7) } } }
}

test('SeekBar 拖完后指针仍在进度条上，原位换歌也要清掉预览时间', () => {
  const bar = mount('SeekBar')
  const input = bar.render()
  input.onPointerDown(pointer(12))
  input.onInput(pointer(146))
  input.onPointerUp(pointer(146))
  bar.hover()
  assert.equal(bar.preview(), 146)
  bar.change('b', 0)
  assert.equal(bar.render().value, 3)
  assert.equal(bar.preview(), null)
  assert.deepEqual(bar.seeks, [146])
})

for (const name of ['SeekBar', 'WaveSeekBar']) {
  test(name + ' 拖动时更新统一轨道，缓存位置保持独立', () => {
    const bar = mount(name)
    const input = bar.render()
    assert.ok(input.className.split(' ').includes('mp-range'))
    assert.equal(input.style['--mp-fill'], '6%')
    assert.equal(input.style['--mp-buffer'], '75%')
    input.onPointerDown(pointer(12))
    input.onInput(pointer(176))
    assert.equal(bar.render().style['--mp-fill'], '88%')
    input.onPointerCancel(pointer(176))
    assert.equal(bar.render().style['--mp-fill'], '6%')
    assert.deepEqual(bar.seeks, [])
  })

  test(name + ' 切歌撤销旧拖动，下一首保留自己的起播位置', () => {
    const bar = mount(name)
    const old = bar.render()
    bar.hover()
    old.onPointerDown(pointer(12))
    old.onInput(pointer(146))
    assert.equal(bar.render().value, 146)
    bar.change('b')
    const next = bar.render()
    assert.notEqual(next.key, old.key)
    assert.equal(next.value, 3)
    assert.equal(bar.preview(), null)
    old.onPointerUp(pointer(146))
    next.onPointerUp(pointer(146))
    assert.deepEqual(bar.seeks, [])
  })

  test(name + ' 松手早于换曲重绘时也不能写到同路径的下一条', () => {
    const bar = mount(name)
    const old = bar.render()
    old.onPointerDown(pointer(12))
    old.onInput(pointer(88))
    bar.change('a')
    old.onPointerUp(pointer(88))
    assert.deepEqual(bar.seeks, [])
  })

  test(name + ' 取消与丢失捕获恢复播放，松手只提交最终值，键盘无需松开指针', () => {
    const bar = mount(name)
    for (const cancel of ['onPointerCancel', 'onLostPointerCapture', 'onBlur']) {
      const input = bar.render()
      input.onPointerDown(pointer(12))
      input.onInput(pointer(57))
      input[cancel](pointer(57))
      input.onPointerUp(pointer(57))
      assert.equal(bar.render().value, 12)
    }
    const input = bar.render()
    input.onPointerDown(pointer(12))
    input.onInput(pointer(65))
    input.onPointerUp(pointer(68))
    input.onLostPointerCapture(pointer(68))
    input.onBlur()
    input.onInput(pointer(68.5))
    assert.deepEqual(bar.seeks, [68, 68.5])
  })
}

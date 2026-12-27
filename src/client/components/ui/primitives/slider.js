// Folia kit/Slider 的已填充比例。输入值可能来自秒数、负增益或百分比。
// 保留原生 input 本身，避免拖动时丢失指针捕获、键盘焦点或滚轮监听。
function mpRangeFill(value, min, max) {
  var low = Number(min === undefined ? 0 : min)
  var high = Number(max === undefined ? 100 : max)
  var fraction = high > low ? (Number(value) - low) / (high - low) : 0
  return (isFinite(fraction) ? Math.max(0, Math.min(1, fraction)) * 100 : 0) + '%'
}

function mpRange(props) {
  return h('input', Object.assign({}, props, {
    type: 'range',
    className: props.className ? 'mp-range ' + props.className : 'mp-range',
    style: Object.assign({}, props.style, { '--mp-fill': mpRangeFill(props.value, props.min, props.max) }),
  }))
}

// 与歌词面板的 stacked 布局一致。SetRow 继续负责设置搜索和说明文字。
function mpRangeRow(props) {
  return h(SetRow, { key: props.key, label: props.label, desc: props.desc, className: 'mp-range-row' },
    h('span', { className: 'mp-range-readout' }, props.action, props.text),
    mpRange({
      min: props.min, max: props.max, step: props.step, value: props.value,
      'aria-label': props.label, 'aria-valuetext': props.text,
      onChange: function (event) { props.onChange(Number(event.target.value)) },
    }),
  )
}

/**
 * Sliders: one wheel contract for the whole plugin.
 *
 * The bottom bar's volume and the appearance page's tuning rows both go through it, so a
 * notch means the same thing everywhere: 5% of the range (never less than one step). The
 * listener has to be native — React's onWheel is passive, so preventDefault there cannot
 * stop the page from scrolling.
 */
var MP_SLIDER_WHEEL_RATIO = 0.05

/** One notch in the slider's own units, snapped to `step` (never below one step). */
function mpSliderWheelNotch(min, max, step) {
  var low = isFinite(min) ? Number(min) : 0
  var high = isFinite(max) ? Number(max) : 1
  var span = Math.abs(high - low)
  var unit = isFinite(step) && Number(step) > 0 ? Number(step) : span > 0 ? span / 100 : 1
  var steps = Math.round((span * MP_SLIDER_WHEEL_RATIO) / unit)
  if (!isFinite(steps) || steps < 1) steps = 1
  return steps * unit
}

/** The value one notch up (direction > 0) or down lands on. */
function mpSliderWheelValue(value, min, max, step, direction) {
  var low = isFinite(min) ? Number(min) : 0
  var high = isFinite(max) ? Number(max) : 1
  if (high < low) {
    var swap = low
    low = high
    high = swap
  }
  var unit = isFinite(step) && Number(step) > 0 ? Number(step) : high > low ? (high - low) / 100 : 1
  var base = Number(value)
  if (!isFinite(base)) base = low
  var next = base + (direction < 0 ? -mpSliderWheelNotch(low, high, unit) : mpSliderWheelNotch(low, high, unit))
  var snapped = low + Math.round((next - low) / unit) * unit
  var decimals = (String(unit).split('.')[1] || '').length
  return Number(Math.min(high, Math.max(low, snapped)).toFixed(Math.min(6, decimals + 2)))
}

/**
 * Attach that contract to a slider root. `onStep(direction)` gets +1 for a notch up and -1
 * for one down; return false when the slider cannot take input (disabled) and the page keeps
 * scrolling as usual.
 */
function useWheelStep(nodeRef, onStep) {
  var live = useRef(onStep)
  live.current = onStep
  useEffect(function () {
    var node = nodeRef.current
    if (node === null || typeof node.addEventListener !== 'function') return undefined
    function onWheel(event) {
      if (event.deltaY === 0) return
      var step = live.current
      if (typeof step !== 'function' || step(event.deltaY < 0 ? 1 : -1) === false) return
      event.preventDefault()
    }
    node.addEventListener('wheel', onWheel, { passive: false })
    return function () { node.removeEventListener('wheel', onWheel) }
  }, [])
}

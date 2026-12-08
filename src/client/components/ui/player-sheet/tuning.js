/**
 * 歌词样式的调参控件：标签、滑杆与网格。
 */

var MP_EASE_OUT = [0.22, 1, 0.36, 1]
var MP_DUR_FAST = 0.12
var MP_DUR_MOVE = 0.22
var MP_DUR_UNFOLD = 0.3

/** Tuning labels: never truncate silently; scroll the text back and forth only when it cannot fit. */
function TuningLabel(props) {
  var ref = useRef(null)
  var overflowPair = useState(false)
  var overflow = overflowPair[0]
  var setOverflow = overflowPair[1]
  useEffect(function () {
    var el = ref.current
    if (el === null) return undefined
    function measure() {
      var inner = el.firstElementChild
      if (inner === null) return
      var shift = Math.max(0, inner.scrollWidth - el.clientWidth)
      el.style.setProperty('--mp-label-shift', String(shift + 4) + 'px')
      setOverflow(shift > 1)
    }
    measure()
    if (typeof ResizeObserver !== 'function') return undefined
    var observer = new ResizeObserver(measure)
    observer.observe(el)
    return function () { observer.disconnect() }
  }, [props.text])
  return h('span', { ref: ref, className: 'mp-tuning-label' + (overflow ? ' is-overflow' : ''), title: props.text },
    h('span', { className: 'mp-tuning-label-inner' }, props.text),
  )
}

/**
 * The appearance page's tuning slider.
 *
 * Same native range + wheel contract as the bottom bar's volume (primitives.js
 * `useWheelStep`): a notch is 5% of the range, snapped to `step`, and `preventDefault` keeps
 * the card from scrolling. Drag, keyboard and the accessibility tree stay the browser's own.
 *
 * This has to stay a module-level component: React reads the function as the element type, so
 * a component declared inside PlayerSheetInner is a NEW type on every render — React then
 * replaces the <input>, and a native range drag dies after its first step. The bottom bar's
 * VolumeControl is declared once in volume-control.js, which is exactly why its drag works.
 */
function TuningRange(props) {
  var controlProps = props.control && props.control.props ? props.control.props : {}
  var min = Number(controlProps.min)
  var max = Number(controlProps.max)
  var step = Number(controlProps.step)
  if (!isFinite(min)) min = 0
  if (!isFinite(max)) max = 1
  if (!isFinite(step) || step <= 0) step = (max - min) / 100
  var value = Number(controlProps.value)
  if (!isFinite(value)) value = min
  var disabled = controlProps.disabled === true
  var onChange = typeof controlProps.onChange === 'function' ? controlProps.onChange : null
  var rootRef = useRef(null)
  var live = useRef({ value: value, min: min, max: max, step: step, disabled: disabled, onChange: onChange })
  live.current = { value: value, min: min, max: max, step: step, disabled: disabled, onChange: onChange }
  function clean(next) {
    var config = live.current
    var steps = Math.round((next - config.min) / config.step)
    var result = config.min + steps * config.step
    result = Math.min(config.max, Math.max(config.min, result))
    var decimals = (String(config.step).split('.')[1] || '').length
    return Number(result.toFixed(Math.min(6, decimals + 2)))
  }
  function commit(next) {
    var config = live.current
    if (config.disabled || config.onChange === null) return
    var valueNow = clean(next)
    if (valueNow === config.value) return
    config.onChange({ target: { value: String(valueNow) }, currentTarget: { value: String(valueNow) } })
  }
  useWheelStep(rootRef, function (direction) {
    var config = live.current
    if (config.disabled || config.onChange === null) return false
    commit(mpSliderWheelValue(config.value, config.min, config.max, config.step, direction))
    return true
  })
  return h('span', {
    ref: rootRef,
    className: 'mp-tuning-slider' + (disabled ? ' is-disabled' : ''),
    onPointerDown: function (event) { event.stopPropagation() },
    onClick: function (event) { event.stopPropagation() },
  },
    h('input', {
      type: 'range',
      className: 'mp-range mp-tuning-range-input',
      min: String(min),
      max: String(max),
      step: String(step),
      value: String(value),
      disabled: disabled,
      'aria-label': controlProps['aria-label'] || 'slider',
      'aria-valuetext': String(value),
      onChange: onChange === null ? undefined : function (event) { commit(Number(event.target.value)) },
    }),
    h('span', { className: 'mp-tuning-range-value' }, String(value)),
  )
}

function TuningGrid(props) {
  return h('div', { className: 'mp-tuning-grid' }, props.children)
}

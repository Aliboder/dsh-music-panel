/**
 * 播放卡共用控件及町景取景条复用的滑杆。
 */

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
 * Shared wheel-aware slider for the player controls and Machi camera.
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
      'aria-valuetext': props.format ? props.format(value) : String(value),
      onChange: onChange === null ? undefined : function (event) { commit(Number(event.target.value)) },
    }),
    h('span', { className: 'mp-tuning-range-value' }, props.format ? props.format(value) : String(value)),
  )
}

function TuneCharacterPicker(props) {
  var ready = useFoliaStylesReady()
  return h('div', { className: 'mp-tune-characters', role: 'group', 'aria-label': t('settings.tuneCharacter') },
    MP_TUNE_CHARACTERS.map(function (character) {
      var label = t('settings.tuneName_' + character)
      var selected = props.value === character
      return h(Button, {
        key: character, title: label, variant: selected ? 'primary' : 'outline', 'aria-pressed': selected,
        onClick: function () { props.onChange(character) },
      }, h('span', { className: 'mp-tune-character' },
        ready && FOLIA_STYLES.TunePortrait ? h(FOLIA_STYLES.TunePortrait, { character: character }) : null,
        h('span', null, label),
      ))
    }),
  )
}

/** 播放卡的导航、设置行和音频与歌词共用的控件。 */
function createSheetTuning() {
  function mpNavRow(label, value, glyph, onOpen) {
    return h(
      'button',
      {
        key: 'nav-' + String(label),
        type: 'button',
        className: 'mp-set-row',
        onClick: onOpen,
        style: {
          width: '100%',
          textAlign: 'left',
          background: 'transparent',
          border: 0,
          borderBottom: '.5px solid var(--dsw-alias-border-l1)',
          color: 'inherit',
          font: 'inherit',
          cursor: 'pointer',
        },
      },
      h('div', { className: 'mp-set-text' }, h('div', { className: 'mp-set-label' }, label)),
      h(
        'div',
        { className: 'mp-set-control' },
        icon(glyph, 16),
        h('span', { className: 'mp-set-val' }, value),
        h('span', { style: { display: 'flex', opacity: '.45' } }, '\u203a'),
      ),
    )
  }

  /** One DSH settings row: .mp-set-row label/desc on the left, the control on the right. */
  function mpPanelRow(label, control, hint) {
    var range = control && control.props && control.props.type === 'range'
    var toggle = control && control.type === Switch
    var segmented = control && control.type === KitSegmented
    var manySegments = segmented && control.props.options && control.props.options.length > 2
    var className = range ? 'mp-tuning-range' : toggle ? 'mp-tuning-toggle' : segmented ? 'mp-tuning-segmented' + (manySegments ? ' mp-tuning-segmented-wide' : '') : ''
    var labelNode = range || toggle ? h(TuningLabel, { text: label }) : label
    var body = range
      ? h(TuningRange, { control: control, value: control.props.value })
      : control
    return h(SetRow, { label: labelNode, desc: hint, className: className }, body)
  }

  function cardButton(label, onClick, title) {
    return h(Button, { variant: 'ghost', size: 'sm', onClick: onClick, title: title }, label)
  }

  function mpCard(key, title, glyph, children) {
    return h('section', { key: 'sheet-card-' + key, className: 'mp-set-card mp-sheet-card' },
      h('div', { className: 'mp-set-card-head mp-sheet-card-head' },
        h('div', { className: 'mp-set-card-title' }, icon(glyph, 13), title),
      ),
      h('div', { className: 'mp-set-card-body' }, children),
    )
  }

  function segmented(options, value, onChange) {
    return h(KitSegmented, { options: options, value: String(value), onChange: onChange })
  }

  function mpScaleStepper(value, step, onChange) {
    return h(
      'div',
      { style: { display: 'flex', alignItems: 'center', gap: '4px' } },
      h(Button, { variant: 'ghost', size: 'sm', title: '-', onClick: function () { onChange(value - step) } }, '\u2212'),
      h('span', { className: 'mp-set-val', style: { minWidth: '42px', textAlign: 'center' } }, value + '%'),
      h(Button, { variant: 'ghost', size: 'sm', title: '+', onClick: function () { onChange(value + step) } }, '+'),
    )
  }

  return { mpNavRow, mpPanelRow, cardButton, mpCard, segmented, mpScaleStepper }
}

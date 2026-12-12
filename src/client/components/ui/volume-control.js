/**
 * VolumeControl: the one volume row used by the sidebar, the queue and the player page.
 *
 * The row holds the trigger only: clicking it opens the vertical slider above itself, so
 * the bars keep no resident horizontal track (Folia's rule — a control opens its own
 * surface). The mute switch lives inside that panel, which keeps the one click that used
 * to mute; the icon still shows the level, and the panel is the keyboard path.
 *
 * It is controlled (value / muted / onChange / onMutedChange) so the gallery can use it
 * without touching the player. The wheel is the shared slider contract (useWheelStep in
 * primitives.js): a native non-passive listener, because React's onWheel is passive and
 * preventDefault there cannot stop the page from scrolling.
 */

/** One wheel notch = 5% of the range; muted starts from 0 so scrolling up also unmutes. */
function mpVolumeWheelNext(value, muted, direction) {
  var base = muted === true ? 0 : clamp(Number(value) || 0, 0, 1)
  return mpSliderWheelValue(base, 0, 1, MP_SLIDER_WHEEL_RATIO, direction)
}
function mpVolumePercent(value, muted) {
  var heard = muted === true ? 0 : clamp(Number(value) || 0, 0, 1)
  return Math.round(heard * 100)
}
function mpVolumeIconName(percent, muted) {
  return muted === true || percent === 0 ? 'mute' : percent < 50 ? 'volumeLow' : 'volume'
}

/** The panel's measured box, used to place it and to decide whether it fits above. */
var MP_VOLUME_POP_WIDTH = 64
var MP_VOLUME_POP_HEIGHT = 186
var MP_VOLUME_POP_GAP = 10

/** Above the trigger and centred on it, clamped into the window; below when above is tight. */
function mpVolumePopoverStyle(rect) {
  if (!rect) return { position: 'fixed', left: '8px', top: '8px', width: MP_VOLUME_POP_WIDTH + 'px' }
  var width = MP_VOLUME_POP_WIDTH
  var gap = MP_VOLUME_POP_GAP
  var viewportWidth = typeof window !== 'undefined' && window.innerWidth ? window.innerWidth : 1280
  var center = rect.left + rect.width / 2
  var left = Math.max(8, Math.min(center - width / 2, viewportWidth - width - 8))
  var up = rect.top > MP_VOLUME_POP_HEIGHT + gap + 8
  return {
    position: 'fixed',
    left: Math.round(left) + 'px',
    top: (up ? rect.top - gap : rect.bottom + gap) + 'px',
    width: width + 'px',
    transform: up ? 'translateY(-100%)' : 'none',
  }
}

function VolumeControl(props) {
  var rawValue = Number(props.value)
  var value = clamp(isFinite(rawValue) ? rawValue : 1, 0, 1)
  var muted = props.muted === true
  var disabled = props.disabled === true
  var rootRef = useRef(null)
  var triggerRef = useRef(null)
  var openPair = useState(false)
  var open = openPair[0]
  var setOpen = openPair[1]
  var rectPair = useState(null)
  var rect = rectPair[0]
  var setRect = rectPair[1]
  var live = useRef({ value: value, muted: muted, disabled: disabled, onChange: props.onChange, onMutedChange: props.onMutedChange })
  live.current = {
    value: value,
    muted: muted,
    disabled: disabled,
    onChange: props.onChange,
    onMutedChange: props.onMutedChange,
  }

  function commit(next) {
    var current = live.current
    var rounded = Math.round(clamp(next, 0, 1) * 100) / 100
    if (rounded > 0 && current.muted && typeof current.onMutedChange === 'function') current.onMutedChange(false)
    if (typeof current.onChange === 'function') current.onChange(rounded)
  }
  function toggleMuted() {
    var current = live.current
    if (current.disabled) return
    if (typeof current.onMutedChange === 'function') current.onMutedChange(!current.muted)
  }

  useWheelStep(rootRef, function (direction) {
    var current = live.current
    if (current.disabled) return false
    // The trigger owns the wheel while the pointer is over it; never scroll the page.
    commit(mpVolumeWheelNext(current.value, current.muted, direction))
    return true
  })

  function togglePanel() {
    if (disabled) return
    if (open) {
      setOpen(false)
      return
    }
    var node = triggerRef.current
    if (node && typeof node.getBoundingClientRect === 'function') setRect(node.getBoundingClientRect())
    setOpen(true)
  }

  var percent = mpVolumePercent(value, muted)
  return h(
    'span',
    {
      ref: rootRef,
      className: cx('mp-volume', props.className, muted && 'is-muted'),
      onClick: function (event) {
        event.stopPropagation()
        // The sidebar mount lives inside the host's <button> row; cancel its activation there only.
        if (props.nested === true) event.preventDefault()
      },
      onPointerDown: function (event) { event.stopPropagation() },
    },
    h(IconButton, {
      icon: mpVolumeIconName(percent, muted),
      size: props.iconSize || 16,
      active: muted,
      disabled: disabled,
      buttonRef: triggerRef,
      className: 'mp-volume-trigger',
      expanded: open,
      haspopup: 'dialog',
      title: t('page.volume') + ' · ' + percent + '%',
      onClick: togglePanel,
    }),
    props.showValue === true ? h('span', { className: 'mp-volume-value' }, percent + '%') : null,
    open
      ? h(VolumePopover, {
          rect: rect,
          triggerRef: triggerRef,
          value: value,
          muted: muted,
          disabled: disabled,
          onChange: commit,
          onMutedChange: toggleMuted,
          onClose: function () { setOpen(false) },
        })
      : null,
  )
}

/**
 * The vertical slider above the trigger, in the top layer: the panel it is opened from
 * clips its overflow, and a queued popover may itself be a popover (composer queue).
 */
function VolumePopover(props) {
  var ref = useRef(null)
  var sliderRef = useRef(null)
  var live = useRef(null)
  live.current = props

  useEffect(function () {
    var node = ref.current
    if (node === null || typeof node.showPopover !== 'function') return
    if (typeof node.matches === 'function' && node.matches(':popover-open')) return
    try { node.showPopover() } catch (error) {}
  }, [])
  useEffect(function () {
    // The click opened the panel to be adjusted: keyboard lands on the slider, exactly
    // where the arrows and Home/End are heard.
    var node = sliderRef.current
    if (node === null || typeof node.focus !== 'function') return
    try { node.focus({ preventScroll: true }) } catch (error) { node.focus() }
  }, [])
  useEffect(function () {
    function onDown(event) {
      var target = event.target
      if (ref.current !== null && target && ref.current.contains(target)) return
      // 触发按钮自己也是开关：pointerdown 不算「点外面」，交给随后的 click 切换。
      // 不排除它的话，pointerdown 先把面板关掉、click 又按新状态打开，表现成「关不掉」。
      var triggerNode = live.current.triggerRef ? live.current.triggerRef.current : null
      if (triggerNode && target && triggerNode.contains(target)) return
      live.current.onClose()
    }
    function onKey(event) {
      if (event.key !== 'Escape') return
      // 窗口捕获比 document 捕获更早：内层先关，输入框队列弹层不会被一起带走。
      event.preventDefault()
      event.stopPropagation()
      live.current.onClose()
      var trigger = live.current.triggerRef && live.current.triggerRef.current
      if (trigger && typeof trigger.focus === 'function') {
        try { trigger.focus({ preventScroll: true }) } catch (error) { trigger.focus() }
      }
    }
    document.addEventListener('pointerdown', onDown, true)
    window.addEventListener('keydown', onKey, true)
    return function () {
      document.removeEventListener('pointerdown', onDown, true)
      window.removeEventListener('keydown', onKey, true)
    }
  }, [])
  useWheelStep(ref, function (direction) {
    var current = live.current
    if (current.disabled === true) return false
    current.onChange(mpVolumeWheelNext(current.value, current.muted === true, direction))
    return true
  })

  var muted = props.muted === true
  var percent = mpVolumePercent(props.value, muted)
  var heard = muted ? 0 : props.value
  return h(
    'div',
    {
      ref: ref,
      popover: 'manual',
      className: 'mp-volume-pop',
      style: mpVolumePopoverStyle(props.rect),
      role: 'dialog',
      'aria-label': t('page.volume'),
      onClick: function (event) { event.stopPropagation() },
      onPointerDown: function (event) { event.stopPropagation() },
    },
    h('span', { className: 'mp-volume-pop-value' }, percent + '%'),
    h('div', { className: 'mp-volume-pop-track' },
      h('input', {
        ref: sliderRef,
        type: 'range',
        className: 'mp-range mp-volume-slider',
        // 左实右空：原生 range 轨道没有 progress 层，用变量把已填充比例交给 CSS 渐变；
        // 竖排只旋转这个输入框，渐变因此自然变成从下往上。
        style: { '--mp-fill': percent + '%' },
        min: '0',
        max: '1',
        step: '0.01',
        value: String(heard),
        disabled: props.disabled === true,
        title: t('page.volume') + ' · ' + percent + '%',
        'aria-label': t('page.volume'),
        'aria-valuetext': percent + '%',
        onChange: function (event) { props.onChange(Number(event.target.value)) },
        onPointerDown: function (event) { event.stopPropagation() },
      }),
    ),
    h(IconButton, {
      icon: muted ? 'mute' : 'volume',
      size: 15,
      active: muted,
      className: 'mp-volume-pop-mute',
      title: muted ? t('sheet.unmute') : t('sheet.mute'),
      onClick: function () { props.onMutedChange() },
    }),
  )
}

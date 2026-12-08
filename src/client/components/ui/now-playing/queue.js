/**
 * 队列浮层样式与开关。
 *
 * 从 NowPlaying 提出；偏好与锚点经 deps 注入。
 */
function createNowPlayingQueue(deps) {
  var prefs = deps.prefs
  var setChromeVisible = deps.setChromeVisible
  var chromePinned = deps.chromePinned
  var setQueueAnchor = deps.setQueueAnchor

  function toggleQueue(event) {
    var el = event && event.currentTarget
    if (el && typeof el.getBoundingClientRect === 'function') setQueueAnchor(el.getBoundingClientRect())
    if (typeof props.onToggleQueue === 'function') props.onToggleQueue()
  }
  function queuePopoverStyle(rect) {
    var width = Math.min(340, (window.innerWidth || 1400) - 16)
    var right = rect ? Math.max(8, window.innerWidth - rect.right) : 24
    var bottom = rect ? Math.max(8, window.innerHeight - rect.top + 10) : 96
    return {
      left: 'auto',
      right: right + 'px',
      top: 'auto',
      bottom: bottom + 'px',
      width: width + 'px',
      maxHeight: 'min(560px, 60vh)',
    }
  }
  // Port of Folia src/hooks/usePlayerChromeAutoHide.ts: window-level mouseout/mousemove,
  // 3 s idle after movement, 300 ms after the pointer leaves the window; any open panel pins it.
  useEffect(
    function () {
      if (props.open !== true) return undefined
      var chromeMode = prefs.playerChromeVisibilityMode === 'always-visible' ? 'always-visible' : 'auto-hide'
      var autoHideDelayMs = Math.min(5, Math.max(1, Math.round(Number(prefs.playerChromeAutoHideSeconds) || 3))) * 1000
      if (chromeMode === 'always-visible' || chromePinned) {
        setChromeVisible(true)
        return undefined
      }
      var timer = null
      var raf = null
      var throttled = false
      var held = false
      function clear() {
        if (timer !== null) {
          clearTimeout(timer)
          timer = null
        }
      }
      function schedule(delay) {
        clear()
        if (held) return
        timer = setTimeout(function () {
          timer = null
          setChromeVisible(false)
        }, delay)
      }
      function show() {
        setChromeVisible(true)
        schedule(autoHideDelayMs)
      }
      function onOut(event) {
        var left = !event.relatedTarget || event.clientY <= 0 || event.clientX <= 0 ||
          event.clientX >= window.innerWidth || event.clientY >= window.innerHeight
        if (left) schedule(autoHideDelayMs)
      }
      function onMove(event) {
        if (held && event.buttons === 0) held = false
        if (throttled) return
        throttled = true
        raf = requestAnimationFrame(function () {
          show()
          throttled = false
        })
      }
      function onDown() {
        held = true
        clear()
        setChromeVisible(true)
      }
      function onUp() {
        held = false
        show()
      }
      function onBlur() {
        held = false
        schedule(autoHideDelayMs)
      }
      show()
      window.addEventListener('mouseout', onOut)
      window.addEventListener('mousemove', onMove)
      window.addEventListener('pointerdown', onDown)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onUp)
      window.addEventListener('wheel', show, { passive: true })
      window.addEventListener('blur', onBlur)
      return function () {
        clear()
        if (raf !== null) cancelAnimationFrame(raf)
        window.removeEventListener('mouseout', onOut)
        window.removeEventListener('mousemove', onMove)
        window.removeEventListener('pointerdown', onDown)
        window.removeEventListener('pointerup', onUp)
        window.removeEventListener('pointercancel', onUp)
        window.removeEventListener('wheel', show)
        window.removeEventListener('blur', onBlur)
      }
    },    [props.open, chromePinned, prefs.playerChromeVisibilityMode, prefs.autoHidePlayerChrome, prefs.playerChromeAutoHideSeconds],
  )

  return {
    toggleQueue: toggleQueue,
    queuePopoverStyle: queuePopoverStyle,
  }
}

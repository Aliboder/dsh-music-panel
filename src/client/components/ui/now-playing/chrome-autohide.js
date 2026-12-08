/**
 * 播放条与右下角手柄的自动隐藏（Folia `src/hooks/usePlayerChromeAutoHide.ts` 的移植）。
 *
 * 从 now-playing/index.js 提出（批次 5）。规则来自上游，逐条照搬：
 * - 指针在窗口内移动：立刻显示，并在静止 `playerChromeAutoHideSeconds`（1–5 秒，默认 3）
 *   之后隐藏；mousemove 用 rAF 节流，避免每像素都 setState。
 * - 指针离开窗口（relatedTarget 为空，或移出四边）：按同一个静止时长排隐藏。
 * - 按下指针期间保持显示（拖动进度条时不闪），松开后重新计时。
 * - 滚轮也当作「有动作」。
 * - 任何打开的面板（pinned）或 always-visible 模式：一直显示，不挂监听。
 */

/**
 * @param {{open: boolean, prefs: object, pinned: boolean}} props
 *   open 为 false 时不挂任何监听（播放页没打开）
 */
function usePlayerChromeAutoHide(props) {
  var prefs = props.prefs
  var pinned = props.pinned === true
  var chromePair = useState(true)
  var chromeVisible = chromePair[0]
  var setChromeVisible = chromePair[1]

  useEffect(
    function () {
      if (props.open !== true) return undefined
      var chromeMode = prefs.playerChromeVisibilityMode === 'always-visible' ? 'always-visible' : 'auto-hide'
      var autoHideDelayMs = Math.min(5, Math.max(1, Math.round(Number(prefs.playerChromeAutoHideSeconds) || 3))) * 1000
      if (chromeMode === 'always-visible' || pinned) {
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
    },
    [props.open, pinned, prefs.playerChromeVisibilityMode, prefs.autoHidePlayerChrome, prefs.playerChromeAutoHideSeconds],
  )

  return { visible: chromeVisible, setVisible: setChromeVisible }
}

/**
 * 输入框队列弹层。
 */

/**
 * Where the composer's queue pops out: above the bar, its right edge on the button's, clamped
 * into the window. Folia's rule for every queue surface — opening it must not move the page.
 */
function composerQueueStyle(rect) {
  var viewportWidth = typeof window !== 'undefined' && window.innerWidth ? window.innerWidth : 1400
  var viewportHeight = typeof window !== 'undefined' && window.innerHeight ? window.innerHeight : 900
  var width = Math.min(340, viewportWidth - 16)
  var right = rect ? Math.max(8, viewportWidth - rect.right) : 16
  var bottom = rect ? Math.max(8, viewportHeight - rect.top + 8) : 56
  return {
    // A popover opens in the top layer, whose margin:auto/inset:0 must be reset here.
    inset: 'auto',
    position: 'fixed',
    left: 'auto',
    right: right + 'px',
    top: 'auto',
    bottom: bottom + 'px',
    width: width + 'px',
    margin: 0,
    padding: 0,
    border: 0,
    background: 'transparent',
    overflow: 'visible',
    color: 'inherit',
  }
}

/**
 * The queue beside the composer, in the top layer.
 *
 * The chat input is the host's DOM: an ancestor with a transform or a backdrop-filter would
 * turn `position: fixed` into "fixed to that box" and clip the popover. Promoting the element
 * with the HTML popover API escapes that box (Chromium), and a browser without it simply
 * ignores the attribute — the same element then sits at the fixed coordinates.
 */
function ComposerQueuePopover(props) {
  var ref = useRef(null)
  useEffect(function () {
    var node = ref.current
    if (node === null || typeof node.showPopover !== 'function') return
    if (typeof node.matches === 'function' && node.matches(':popover-open')) return
    try {
      node.showPopover()
    } catch (error) {
      // Already open, or refused: the fixed coordinates still place it.
    }
  }, [])
  return h(
    'div',
    {
      ref: ref,
      popover: 'manual',
      className: 'mp-composer-queue-pop',
      style: composerQueueStyle(props.rect),
    },
    props.children,
  )
}

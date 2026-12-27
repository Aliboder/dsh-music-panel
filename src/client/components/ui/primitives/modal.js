/**
 * 弹窗堆栈、KitModal 与设置行。
 */

/**
 * Dialog shell: the host Modal when available (focus trap, Escape, portal,
 * native chrome), otherwise the same overlay markup the plugin used before.
 *
 * The fallback still owns Escape (主题与组件开发规范 §5.2): only the top-most
 * fallback dialog closes, so a dialog opened from inside another one does not
 * dismiss both at once.
 */
var MP_MODAL_STACK = []

function KitModal(props) {
  var HostModal = hostComponent('Modal')
  var closeRef = useRef(props.onClose)
  closeRef.current = props.onClose
  var tokenRef = useRef(null)
  if (tokenRef.current === null) tokenRef.current = { id: {} }
  useEffect(
    function () {
      if (HostModal !== null) return undefined
      var token = tokenRef.current
      MP_MODAL_STACK.push(token)
      function onKey(event) {
        if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.key !== 'Escape') return
        if (MP_MODAL_STACK[MP_MODAL_STACK.length - 1] !== token) return
        event.preventDefault()
        event.stopPropagation()
        if (typeof closeRef.current === 'function') closeRef.current()
      }
      window.addEventListener('keydown', onKey)
      return function () {
        window.removeEventListener('keydown', onKey)
        var at = MP_MODAL_STACK.indexOf(token)
        if (at >= 0) MP_MODAL_STACK.splice(at, 1)
      }
    },
    [],
  )
  if (HostModal !== null) {
    if (props.headless === true) {
      return h(HostModal, {
        open: true,
        onClose: props.onClose,
        headless: true,
        title: props.title,
        className: cx('mp-kit-modal', 'mp-kit-modal-headless', props.className),
        children: props.children,
      })
    }
    return h(
      HostModal,
      {
        open: true,
        onClose: props.onClose,
        title: props.title || '',
        tone: props.warning ? 'warning' : undefined,
        closeLabel: t('v2.close'),
        children: h('div', { className: 'mp-kit-body' }, props.children),
        footer: props.footer,
        className: cx('mp-kit-modal', props.small === true && 'is-sm', props.className),
        contentClassName: 'mp-kit-content',
      },
    )
  }
  if (props.headless === true) {
    return h(
      'div',
      { className: 'mp-overlay is-on' },
      h('div', { className: 'mp-scrim', onClick: props.onClose }),
      props.children,
    )
  }
  return h(
    'div',
    { className: 'mp-overlay is-on' },
    h('div', { className: 'mp-scrim', onClick: props.onClose }),
    h(
      'div',
      {
        className: cx('mp-dialog', props.small === true && 'is-sm', props.className),
        role: 'dialog',
        'aria-label': props.title || '',
      },
      h(
        'div',
        { className: 'mp-d-head' },
        h('div', { className: 'mp-d-title' }, props.title || ''),
        props.onClose
          ? h(IconButton, { icon: 'x', size: 15, title: t('v2.close'), onClick: props.onClose })
          : null,
      ),
      h('div', { className: 'mp-d-body' }, props.children),
      props.footer ? h('div', { className: 'mp-d-foot' }, props.footer) : null,
    ),
  )
}

function SetRow(props) {
  return h(
    'div',
    { className: 'mp-set-row' + (props.className ? ' ' + String(props.className) : '') },
    h(
      'div',
      { className: 'mp-set-text' },
      h('div', { className: 'mp-set-label' }, props.label),
      props.desc ? h('div', { className: 'mp-set-desc' }, props.desc) : null,
    ),
    h('div', { className: 'mp-set-control' }, props.children),
  )
}

/**
 * 面板的菜单组件。
 */

function P3Menu(props) {
  var open = props.open === true
  var ref = useRef(null)
  var anchorRect = props.anchor && props.anchor.getBoundingClientRect ? props.anchor.getBoundingClientRect() : null
  var [position, setPosition] = useState(null)
  var focusedRef = useRef(false)
  useEffect(function () {
    if (!open || !anchorRect) return undefined
    var menu = ref.current
    if (!menu) return undefined
    var rect = menu.getBoundingClientRect()
    var left = props.align === 'right' ? anchorRect.right - rect.width : anchorRect.left
    var top = anchorRect.bottom + 6
    left = clamp(left, 8, window.innerWidth - rect.width - 8)
    if (top + rect.height > window.innerHeight - 8) top = anchorRect.top - rect.height - 6
    top = clamp(top, 8, window.innerHeight - rect.height - 8)
    setPosition({ left: left, top: top })
    return undefined
  }, [open, props.anchor, props.items])
  function focusAnchor() {
    if (props.anchor && typeof props.anchor.focus === 'function') props.anchor.focus()
  }
  useEffect(function () {
    if (!open) return undefined
    function close(event) {
      if (ref.current && event.target && ref.current.contains(event.target)) return
      // 触发按钮本身也算自己人：再点它是关菜单，不是「点外面」再被 click 打开。
      var anchor = props.anchor
      if (anchor && typeof anchor.contains === 'function' && event.target && anchor.contains(event.target)) return
      if (typeof props.onClose === 'function') props.onClose()
    }
    function key(event) {
      if (event.key === 'Escape' && typeof props.onClose === 'function') {
        props.onClose()
        focusAnchor()
      }
    }
    document.addEventListener('pointerdown', close, true)
    window.addEventListener('keydown', key)
    return function () {
      document.removeEventListener('pointerdown', close, true)
      window.removeEventListener('keydown', key)
    }
  }, [open, props.onClose])
  useEffect(function () {
    if (!open) { focusedRef.current = false; return }
    if (focusedRef.current) return
    var menu = ref.current
    if (!menu) return
    var chosen = menu.querySelector('.mpv3-menu-item.is-on') || menu.querySelector('.mpv3-menu-item:not(:disabled)')
    if (chosen && typeof chosen.focus === 'function') {
      chosen.focus()
      focusedRef.current = true
    }
  }, [open])
  function onMenuKey(event) {
    var entries = Array.prototype.slice.call(event.currentTarget.querySelectorAll('.mpv3-menu-item:not(:disabled)'))
    if (entries.length === 0) return
    var at = entries.indexOf(document.activeElement)
    var last = entries.length - 1
    if (event.key === 'Tab') {
      event.preventDefault()
      if (typeof props.onClose === 'function') props.onClose()
      focusAnchor()
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      entries[at < last ? at + 1 : 0].focus()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      entries[at > 0 ? at - 1 : last].focus()
    } else if (event.key === 'Home') {
      event.preventDefault()
      entries[0].focus()
    } else if (event.key === 'End') {
      event.preventDefault()
      entries[last].focus()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      if (typeof props.onClose === 'function') props.onClose()
      focusAnchor()
    }
  }
  if (!open) return null
  var items = Array.isArray(props.items) ? props.items : []
  return h(
    'div',
    { className: cx('mpv3-menu', props.className), ref: ref, role: 'menu', tabIndex: -1, onKeyDown: onMenuKey, style: position || { left: 8, top: 60, visibility: 'hidden' } },
    items.map(function (item) {
      if (item.separator === true) return h('div', { key: item.key, className: 'mpv3-menu-sep' })
      return h(
        'button',
        {
          key: item.key,
          type: 'button',
          role: 'menuitem',
          className: cx('mpv3-menu-item', item.danger === true && 'is-danger', item.active === true && 'is-on'),
          disabled: item.disabled === true,
          onClick: function () {
            if (typeof props.onSelect === 'function') props.onSelect(item)
          },
        },
        item.logo ? h('span', { className: 'mpv3-menu-logo' }, providerLogo(item.logo, 18)) : item.icon ? icon(item.icon, 15) : null,
        h('span', { className: 'mpv3-menu-label' }, item.label),
        item.active === true ? icon('check', 14) : item.status ? h('span', { className: 'mpv3-menu-status' }, item.status) : null,
      )
    }),
  )
}

/* ============================================================
   shared view parts
   ============================================================ */

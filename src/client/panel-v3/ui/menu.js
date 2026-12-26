/**
 * 面板的菜单组件。
 */

function P3Menu(props) {
  var open = props.open === true
  var ref = useRef(null)
  var [position, setPosition] = useState(null)
  var focusedRef = useRef(false)
  useLayoutEffect(function () {
    if (!open || !(props.point || props.anchor) || !ref.current) return
    var menu = ref.current
    function place() {
      var point = props.point
      var anchorRect = point ? { left: point.x, top: point.y, bottom: point.y } : props.anchor.getBoundingClientRect()
      var rect = menu.getBoundingClientRect()
      var left = !point && props.align === 'right' ? anchorRect.right - rect.width : anchorRect.left
      var top = anchorRect.bottom + 6
      left = clamp(left, 8, Math.max(8, window.innerWidth - rect.width - 8))
      if (top + rect.height > window.innerHeight - 8 && anchorRect.top > window.innerHeight - anchorRect.bottom) top = anchorRect.top - rect.height - 6
      top = clamp(top, 8, Math.max(8, window.innerHeight - rect.height - 8))
      setPosition(function (prev) { return prev && prev.left === left && prev.top === top ? prev : { left: left, top: top } })
    }
    place()
    var observer = typeof ResizeObserver === 'function' ? new ResizeObserver(place) : null
    if (observer) { observer.observe(menu); if (props.anchor) observer.observe(props.anchor) }
    window.addEventListener('resize', place)
    return function () {
      observer?.disconnect()
      window.removeEventListener('resize', place)
    }
  }, [open, props.anchor, props.align, props.point?.x, props.point?.y])
  function focusAnchor() {
    var anchor = props.anchor
    var trigger = props.point || anchor?.matches('button') ? anchor : anchor?.querySelector('button')
    trigger?.focus({ preventScroll: true })
  }
  useEffect(function () {
    if (!open) return undefined
    function close(event) {
      if (ref.current && event.target && ref.current.contains(event.target)) return
      // 触发按钮本身也算自己人：再点它是关菜单，不是「点外面」再被 click 打开。
      var anchor = props.anchor
      if (!props.point && anchor && typeof anchor.contains === 'function' && event.target && anchor.contains(event.target)) return
      if (typeof props.onClose === 'function') props.onClose()
    }
    function key(event) {
      if (!event.defaultPrevented && event.key === 'Escape' && typeof props.onClose === 'function') {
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
    if (focusedRef.current || !position) return
    var menu = ref.current
    if (!menu) return
    var chosen = menu.querySelector('.mpv3-menu-item.is-on:not(:disabled)') || menu.querySelector('.mpv3-menu-item:not(:disabled)')
    if (chosen && typeof chosen.focus === 'function') {
      chosen.focus()
      focusedRef.current = true
    }
  }, [open, position])
  function onMenuKey(event) {
    var entries = Array.prototype.slice.call(event.currentTarget.querySelectorAll('.mpv3-menu-item:not(:disabled)'))
    if (entries.length === 0) return
    var at = entries.indexOf(document.activeElement)
    var last = entries.length - 1
    if (['Tab', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'Escape'].includes(event.key)) event.stopPropagation()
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
            focusAnchor()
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

/** 轻量操作菜单。DSH 的 portal 允许页头操作越过滚动列表裁剪边界。 */
function P3ActionMenu(props) {
  var [open, setOpen] = useState(false)
  var anchor = useRef(null)
  var items = props.items
  function close() { setOpen(false) }
  function run(item) {
    close()
    if (item && !item.disabled) item.run()
  }
  return h('div', { className: 'mpv3-menu-anchor', ref: anchor },
    h(Button, { variant: 'ghost', icon: 'more', title: props.label, 'aria-label': props.label,
      'aria-expanded': open, 'aria-haspopup': 'menu', onClick: function () { setOpen(!open) } }),
    h(P3ActionList, { open: open, anchorRef: anchor, items: items, onClose: close, onSelect: run }))
}

// DSH 的 anchorPoint 接收视口坐标。只在触发行所在的列表滚动时关闭右键菜单，
// 在菜单内部滚动或移动键盘焦点都不该触发关闭。
function P3ActionList(props) {
  var host = hostComponent('Menu')
  var point = props.point
  var trigger = props.trigger
  var anchor = props.anchorRef?.current
  useEffect(function () {
    if (!props.open || !point) return
    // 焦点回到歌曲行时浏览器会先滚动，scroll 可能在下一次开菜单后才送达。
    var start = trigger?.getBoundingClientRect()
    function close(event) {
      if (event.type === 'resize' || (trigger && !trigger.isConnected)) return props.onClose()
      if (!trigger || !event.target.contains?.(trigger)) return
      var rect = trigger.getBoundingClientRect()
      if (start.top !== rect.top || start.left !== rect.left) props.onClose()
    }
    window.addEventListener('scroll', close, true)
    window.addEventListener('resize', close)
    return function () {
      window.removeEventListener('scroll', close, true)
      window.removeEventListener('resize', close)
    }
  }, [props.open, point, trigger, props.onClose])
  if (!props.open) return null
  if (!host) return h(P3Menu, {
    open: props.open, anchor: trigger || anchor, point: point, className: point ? 'mp-ctx' : '',
    items: props.items, align: 'right', onClose: props.onClose, onSelect: props.onSelect,
  })
  return h(host, {
    open: props.open, anchorRef: props.anchorRef, anchorPoint: point, contextual: !!point,
    portal: true, align: point ? 'start' : 'end', autoFocus: true,
    className: 'mp-action-menu', returnFocus: function () { return trigger || props.anchorRef?.current?.querySelector('button') },
    selectedIds: props.items.filter(function (item) { return item.active }).map(function (item) { return item.key }),
    items: props.items.map(function (item) {
      return item.separator ? { type: 'separator', id: item.key }
        : { id: item.key, label: item.label, disabled: item.disabled, danger: item.danger, icon: item.icon ? icon(item.icon, 16) : undefined }
    }),
    onClose: props.onClose, onSelect: function (id) {
      var item = props.items.find(function (entry) { return entry.key === id })
      if (item && !item.disabled) props.onSelect(item)
    },
  })
}

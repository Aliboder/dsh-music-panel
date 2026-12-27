/**
 * 分段页签、标签、状态点与下拉选择。
 */
/** Mutually exclusive segments. `options` = [{ value, label }]; `onChange(value)`. */
var MP_SEGMENT_SEQ = 0

function KitSegmented(props) {
  var options = Array.isArray(props.options) ? props.options : []
  var rawValue = String(props.value === undefined ? '' : props.value)
  var label = props.label || ''
  var index = 0
  var matched = false
  for (var at = 0; at < options.length; at += 1) {
    if (String(options[at].value) === rawValue) {
      index = at
      matched = true
      break
    }
  }
  // A value that is no longer in the options (old tuning, type mismatch) must not leave
  // the host indicator at index -1; resolve the controlled value to the first segment.
  var value = matched || options.length === 0 ? rawValue : String(options[0].value)
  // The host derives `${id}-${value}` ids and aria-controls pairs from this id. A shared
  // default (`mp-segment`) gave every control on a page the same ids, so each instance now
  // gets its own unless the caller supplies one.
  var idRef = useRef(null)
  if (idRef.current === null) {
    MP_SEGMENT_SEQ += 1
    idRef.current = 'mp-seg-' + String(MP_SEGMENT_SEQ)
  }
  var id = props.id || idRef.current
  var HostSegmented = hostComponent('SegmentedControl')
  if (HostSegmented !== null) {
    return h(HostSegmented, {
      id: id,
      value: value,
      options: options.map(function (option) {
        return { value: String(option.value), label: option.label, disabled: option.disabled === true, title: option.title }
      }),
      onChange: function (next) {
        if (typeof props.onChange === 'function') props.onChange(next)
      },
      label: label,
      disabled: props.disabled === true,
      className: props.className,
    })
  }
  return h(
    'div',
    {
      className: cx('mp-segment', props.className),
      role: 'tablist',
      'aria-label': label,
      style: { '--dsh-segment-count': String(options.length), '--dsh-segment-index': String(index) },
    },
    h('span', { className: 'mp-segment-indicator', 'aria-hidden': 'true' }),
    options.map(function (option) {
      var on = String(option.value) === value
      return h(
        'button',
        {
          key: String(option.value),
          type: 'button',
          role: 'tab',
          'aria-selected': on ? 'true' : 'false',
          className: cx('mp-segment-tab', on && 'is-on'),
          disabled: props.disabled === true || option.disabled === true,
          onClick: function () {
            if (!on && typeof props.onChange === 'function') props.onChange(String(option.value))
          },
        },
        option.label,
      )
    }),
  )
}

/** Controlled tab list. `items` = [{ value, label, id, panelId }]; panels are caller-owned. */
function KitSegmentedTabs(props) {
  var items = Array.isArray(props.items) ? props.items : []
  var rawValue = String(props.value === undefined ? '' : props.value)
  var matchedValue = false
  for (var valueAt = 0; valueAt < items.length; valueAt += 1) {
    if (String(items[valueAt].value) === rawValue) { matchedValue = true; break }
  }
  var value = matchedValue || items.length === 0 ? rawValue : String(items[0].value)
  var size = props.size === 'sm' ? 'sm' : 'md'
  var HostTabs = hostComponent('SegmentedTabs')
  if (HostTabs !== null) {
    return h(HostTabs, {
      items: items,
      value: value,
      onChange: function (next) {
        if (typeof props.onChange === 'function') props.onChange(next)
      },
      label: props.label || '',
      size: size,
      className: props.className,
    })
  }
  var activeAt = 0
  for (var at = 0; at < items.length; at += 1) {
    if (String(items[at].value) === value) activeAt = at
  }
  return h(
    'div',
    {
      className: cx('mp-segment-tabs', size === 'sm' && 'is-sm', props.className),
      role: 'tablist',
      'aria-label': props.label || '',
    },
    h('span', {
      className: 'mp-segment-tabs-indicator',
      'aria-hidden': 'true',
      style: {
        width: 'calc((100% - 2 * var(--segmented-tabs-inset)) / ' + String(items.length) + ')',
        transform: 'translateX(' + String(activeAt * 100) + '%)',
      },
    }),
    items.map(function (item) {
      var on = String(item.value) === value
      return h(
        'button',
        {
          key: String(item.value),
          id: item.id,
          type: 'button',
          role: 'tab',
          'aria-selected': on ? 'true' : 'false',
          'aria-controls': item.panelId,
          tabIndex: on ? 0 : -1,
          className: cx('mp-segment-tab', on && 'is-on'),
          onClick: function () {
            if (typeof props.onChange === 'function') props.onChange(String(item.value))
          },
        },
        item.label,
      )
    }),
  )
}

/** Read-only badge. `tone` = outline | neutral | brand | success | warning | error | info | accent. */
function KitTag(props) {
  var tone = props.tone || 'outline'
  var HostTag = hostComponent('Tag')
  if (HostTag !== null) {
    return h(HostTag, { tone: tone, className: props.className }, props.children)
  }
  return h('span', { className: cx('mp-tag', props.className), 'data-tone': tone }, props.children)
}

/** 10px status dot. `state` = done | warning | error | idle | ongoing. */
function KitStateDot(props) {
  var state = props.state || 'idle'
  var HostDot = hostComponent('StateDot')
  if (HostDot !== null) return h(HostDot, { state: state })
  return h('span', { className: cx('mp-state-dot', 'is-' + state), 'aria-hidden': 'true' })
}

/**
 * Dropdown select. DSH has no Select primitive: the official pattern is an anchored
 * `Menu`, so the trigger is a field and the list is the host menu (`Menu`).
 */
function KitSelect(props) {
  var pair = useState(false)
  var open = pair[0]
  var setOpen = pair[1]
  var options = Array.isArray(props.options) ? props.options : []
  var value = String(props.value === undefined ? '' : props.value)
  var current = null
  for (var index = 0; index < options.length; index += 1) {
    if (String(options[index].value) === value) current = options[index]
  }
  // Keep the trigger and the host menu on a value that actually exists in the list.
  if (current === null && options.length > 0) { current = options[0]; value = String(current.value) }
  var ref = useRef(null)
  var HostMenu = hostComponent('Menu')

  useEffect(
    function () {
      if (!open) return undefined
      if (HostMenu !== null) return undefined
      function onDown(event) {
        if (ref.current && ref.current.contains(event.target)) return
        setOpen(false)
      }
      function onKey(event) {
        if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing || event.keyCode === 229) return
        // 无宿主菜单时也先收起下拉层，避免同一次 Esc 继续关闭父弹窗。
        event.preventDefault()
        setOpen(false)
      }
      document.addEventListener('pointerdown', onDown, true)
      window.addEventListener('keydown', onKey, true)
      return function () {
        document.removeEventListener('pointerdown', onDown, true)
        window.removeEventListener('keydown', onKey, true)
      }
    },
    [open],
  )

  var trigger = h(
    'button',
    {
      type: 'button',
      className: cx('mp-select', open && 'is-open'),
      'aria-label': props.label || '',
      'aria-haspopup': 'listbox',
      'aria-expanded': open ? 'true' : 'false',
      disabled: props.disabled === true,
      onClick: function () {
        if (!open && props.onOpen) props.onOpen()
        setOpen(!open)
      },
    },
    h('span', { className: 'mp-select-label' }, current ? current.label : props.placeholder || ''),
    icon('chevronDown', 14),
  )

  if (HostMenu !== null) {
    var hostItems = options.map(function (option) {
      return {
        id: String(option.value),
        label: option.label,
        disabled: option.disabled === true,
      }
    })
    return h(HostMenu, {
      open: open,
      anchor: trigger,
      items: hostItems,
      selectedId: value,
      onSelect: function (id) {
        setOpen(false)
        if (typeof props.onChange === 'function') props.onChange(id)
      },
      onClose: function () {
        setOpen(false)
      },
      side: props.preferAbove === true ? 'top' : 'bottom',
      align: 'start',
      portal: true,
      compact: true,
    })
  }
  return h(
    'div',
    { className: 'mp-select-wrap', ref: ref },
    trigger,
    open
      ? h(
          'div',
          { className: 'mp-select-pop', role: 'listbox', 'aria-label': props.label || '' },
          options.map(function (option) {
            var on = String(option.value) === value
            return h(
              'button',
              {
                key: String(option.value),
                type: 'button',
                role: 'option',
                'aria-selected': on ? 'true' : 'false',
                className: cx('mp-select-item', on && 'is-on'),
                disabled: option.disabled === true,
                onClick: function () {
                  setOpen(false)
                  if (typeof props.onChange === 'function') props.onChange(String(option.value))
                },
              },
              h('span', null, option.label),
              on ? icon('check', 13) : null,
            )
          }),
        )
      : null,
  )
}

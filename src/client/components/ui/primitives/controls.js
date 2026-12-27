/**
 * 通用控件：按钮、封面、加载、空态。
 */
function IconButton(props) {
  var button = h(
    'button',
    {
      type: 'button',
      className: cx('mp-iconbtn', props.active === true && 'is-on', props.className),
      title: props.title,
      'aria-label': props.title || props.label || '',
      disabled: props.disabled === true,
      // Optional ARIA state for toggles and popover triggers; other call sites stay unchanged.
      'aria-pressed': typeof props.pressed === 'boolean' ? (props.pressed ? 'true' : 'false') : undefined,
      'aria-expanded': typeof props.expanded === 'boolean' ? (props.expanded ? 'true' : 'false') : undefined,
      'aria-haspopup': props.haspopup === 'dialog' || props.haspopup === 'menu' ? props.haspopup : undefined,
      ref: props.buttonRef,
      tabIndex: props.tabIndex,
      onClick: props.onClick,
      onContextMenu: props.onContextMenu,
    },
    icon(props.icon, props.size || 16),
  )
  var HostTooltip = hostComponent('Tooltip')
  if (props.tooltip !== false && HostTooltip !== null && typeof props.title === 'string' && props.title !== '') {
    return h(HostTooltip, { label: props.title, side: 'bottom', delayMs: 400 }, button)
  }
  return button
}

/**
 * Button: the host `Button` when available (variant/size/icon per the official
 * primitive), otherwise the same geometry as a local fallback.
 *
 * Geometry (A_other/docs/主题与组件开发规范.md §2.3): `sm` = H28 / R8,
 * `md` = H36 / R12. Variants: primary / ghost / outline (default) / toolbar.
 */
function Button(props) {
  var variant = props.variant === 'primary'
    ? 'primary'
    : props.variant === 'ghost'
      ? 'ghost'
      : props.variant === 'toolbar'
        ? 'toolbar'
        : 'outline'
  var size = props.size === 'md' ? 'md' : 'sm'
  var HostButton = hostComponent('Button')
  if (HostButton !== null) {
    return h(
      HostButton,
      {
        variant: variant,
        size: size,
        icon: props.icon ? icon(props.icon, 16) : undefined,
        className: props.className,
        disabled: props.disabled === true,
        tabIndex: props.tabIndex,
        onClick: props.onClick,
        title: props.title,
        'aria-label': props['aria-label'],
        'aria-expanded': props['aria-expanded'],
        'aria-haspopup': props['aria-haspopup'],
        'aria-pressed': props['aria-pressed'],
        'aria-disabled': props['aria-disabled'],
      },
      props.children,
    )
  }
  return h(
    'button',
    {
      type: 'button',
      className: cx(
        'mp-btn',
        'is-' + variant,
        size === 'md' && 'is-md',
        props.className,
      ),
      disabled: props.disabled === true,
      tabIndex: props.tabIndex,
      onClick: props.onClick,
      title: props.title,
      'aria-label': props['aria-label'],
      'aria-expanded': props['aria-expanded'],
      'aria-haspopup': props['aria-haspopup'],
      'aria-pressed': props['aria-pressed'],
    },
    props.icon ? icon(props.icon, 14) : null,
    props.children,
  )
}

function Cover(props) {
  var failedPair = useState(false)
  var failed = failedPair[0]
  var setFailed = failedPair[1]
  useEffect(
    function () {
      setFailed(false)
    },
    [props.src],
  )
  var source = failed ? '' : props.src || ''
  var content = source === ''
    ? props.fallback || icon(props.icon || 'note', props.iconSize || 15)
    : h('img', {
        src: source,
        alt: '',
        loading: 'lazy',
        decoding: 'async',
        draggable: false,
        onError: function () { setFailed(true) },
      })
  return props.bare ? content : h('div', { className: props.className, style: props.style }, content)
}

function Spinner() {
  return h('span', { className: 'mp-spinner', 'aria-hidden': 'true' })
}

function Empty(props) {
  return h(
    'div',
    { className: 'mp-empty' },
    icon(props.icon || 'note', 26),
    h('strong', null, props.title),
    props.hint ? h('span', null, props.hint) : null,
  )
}

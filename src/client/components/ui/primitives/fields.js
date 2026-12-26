/**
 * 表单控件：小按钮、分段、输入、复选。
 */

/**
 * The host-first family below: each control renders the official DSH primitive when the
 * host bundle exposes it, and an equivalent local fallback otherwise. Both paths must
 * share the same props and the same geometry (A_other/docs/主题与组件开发规范.md §1.2/§3.2).
 */

/** Single-line text input. `icon` is a local icon name; `onChange(value)`. */
/** A small text button shared by the settings sheet and the player sheet. */
function mpSmallButton(label, onClick, title) {
  return h(
    'button',
    {
      key: 'btn-' + String(label),
      type: 'button',
      onClick: onClick,
      title: title || undefined,
      'aria-label': title || undefined,
      style: {
        height: '28px',
        padding: '0 10px',
        borderRadius: '8px',
        border: '0',
        background: 'var(--dsw-alias-bg-layer-2,rgba(255,255,255,.07))',
        color: 'inherit',
        fontSize: '12px',
        font: 'inherit',
        cursor: 'pointer',
      },
    },
    label,
  )
}

/** A segmented control; the player sheet has a local copy with its own motion timing. */
function mpSegment(options, value, onChange) {
  return h(
    'div',
    {
      style: {
        display: 'flex',
        gap: '2px',
        padding: '2px',
        borderRadius: '10px',
        background: 'var(--dsw-alias-bg-layer-2,rgba(255,255,255,.06))',
      },
    },
    options.map(function (option) {
      var selected = option.value === value
      return h(
        'button',
        {
          key: option.value,
          type: 'button',
          'aria-pressed': selected ? 'true' : 'false',
          onClick: function () {
            onChange(option.value)
          },
          style: {
            height: '28px',
            padding: '0 10px',
            borderRadius: '8px',
            border: '0',
            background: selected ? 'var(--st-raise,rgba(255,255,255,.18))' : 'transparent',
            boxShadow: selected ? '0 1px 2px rgba(0,0,0,.2)' : 'none',
            color: 'inherit',
            font: 'inherit',
            fontSize: '12px',
            opacity: selected ? '1' : '.65',
            cursor: 'pointer',
            transition: 'background-color .22s cubic-bezier(.22,1,.36,1), opacity .22s',
          },
        },
        option.label,
      )
    }),
  )
}

function KitInput(props) {
  var value = props.value === null || props.value === undefined ? '' : String(props.value)
  var label = props.label || props.placeholder || ''
  function change(event) {
    if (typeof props.onChange === 'function') props.onChange(event.target.value, event)
  }
  var HostInput = hostComponent('Input')
  if (HostInput !== null) {
    return h(
      HostInput,
      {
        ...props.inputProps,
        value: value,
        type: props.type || 'text',
        placeholder: props.placeholder || '',
        icon: props.icon ? icon(props.icon, 16) : undefined,
        disabled: props.disabled === true,
        readOnly: props.readOnly === true,
        'aria-label': label,
        onChange: change,
        onKeyDown: props.onKeyDown,
        onBlur: props.onBlur,
        className: props.className,
      },
    )
  }
  return h(
    'span',
    { className: cx('mp-kit-input-wrap', props.className) },
    props.icon ? icon(props.icon, 15) : null,
    h('input', {
      ...props.inputProps,
      className: 'mp-kit-input',
      type: props.type || 'text',
      value: value,
      placeholder: props.placeholder || '',
      disabled: props.disabled === true,
      readOnly: props.readOnly === true,
      'aria-label': label,
      onChange: change,
      onKeyDown: props.onKeyDown,
      onBlur: props.onBlur,
    }),
  )
}

/** Labeled checkbox. `onChange(next)`. */
function KitCheckbox(props) {
  var HostCheckbox = hostComponent('Checkbox')
  if (HostCheckbox !== null) {
    return h(HostCheckbox, {
      checked: props.checked === true,
      onChange: function (next) {
        if (typeof props.onChange === 'function') props.onChange(next === true)
      },
      label: props.label || '',
      disabled: props.disabled === true,
      title: props.title,
      className: props.className,
    })
  }
  return h(
    'label',
    { className: cx('mp-check', props.disabled === true && 'is-disabled', props.className), title: props.title },
    h('input', {
      type: 'checkbox',
      checked: props.checked === true,
      disabled: props.disabled === true,
      onChange: function (event) {
        if (typeof props.onChange === 'function') props.onChange(event.target.checked)
      },
    }),
    h('span', null, props.label || ''),
  )
}


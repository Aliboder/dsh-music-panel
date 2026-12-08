/**
 * 播放控件：SeekBar、Switch、KitPill。
 */
function SeekBar(props) {
  var time = usePlayerTime()
  var snap = usePlayerSnapshot()
  var prefs = usePrefs()
  var track = snap.queue[snap.index] || null
  var chorusStart = useChorusStart(track)
  var chorusFraction = mpChorusFractionOf(chorusStart, readSavedLyricOffset(track ? track.path : '') + Number(prefs.lyricGlobalOffsetMs || 0), effectivePlayerDuration(time.duration, props.fallbackDuration, time.preview === true))
  var pair = useState(null)
  var seeking = pair[0]
  var setSeeking = pair[1]
  var duration = effectivePlayerDuration(time.duration, props.fallbackDuration, time.preview === true)
  var position = seeking !== null ? seeking : Math.min(time.currentTime, duration || 0)
  var percent = duration > 0 ? clamp(position / duration, 0, 1) * 100 : 0
  var buffered = Math.min(duration, Math.max(0, Number(time.buffered) || 0))
  var bufferedPercent = duration > 0 ? clamp(buffered / duration, 0, 1) * 100 : 0

  function commit() {
    if (seeking === null) return
    if (duration > 0) player.seek(seeking)
    setSeeking(null)
  }

  function preview(event) {
    if (duration <= 0 || typeof props.onPreview !== 'function') return
    var rect = event.currentTarget.getBoundingClientRect()
    var ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1)
    props.onPreview(ratio * duration)
  }

  return h(
    'div',
    {
      className: 'mp-seek',
      style: { '--mp-p': percent + '%', '--mp-b': bufferedPercent + '%' },
      onPointerMove: preview,
      onPointerLeave: function () {
        if (typeof props.onPreview === 'function') props.onPreview(null)
      },
    },
    h('span', { className: 'mp-seek-buffer', style: { width: bufferedPercent + '%' } }),
    chorusFraction !== null
      ? h('span', { className: 'mp-seek-chorus', style: { left: (chorusFraction * 100) + '%' }, 'aria-hidden': 'true', title: t('player.chorusMarker') })
      : null,
    h('input', {
      type: 'range',
      min: 0,
      max: duration > 0 ? duration : 1,
      step: 0.5,
      value: position,
      disabled: duration <= 0,
      style: { '--mp-p': percent + '%', '--mp-b': bufferedPercent + '%' },
      'aria-label': t('page.duration'),
      onChange: function (event) {
        setSeeking(Number(event.target.value))
      },
      onPointerUp: commit,
      onKeyUp: commit,
      onBlur: commit,
    }),
  )
}

function Switch(props) {
  var HostSwitch = hostComponent('Switch')
  if (HostSwitch !== null) {
    return h(HostSwitch, {
      checked: props.value === true,
      onChange: function (next) {
        if (typeof props.onChange === 'function') props.onChange(next === true)
      },
      label: props.label || '',
      title: props.title,
      disabled: props.disabled === true,
    })
  }
  return h(
    'button',
    {
      type: 'button',
      className: cx('mp-switch', props.value === true && 'is-on'),
      role: 'switch',
      'aria-checked': props.value === true,
      'aria-label': props.label || '',
      disabled: props.disabled === true,
      onClick: function () {
        if (props.disabled === true) return
        if (props.onChange) props.onChange(!props.value)
      },
    },
    h('i'),
  )
}

function KitPill(props) {
  var HostPill = hostComponent('Pill')
  var content = [
    props.icon ? icon(props.icon, 13) : null,
    h('span', { key: 'label' }, props.children),
  ]
  if (HostPill !== null) {
    return h(
      HostPill,
      {
        active: props.active === true,
        className: props.className,
        title: props.title,
        onClick: props.onClick,
      },
      content,
    )
  }
  return h(
    'button',
    {
      type: 'button',
      className: cx('mp-pill', props.active === true && 'is-on', props.className),
      title: props.title,
      onClick: props.onClick,
    },
    content,
  )
}

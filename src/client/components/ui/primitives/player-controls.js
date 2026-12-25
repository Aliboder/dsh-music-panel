// 同一路径可以在队列里出现多次，补齐封面等元数据又可能替换曲目对象。
function seekTrackKey(snap) {
  var track = snap.queue[snap.index]
  return track ? snap.index + ':' + track.path : ''
}

// Folia src/components/ProgressBar.tsx 的指针捕获、松手提交和取消恢复。
// 两种进度条共用同一套规则。换曲时更换原生 range，结束旧控件的拖动。
function useSeekInput(snap, time, duration, clearPreview) {
  var key = seekTrackKey(snap)
  var disabled = !key || duration <= 0
  var pointer = useRef(null)
  var [draft, setDraft] = useState(null)
  var position = draft !== null && draft.key === key && !disabled
    ? draft.value : Math.min(time.currentTime, duration || 0)

  function reset() {
    pointer.current = null
    setDraft(null)
    clearPreview()
  }
  useLayoutEffect(reset, [key, disabled])

  function commit(value) {
    // 切歌通知可能已经发出，React 还没卸载旧 input。
    if (!disabled && key === seekTrackKey(player.getSnapshot())) player.seek(value)
  }
  function cancel(event) {
    if (pointer.current === event.pointerId) reset()
  }
  return {
    key: key,
    type: 'range',
    min: 0,
    max: duration > 0 ? duration : 1,
    step: 0.5,
    value: position,
    disabled: disabled,
    'aria-label': t('page.duration'),
    onPointerDown: function (event) {
      if (disabled || event.button !== 0 || pointer.current !== null) return
      pointer.current = event.pointerId
      event.currentTarget.setPointerCapture(event.pointerId)
    },
    onInput: function (event) {
      if (disabled) return
      var value = Number(event.currentTarget.value)
      if (pointer.current !== null) setDraft({ key: key, value: value })
      else {
        // 键盘和辅助设备没有配对的 pointerup。
        clearPreview()
        commit(value)
      }
    },
    onPointerUp: function (event) {
      if (pointer.current !== event.pointerId) return
      var value = Number(event.currentTarget.value)
      reset()
      commit(value)
    },
    onPointerCancel: cancel,
    onLostPointerCapture: cancel,
    onBlur: reset,
  }
}

function SeekBar(props) {
  var time = usePlayerTime()
  var snap = usePlayerSnapshot()
  var prefs = usePrefs()
  var track = snap.queue[snap.index] || null
  var chorusStart = useChorusStart(track)
  var chorusFraction = mpChorusFractionOf(chorusStart, readSavedLyricOffset(track ? track.path : '') + Number(prefs.lyricGlobalOffsetMs || 0), effectivePlayerDuration(time.duration, props.fallbackDuration, time.preview === true))
  var duration = effectivePlayerDuration(time.duration, props.fallbackDuration, time.preview === true)
  var input = useSeekInput(snap, time, duration, clearPreview)
  var percent = duration > 0 ? clamp(input.value / duration, 0, 1) * 100 : 0
  var buffered = Math.min(duration, Math.max(0, Number(time.buffered) || 0))
  var bufferedPercent = duration > 0 ? clamp(buffered / duration, 0, 1) * 100 : 0

  function clearPreview() {
    if (typeof props.onPreview === 'function') props.onPreview(null)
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
      onPointerLeave: clearPreview,
    },
    h('span', { className: 'mp-seek-buffer', style: { width: bufferedPercent + '%' } }),
    chorusFraction !== null
      ? h('span', { className: 'mp-seek-chorus', style: { left: (chorusFraction * 100) + '%' }, 'aria-hidden': 'true', title: t('player.chorusMarker') })
      : null,
    h('input', Object.assign(input, {
      style: { '--mp-p': percent + '%', '--mp-b': bufferedPercent + '%' },
    })),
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

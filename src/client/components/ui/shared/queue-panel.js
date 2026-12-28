/**
 * 队列面板：播放卡、播放页、输入框旁的队列弹层都渲染同一个组件。
 *
 * 它住在 components 侧而不是面板外壳：外壳与页签都依赖它，方向是外壳 → 组件。
 * 名字按用途叫 QueuePanel / QueueWave / QueueSeek。
 *
 * 拖拽重排、二次确认清空、点外部关闭、打开时把当前行滚进视野，都在这里。
 */

var QUEUE_WAVE_BANDS = [0, 3, 8, 20, 48]

/**
 * The playing row's index turns into live bars, so the queue says which row is sounding
 * even when the row is scrolled away from the transport. Bars fall back to a quiet static
 * shape while paused; the animation only runs for the visible row.
 */
function QueueWave(props) {
  var pair = useState([0.18, 0.3, 0.22, 0.14])
  var levels = pair[0]
  var setLevels = pair[1]
  useEffect(function () {
    if (props.playing !== true) {
      setLevels([0.18, 0.3, 0.22, 0.14])
      return undefined
    }
    var frame = 0
    var last = 0
    function tick(now) {
      frame = requestAnimationFrame(tick)
      if (now - last < 70) return
      last = now
      var data = player.getWave()
      if (data === null || data.length === 0) return
      var next = []
      for (var band = 0; band < QUEUE_WAVE_BANDS.length - 1; band += 1) {
        var start = QUEUE_WAVE_BANDS[band]
        var end = Math.min(QUEUE_WAVE_BANDS[band + 1], data.length)
        var sum = 0
        for (var i = start; i < end; i += 1) sum += data[i]
        var avg = end > start ? sum / (end - start) : 0
        next.push(0.08 + Math.pow(Math.max(0, Math.min(1, (avg - 4) / 240)), 1.3) * 0.92)
      }
      setLevels(next)
    }
    frame = requestAnimationFrame(tick)
    return function () {
      cancelAnimationFrame(frame)
    }
  }, [props.playing])
  return h(
    'span',
    { className: 'mpv3-queue-wave', 'aria-hidden': 'true' },
    levels.map(function (level, index) {
      return h('i', { key: index, style: { height: Math.round(3 + level * 9) + 'px' } })
    }),
  )
}

function QueueSeek(props) {
  var time = usePlayerTime()
  var duration = effectivePlayerDuration(time.duration, props.fallbackDuration, time.preview === true)
  var position = duration > 0 ? Math.max(0, Math.min(Number(time.currentTime) || 0, duration)) : 0
  return h('div', { className: 'mpv3-queue-seek' },
    h('span', { className: 'mpv3-queue-time' }, fmtClock(position)),
    h(SeekBar, { fallbackDuration: props.fallbackDuration }),
    h('span', { className: 'mpv3-queue-time' }, fmtClock(duration)),
  )
}

/**
 * 「词」开关：输入框上方歌词条的显隐，写的是设置里那一个 prefs 键。
 * 只有从输入框弹出来的队列带它——开关就在歌词条旁边，才有上下文。
 */
function QueueLyricToggle() {
  var prefs = usePrefs()
  var on = prefs.composerLyrics === true
  var label = on ? t('page.composerLyricsHide') : t('page.composerLyricsShow')
  var button = h(Button, {
    variant: 'ghost',
    className: cx('mpv3-queue-lyric', on && 'is-on'),
    title: label,
    'aria-label': label,
    'aria-pressed': on ? 'true' : 'false',
    onClick: function () {
      setPrefs({ composerLyrics: !on })
    },
  }, t('page.composerLyricsToggle'))
  var HostTooltip = hostComponent('Tooltip')
  if (HostTooltip !== null) return h(HostTooltip, { label: label, side: 'bottom', delayMs: 400 }, button)
  return button
}

// 浮层受宿主和视口共同限制。留出 8px 边距，避免靠左的触发器把队列推到屏幕外。
function queueAnchorStyle(rect, fallbackBottom) {
  var vw = typeof window !== 'undefined' && window.innerWidth || 1400
  var vh = typeof window !== 'undefined' && window.innerHeight || 900
  var width = Math.min(408, vw - 16)
  var right = Math.min(vw - width - 8, Math.max(8, rect ? vw - rect.right : 16))
  var bottom = Math.max(8, Math.min(vh - 240, rect ? vh - rect.top + 8 : fallbackBottom))
  return {
    left: 'auto', top: 'auto', right: right + 'px', bottom: bottom + 'px',
    width: width + 'px', maxHeight: 'min(640px, 75vh, calc(100vh - ' + (bottom + 8) + 'px))',
  }
}

function QueueHeading(props) {
  var snap = props.snap
  var summary = p3CountText(snap.queue.length) + ' · ' + playModeLabel(playModeOf(snap))
  return h('div', { className: 'mpv3-queue-heading' },
    h('strong', null, t('page.queue')),
    h('span', { title: summary }, summary),
  )
}

// 与 Folia WallToolsQueueRow 一样，把点播和行操作分开，键盘操作也只触发一项。
function QueueTrackInfo(props) {
  var track = props.track
  var title = trackTitleOf(track)
  var artist = trackArtistOf(track)
  return h('div', {
    className: 'mpv3-queue-track', role: 'button', tabIndex: 0,
    'aria-current': props.active ? 'true' : undefined,
    onClick: props.onSelect,
    onContextMenu: function (event) { p3OpenSongLinks(event, track) },
    onKeyDown: function (event) {
      p3OpenSongLinks(event, track)
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        props.onSelect()
      }
    },
  },
    h('span', { className: 'mpv3-queue-idx' }, props.active ? h(QueueWave, { playing: props.playing }) : String(props.index + 1)),
    h('span', { className: 'mpv3-queue-cover' }, h(Cover, { src: trackCoverSrc(track, 112), iconSize: 18 })),
    h('span', { className: 'mpv3-queue-main' },
      h('span', { className: 'mpv3-queue-name', title: title }, title),
      h('span', { className: 'mpv3-queue-artist', title: artist }, artist),
    ),
    h('span', { className: 'mpv3-queue-time' }, fmtClock(track.durationSec || 0)),
  )
}

function QueuePanel(props) {
  var snap = usePlayerSnapshot()
  var radioState = useStore(p3RadioStore)
  var dragFrom = useRef(null)
  var listRef = useRef(null)
  var clearPair = useState(false)
  var clearArmed = clearPair[0]
  var setClearArmed = clearPair[1]
  var current = snap.queue[snap.index] || null

  // 关闭队列时收起二次确认，下次打开从干净状态开始。
  useEffect(function () {
    if (!props.open || props.suspended) setClearArmed(false)
  }, [props.open, props.suspended])

  useEffect(function () {
    if (!props.open || props.suspended) return undefined
    function onDown(event) {
      var target = event.target
      if (!target || typeof target.closest !== 'function') return
      // Every queue control is ignored here, so clicking the same button again toggles
      // instead of closing on pointerdown and reopening on click.
      if (
        target.closest('.mpv3-queue') ||
        target.closest('.mpv3-queue-btn') ||
        (props.hasPlayerBar && target.closest('.mpv3-player-center,.mpv3-player-seek,.mpv3-player-right')) ||
        target.closest('.mp-pb-queue-wrap') ||
        target.closest('.mp-composer-cluster')
      ) return
      // A confirmation/dialog opened from the queue should not dismiss it behind the dialog.
      if (target.closest('[role="dialog"]') || target.closest('.mp-overlay')) return
      props.onClose()
    }
    document.addEventListener('pointerdown', onDown, true)
    return function () { document.removeEventListener('pointerdown', onDown, true) }
  }, [props.open, props.suspended, props.onClose, props.hasPlayerBar])

  if (!props.open) return null

  function selectQueue(index) {
    if (dragFrom.current !== null) return
    player.select(snap.queue, index)
  }

  function dropAt(position) {
    var from = dragFrom.current
    dragFrom.current = null
    if (from === null || from === position) return
    var indices = snap.queue.map(function (_, index) { return index })
    var moved = indices.splice(from, 1)[0]
    indices.splice(position, 0, moved)
    player.reorderQueue(indices)
  }

  function row(position) {
    var track = snap.queue[position]
    if (!track) return null
    var isCurrent = position === snap.index
    return h('div', {
      key: track.path + ':' + position,
      draggable: true,
      className: cx('mpv3-queue-row', isCurrent && 'is-cur'),
      onPointerDown: function () { dragFrom.current = null },
      onDragStart: function (event) {
        dragFrom.current = position
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = 'move'
          event.dataTransfer.setData('text/plain', String(position))
        }
      },
      onDragOver: function (event) {
        if (dragFrom.current === null) return
        event.preventDefault()
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'move'
        if (position !== dragFrom.current) event.currentTarget.dataset.drop = position < dragFrom.current ? 'before' : 'after'
      },
      onDragLeave: function (event) {
        if (!event.currentTarget.contains(event.relatedTarget)) delete event.currentTarget.dataset.drop
      },
      onDrop: function (event) {
        delete event.currentTarget.dataset.drop
        event.preventDefault()
        dropAt(position)
      },
      onDragEnd: function () { dragFrom.current = null },
    },
      h(QueueTrackInfo, {
        track: track, active: isCurrent, playing: snap.playing, index: position,
        onSelect: function () { selectQueue(position) },
      }),
      h('div', { className: 'mpv3-queue-actions' },
        !isCurrent && position !== snap.index + 1 ? h(IconButton, {
          icon: 'playNext', size: 17, title: t('p3.playNext'), className: 'mpv3-queue-next',
          onClick: function () { player.playNext(position) },
        }) : null,
        h(IconButton, {
          icon: 'x', size: 16, title: t('p3.removeFromQueue'), className: 'mpv3-queue-remove',
          onClick: function () { player.removeQueueAt(position) },
        }),
      ),
    )
  }

  return h('aside', {
    className: cx('mpv3-queue', props.floating === true && 'is-floating', props.className),
    style: props.style,
    role: 'dialog',
    'aria-label': t('page.queue'),
  },
    h('div', { className: 'mpv3-queue-head' },
      h(QueueHeading, { snap: snap }),
      h(QueueManagerButton, { snap: snap, onOpen: props.onManage }),
      snap.queue.length > 0 ? h(IconButton, {
        icon: 'trash',
        size: 17,
        className: 'mpv3-queue-clear',
        title: t('p3.clearQueue'),
        onClick: function () { setClearArmed(true) },
      }) : null,
      h(IconButton, {
        icon: playModeIcon(playModeOf(snap)),
        size: 17,
        className: 'mpv3-queue-mode',
        active: playModeOf(snap) !== 'sequence',
        title: t('p3.playMode') + ': ' + playModeLabel(playModeOf(snap)),
        onClick: function () { cyclePlayMode(snap) },
      }),
      h(IconButton, { icon: 'target', size: 17, title: t('page.locateCurrent'), onClick: function () { props.onLocate() } }),
      h(IconButton, { icon: 'x', size: 17, title: t('page.close'), onClick: props.onClose }),
    ),
    radioState.active ? h(P3RadioStrip, { radioState: radioState, compact: true }) : null,
    clearArmed
      ? h('div', { className: 'mpv3-queue-confirm', role: 'alertdialog', 'aria-label': t('p3.clearQueue') },
          h('p', { className: 'mpv3-queue-confirm-text' }, t('p3.clearQueueConfirm')),
          h('div', { className: 'mpv3-queue-confirm-actions' },
            h(Button, { variant: 'ghost', onClick: function () { setClearArmed(false) } }, t('page.cancel')),
            h(Button, { variant: 'primary', onClick: function () {
              setClearArmed(false)
              player.clearQueue()
              props.onClose()
            } }, t('page.done')),
          ),
        )
      : null,
    snap.queue.length
      ? h(QueueVirtualList, { listRef: listRef, count: snap.queue.length, initialIndex: snap.index, renderRow: row })
      : h('div', { className: 'mpv3-queue-empty' }, icon('playlist', 24), h('span', null, t('p3.queueEmpty'))),
    // 主面板下方已有完整底栏。独立浮层保留播放控制。
    props.hasPlayerBar ? null : h('div', { className: 'mpv3-queue-foot' },
      h('div', { className: 'mpv3-queue-transport' },
        h(IconButton, {
          icon: 'prev',
          size: 16,
          title: t('page.prev'),
          disabled: snap.queue.length === 0,
          onClick: function () { player.prev() },
        }),
        h(Button, {
          variant: 'primary', className: 'mpv3-queue-play',
          title: snap.playing ? t('page.pause') : t('page.play'),
          'aria-label': snap.playing ? t('page.pause') : t('page.play'),
          disabled: !current, onClick: function () { player.toggle() },
        }, icon(snap.playing ? 'pauseSolid' : 'playSolid', 17)),
        h(IconButton, {
          icon: 'next',
          size: 16,
          title: t('page.next'),
          disabled: snap.queue.length === 0,
          onClick: function () { player.next() },
        }),
      ),
      h(QueueSeek, { fallbackDuration: current && current.durationSec ? current.durationSec : 0 }),
      // 「词」紧贴音量按钮左侧；只有输入框旁的那个队列带它。
      props.lyricToggle === true ? h(QueueLyricToggle, null) : null,
      h(VolumeControl, {
        value: snap.volume,
        muted: snap.muted,
        onChange: function (next) { player.setVolume(next) },
        onMutedChange: function (next) { player.setMuted(next) },
      }),
    ),
  )
}

/**
 * 播放队列：波形、进度、队列弹层与定位当前播放。
 */

var P3_QUEUE_BANDS = [0, 3, 8, 20, 48]

/**
 * The playing row's index turns into live bars, so the queue says which row is sounding
 * even when the row is scrolled away from the transport. Bars fall back to a quiet static
 * shape while paused; the animation only runs for the visible row.
 */
function P3QueueWave(props) {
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
      for (var band = 0; band < P3_QUEUE_BANDS.length - 1; band += 1) {
        var start = P3_QUEUE_BANDS[band]
        var end = Math.min(P3_QUEUE_BANDS[band + 1], data.length)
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

function P3QueueSeek(props) {
  var time = usePlayerTime()
  var duration = effectivePlayerDuration(time.duration, props.fallbackDuration, time.preview === true)
  var position = duration > 0 ? Math.max(0, Math.min(Number(time.currentTime) || 0, duration)) : 0
  return h('div', { className: 'mpv3-queue-seek' },
    h('span', { className: 'mpv3-queue-time' }, fmtClock(position)),
    h(SeekBar, { fallbackDuration: props.fallbackDuration }),
    h('span', { className: 'mpv3-queue-time' }, fmtClock(duration)),
  )
}

function P3Queue(props) {
  var snap = usePlayerSnapshot()
  var dragFrom = useRef(null)
  var listRef = useRef(null)
  var currentRowRef = useRef(null)
  var clearPair = useState(false)
  var clearArmed = clearPair[0]
  var setClearArmed = clearPair[1]
  var current = snap.queue[snap.index] || null

  // 关闭队列时收起二次确认，下次打开从干净状态开始。
  useEffect(function () {
    if (!props.open) setClearArmed(false)
  }, [props.open])

  // Opening the queue brings the playing row into view (the row before it goes to the top,
  // Folia's alignment). It runs on open only: a row the reader just clicked is already on
  // screen, and re-positioning the list under that click made it jump.
  useEffect(function () {
    if (!props.open) return undefined
    var cancelled = false
    var attempts = 0
    var frame = 0
    var schedule =
      typeof requestAnimationFrame === 'function'
        ? function (fn) { return requestAnimationFrame(fn) }
        : function (fn) { return setTimeout(fn, 16) }
    var unschedule =
      typeof cancelAnimationFrame === 'function'
        ? function (id) { cancelAnimationFrame(id) }
        : function (id) { clearTimeout(id) }
    function place() {
      if (cancelled) return
      var list = listRef.current
      var rowEl = currentRowRef.current
      if (list === null || rowEl === null) return
      // A popover stays display:none until showPopover() runs, so the first measurement can
      // be zero-sized; try the next frames instead of scrolling to nowhere.
      if (list.clientHeight === 0 || rowEl.getBoundingClientRect().height === 0) {
        attempts += 1
        if (attempts < 6) frame = schedule(place)
        return
      }
      var listRect = list.getBoundingClientRect()
      var rowRect = rowEl.getBoundingClientRect()
      if (rowRect.top >= listRect.top && rowRect.bottom <= listRect.bottom) return
      var offset = rowRect.top - listRect.top + list.scrollTop
      var previous = rowEl.previousElementSibling
      var lead = previous !== null && previous.classList && previous.classList.contains('mpv3-queue-row')
        ? previous.getBoundingClientRect().height
        : 0
      list.scrollTop = Math.max(0, Math.round(offset - lead))
    }
    frame = schedule(place)
    return function () {
      cancelled = true
      unschedule(frame)
    }
  }, [props.open])

  useEffect(function () {
    if (!props.open) return undefined
    function onDown(event) {
      var target = event.target
      if (!target || typeof target.closest !== 'function') return
      // Every queue control is ignored here, so clicking the same button again toggles
      // instead of closing on pointerdown and reopening on click.
      if (
        target.closest('.mpv3-queue') ||
        target.closest('.mpv3-queue-btn') ||
        target.closest('.mp-pb-queue-wrap') ||
        target.closest('.mp-composer-cluster')
      ) return
      // A confirmation/dialog opened from the queue should not dismiss it behind the dialog.
      if (target.closest('[role="dialog"]') || target.closest('.mp-overlay')) return
      props.onClose()
    }
    document.addEventListener('pointerdown', onDown, true)
    return function () { document.removeEventListener('pointerdown', onDown, true) }
  }, [props.open, props.onClose])

  if (!props.open) return null

  // Folia's queue shows the queue in its own order: a shuffled queue IS the play order.
  var order = snap.queue.map(function (_, index) { return index })

  function selectQueue(index) {
    if (dragFrom.current !== null) return
    player.select(snap.queue, index)
  }

  function removeAt(index) {
    player.removeQueueAt(index)
  }

  function dropAt(position) {
    var from = dragFrom.current
    dragFrom.current = null
    if (from === null || from === position) return
    var indices = order.slice()
    var moved = indices.splice(from, 1)[0]
    indices.splice(position, 0, moved)
    player.reorderQueue(indices)
  }

  function row(track, index, position, isCurrent) {
    return h('div', {
      key: track.path + ':' + index,
      ref: isCurrent ? currentRowRef : undefined,
      role: 'button',
      tabIndex: 0,
      draggable: true,
      className: cx('mpv3-queue-row', isCurrent && 'is-cur'),
      'aria-current': isCurrent ? 'true' : undefined,
      onClick: function () { selectQueue(index) },
      onKeyDown: function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          selectQueue(index)
        }
      },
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
      },
      onDrop: function (event) {
        event.preventDefault()
        dropAt(position)
      },
      onDragEnd: function () { dragFrom.current = null },
    },
      h('span', { className: 'mpv3-queue-idx' }, isCurrent ? h(P3QueueWave, { playing: snap.playing }) : String(position + 1)),
      h('span', { className: 'mpv3-queue-cover' }, h(Cover, { src: trackCoverSrc(track), iconSize: 12 })),
      h('span', { className: 'mpv3-queue-main' }, h('span', { className: 'mpv3-queue-name' }, trackTitleOf(track)), h('span', { className: 'mpv3-queue-artist' }, trackArtistOf(track))),
      h('span', { className: 'mpv3-queue-time' }, fmtClock(track.durationSec || 0)),
      h(IconButton, {
        icon: 'x',
        size: 13,
        title: t('p3.removeFromQueue'),
        className: 'mpv3-queue-remove',
        onClick: function (event) {
          event.stopPropagation()
          removeAt(index)
        },
      }),
    )
  }

  return h('aside', {
    className: cx('mpv3-queue', props.floating === true && 'is-floating', props.className),
    style: props.style,
    role: 'dialog',
    'aria-label': t('page.queue'),
  },
    h('div', { className: 'mpv3-queue-head' },
      h('strong', null, t('page.queue')),
      h('span', null, snap.queue.length + ' ' + t('p3.unitSong') + ' · ' + playModeLabel(playModeOf(snap))),
      h('span', { className: 'mpv3-grow' }),
      snap.queue.length > 0 ? h(IconButton, {
        icon: 'trash',
        size: 15,
        className: 'mpv3-queue-clear',
        title: t('p3.clearQueue'),
        onClick: function () { setClearArmed(true) },
      }) : null,
      h(IconButton, {
        icon: playModeIcon(playModeOf(snap)),
        size: 15,
        className: 'mpv3-queue-mode',
        active: playModeOf(snap) !== 'sequence',
        title: t('p3.playMode') + ': ' + playModeLabel(playModeOf(snap)),
        onClick: function () { cyclePlayMode(snap) },
      }),
      h(IconButton, { icon: 'target', size: 15, title: t('page.locateCurrent'), onClick: function () { props.onLocate() } }),
      h(IconButton, { icon: 'x', size: 15, title: t('page.close'), onClick: props.onClose }),
    ),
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
    h('div', { className: 'mpv3-queue-list', ref: listRef },
      // The whole queue, in play order, the playing row marked where it stands — the list
      // used to drop everything before the current track, so nothing already played was left.
      order.map(function (index, position) {
        var track = snap.queue[index]
        if (!track) return null
        return row(track, index, position, index === snap.index)
      }),
      snap.queue.length === 0 ? h('div', { className: 'mpv3-queue-empty' }, icon('playlist', 24), h('span', null, t('p3.queueEmpty'))) : null,
    ),
    h('div', { className: 'mpv3-queue-foot' },
      h('div', { className: 'mpv3-queue-transport' },
        h(IconButton, {
          icon: 'prev',
          size: 16,
          title: t('page.prev'),
          disabled: snap.queue.length === 0,
          onClick: function () { player.prev() },
        }),
        h(IconButton, {
          icon: snap.playing ? 'pause' : 'play',
          size: 16,
          title: snap.playing ? t('page.pause') : t('page.play'),
          className: 'mpv3-queue-play',
          onClick: function () { player.toggle() },
        }),
        h(IconButton, {
          icon: 'next',
          size: 16,
          title: t('page.next'),
          disabled: snap.queue.length === 0,
          onClick: function () { player.next() },
        }),
      ),
      h(P3QueueSeek, { fallbackDuration: current && current.durationSec ? current.durationSec : 0 }),
      h(VolumeControl, {
        value: snap.volume,
        muted: snap.muted,
        showValue: true,
        onChange: function (next) { player.setVolume(next) },
        onMutedChange: function (next) { player.setMuted(next) },
      }),
    ),
  )
}

function p3LocateRow(path, attempt, onDone) {
  var rows = Array.prototype.slice.call(document.querySelectorAll('.mpv3-row'))
  var row = null
  for (var i = 0; i < rows.length; i += 1) {
    if (rows[i].dataset && rows[i].dataset.path === path) { row = rows[i]; break }
  }
  if (row !== null) {
    // scrollIntoView also scrolls every ancestor, including the host page; that
    // lifted the whole interface by a few pixels after locate. Scroll only the
    // list viewport and leave the outer page untouched.
    var scroller = typeof row.closest === 'function' ? row.closest('.mpv3-scroll') : null
    if (scroller === null) {
      row.scrollIntoView({ block: 'center' })
    } else {
      var box = scroller.getBoundingClientRect()
      var rect = row.getBoundingClientRect()
      var max = Math.max(0, scroller.scrollHeight - scroller.clientHeight)
      var target = scroller.scrollTop + (rect.top - box.top) - Math.max(0, (box.height - rect.height) / 2)
      scroller.scrollTop = Math.min(max, Math.max(0, target))
    }
    row.classList.add('is-located')
    window.setTimeout(function () { row.classList.remove('is-located') }, 1400)
    if (typeof onDone === 'function') onDone(true)
    return
  }
  // 在线歌单加载需要请求，等页面把行渲染出来再定位；最多等约 4 秒。
  if (attempt < 40) {
    window.setTimeout(function () { p3LocateRow(path, attempt + 1, onDone) }, 100)
    return
  }
  showToast(t('p3.locateNotInPlaylist'))
  if (typeof onDone === 'function') onDone(false)
}

function p3ArmLocateTimeout(token, path, timeoutMs) {
  window.setTimeout(function () {
    var request = p3LocateStore.get()
    if (Number(request.token) !== Number(token) || request.path !== path) return
    p3ClearLocate(token)
    showToast(t('p3.locateNotInPlaylist'))
  }, Number(timeoutMs) > 0 ? Number(timeoutMs) : 15000)
}

function p3LocateCurrent(snap) {
  var current = snap.queue[snap.index] || null
  if (!current) { showToast(t('page.noTrack')); return }
  // The queue item carries its source playlist whenever it was started or queued
  // from a playlist. Fall back to the open playlist / local playlist membership for
  // queue rows created before provenance was stamped.
  var context = p3SourcePlaylistOf(current)
  if (context !== null) {
    var provider = context.source === 'local' ? '' : String(context.provider || '')
    var targetSource = provider || 'local'
    var route = p3RouteStore.get()
    var same = route.page === 'playlist' &&
      (p3PlaylistParamMatches(route.param, context.param || context.id)
        || p3PlaylistParamMatches(context.param || context.id, route.param)) &&
      String(route.source || '') === targetSource
    var token = p3RequestLocate(current.path, context, {
      kind: 'playlist',
      id: String(context.id || context.param || ''),
      source: context.source === 'local' ? 'local' : 'online',
      provider: context.source === 'local' ? '' : String(context.provider || ''),
    })
    if (!same) p3OpenPlaylist(context, provider)
    // The destination page and its virtual list consume the request, load missing
    // pages, scroll the target into the render window, then center and highlight it.
    p3ArmLocateTimeout(token, current.path, 30000)
    return
  }
  // 没有来源歌单（例如从最近播放、搜索或手动队列开始）：回退到最近播放/歌曲页，
  // 但仍然要求虚拟列表先把目标行滚进渲染窗口，不能在 DOM 里空等。
  var source = current.onlineProvider || 'local'
  var token = p3RequestLocate(current.path, null, {
    kind: 'browse',
    source: source,
    page: current.onlineProvider ? 'recent' : 'songs',
  })
  if (source !== p3BrowseStore.get().source) p3SwitchSource(source)
  p3SelectBrowseTab(current.onlineProvider ? 'recent' : 'songs')
  p3ArmLocateTimeout(token, current.path, 8000)
}

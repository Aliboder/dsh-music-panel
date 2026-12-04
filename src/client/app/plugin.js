/**
 * plugin: seat registration and lifecycle.
 */

var SIDE_BANDS = [0, 2, 4, 8, 14, 24, 40, 64, 96]

function MusicSideIcon() {
  var snap = usePlayerSnapshot()
  var prefs = usePrefs()
  var pageHidden = usePageHidden()
  var ref = useRef(null)
  var widePair = useState(false)
  var wide = widePair[0]
  var setWide = widePair[1]
  var levelPair = useState([0, 0, 0, 0, 0, 0, 0, 0])
  var levels = levelPair[0]
  var setLevels = levelPair[1]
  var waveVisiblePair = useState(false)
  var waveVisible = waveVisiblePair[0]
  var setWaveVisible = waveVisiblePair[1]
  var waveFadingPair = useState(false)
  var waveFading = waveFadingPair[0]
  var setWaveFading = waveFadingPair[1]
  var volumeOpenPair = useState(false)
  var volumeOpen = volumeOpenPair[0]
  var setVolumeOpen = volumeOpenPair[1]
  var volumeRectPair = useState(null)
  var volumeRect = volumeRectPair[0]
  var setVolumeRect = volumeRectPair[1]
  // 侧栏控件组与宿主行的占位：控件是绝对定位的，必须在行里预留出它的宽度，
  // 否则名字会画到控件下面（截图里的重叠）。
  var extrasRef = useRef(null)
  var rowStateRef = useRef({ row: null, basePadding: 0 })
  var sidebarControls = ['always', 'hover', 'off', 'controls', 'wave'].indexOf(prefs.sidebarControls) >= 0
    ? prefs.sidebarControls
    : 'always'
  // 五种模式：常驻 / 悬停 / 关闭 / 仅控件 / 仅音柱。
  // 非悬停模式即使侧栏偏窄也先渲染，由行宽守卫决定收起；悬停模式仍要求足够宽。
  var sidebarAlways = sidebarControls === 'always' || sidebarControls === 'controls' || sidebarControls === 'wave'
  var showWave = sidebarControls === 'always' || sidebarControls === 'hover' || sidebarControls === 'wave'
  var showButtons = sidebarControls === 'always' || sidebarControls === 'hover' || sidebarControls === 'controls'
  var showSideExtras = sidebarControls !== 'off' && snap.queue.length > 0
    && (wide || sidebarAlways)
    && (showButtons || snap.playing === true)

  useEffect(function () {
    if (!showSideExtras || !showButtons) setVolumeOpen(false)
  }, [showSideExtras, showButtons])

  useEffect(
    function () {
      var node = ref.current
      if (node === null) return undefined
      // The controls are absolutely positioned so they can sit at the right
      // edge of the host row. Some DSH sidebar rows are not positioned, which
      // made them escape to the nearest positioned ancestor (often the whole
      // sidebar). Mark the host row here instead of relying on its CSS.
      var row = node.closest('button') || node.closest('[role="button"]') || node.closest('a')
      if (row !== null) {
        row.classList.add('mp-side-row')
        rowStateRef.current = {
          row: row,
          basePadding: (function () {
            try { return parseFloat(window.getComputedStyle(row).paddingRight) || 0 } catch (error) { return 0 }
          })(),
        }
      }
      // Composer-side controls open the panel queue by clicking this row: the host owns
      // panel visibility, so asking its own entry is the only supported way to show it.
      if (row !== null) row.setAttribute('data-music-panel-row', '1')
      // Host rows are React-managed. When playback starts the host re-renders
      // and can overwrite className, dropping our positioning hook and making
      // the controls anchor to the sidebar instead. Put it back if that happens.
      var rowObserver =
        typeof MutationObserver === 'function' && row !== null
          ? new MutationObserver(function () {
              if (!row.classList.contains('mp-side-row')) row.classList.add('mp-side-row')
            })
          : null
      if (rowObserver !== null) {
        rowObserver.observe(row, { attributes: true, attributeFilter: ['class'] })
      }
      function measure() {
        setWide(row !== null && row.getBoundingClientRect().width >= 230)
      }
      measure()
      var observer = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null
      if (observer !== null && row !== null) observer.observe(row)
      window.addEventListener('resize', measure)
      return function () {
        window.removeEventListener('resize', measure)
        if (observer !== null) observer.disconnect()
        if (rowObserver !== null) rowObserver.disconnect()
        if (row !== null) {
          row.classList.remove('mp-side-row')
          row.removeAttribute('data-music-panel-row')
          row.style.paddingRight = rowStateRef.current.basePadding > 0 ? rowStateRef.current.basePadding + 'px' : ''
          rowStateRef.current = { row: null, basePadding: 0 }
        }
      }
    },
    [],
  )

  // 控件显示时，按控件实际宽度给宿主行加右内边距：名字（及宿主自己的右图标）
  // 在剩余空间里排布，不会再画到播放控件下面。
  useEffect(
    function () {
      var node = ref.current
      var state = rowStateRef.current
      // 宿主重渲染可能换掉行 DOM；重新认领，否则 class / padding 都落在旧节点上。
      if (node !== null && (state.row === null || state.row.isConnected === false)) {
        var row = node.closest('button') || node.closest('[role="button"]') || node.closest('a')
        if (row !== null) {
          var basePadding = 0
          try { basePadding = parseFloat(window.getComputedStyle(row).paddingRight) || 0 } catch (error) { basePadding = 0 }
          row.classList.add('mp-side-row')
          row.setAttribute('data-music-panel-row', '1')
          state = { row: row, basePadding: basePadding }
          rowStateRef.current = state
        }
      }
      if (state.row === null) return undefined
      function apply() {
        var extras = extrasRef.current
        // 不要用 display:none 隐藏：隐藏后量出来宽度是 0，下一次判定永远「放不下」，
        // 组件就永久消失（只有先关掉再打开、重新挂载出新元素才恢复）。
        // visibility:hidden 保留布局盒，宽度仍可测，开关都基于真实宽度。
        if (extras !== null && extras.style.display === 'none') extras.style.display = ''
        var width = extras !== null ? extras.getBoundingClientRect().width : 0
        // 优先保证名字：控件右侧只留 10px，且给图标 + 名字至少留 96px。
        var reserve = Math.ceil(width) + 18
        // 右侧固定按钮槽：宿主给 row 留了 38px（padding-right）。
        var pinSlot = 38
        var rowWidth = state.row.getBoundingClientRect().width
        var fits = width > 0 && rowWidth >= pinSlot + reserve + 96
        // 只在一个「已量到宽度」的前提下才隐藏；量不到（布局尚未完成/宿主换行）时先保持可见，
        // 避免一次零宽度测量把控件永久藏掉。
        if (extras !== null) extras.style.visibility = showSideExtras && width > 0 && !fits ? 'hidden' : ''
        if (showSideExtras && fits) {
          state.row.style.paddingRight = (state.basePadding + reserve) + 'px'
        } else {
          state.row.style.paddingRight = state.basePadding > 0 ? state.basePadding + 'px' : ''
        }
      }
      apply()
      var observers = []
      if (typeof ResizeObserver === 'function') {
        if (extrasRef.current !== null) {
          var extrasObserver = new ResizeObserver(apply)
          extrasObserver.observe(extrasRef.current)
          observers.push(extrasObserver)
        }
        var rowObserver = new ResizeObserver(apply)
        rowObserver.observe(state.row)
        observers.push(rowObserver)
      }
      return function () {
        observers.forEach(function (observer) { observer.disconnect() })
        if (extrasRef.current !== null) extrasRef.current.style.visibility = ''
        if (state.row !== null) state.row.style.paddingRight = state.basePadding > 0 ? state.basePadding + 'px' : ''
      }
    },
    [showSideExtras, wide, sidebarControls, snap.queue.length, pageHidden],
  )

  useEffect(
    function () {
      if (pageHidden === true || snap.playing !== true || snap.queue.length === 0) {
        if (levels.some(function (level) { return level > 0.01 })) {
          setWaveVisible(true)
          setWaveFading(true)
          var fadeTimer = setTimeout(function () {
            setWaveVisible(false)
            setWaveFading(false)
            setLevels([0, 0, 0, 0, 0, 0, 0, 0])
          }, 380)
          return function () {
            clearTimeout(fadeTimer)
          }
        }
        setWaveVisible(false)
        setWaveFading(false)
        setLevels([0, 0, 0, 0, 0, 0, 0, 0])
        return undefined
      }
      setWaveVisible(true)
      setWaveFading(false)
      var frame = 0
      var last = 0
      function tick(now) {
        if (now - last >= 100) {
          last = now
          var data = player.getWave()
          if (data !== null) {
            var next = []
            for (var band = 0; band < SIDE_BANDS.length - 1; band += 1) {
              var start = SIDE_BANDS[band]
              var end = Math.min(SIDE_BANDS[band + 1], data.length)
              var sum = 0
              for (var i = start; i < end; i += 1) sum += data[i]
              var avg = end > start ? sum / (end - start) : 0
              var normalized = Math.max(0, Math.min(1, (avg - 4) / 240))
              next.push(0.03 + Math.pow(normalized, 1.35) * 0.93)
            }
            setLevels(next)
          }
        }
        frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
      return function () {
        cancelAnimationFrame(frame)
      }
    },
    [snap.playing, snap.queue.length, pageHidden],
  )

  function control(key, name, title, run) {
    return h(
      'span',
      {
        key: key,
        className: 'mp-side-btn',
        role: 'button',
        tabIndex: 0,
        title: title,
        'aria-label': title,
        onClick: function (event) {
          event.preventDefault()
          event.stopPropagation()
          run()
        },
        onKeyDown: function (event) {
          if (event.key !== 'Enter' && event.key !== ' ') return
          event.preventDefault()
          event.stopPropagation()
          run()
        },
      },
      icon(name, 13),
    )
  }

  return h(
    'span',
    { className: 'mp-side-icon', ref: ref },
    icon('note', 16),
    showSideExtras
      ? h(
          'span',
          { ref: extrasRef, className: 'mp-side-extras' + (sidebarAlways ? ' is-always' : '') },
          showWave && waveVisible
            ? h(
                'span',
                { className: cx('mp-side-wave', waveFading && 'is-fading'), 'aria-hidden': 'true' },
                levels.map(function (level, index) {
                  return h('i', {
                    key: index,
                    style: { height: Math.round(4 + level * 18) + 'px' },
                  })
                }),
              )
            : null,
          showButtons
            ? control('prev', 'prev', t('page.prev'), function () {
                player.prev()
              })
            : null,
          showButtons
            ? control(
                'toggle',
                snap.playing ? 'pause' : 'play',
                snap.playing ? t('page.pause') : t('page.play'),
                function () {
                  player.toggle()
                },
              )
            : null,
          showButtons
            ? control('next', 'next', t('page.next'), function () {
                player.next()
              })
            : null,
          showButtons
            ? h(
                'span',
                {
                  key: 'volume',
                  className: 'mp-side-btn mp-side-vol-btn',
                  role: 'button',
                  tabIndex: 0,
                  title: t('page.volume') + ' · ' + Math.round((snap.muted ? 0 : snap.volume) * 100) + '%',
                  'aria-label': t('page.volume'),
                  'data-volume-trigger': '1',
                  onClick: function (event) {
                    event.preventDefault()
                    event.stopPropagation()
                    var el = event.currentTarget
                    if (el && typeof el.getBoundingClientRect === 'function') setVolumeRect(el.getBoundingClientRect())
                    setVolumeOpen(!volumeOpen)
                  },
                  onKeyDown: function (event) {
                    if (event.key !== 'Enter' && event.key !== ' ') return
                    event.preventDefault()
                    event.stopPropagation()
                    var el = event.currentTarget
                    if (el && typeof el.getBoundingClientRect === 'function') setVolumeRect(el.getBoundingClientRect())
                    setVolumeOpen(!volumeOpen)
                  },
                },
                icon(snap.muted || snap.volume === 0 ? 'mute' : snap.volume < 0.5 ? 'volumeLow' : 'volume', 13),
              )
            : null,
        )
      : null,
    volumeOpen && showSideExtras && showButtons
      ? h(VolumePopover, {
          rect: volumeRect,
          onClose: function () { setVolumeOpen(false) },
          control: {
            value: snap.volume,
            muted: snap.muted,
            onChange: function (next) { player.setVolume(next) },
            onMutedChange: function (next) { player.setMuted(next) },
          },
        })
      : null,
  )
 }

function NewPlaylistDialog(props) {
  var pair = useState('')
  var name = pair[0]
  var setName = pair[1]
  var busyPair = useState(false)
  var busy = busyPair[0]
  var setBusy = busyPair[1]

  function create() {
    var value = name.trim()
    if (value === '' || busy) return
    setBusy(true)
    createPlaylist(value).then(function (created) {
      setBusy(false)
      if (created) {
        popLayer()
        p3Navigate('playlist', created.id)
      }
    })
  }

  return h(
    'div',
    { className: 'mp-overlay is-on' },
    h('div', { className: 'mp-scrim', onClick: function () { popLayer() } }),
    h(
      'div',
      { className: 'mp-dialog is-sm', role: 'dialog', 'aria-label': t('v2.newPlaylist') },
      h(
        'div',
        { className: 'mp-d-head' },
        h('div', { className: 'mp-d-title' }, t('v2.newPlaylist')),
        h('div', { className: 'mp-spacer' }),
        h(IconButton, { icon: 'x', title: t('v2.close'), onClick: function () { popLayer() } }),
      ),
      h(
        'div',
        { className: 'mp-d-body' },
        h('input', {
          type: 'text',
          value: name,
          placeholder: t('v2.playlistName'),
          autoFocus: true,
          style: {
            height: '32px',
            padding: '0 10px',
            borderRadius: '8px',
            border: '1px solid var(--dsw-alias-border-l1,rgba(255,255,255,.07))',
            background: 'var(--dsw-alias-bg-layer-2,rgba(255,255,255,.04))',
            color: 'inherit',
            font: 'inherit',
            outline: 'none',
          },
          onChange: function (event) {
            setName(event.target.value)
          },
          onKeyDown: function (event) {
            if (event.key === 'Enter') create()
          },
        }),
      ),
      h(
        'div',
        { className: 'mp-d-foot' },
        h(Button, { variant: 'ghost', onClick: function () { popLayer() } }, t('page.cancel')),
        h(Button, { variant: 'primary', disabled: busy, onClick: create }, t('page.create')),
      ),
    ),
  )
}

function apply(ctx) {
  // Folia applies its stored visualizer frame cap at startup.
  mpApplyVisualizerFrameRate()
  // Kept for the update pill: it opens the plugin's own DSH page through pluginNavigation.
  p3ClientContext = ctx
  try {
    if (typeof console !== 'undefined' && console.info) {
      console.info('[dsh-music-panel] host UI kit:', hostUi ? 'native' : 'fallback')
    }
  } catch (error) {
    // Logging is best-effort.
  }
  try {
    var htmlLang = document.documentElement.getAttribute('lang') || ''
    if (htmlLang !== '') LANG = String(htmlLang).toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en'
  } catch (error) {
    // Keep the initial guess.
  }

  var locale = ctx.locale
  if (
    locale !== null &&
    locale !== undefined &&
    typeof locale.register === 'function' &&
    typeof locale.bind === 'function'
  ) {
    ctx.effect(function () {
      var dispose = locale.register('dsh-music-panel', DICTS)
      return function () {
        if (typeof dispose === 'function') dispose()
      }
    })
    try {
      var bound = locale.bind('dsh-music-panel')
      if (typeof bound === 'function') localeTranslate = bound
    } catch (error) {
      localeTranslate = null
    }
  }

  ctx.effect(function () {
    var style = document.createElement('style')
    style.dataset.plugin = 'dsh-music-panel'
    style.textContent =
      THEME_TEXT +
      '\n' +
      (typeof FOLIA_BASE_CSS === 'string' ? FOLIA_BASE_CSS : '') +
      '\n' +
      (typeof FOLIA_CSS === 'string' ? FOLIA_CSS : '') +
      '\n' +
      (typeof FOLIA_TAILWIND === 'string' ? FOLIA_TAILWIND : '') +
      '\n' +
      (typeof FOLIA_LOGIN_CSS === 'string' ? FOLIA_LOGIN_CSS : '') +
      '\n' +
      (typeof P3_CSS === 'string' ? P3_CSS : '')
    document.head.appendChild(style)
    return function () {
      style.remove()
    }
  })

  ctx.effect(function () {
    var stopAudioFocus = startAudioFocus()
    return function () {
      if (typeof stopAudioFocus === 'function') stopAudioFocus()
    }
  })

  // Folia keeps its sleep timer at the app root; so does the plugin. Folding the panel
  // must not stop a countdown that was already armed.
  ctx.effect(function () {
    return startSleepTimer()
  })

  ctx.effect(function () {
    return function () {
      player.suspend()
    }
  })
  // `music_control` is drained here, not by the panel: folding the panel (or never opening it)
  // must not stop the model from controlling playback.
  ctx.effect(function () {
    return startControlDrainer()
  })

  // 探索页的最近播放/再听一次：跟着插件生命周期记录，和面板是否打开无关。
  ctx.effect(function () {
    return startRecentPlaysRecorder()
  })

  ctx.effect(function () {
    function onVisibility() {
      if (document.visibilityState === 'hidden') player.flushOnHide()
    }
    function onUnload() {
      player.flushOnHide()
    }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('beforeunload', onUnload)
    return function () {
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('beforeunload', onUnload)
    }
  })

  ctx.effect(function () {
    try {
      if (
        typeof navigator === 'undefined' ||
        navigator.locks === undefined ||
        typeof navigator.locks.request !== 'function'
      ) {
        return
      }
      if (window.__dshMusicLeaderBound === true) return
      window.__dshMusicLeaderBound = true
      var LOCK = 'dsh-music-panel.player'
      function hold() {
        return new Promise(function () {})
      }
      function becomeLeader() {
        player.setLeader(true)
        return hold()
      }
      navigator.locks
        .request(LOCK, { mode: 'exclusive', ifAvailable: true }, function (lock) {
          if (lock !== null && lock !== undefined) return becomeLeader()
          player.setLeader(false)
          return navigator.locks.request(LOCK, becomeLeader)
        })
        .catch(function () {
          player.setLeader(true)
        })
    } catch (error) {
      player.setLeader(true)
    }
  })

  function mount(name, registration, component) {
    // Folia's motion tree expects a MotionConfig provider (framer 13). The host mounts
    // each slot as its own root, so wrap every slot entry; without it useMotionValue
    // destructures a null context and the whole stage errors.
    if (typeof MotionConfig === 'function') {
      var Inner = component
      component = function MotionConfigRoot(props) {
        return h(MotionConfig, null, h(Inner, props))
      }
    }
    ctx.effect(function () {
      var dispose = ctx.slots.inject(name, function () {
        return ctx.slots.register(registration, component)
      })
      return function () {
        if (typeof dispose === 'function') dispose()
      }
    })
  }

  mount('shell.overlay', { name: 'shell.overlay', id: 'music-player', order: 15 }, AudioHost)
  mount(
    'sidebar.panellist',
    {
      name: 'sidebar.panellist',
      id: PANEL_ID,
      order: 20,
      label: function () {
        return t('nav.label')
      },
    },
    MusicSideIcon,
  )
  mount('main', { name: 'main', key: PANEL_ID }, function () {
    return h(MusicBoundary, null, h(P3Shell))
  })
  mount('conversation.input.dock', { name: 'conversation.input.dock', id: 'music-lyrics-above' }, function () {
    return h(SilentBoundary, null, h(ComposerLyrics))
  })
  mount(
    'conversation.input.right',
    { name: 'conversation.input.right', id: 'music-composer-cluster', order: 10 },
    function () {
      return h(SilentBoundary, null, h(ComposerCluster))
    },
  )
}

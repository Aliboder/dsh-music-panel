/**
 * plugin: seat registration and lifecycle.
 */

function MusicSideIcon() {
  return h('span', { className: 'mp-side-icon' }, icon('note', 16))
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
  ctx.effect(mpTrackFrameVisibility)
  ctx.effect(mpStartVisualWarmup)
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
    // 例外：conversation.hero.frame 是 HOC 槽，帧里只有一个 inert 空锚点（没有 framer
    // 组件），这一层包装对它没有意义，还会让宿主树多一层组件。
    if (name !== 'conversation.hero.frame' && typeof MotionConfig === 'function') {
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
  // 聊天背景与待机全屏：两个开关都关掉时什么都不渲染。
  mount('shell.overlay', { name: 'shell.overlay', id: 'music-ambient-lyrics', order: 16 }, function () {
    return h(SilentBoundary, null, h(AmbientLyricsHost))
  })
  // 官方 HOC 槽 `conversation.hero.frame`：只在会话正文前放一个 inert 的空锚点，
  // 其余 children 原样透传；它不改变宿主的布局与交互。
  mount('conversation.hero.frame', { name: 'conversation.hero.frame', id: 'music-chat-lyrics', order: 100 }, AmbientLyricsChatFrame)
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

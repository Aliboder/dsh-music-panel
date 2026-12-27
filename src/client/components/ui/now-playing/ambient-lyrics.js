/**
 * DSH 外层的歌词舞台：聊天背景与待机全屏。
 *
 * 一个舞台组件，两个出口：全屏用顶层 popover（盖住窗口），聊天背景用 portal 挂进
 * `conversation.hero.frame` 槽给出的空锚点。两者都复用播放页的舞台输入（visuals.js），
 * 所以换样式、换背景、调时钟只改一处。
 */

var MP_AMBIENT_NO_LYRICS = []

/**
 * 聊天帧：往会话正文里放一个 inert 的空锚点（`position:absolute`，不占布局），
 * 其余原样透传。它只在开关打开时才画锚点，关掉时对宿主零影响。
 */
function AmbientLyricsChatFrame(props) {
  var prefs = usePrefs()
  return h(
    React.Fragment,
    null,
    prefs.chatLyricsBackgroundEnabled === true
      ? h('div', {
          className: 'mp-ambient-chat',
          'data-mp-ambient-chat': '',
          'aria-hidden': 'true',
          inert: true,
        })
      : null,
    props.children,
  )
}

/**
 * 外层的一份歌词：走和播放页同一个 loader（本地/匹配/导入都算），
 * 升级（更好的词轴）到了就换一份，没有歌词时返回空表，舞台自己会退回标题。
 */
function useAmbientTrackLyrics(track, prefs) {
  var key = MPLyricLoader.keyOf(track)
  var priority = nowPlayingLyricPriorityKey(prefs)
  var rules = mpLyricRulesKey()
  var loadedPair = useState(null)
  var loaded = loadedPair[0]
  var setLoaded = loadedPair[1]
  var reloadPair = useState(0)
  var reload = reloadPair[0]
  var setReload = reloadPair[1]
  var icuPair = useState(false)
  var icuReady = icuPair[0]
  var setIcuReady = icuPair[1]
  useEffect(function () {
    function refresh() {
      setReload(function (value) { return value + 1 })
    }
    window.addEventListener('dsh-music:lyrics-cleared', refresh)
    return function () {
      window.removeEventListener('dsh-music:lyrics-cleared', refresh)
    }
  }, [])
  useEffect(function () {
    if (key === '') return undefined
    var live = true
    var upgraded = false
    MPLyricLoader.syncPriority(priority)
    function accept(result) {
      if (!live) return
      setLoaded({ key: key, priority: priority, reload: reload, result: result })
      if (result.document && !result.pureMusic) {
        ensureIcuFoliaData().then(function (ready) {
          if (live && ready) setIcuReady(true)
        })
      }
    }
    var unsubscribe = MPLyricLoader.subscribe(key, function (result) {
      if (result.invalidated) {
        live = false
        setReload(function (value) { return value + 1 })
        return
      }
      if (result.offsetOnly) {
        setLoaded(function (previous) {
          return previous && previous.key === key
            ? Object.assign({}, previous, { result: Object.assign({}, previous.result, { offsetMs: result.offsetMs }) })
            : previous
        })
        return
      }
      upgraded = true
      accept(result)
    })
    MPLyricLoader.load(track).then(function (result) {
      if (!upgraded) accept(result)
    })
    return function () {
      live = false
      if (typeof unsubscribe === 'function') unsubscribe()
    }
  }, [key, priority, reload])
  var result = loaded !== null && loaded.key === key && loaded.priority === priority && loaded.reload === reload
    ? loaded.result
    : null
  var lines = useMemo(function () {
    if (result === null || result.pureMusic) return MP_AMBIENT_NO_LYRICS
    if (result.document) return mpPrepareLyrics(result.document, key, result.chorusRanges).lyrics
    // 与播放页一样交给舞台识别行格式。本地兜底是旧行，在线 LRC 已是 Folia Line。
    return result.lyrics
  }, [result, rules, icuReady, key])
  return { lines: lines, offsetMs: result ? Number(result.offsetMs) || 0 : 0 }
}

/** 舞台本体：背景 + 歌词，输入与播放页完全相同。 */
function AmbientLyricsStage(props) {
  var prefs = usePrefs()
  var display = useLyricDisplay(usePlayerSnapshot(), usePlayerTime(), props && props.external)
  var snap = display.snap
  var time = display.time
  var track = snap.queue[snap.index] || null
  var lyric = useAmbientTrackLyrics(track, prefs)
  var cover = track === null ? '' : String(trackCoverSrc(track) || '')
  var accentPair = useState(fallbackCoverAccent)
  var accent = accentPair[0]
  var setAccent = accentPair[1]
  useEffect(function () {
    var cancelled = false
    coverAccentFromUrl(cover).then(function (next) {
      if (!cancelled && next) setAccent(next)
    })
    return function () {
      cancelled = true
    }
  }, [cover])
  useNowPlayingLocalTheme(!track?.externalLyric, prefs.themeSource, track, cover, lyric.lines)
  if (track === null || (props && props.external && !track.externalLyric)) return null
  var duration = effectivePlayerDuration(time.duration, track.durationSec, time.preview === true)
  var visuals = nowPlayingVisuals(snap, time, prefs, lyric.lines, lyric.offsetMs, cover, accent, duration)
  return h(
    'div',
    {
      className: 'mp-ambient-stage mp-style-' + visuals.styleId + ' mp-bgmode-' + visuals.backdrop.mode,
      style: { '--mp-look-accent': mpLookAccent(prefs, accent) },
    },
    h(
      'div',
      { className: 'mp-ambient-lyric-picture' },
      h(SilentBoundary, null, h(LyricStage, Object.assign({ ambient: true, chat: !!props.chat, key: track.externalLyric ? 'external' : 'player', external: Boolean(track.externalLyric), externalPaused: !snap.playing }, visuals.stage))),
    ),
  )
}

/**
 * 待机全屏：顶层 popover 盖住窗口。输入由运行时在窗口捕获阶段吞掉（见运行时的说明），
 * 这个浮层自己保持 inert，不抢焦点、不参与 tab 顺序。
 */
function AmbientLyricsFullscreen(props) {
  var ref = useRef(null)
  useLayoutEffect(function () {
    var node = ref.current
    if (node === null || typeof node.showPopover !== 'function') {
      props.onUnavailable()
      return undefined
    }
    try {
      node.showPopover()
    } catch (error) {
      props.onUnavailable()
      return undefined
    }
    return function () {
      try {
        if (node.matches(':popover-open')) node.hidePopover()
      } catch (error) {
        // Already closed.
      }
    }
  }, [props.onUnavailable])
  return h(
    'div',
    {
      ref: ref,
      className: 'mp-ambient-fullscreen',
      'data-mp-ambient-fullscreen': '',
      popover: 'manual',
      'aria-hidden': 'true',
      inert: true,
    },
    h(AmbientLyricsStage),
  )
}

/** 两个开关都关掉时这里什么都不做，宿主槽位保持原样。 */
function AmbientLyricsHost() {
  var prefs = usePrefs()
  useEffect(function () {
    if (prefs.externalLyricsEnabled === true) return startExternalLyrics()
  }, [prefs.externalLyricsEnabled])
  var enabled = prefs.idleLyricsEnabled === true || prefs.chatLyricsBackgroundEnabled === true
  var viewPair = useState({ mode: '', target: null })
  var view = viewPair[0]
  var setView = viewPair[1]
  var runtimeRef = useRef(null)
  var onUnavailable = useCallback(function () {
    if (runtimeRef.current !== null) runtimeRef.current.disableFullscreen()
  }, [])
  useEffect(function () {
    if (!enabled) return undefined
    var runtime = startAmbientLyrics(window, document, player, prefsStore, setView)
    runtimeRef.current = runtime
    return function () {
      runtimeRef.current = null
      runtime.stop()
    }
  }, [enabled])
  if (!enabled) return null
  if (view.mode === 'fullscreen' && prefs.idleLyricsEnabled === true) {
    return h(AmbientLyricsFullscreen, { onUnavailable: onUnavailable })
  }
  if (view.mode === 'chat' && prefs.chatLyricsBackgroundEnabled === true && view.target !== null) {
    return require('react-dom').createPortal(h(AmbientLyricsStage, { chat: true }), view.target)
  }
  return null
}

/** One stage belongs to the shell and can be portalled into a visible chat. */
var MP_AMBIENT_NO_LYRICS = []

function AmbientLyricsChatFrame(props) {
  var prefs = usePrefs()
  return h(React.Fragment, null,
    prefs.chatLyricsBackgroundEnabled === true
      ? h('div', { className: 'mp-ambient-chat', 'data-mp-ambient-chat': '', 'aria-hidden': 'true', inert: true })
      : null,
    props.children,
  )
}

function useAmbientTrackLyrics(track, prefs) {
  var key = MPLyricLoader.keyOf(track)
  var priority = nowPlayingLyricPriorityKey(prefs)
  var rules = mpLyricRulesKey()
  var priorityRef = useRef(priority)
  var [loaded, setLoaded] = useState(null)
  var [reload, setReload] = useState(0)
  var [icuReady, setIcuReady] = useState(false)
  useEffect(function () {
    function refresh() { setReload(function (value) { return value + 1 }) }
    window.addEventListener('dsh-music:lyrics-cleared', refresh)
    return function () { window.removeEventListener('dsh-music:lyrics-cleared', refresh) }
  }, [])
  useEffect(function () {
    if (key === '') return undefined
    var live = true
    var upgraded = false
    if (priorityRef.current !== priority) {
      priorityRef.current = priority
      MPLyricLoader.invalidate(key)
    }
    function accept(result) {
      if (!live) return
      setLoaded({ key: key, priority: priority, reload: reload, result: result })
      if (result.document && !result.pureMusic) {
        ensureIcuFoliaData().then(function (ready) { if (live && ready) setIcuReady(true) })
      }
    }
    var unsubscribe = MPLyricLoader.subscribe(key, function (result) {
      upgraded = true
      accept(result)
    })
    MPLyricLoader.load(track).then(function (result) { if (!upgraded) accept(result) })
    return function () { live = false; unsubscribe() }
  }, [key, priority, reload])

  var result = loaded && loaded.key === key && loaded.priority === priority && loaded.reload === reload ? loaded.result : null
  var lines = useMemo(function () {
    if (result === null || result.pureMusic) return MP_AMBIENT_NO_LYRICS
    if (result.document) return mpPrepareLyrics(result.document, track.path, result.chorusRanges).lyrics
    return legacyLinesToFolia(result.lyrics)
  }, [result, rules, icuReady, key])
  return { lines: lines, offsetMs: result ? Number(result.offsetMs) || 0 : 0 }
}

function AmbientLyricsStage(props) {
  var prefs = usePrefs()
  var snap = usePlayerSnapshot()
  var time = usePlayerTime()
  var track = snap.queue[snap.index] || null
  var lyric = useAmbientTrackLyrics(track, prefs)
  var cover = track === null ? '' : trackCoverSrc(track)
  var [accent, setAccent] = useState(fallbackCoverAccent)
  useEffect(function () {
    var cancelled = false
    coverAccentFromUrl(cover).then(function (next) { if (!cancelled) setAccent(next) })
    return function () { cancelled = true }
  }, [cover])
  useNowPlayingLocalTheme(true, prefs.themeSource, track, cover, lyric.lines)
  if (track === null) return null
  var duration = effectivePlayerDuration(time.duration, track.durationSec, time.preview === true)
  var visuals = nowPlayingVisuals(snap, time, prefs, lyric.lines, lyric.offsetMs, cover, accent, duration)
  return h('div', {
    className: 'mp-ambient-stage mp-style-' + visuals.styleId + ' mp-bgmode-' + visuals.backdrop.mode,
    style: { '--mp-look-accent': mpLookAccent(prefs, accent) },
  },
    h(SilentBoundary, null, h(FoliaBackgroundHost, visuals.backdrop)),
    h('div', { className: 'mp-ambient-lyric-picture' },
      h(SilentBoundary, null, h(LyricStage, visuals.stage)),
    ),
  )
}

function AmbientLyricsFullscreen(props) {
  var ref = useRef(null)
  useLayoutEffect(function () {
    var node = ref.current
    try {
      node.showPopover()
    } catch (error) {
      props.onUnavailable()
      return undefined
    }
    return function () {
      if (node.matches(':popover-open')) node.hidePopover()
    }
  }, [props.onUnavailable])
  return h('div', {
    ref: ref,
    className: 'mp-ambient-fullscreen',
    'data-mp-ambient-fullscreen': '',
    popover: 'manual',
    'aria-hidden': 'true',
    inert: true,
  }, h(AmbientLyricsStage))
}

function AmbientLyricsHost() {
  var prefs = usePrefs()
  var enabled = prefs.idleLyricsEnabled === true || prefs.chatLyricsBackgroundEnabled === true
  var [view, setView] = useState({ mode: '', target: null })
  var runtime = useRef(null)
  var onUnavailable = useCallback(function () { runtime.current?.disableFullscreen() }, [])
  useEffect(function () {
    if (!enabled) return undefined
    var current = startAmbientLyrics(window, document, player, prefsStore, setView)
    runtime.current = current
    return function () { runtime.current = null; current.stop() }
  }, [enabled])

  if (!enabled) return null
  if (view.mode === 'fullscreen' && prefs.idleLyricsEnabled === true) {
    return h(AmbientLyricsFullscreen, { onUnavailable: onUnavailable })
  }
  if (view.mode === 'chat' && prefs.chatLyricsBackgroundEnabled === true) {
    return require('react-dom').createPortal(h(AmbientLyricsStage), view.target)
  }
  return null
}

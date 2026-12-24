/**
 * 输入框歌词条本体。
 */
function ComposerLyrics() {
  var prefs = usePrefs()
  var display = useLyricDisplay(usePlayerSnapshot(), null)
  var snap = display.snap
  var track = snap.queue[snap.index]
  if (!prefs.composerLyrics || !track || !track.path) return null
  return h(ComposerLyricStrip, {
    key: (display.external ? 'external:' : 'player:') + track.path,
    track: track, prefs: prefs, playing: snap.playing === true, external: display.external,
  })
}

// A new song gets a fresh row, offset and subscription even if its first lyric is identical.
function ComposerLyricStrip(props) {
  var prefs = props.prefs
  var track = props.track
  var trackPath = track.path
  var stripRef = useRef(null)
  var pair = useState([])
  var lines = pair[0]
  var setLines = pair[1]
  var offsetPair = useState(0)
  var lyricOffsetMs = offsetPair[0]
  var setLyricOffsetMs = offsetPair[1]
  // The parsed document the strip's lines came from: a change of the line filters re-runs
  // the display pass on it, exactly as the player page does.
  var docRef = useRef(null)
  var lyricRulesKey = mpLyricRulesKey()
  // The same source settings the player page reloads for: the strip follows the same lyric.
  var lyricSourceKey = (prefs.lyricLocalPriority === 'online' ? 'online' : 'local')
    + '\u0000' + String(prefs.lyricPreferredSource || '')
    + '\u0000' + (prefs.lyricKeepProviderWordTiming !== false ? 'keep-own' : 'all-sources')
    + '\u0000' + (Array.isArray(prefs.lyricFormatOrder) ? prefs.lyricFormatOrder.join(',') : '')
  var lastSourceKeyRef = useRef(null)
  var reloadPair = useState(0)
  var lyricReload = reloadPair[0]
  var setLyricReload = reloadPair[1]

  useEffect(
    function () {
      function onLyricsCleared() {
        setLyricReload(function (value) {
          return value + 1
        })
      }
      window.addEventListener('dsh-music:lyrics-cleared', onLyricsCleared)
      return function () {
        window.removeEventListener('dsh-music:lyrics-cleared', onLyricsCleared)
      }
    },
    [],
  )

  useEffect(
    function () {
      var cancelled = false
      // A changed source setting invalidates the shared load before reading it again.
      if (lastSourceKeyRef.current !== null && lastSourceKeyRef.current !== lyricSourceKey) {
        MPLyricLoader.invalidate(trackPath)
      }
      lastSourceKeyRef.current = lyricSourceKey
      var unsubscribe = MPLyricLoader.subscribe(trackPath, function (next) {
        if (cancelled || next.upgraded === undefined) return
        docRef.current = next.document === null
          ? null
          : { document: next.document, chorusRanges: next.chorusRanges }
        setLyricOffsetMs(Number(next.offsetMs) || 0)
        setLines(composerLyricRows(next))
      })
      async function load() {
        try {
          // One resolved lyric for every surface: the strip follows the same source the
          // stage and the player card show, including a matched or imported online lyric.
          var loaded = await MPLyricLoader.load(track)
          if (cancelled) return
          docRef.current = loaded.document === null
            ? null
            : { document: loaded.document, chorusRanges: loaded.chorusRanges }
          setLyricOffsetMs(Number(loaded.offsetMs) || 0)
          setLines(composerLyricRows(loaded))
        } catch (error) {
          if (!cancelled) setLines([])
        }
      }
      load()
      return function () {
        cancelled = true
        if (typeof unsubscribe === 'function') unsubscribe()
      }
    },
    [prefs.composerLyrics, trackPath, lyricSourceKey, lyricReload],
  )

  // A changed line filter re-bakes the strip from the same document (no new request).
  useEffect(
    function () {
      var saved = docRef.current
      if (saved === null || trackPath === '') return
      setLines(composerLyricRows(mpPrepareLyrics(saved.document, trackPath, saved.chorusRanges)))
    },
    [lyricRulesKey],
  )

  var composerCoverUrl = track !== null && typeof trackCoverSrc === 'function' ? String(trackCoverSrc(track) || '') : ''
  var lyricCoverAccent = useComposerLyricAccent(composerCoverUrl, prefs.composerLyricColor === 'follow')
  var lyricAccentColor = composerLyricAccent(prefs.composerLyricColor, lyricCoverAccent)
  var clock = useMemo(function () {
    return createComposerClock(props.external, lyricOffsetMs, prefs.lyricGlobalOffsetMs)
  }, [props.external, lyricOffsetMs, prefs.lyricGlobalOffsetMs])
  useLayoutEffect(function () {
    return clock.start(stripRef.current, props.playing)
  }, [clock, props.playing])
  return h(
    'div',
    { ref: stripRef, className: 'mp-composer-lyrics', style: lyricAccentColor === '' ? undefined : { '--mp-composer-accent': lyricAccentColor } },
    h('span', { className: 'mp-composer-lyric-icon' }, icon('note', 12)),
    h(ComposerEq, { clock: clock }),
    h(ComposerLyricText, {
      lines: lines,
      clock: clock,
      fallback: trackTitleOf(track),
      floatLongWords: prefs.composerFloatLongWords === true,
      showTranslation: prefs.composerTranslation !== false && prefs.showTranslation === true,
    }),
  )
}

/**
 * 输入框歌词条本体。
 */
function ComposerLyrics() {
  var prefs = usePrefs()
  var display = useLyricDisplay(usePlayerSnapshot(), usePlayerTime())
  var snap = display.snap
  var time = display.time
  var track = snap.queue[snap.index] || null
  var trackPath = track ? track.path : ''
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
      if (prefs.composerLyrics !== true || trackPath === '') {
        setLines([])
        setLyricOffsetMs(0)
        docRef.current = null
        return undefined
      }
      var cancelled = false
      // A changed source setting invalidates the shared load before reading it again.
      if (lastSourceKeyRef.current !== null && lastSourceKeyRef.current !== lyricSourceKey) {
        MPLyricLoader.invalidate(trackPath)
      }
      lastSourceKeyRef.current = lyricSourceKey
      var active = snap.queue[snap.index]
      if (!active) return undefined
      var unsubscribe = MPLyricLoader.subscribe(trackPath, function (next) {
        if (cancelled || next.upgraded === undefined) return
        docRef.current = next.document === null
          ? null
          : { document: next.document, chorusRanges: next.chorusRanges }
        setLyricOffsetMs(Number(next.offsetMs) || 0)
        setLines(composerLyricRows(next.lyrics))
      })
      async function load() {
        try {
          // One resolved lyric for every surface: the strip follows the same source the
          // stage and the player card show, including a matched or imported online lyric.
          var loaded = await MPLyricLoader.load(active)
          if (cancelled) return
          docRef.current = loaded.document === null
            ? null
            : { document: loaded.document, chorusRanges: loaded.chorusRanges }
          setLyricOffsetMs(Number(loaded.offsetMs) || 0)
          setLines(composerLyricRows(loaded.lyrics))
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
      setLines(composerLyricRows(mpPrepareLyrics(saved.document, trackPath, saved.chorusRanges).lyrics))
    },
    [lyricRulesKey],
  )

  var composerCoverUrl = track !== null && typeof trackCoverSrc === 'function' ? String(trackCoverSrc(track) || '') : ''
  var lyricCoverAccent = useComposerLyricAccent(composerCoverUrl, prefs.composerLyricColor === 'follow')
  var lyricAccentColor = composerLyricAccent(prefs.composerLyricColor, lyricCoverAccent)
  if (prefs.composerLyrics !== true || track === null) return null
  // Same clock as the player page: the lyric record's per-song offset plus the global one,
  // and the preview clip's start (Folia adds it in the one lyric clock every surface uses).
  var composerClipStartSec = (Number(time.clipStartMs) || 0) / 1000
  var clockSec = lyricClock(
    time.currentTime + composerClipStartSec,
    lyricOffsetMs,
    prefs.lyricGlobalOffsetMs,
  )
  var index = lyricActiveIndex(lines, clockSec)
  var line = index >= 0 ? lines[index] : null
  // 当前这一行的时钟：逐词填充由每行 words 自带的 startTime/endTime 决定，
  // 这里只把同一个时钟交给渲染层（与播放页同一套时间基准）。
  return h(
    'div',
    { className: 'mp-composer-lyrics', style: lyricAccentColor === '' ? undefined : { '--mp-composer-accent': lyricAccentColor } },
    h('span', { className: 'mp-composer-lyric-icon' }, icon('note', 12)),
    // 正在播放时在音符与歌词之间给一条实时频谱波形（暂停时落平）。
    h(ComposerEq, { playing: snap.playing === true }),
    h(ComposerLyricText, {
      line: line,
      index: index,
      clock: clockSec,
      fallback: trackTitleOf(track),
      showTranslation:
        prefs.composerTranslation !== false && prefs.showTranslation === true,
    }),
  )
}

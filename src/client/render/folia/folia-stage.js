/**
 * Folia 样式的舞台组件。
 */

function FoliaStyleStage(props) {
  var snapshot = usePlayerSnapshot()
  var clock = useMotionValue(0)
  // The player's per-song lyric offset. Folia's playback engine exposes ONE shared,
  // offset-applied lyric clock; without it the active line (offset-applied) and the
  // word sweep (raw audio time) disagree whenever the song has an offset.
  var offsetRef = useRef(0)
  offsetRef.current = (Number(props.offsetMs) || 0) / 1000
  var probeRef = useRef({ lines: [], active: -1, mode: '' })
  var power = useMotionValue(0)
  var bass = useMotionValue(0)
  var lowMid = useMotionValue(0)
  var mid = useMotionValue(0)
  var vocal = useMotionValue(0)
  var treble = useMotionValue(0)
  var spectrum = useMotionValue(new Uint8Array(0))
  var bandsRef = useRef(null)
  if (bandsRef.current === null) {
    bandsRef.current = {
      bass: bass,
      lowMid: lowMid,
      mid: mid,
      vocal: vocal,
      treble: treble,
      spectrum: spectrum,
    }
  }

  useEffect(function () {
    var stopped = false
    var frame = 0
    // The player owns the active deck. A DOM query returns the first `audio` element,
    // which after a crossfade can be the old deck whose src was just cleared (time 0).
    function readTime() {
      if (player && typeof player.getPlaybackTime === 'function') {
        var playback = player.getPlaybackTime()
        // Folia's visualizer runs on the element clock plus the preview clip's start.
        return (Number(playback && playback.currentTime) || 0) + (Number(playback && playback.clipStartMs) || 0) / 1000
      }
      var time = player.getTime()
      return (Number(time && time.currentTime) || 0) + (Number(time && time.clipStartMs) || 0) / 1000
    }
    var probeFrame = 0
    function tick() {
      if (stopped) return
      try {
        clock.set(readTime() - offsetRef.current)
        probeFrame += 1
        if (probeFrame % 120 === 0 && typeof postJson === 'function') {
          var probe = probeRef.current
          var activeLine = probe.active >= 0 ? probe.lines[probe.active] : null
          void postJson(API + 'debug/report', {
            kind: 'tick',
            mode: probe.mode,
            now: Math.round(clock.get() * 100) / 100,
            active: probe.active,
            activeWords: activeLine && Array.isArray(activeLine.words) ? activeLine.words.length : 0,
            activeText: activeLine ? String(activeLine.fullText || '').slice(0, 40) : '',
            activeStart: activeLine ? activeLine.startTime : null,
            activeEnd: activeLine ? activeLine.endTime : null,
          }).catch(function () {})
        }
        // Paused frames are not written (the last bands stand still); see folia-audio.js.
        var bands = foliaAudioBands(foliaAudioIsPlaying())
        if (bands !== null) {
          power.set(bands.power)
          bandsRef.current.bass.set(bands.bass)
          bandsRef.current.lowMid.set(bands.lowMid)
          bandsRef.current.mid.set(bands.mid)
          bandsRef.current.vocal.set(bands.vocal)
          bandsRef.current.treble.set(bands.treble)
          bandsRef.current.spectrum.set(bands.spectrum)
        }
      } catch (error) {}
      frame = window.requestAnimationFrame(tick)
    }
    frame = window.requestAnimationFrame(tick)
    return function () {
      stopped = true
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  var lines = useMemo(function () {
    return foliaStyleLines(props.lines, props.title, props.artist)
  }, [props.lines, props.title, props.artist])
  // Folia computes the active line from the same lyric clock as the word sweep. The
  // parent's active prop is refreshed by timeupdate (~4 Hz), so using it directly puts
  // the line and the words on two clocks. Resolve it here at frame rate instead.
  var linePair = useState(function () {
    return foliaLineForActive(lines, props.active)
  })
  var lineIndex = linePair[0]
  var setLineIndex = linePair[1]
  var linesRef = useRef(lines)
  linesRef.current = lines
  useEffect(function () {
    setLineIndex(foliaLineIndex(lines, clock.get()))
  }, [lines])
  useEffect(function () {
    if (clock === null || typeof clock.on !== 'function') return undefined
    return clock.on('change', function (latest) {
      var next = foliaLineIndex(linesRef.current, latest)
      setLineIndex(function (previous) {
        return next === previous ? previous : next
      })
    })
  }, [clock])
  useEffect(function () {
    try {
      if (typeof postJson !== 'function' || typeof API !== 'string') return
      var wordLines = lines.filter(function (line) {
        return line && Array.isArray(line.words) && line.words.length > 0
      }).length
      void postJson(API + 'debug/report', {
        kind: 'stage',
        mode: String(props.mode || ''),
        lines: lines.length,
        wordLevel: wordLines,
        hasAudio: typeof player !== 'undefined' && player !== null && typeof player.getActiveAudio === 'function'
          ? player.getActiveAudio() !== null
          : (typeof document !== 'undefined' && document.querySelector('audio.mp-audio-host') !== null),
        primaryColor: theme && theme.primaryColor ? String(theme.primaryColor) : '',
        accentColor: theme && theme.accentColor ? String(theme.accentColor) : '',
        secondaryColor: theme && theme.secondaryColor ? String(theme.secondaryColor) : '',
        wordColors: theme && Array.isArray(theme.wordColors) ? theme.wordColors.length : 0,
        first: lines[0]
          ? {
              start: lines[0].startTime,
              end: lines[0].endTime,
              words: (lines[0].words || []).length,
              hints: Boolean(lines[0].renderHints),
              text: String(lines[0].fullText || '').slice(0, 40),
            }
          : null,
      }).catch(function () {})
    } catch (error) {}
  }, [props.mode, lines])
  probeRef.current.lines = lines
  probeRef.current.mode = String(props.mode || '')
  var themeState = useFoliaCoverThemeState(props.coverUrl, props.seed, props.accent)
  var theme = themeState.theme
  var prefs = props.prefs || {}
  // Folia styles read the render override through their own settings hook. The plugin's
  // stage is the one place that knows the selected style, so expose its override there.
  try {
    var styleTuning = prefs[String(props.mode) + 'Tuning'] || {}
    var styleRender = styleTuning.render || null
    if (props.mode === 'machi' && styleTuning.quality) {
      styleRender = { scale: styleTuning.quality.renderScale || 'global', antialias: styleTuning.quality.antialias || 'global' }
    }
    if (typeof window !== 'undefined') window.__mpStyleRenderQuality = styleRender
  } catch (error) {}
  var intensity = prefs.lyricIntensity === 'calm' || prefs.lyricIntensity === 'chaotic'
    ? prefs.lyricIntensity
    : 'normal'
  // 稳定的主题引用：样式里以 theme 为依赖的材质/纹理不该每帧重建。
  var styledTheme = React.useMemo(
    function () { return Object.assign({}, theme, { animationIntensity: intensity }) },
    [theme, intensity],
  )
  // Folia 的 subtitleFontScale：译文字号倍率（0.85–1.4）。主歌词字号完全由各样式自己的 tuning 决定。
  var subtitleFontScale = Number(prefs.subtitleFontScale)
  if (!isFinite(subtitleFontScale)) subtitleFontScale = 1
  subtitleFontScale = Math.min(1.4, Math.max(0.85, subtitleFontScale))
  var showTranslation = prefs.showTranslation !== false
  // Folia's subtitle overlay draws a soft theme-coloured halo behind the bottom line. It is
  // a setting there too (`subtitleOverlayBackground`), on by default; ours mirrors it.
  var subtitleOverlayBackground = prefs.subtitleOverlayBackground !== false

  var currentLineIndex = lineIndex
  probeRef.current.active = currentLineIndex

  var seed = typeof props.seed === 'string' && props.seed !== '' ? props.seed : 'folia'
  var entry = foliaStyleEntry(props.mode)
  if (entry === null || typeof entry.render !== 'function') {
    return foliaPlainFallback(props)
  }

  // Folia entries take their tuning two ways: the older ones read a named prop
  // (classicTuning, ...), the newer ones call tuning.read(props.visualizerTunings), which
  // looks the tuning up by mode id. Build one object and feed both, so a style never silently
  // falls back to its defaults.
  var tunings = {
    classic: foliaTuning(FOLIA_STYLES.DEFAULT_CLASSIC_TUNING, prefs.classicTuning),
    tilt: foliaTuning(FOLIA_STYLES.DEFAULT_TILT_TUNING, prefs.tiltTuning),
    partita: foliaTuning(FOLIA_STYLES.DEFAULT_PARTITA_TUNING, prefs.partitaTuning),
    fume: foliaTuning(FOLIA_STYLES.DEFAULT_FUME_TUNING, prefs.fumeTuning),
    cadenza: foliaTuning(FOLIA_STYLES.DEFAULT_CADENZA_TUNING, prefs.cadenzaTuning),
    sonnet: foliaTuning(FOLIA_STYLES.DEFAULT_SONNET_TUNING, prefs.sonnetTuning),
    monet: foliaTuning(FOLIA_STYLES.DEFAULT_MONET_TUNING, prefs.monetTuning),
    machi: foliaTuning(FOLIA_STYLES.DEFAULT_MACHI_TUNING, prefs.machiTuning),
    lumiere: foliaTuning(FOLIA_STYLES.DEFAULT_LUMIERE_TUNING, prefs.lumiereTuning),
    diorama: foliaTuning(FOLIA_STYLES.DEFAULT_DIORAMA_TUNING, prefs.dioramaTuning),
    nebbia: foliaTuning(FOLIA_STYLES.DEFAULT_NEBBIA_TUNING, prefs.nebbiaTuning),
    tempera: foliaTuning(FOLIA_STYLES.DEFAULT_TEMPERA_TUNING, prefs.temperaTuning, { colorMode: prefs.temperaTuning && prefs.temperaTuning.temperaColorMode }),
    hanabi: foliaTuning(FOLIA_STYLES.DEFAULT_HANABI_TUNING, prefs.hanabiTuning, { colorMode: prefs.hanabiTuning && prefs.hanabiTuning.hanabiColorMode }),
    claddagh: foliaTuning(FOLIA_STYLES.DEFAULT_CLADDAGH_TUNING, prefs.claddaghTuning, { translationScale: prefs.claddaghTuning && prefs.claddaghTuning.translationFontScale }),
    metaphor: foliaTuning(FOLIA_STYLES.DEFAULT_METAPHOR_TUNING, prefs.metaphorTuning),
  cappella: foliaTuning(FOLIA_STYLES.DEFAULT_CAPPELLA_TUNING, prefs.cappellaTuning),
  }
  var shared = {
    currentTime: clock,
    currentLineIndex: currentLineIndex,
    lines: lines,
    theme: styledTheme,
    subtitleTheme: styledTheme,
    audioPower: power,
    audioBands: bandsRef.current,
    showText: true,
    visualizerTunings: tunings,
    classicTuning: tunings.classic,
    tiltTuning: tunings.tilt,
    partitaTuning: tunings.partita,
    fumeTuning: tunings.fume,
    cadenzaTuning: tunings.cadenza,
    sonnetTuning: tunings.sonnet,
    monetTuning: tunings.monet,
    monetPortraitImage: prefs.monetPortraitImage || null,
    machiTuning: tunings.machi,
    lumiereTuning: tunings.lumiere,
    dioramaTuning: tunings.diorama,
    nebbiaTuning: tunings.nebbia,
    temperaTuning: tunings.tempera,
    temperaLayerImageAssets: Array.isArray(prefs.temperaLayerImageAssets) ? prefs.temperaLayerImageAssets : [],
    hanabiTuning: tunings.hanabi,
    claddaghTuning: tunings.claddagh,
    metaphorTuning: tunings.metaphor,
    cappellaTuning: tunings.cappella,
    cappellaCustomEmojiImages: Array.isArray(prefs.cappellaCustomEmojiImages) ? prefs.cappellaCustomEmojiImages : [],
    cappellaCustomAvatarImages: Array.isArray(prefs.cappellaCustomAvatarImages) ? prefs.cappellaCustomAvatarImages : [],
    // Monet ignores hideTranslationSubtitle and only reads the content mode (resolveSubtitleContentMode
    // returns the given mode as-is), so the mode itself has to carry the translation switch.
    subtitleContentMode: showTranslation ? 'translation' : 'none',
    showSubtitleTranslation: showTranslation,
    // Folia scales translation (and the upcoming line) with this, independently of the lyric size.
    subtitleFontScale: subtitleFontScale,
    subtitleOverlayBackground: subtitleOverlayBackground,
    hideTranslationSubtitle: !showTranslation,
    isPlayerChromeHidden: false,
    isPreviewMode: false,
    paused: snapshot.playing !== true,
    staticMode: false,
    seed: seed,
    coverUrl: foliaAbsoluteUrl(typeof props.coverUrl === 'string' ? props.coverUrl : ''),
    duration: Number(props.duration) || 0,
    songTitle: props.title || '',
    songArtist: props.artist || '',
    songAlbum: props.album || '',
    isDaylight: false,
    // A lyric line's timestamp is song time; the stage clock (and the element inside a
    // preview clip) run on the clip's own timeline, so subtract the clip start and add the
    // offset, or the seek stops on the neighbouring line.
    onLyricLineSeek: function (seconds) {
      var snapshot = player && typeof player.getTime === 'function' ? player.getTime() : null
      var clipStartSec = (Number(snapshot && snapshot.clipStartMs) || 0) / 1000
      player.seek((Number(seconds) || 0) - clipStartSec + offsetRef.current)
    },
  }

  // 取色还没回来：这一帧先不挂真实样式。否则会先按 Folia 的保底主题（近白）画一遍、
  // 取到颜色再换一次——莫奈的立绘框发白、行间遮罩错位、切歌整块重绘都是这一次切换。
  // 取色失败时 pending 会转 false，退回保底主题照常渲染。
  if (themeState.pending === true) return foliaPlainFallback(props)
  return h(React.Suspense, { fallback: null }, h(React.Fragment, { key: seed }, entry.render(shared)))
}


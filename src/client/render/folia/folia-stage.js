function mpStageBeatEffects(mode, prefs, all) {
  // 背景分包可能先到，原版注册表只接受已注册的具体样式。
  if (!FOLIA_BG || !FOLIA_BG.liveBeatEffects || !foliaStyleEntry(mode)) return []
  return FOLIA_BG.liveBeatEffects(Object.assign({}, prefs, {
    visualizerMode: mode,
    visualizerBackgroundMode: mpLookId(MP_BG_MODES, prefs.bgMode),
    pageTransparent: prefs.bgMode === 'none',
    smartBeat: { mode: 'on', effects: all ? {} : prefs.lyricBeatEffects || {} },
  })).filter(function (effect) { return effect.source === 'beats' })
}

// 对应 Folia useVisualizerSongHandoff。DSH 在淡入开始时已交换两个音轨，
// 保留上一首已经显示的画面，给新歌独立的时间、行号、封面和主题。
function foliaSongHandoff(previous, frame, incoming, progress) {
  if (!previous || !frame || previous.path !== frame.path || previous.shared.seed === incoming.seed) return null
  return {
    progress: progress, seed: incoming.seed, songTitle: incoming.songTitle, songArtist: incoming.songArtist,
    songAlbum: incoming.songAlbum, coverUrl: incoming.coverUrl, theme: incoming.theme,
    subtitleTheme: incoming.subtitleTheme, lines: incoming.lines === previous.shared.lines ? [] : incoming.lines,
    currentTime: incoming.currentTime, currentLineIndex: incoming.currentLineIndex,
  }
}

function useFoliaSongHandoff(enabled, props, shared) {
  var previous = useRef(null)
  var progress = useMotionValue(0)
  var outgoing = useMotionValue(0)
  var [line, setLine] = useState(null)
  var frame = enabled && typeof player !== 'undefined' && player.getVisualizerHandoff ? player.getVisualizerHandoff() : null
  var handoff = foliaSongHandoff(previous.current, frame, shared, progress)
  var active = !!handoff
  useLayoutEffect(function () {
    if (!active) {
      previous.current = enabled ? { shared: shared, path: props.trackPath, offset: (Number(props.offsetMs) || 0) / 1000 } : null
    }
  })
  useLayoutEffect(function () {
    if (!active) return
    var held = previous.current
    var handle
    function update() {
      var sample = player.getVisualizerHandoff()
      if (!sample || held.path !== sample.path) {
        progress.set(1)
        setLine(null)
        return
      }
      progress.set(sample.progress)
      outgoing.set(sample.currentTime - held.offset)
      setLine(foliaLineIndex(held.shared.lines, outgoing.get()))
      handle = mpRequestVisualFrame(update)
    }
    update()
    return function () { if (handle) mpCancelVisualFrame(handle) }
  }, [active, props.seed])
  if (!active) return shared
  return Object.assign({}, previous.current.shared, {
    songHandoff: handoff, currentTime: outgoing, currentLineIndex: line ?? previous.current.shared.currentLineIndex,
    isPlayerChromeHidden: shared.isPlayerChromeHidden, paused: shared.paused,
  })
}

function saveFoliaTuning(mode, patch) {
  var key = mode + 'Tuning'
  var current = prefsStore.get()[key] || {}
  // 莫奈回传的是已经乘了全局字号的整个 tuning，拖动封面只持久化位移。
  var changes = mode === 'monet' ? { portraitOffsetX: patch.portraitOffsetX } : patch
  setPrefs({ [key]: Object.assign({}, current, changes) })
}

/**
 * Folia 样式的舞台组件。
 */

function FoliaStyleStage(props) {
  var snapshot = usePlayerSnapshot()
  useLayoutEffect(function () {
    return mpUseStageFrameRate(props.chat === true)
  }, [props.chat, props.prefs && props.prefs.chatLyricsFrameRate, props.prefs && props.prefs.visualizerFrameRate])
  var clock = useMotionValue(Number(props.now) || 0)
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
  var beatRef = useRef(null)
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
    // 对齐 Folia 的 backgroundLyricHold。停止视觉时钟和频段采样，恢复时 tick 直读播放位置。
    if (props.studioOpen) return
    var stopped = false
    var frame = 0
    // The player owns the active deck. A DOM query returns the first `audio` element,
    // which after a crossfade can be the old deck whose src was just cleared (time 0).
    function readTime() {
      if (props.external) return mpExternalSeconds()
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
        var position = readTime()
        clock.set(position - offsetRef.current)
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
        var nativeAudio = !props.external && typeof mpHifiActive === 'function' && mpHifiActive()
        var bands = nativeAudio ? null : foliaAudioBands(foliaAudioIsPlaying())
        if (beatRef.current) {
          if (nativeAudio) beatRef.current.tick({ currentTime: position, paused: !mpHifiPlayingNow() }, null, null)
          else beatRef.current.tick(foliaActiveAudioElement(), player.getVisualizerAudioContext(), bands)
        }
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
      frame = mpRequestVisualFrame(tick)
    }
    tick()
    return function () {
      stopped = true
      if (frame) mpCancelVisualFrame(frame)
    }
  }, [props.external, props.seed, props.studioOpen])

  var lines = useMemo(function () {
    return foliaStyleLines(props.lines, props.title, props.artist)
  }, [props.lines, props.title, props.artist])
  // Folia computes the active line from the same lyric clock as the word sweep. The
  // parent's active prop is refreshed by timeupdate (~4 Hz), so using it directly puts
  // the line and the words on two clocks. Resolve it here at frame rate instead.
  var linePair = useState(function () {
    return foliaLineIndex(lines, clock.get())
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
  var theme = useFoliaCoverTheme(props.coverUrl, props.trackPath || props.seed, props.accent, props.prefs || {})
  // 诊断：样式看起来不对时，一次量出它依赖的运行环境——主题是不是封面来的、封面能不能加载、
  // Tailwind 工具类在这个子树里是否真的生效、字体是否就绪、舞台尺寸。每首歌每个样式记一行。
  var envProbeRef = useRef('')
  useEffect(function () {
    var key = String(props.mode || '') + '|' + String(props.seed || '')
    if (envProbeRef.current === key) return undefined
    envProbeRef.current = key
    var postEnv = function (payload) {
      if (typeof postJson !== 'function' || typeof API !== 'string') return
      void postJson(API + 'debug/report', payload).catch(function () {})
    }
    var timer = setTimeout(function () {
      try {
        var stageBox = document.querySelector('.mp-folia-visualizer')
        var rect = stageBox === null ? null : stageBox.getBoundingClientRect()
        var cover = foliaAbsoluteUrl(String(props.coverUrl || ''))
        var env = {
          kind: 'stage-env',
          mode: String(props.mode || ''),
          chunkReady: FOLIA_STYLES !== null,
          themeSource: cover !== '' && MP_FOLIA_THEME_CACHE[cover] ? 'cover' : 'fallback',
          primaryColor: String((theme && theme.primaryColor) || ''),
          accentColor: String((theme && theme.accentColor) || ''),
          cover: cover.slice(0, 160),
          stage: rect === null ? null : {
            w: Math.round(rect.width),
            h: Math.round(rect.height),
            dpr: Math.round((window.devicePixelRatio || 1) * 100) / 100,
          },
          fonts: typeof document.fonts !== 'undefined' && typeof document.fonts.check === 'function'
            ? { serif: document.fonts.check('16px "Folia Noto Serif SC"') }
            : null,
          utility: null,
          coverLoad: null,
        }
        // Tailwind 工具类在这个子树里生效吗：插一个 p-4 的探针，读真实 padding。
        if (stageBox !== null) {
          var probe = document.createElement('div')
          probe.className = 'p-4'
          probe.style.position = 'absolute'
          probe.style.visibility = 'hidden'
          probe.style.pointerEvents = 'none'
          stageBox.appendChild(probe)
          env.utility = Math.round(Number(String(getComputedStyle(probe).paddingTop).replace('px', '')) || 0)
          probe.remove()
        }
        if (cover === '') {
          postEnv(env)
          return
        }
        var image = new Image()
        image.onload = function () {
          env.coverLoad = { ok: true, w: image.naturalWidth, h: image.naturalHeight }
          postEnv(env)
        }
        image.onerror = function () {
          env.coverLoad = { ok: false }
          postEnv(env)
        }
        image.src = cover
      } catch (error) {
        /* 诊断失败不影响渲染 */
      }
    }, 700)
    return function () { clearTimeout(timer) }
  }, [props.mode, props.seed])
  var prefs = props.prefs || {}
  // Folia styles read the render override through their own settings hook. The plugin's
  // stage is the one place that knows the selected style, so expose its override there.
  try {
    var styleTuning = prefs[String(props.mode) + 'Tuning'] || {}
    var styleRender = MP_QUALITY_STYLES.includes(props.mode) ? mpStyleQuality(prefs, props.mode) : styleTuning.render || null
    if (props.mode === 'machi' && styleTuning.quality) {
      styleRender = { scale: styleTuning.quality.renderScale || 'global', antialias: styleTuning.quality.antialias || 'global' }
    }
    if (typeof window !== 'undefined') window.__mpStyleRenderQuality = styleRender
  } catch (error) {}
  var intensity = prefs.lyricIntensity === 'calm' || prefs.lyricIntensity === 'chaotic'
    ? prefs.lyricIntensity
    : 'normal'
  var styledTheme = Object.assign({}, theme, { animationIntensity: intensity,
    fontStyle: prefs.lyricFontStyle || 'sans', fontFamilyStack: prefs.lyricFontFallbackFamilies,
    fontFamily: prefs.lyricFontFamily || undefined, fontWeight: prefs.lyricFontWeight || undefined,
    lyricsIcons: ['Music', 'Heart', 'Sparkles', 'Star'].includes(prefs.lyricThemeIcon)
      ? [prefs.lyricThemeIcon] : theme.lyricsIcons && theme.lyricsIcons.length ? theme.lyricsIcons : ['Music'],
  })
  if (FOLIA_BG && FOLIA_BG.applyAiThemeDecorationPreference) {
    styledTheme = FOLIA_BG.applyAiThemeDecorationPreference(styledTheme, prefs.lyricWordColors !== false, prefs.lyricIcons !== false)
  }
  // Folia 的 subtitleFontScale：译文字号倍率（0.85–1.4）。主歌词倍率独立传给各样式。
  var subtitleFontScale = Number(prefs.subtitleFontScale)
  if (!isFinite(subtitleFontScale)) subtitleFontScale = 1
  subtitleFontScale = Math.min(1.4, Math.max(0.85, subtitleFontScale))
  var showTranslation = prefs.showTranslation !== false
  var subtitleMode = prefs.subtitleContentMode || 'translation'
  var layoutTools = FOLIA_BG && FOLIA_BG.subtitleLayout
  var layout = layoutTools && (layoutTools.parseSubtitleOverlayLayout(prefs.subtitleOverlayLayout)
    || layoutTools.subtitleOverlayLayoutFromContentMode(subtitleMode))
  if (props.mode === 'tune' && layoutTools && prefs.subtitleOverlayLayout === 'auto') {
    layout = layoutTools.withSubtitleOverlayUpcomingPreview(subtitleMode === 'both' ? 'romanization+translation' : subtitleMode, false)
  }
  // Folia's subtitle overlay draws a soft theme-coloured halo behind the bottom line. It is
  // a setting there too (`subtitleOverlayBackground`), on by default; ours mirrors it.
  var subtitleOverlayBackground = prefs.subtitleOverlayBackground !== false

  var currentLineIndex = lineIndex
  probeRef.current.active = currentLineIndex

  var seed = typeof props.seed === 'string' && props.seed !== '' ? props.seed : 'folia'
  var pendolo = props.mode === 'pendolo'
  var styles = FOLIA_STYLES || {}
  var entry = pendolo ? foliaPendoloEntry() : foliaStyleEntry(props.mode)
  if (entry === null || typeof entry.render !== 'function') {
    return foliaPlainFallback(props)
  }

  // Folia entries take their tuning two ways: the older ones read a named prop
  // (classicTuning, ...), the newer ones call tuning.read(props.visualizerTunings), which
  // looks the tuning up by mode id. Build one object and feed both, so a style never silently
  // falls back to its defaults.
  var tunings = {
    pendolo: foliaTuning(FOLIA_PENDOLO && FOLIA_PENDOLO.DEFAULT_PENDOLO_TUNING, prefs.pendoloTuning),
    miro: foliaTuning(styles.DEFAULT_MIRO_TUNING, prefs.miroTuning),
    tune: foliaTuning(styles.DEFAULT_TUNE_TUNING, prefs.tuneTuning),
    classic: foliaTuning(styles.DEFAULT_CLASSIC_TUNING, prefs.classicTuning),
    tilt: foliaTuning(styles.DEFAULT_TILT_TUNING, prefs.tiltTuning),
    partita: foliaTuning(styles.DEFAULT_PARTITA_TUNING, prefs.partitaTuning),
    fume: foliaTuning(styles.DEFAULT_FUME_TUNING, prefs.fumeTuning),
    cadenza: foliaTuning(styles.DEFAULT_CADENZA_TUNING, prefs.cadenzaTuning),
    sonnet: foliaTuning(styles.DEFAULT_SONNET_TUNING, prefs.sonnetTuning),
    monet: foliaTuning(styles.DEFAULT_MONET_TUNING, prefs.monetTuning),
    machi: foliaTuning(styles.DEFAULT_MACHI_TUNING, prefs.machiTuning),
    lumiere: foliaTuning(styles.DEFAULT_LUMIERE_TUNING, prefs.lumiereTuning),
    diorama: foliaTuning(styles.DEFAULT_DIORAMA_TUNING, prefs.dioramaTuning),
    nebbia: foliaTuning(styles.DEFAULT_NEBBIA_TUNING, prefs.nebbiaTuning),
    tempera: foliaTuning(styles.DEFAULT_TEMPERA_TUNING, prefs.temperaTuning, { colorMode: prefs.temperaTuning && prefs.temperaTuning.temperaColorMode }),
    hanabi: foliaTuning(styles.DEFAULT_HANABI_TUNING, prefs.hanabiTuning, { colorMode: prefs.hanabiTuning && prefs.hanabiTuning.hanabiColorMode }),
    claddagh: foliaTuning(styles.DEFAULT_CLADDAGH_TUNING, prefs.claddaghTuning, { translationScale: prefs.claddaghTuning && prefs.claddaghTuning.translationFontScale }),
    metaphor: foliaTuning(styles.DEFAULT_METAPHOR_TUNING, prefs.metaphorTuning),
    cappella: foliaTuning(styles.DEFAULT_CAPPELLA_TUNING, prefs.cappellaTuning),
  }
  // Pass resolved values to the ported hooks that use a fixed fallback, too.
  if (tunings[props.mode] && MP_QUALITY_STYLES.includes(props.mode)) {
    tunings[props.mode] = Object.assign({}, tunings[props.mode], { render: styleRender })
  }
  var background = useMemo(function () {
    if (!FOLIA_BG) return undefined
    return foliaBackgroundConfig(mpLookId(MP_BG_MODES, prefs.bgMode), prefs.bgUrl, false, prefs.latentDisplayMode, prefs.latentColorSource, prefs)
  }, [prefs.bgMode, prefs.bgUrl, prefs.bgUrls, prefs.bgUrlSelectedId, prefs.latentDisplayMode, prefs.latentColorSource,
    prefs.commonBackgroundTuning, prefs.monetBackgroundImage, prefs.monetBackgroundTuning, prefs.nomandBackgroundTuning,
    prefs.latentBackgroundTuning, prefs.soraBackgroundTuning])
  // 让原版注册表按当前场景和调校筛选效果。外部歌词没有本机音频时钟。
  useLayoutEffect(function () {
    if (!prefs.lyricBeatEnabled || props.external || !props.trackPath || !styles.createStageBeatClock || !FOLIA_BG) return
    var effects = mpStageBeatEffects(props.mode, prefs, false)
    if (!effects.length) return
    var strength = Math.max(0.25, Math.min(2, Number(prefs.lyricBeatStrength) || 1))
    var driver = styles.createStageBeatClock(props.trackPath, !!props.ambient,
      effects.map(function (effect) { return effect.id }), strength,
      function () {
        var time = player.getPlaybackTime()
        if (time.preview || time.clipStartMs) return null
        var snap = player.getSnapshot()
        var track = snap.queue[snap.index]
        if (!track || track.path !== props.trackPath || track.kind === 'podcast') return null
        return profileFor(props.trackPath, track)
      }, prefs.lyricBeatEffects, prefs.lyricBeatCachedOnly === true)
    beatRef.current = driver
    return function () {
      beatRef.current = null
      driver.stop()
    }
  }, [props.mode, props.trackPath, props.external, props.ambient, prefs.lyricBeatEnabled, prefs.lyricBeatCachedOnly,
    prefs.lyricBeatStrength, prefs.lyricBeatEffects, prefs[props.mode + 'Tuning'], background])
  var separateBackground = entry.background !== false && (!entry.showsBackground || entry.showsBackground(tunings))
  useLayoutEffect(function () {
    if (props.setBackgroundReady && (!separateBackground || !background || background.transparent)) props.setBackgroundReady(true)
  }, [props.setBackgroundReady, separateBackground, background])
  var changeTuning = useCallback(function (patch) { saveFoliaTuning(props.mode, patch) }, [props.mode])
  var shared = {
    onVisualizerTuningChange: props.ambient ? undefined : changeTuning,
    onMonetTuningChange: props.mode === 'monet' && !props.ambient ? changeTuning : undefined,
    background: background,
    setFrameReady: props.setFrameReady,
    isPanelOpen: !!props.panelOpen,
    visualizerOpacity: Number.isFinite(prefs.visualizerOpacity) ? prefs.visualizerOpacity : 1,
    backgroundStaticMode: props.studioOpen === true || !!(props.ambient && background && background.mode === 'latent' && background.latent.tuning.dynamicOnlyInPlayer),
    currentTime: clock,
    currentLineIndex: currentLineIndex,
    lines: lines,
    theme: styledTheme,
    subtitleTheme: prefs.subtitleFontInheritsLyrics === false ? Object.assign({}, styledTheme, {
      fontStyle: prefs.subtitleFontStyle, fontFamily: prefs.subtitleFontFamily || undefined,
      fontFamilyStack: prefs.subtitleFontFallbackFamilies, fontWeight: prefs.subtitleFontWeight || undefined,
    }) : styledTheme,
    audioPower: power,
    audioBands: bandsRef.current,
    showText: true,
    visualizerTunings: tunings,
    pendoloTuning: tunings.pendolo,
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
    lyricsFontScale: Number(prefs.lyricsFontScale) || 1,
    subtitleContentMode: showTranslation ? subtitleMode : 'none',
    subtitleOverlayOpacity: Number(prefs.subtitleOverlayOpacity) || 0.6,
    subtitleUpcomingLyricsBlur: prefs.subtitleUpcomingLyricsBlur !== false,
    showHarmonySubtitle: prefs.showHarmonySubtitle !== false,
    harmonySubtitleBackground: prefs.harmonySubtitleBackground !== false,
    showSubtitleTranslation: showTranslation,
    // Folia scales translation (and the upcoming line) with this, independently of the lyric size.
    subtitleFontScale: subtitleFontScale,
    subtitleOverlayBackground: subtitleOverlayBackground,
    hideTranslationSubtitle: prefs.hideTranslationSubtitle === true || !showTranslation,
    // 调谐的横幅已有下一句。底部只放译文，避免在小窗口重复预告并遮住角色。
    subtitleOverlayLayout: layout || undefined,
    isPlayerChromeHidden: props.chromeVisible !== true,
    isPreviewMode: false,
    paused: props.external ? props.externalPaused : props.studioOpen === true || snapshot.playing !== true,
    staticMode: false,
    seed: seed,
    coverUrl: foliaAbsoluteUrl(typeof props.coverUrl === 'string' ? props.coverUrl : ''),
    duration: Number(props.duration) || 0,
    songTitle: props.title || '',
    songArtist: props.artist || '',
    songAlbum: props.album || '',
    isDaylight: prefs.lyricColorMode === 'light',
    // A lyric line's timestamp is song time; the stage clock (and the element inside a
    // preview clip) run on the clip's own timeline, so subtract the clip start and add the
    // offset, or the seek stops on the neighbouring line.
    onLyricLineSeek: function (seconds) {
      if (props.external) return
      var snapshot = player && typeof player.getTime === 'function' ? player.getTime() : null
      var clipStartSec = (Number(snapshot && snapshot.clipStartMs) || 0) / 1000
      player.seek((Number(seconds) || 0) - clipStartSec + offsetRef.current)
    },
  }

  shared = useFoliaSongHandoff(entry.followsSongHandoff === true && !props.ambient && !props.external, props, shared)
  if (!FOLIA_BG || !FOLIA_BG.VisualizerRenderer) return entry.render(shared)
  // Folia 一次绘制样式、背景和和声层。跨曲保留舞台，交接与退出由样式本身决定。
  var content = h(FOLIA_BG.VisualizerRenderer, Object.assign({}, shared, {
    mode: props.mode, animateStyleSwitch: !props.ambient,
  }))
  return h('div', { className: 'mp-folia-visualizer', style: { position: 'absolute', inset: 0, backgroundColor: background && !background.transparent ? styledTheme.backgroundColor : undefined } },
    h(FOLIA_BG.OpeningContext.Provider, { value: props.setBackgroundReady }, styles.SubtitleDockContext
      ? h(styles.SubtitleDockContext.Provider, { value: props.panelOpen === true }, content)
      : content))
}

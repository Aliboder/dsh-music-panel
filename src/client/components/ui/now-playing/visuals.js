/**
 * 打开就准备画面，首帧就绪后滑入。慢分包或封面不能一直挡住播放控件。
 * 退出对齐 Folia useLibraryOcclusionSettled：完全遮住后才卸载，反向打开立即复用。
 */
function useNowPlayingPresentation(open, pageHidden, panelRef, needsBackground) {
  var [shown, setShown] = useState(false)
  var [backgroundReady, setBackgroundReady] = useState(false)
  var [styleReady, setStyleReady] = useState(false)
  var mounted = !pageHidden && (open || shown)
  useLayoutEffect(function () {
    if (!mounted) {
      setShown(false)
      setBackgroundReady(false)
      setStyleReady(false)
    } else if (open && styleReady && (!needsBackground || backgroundReady)) {
      setShown(true)
    }
  }, [mounted, open, styleReady, needsBackground, backgroundReady])
  useEffect(function () {
    if (!mounted || !open || shown) return
    var timer = setTimeout(function () { setShown(true) }, 120)
    return function () { clearTimeout(timer) }
  }, [mounted, open, shown])

  useLayoutEffect(function () {
    if (open || !mounted) return
    var panel = panelRef.current
    if (panel && typeof panel.getAnimations === 'function') {
      var slide = panel.getAnimations().find(function (animation) {
        return animation.transitionProperty === 'transform'
      })
      if (!slide) {
        setShown(false)
        return
      }
      var active = true
      function finish() { if (active) setShown(false) }
      slide.finished.then(finish, finish)
      return function () { active = false }
    }
    // 无法读取 CSS 过渡的宿主沿用 Folia 的时长加余量。
    var timer = setTimeout(function () { setShown(false) }, 320 + 50)
    return function () { clearTimeout(timer) }
  }, [open, mounted, panelRef])
  return {
    mounted: mounted,
    visible: open && shown,
    backgroundReady: backgroundReady,
    setBackgroundReady: setBackgroundReady,
    setStyleReady: setStyleReady,
  }
}

/**
 * 播放页与 DSH 外层（聊天背景、待机全屏）共用的舞台输入。
 *
 * 样式、背景、时钟与舞台参数只在这里算一次：两处画的是同一份歌词、同一个主题、
 * 同一条播放时钟，任何一处改动都不会让两边不一致。
 */
function nowPlayingVisuals(snap, time, prefs, lyrics, offsetMs, cover, accent, duration) {
  var track = snap.queue[snap.index] || null
  var seed = track === null ? '' : String((track.onlineProvider ? track.onlineId : track.id) || track.path || '')
  var styleId = mpResolveLyricStyle(prefs.lyricStyle, {
    seed: seed,
    time: Number(time.currentTime) || 0,
    duration: duration,
    pool: mpStyleRandomPool(prefs.lyricStyleRandomPool),
  })
  var lyricGlobalOffsetMs = Math.max(-2000, Math.min(2000, Number(prefs.lyricGlobalOffsetMs) || 0))
  // Folia adds the preview clip's start to the element clock, so a clip cut from the middle
  // of a song still highlights the right line.
  var clipStartSec = (Number(time.clipStartMs) || 0) / 1000
  var now = lyricClock(time.currentTime + clipStartSec, offsetMs, lyricGlobalOffsetMs)
  return {
    styleId: styleId,
    backdrop: {
      // 调谐的 Pixi 画布自带完整场景，无需在背后再画一层动态背景。
      hidden: styleId === 'tune',
      mode: mpLookId(MP_BG_MODES, prefs.bgMode),
      cover: cover,
      accent: accent,
      seed: seed,
      url: typeof prefs.bgUrl === 'string' ? prefs.bgUrl : '',
      latentDisplayMode: prefs.latentDisplayMode,
      latentColorSource: prefs.latentColorSource,
    },
    stage: {
      lines: lyrics,
      // The stage builds its own clock from the player's position; hand it the combined
      // correction so the word sweep and the active line both honour the global offset.
      offsetMs: offsetMs + lyricGlobalOffsetMs,
      active: lyricActiveIndex(lyrics, now),
      now: now,
      prefs: prefs,
      stylePref: styleId,
      seed: seed,
      accent: mpAccentCss(accent),
      coverUrl: cover,
      title: track ? trackTitleOf(track) : '',
      artist: track ? trackArtistOf(track) : '',
      album: track && track.album ? track.album : '',
      duration: Number(snap.duration) || (track && Number(track.durationSec)) || 0,
    },
  }
}



/**
 * 本地主题（封面取色 + 歌词情绪）只生成一次：播放页的「生成」按钮会强制换一次，
 * 这里只是把缓存填上，DSH 外层因此不需要再懂主题生成。
 */
function useNowPlayingLocalTheme(open, themeSource, track, cover, lyrics) {
  var trackPath = track ? track.path : ''
  useEffect(function () {
    if (open !== true || themeSource !== 'cover' || trackPath === '' || typeof mpEnsureLocalTheme !== 'function') return undefined
    var text = lyrics.map(function (line) {
      if (!line) return ''
      return typeof line.fullText === 'string' ? line.fullText : typeof line.text === 'string' ? line.text : ''
    }).join('\n')
    mpEnsureLocalTheme({
      key: trackPath,
      cover: cover,
      lyricsText: text,
      songTitle: trackTitleOf(track),
      variation: 0,
    })
    return undefined
  }, [open, themeSource, trackPath, cover, lyrics])
}

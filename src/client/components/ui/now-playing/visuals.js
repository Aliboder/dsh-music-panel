/** The manual page and DSH surfaces feed the same Folia renderers. */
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
  // Lyric timestamps use song time. A preview starts partway through that timeline.
  var clipStartSec = (Number(time.clipStartMs) || 0) / 1000
  var now = lyricClock(time.currentTime + clipStartSec, offsetMs, lyricGlobalOffsetMs)
  return {
    styleId: styleId,
    backdrop: {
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

function useNowPlayingLocalTheme(open, themeSource, track, cover, lyrics) {
  var trackPath = track ? track.path : ''
  useEffect(function () {
    if (open !== true || themeSource !== 'cover' || trackPath === '' || typeof mpEnsureLocalTheme !== 'function') return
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
  }, [open, themeSource, trackPath, cover, lyrics])
}

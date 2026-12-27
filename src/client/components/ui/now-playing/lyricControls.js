/**
 * 当前播放页的歌词与外壳控制。
 *
 * 从 NowPlaying 提出；歌词/浮层/弹窗状态经 deps 注入。
 */
function createNowPlayingLyricControls(deps) {
  var props = deps.props
  var track = deps.track
  var trackPath = deps.trackPath
  var lyrics = deps.lyrics
  var setLyrics = deps.setLyrics
  var setLyricError = deps.setLyricError
  var setEditorOpen = deps.setEditorOpen
  var setIsFullscreen = deps.setIsFullscreen
  var settingsOpen = deps.settingsOpen
  var setSettingsOpen = deps.setSettingsOpen
  var settingsBtnRef = deps.settingsBtnRef
  var npRef = deps.npRef
  var setSettingsPos = deps.setSettingsPos
  var setExtraPanel = deps.setExtraPanel
  var sleepCustom = deps.sleepCustom
  var sheetOpen = deps.sheetOpen
  var setSheetOpen = deps.setSheetOpen
  var setSheetAnchor = deps.setSheetAnchor
  var wordBtnRef = deps.wordBtnRef
  var offsetMs = deps.offsetMs
  var setOffsetMs = deps.setOffsetMs
  var cover = deps.cover
  var sourceInfo = deps.sourceInfo
  var lyricDocRef = deps.lyricDocRef

  function setLyricOffset(value) {
    if (!track) return
    var next = Math.max(-60000, Math.min(60000, Number(value) || 0))
    setOffsetMs(next)
    // Remembered per song, exactly as Folia's lyricOffsetMemory does for every track.
    rememberLyricOffset(trackPath, next)
    MPLyricLoader.updateOffset(trackPath, next)
    // Local tracks also keep the host-side offset (and can write it into the file).
    if (track.onlineProvider) return
    postJson(API + 'lyrics/calibrate', { path: track.path, offsetMs: next }).catch(function (error) {
      setLyricError(errorText(error))
    })
  }

  function applyOffset(delta) {
    if (!track) return
    setLyricOffset(offsetMs + delta)
  }

  function setSleep(minutes) {
    var value = Number(minutes) || 0
    setPrefs({
      sleepTimerMinutes: value,
      sleepDeadline: value > 0 ? Date.now() + value * 60000 : 0,
    })
    setExtraPanel('')
  }

  function toggleFullscreen() {
    var node = npRef.current
    if (node === null) return
    if (document.fullscreenElement === node) {
      exitFullscreenQuietly()
      return
    }
    if (typeof node.requestFullscreen !== 'function') {
      showToast(t('page.fullscreenFailed'))
      return
    }
    try {
      var result = node.requestFullscreen()
      if (result && typeof result.catch === 'function') {
        result.catch(function () {
          showToast(t('page.fullscreenFailed'))
        })
      }
    } catch (error) {
      showToast(t('page.fullscreenFailed'))
    }
  }

  function applySleepCustom() {
    var value = Math.round(Number(sleepCustom))
    if (!Number.isFinite(value) || value < 1 || value > 720) return
    setSleep(value)
  }

  function writeLyricsBack() {
    if (!track || track.onlineProvider) return
    postJson(API + 'lyrics/calibrate', { path: track.path, offsetMs: offsetMs, write: true })
      .then(function () {
        MPLyricLoader.refresh(trackPath)
        showToast(t('page.lyricsSaved'))
      })
      .catch(function (error) {
        setLyricError(errorText(error))
      })
  }

  var lyricSegCount = mpSegmentationLineCount(lyrics, trackPath)

  /**
   * Bake (or drop) this song's saved word split over the lines on screen. A reset goes back
   * to the parsed document so the default split (icu-folia / Intl.Segmenter) returns: the
   * baked boundaries cannot be removed from an already-prepared copy.
   */
  function applyLyricSegmentation(record) {
    if (MPLyricLoader.rebake(trackPath)) return
    var current = player.getSnapshot()
    if (MPLyricLoader.keyOf(current.queue[current.index]) !== trackPath) return
    if (typeof MPFoliaLyrics === 'undefined' || MPFoliaLyrics === null) return
    if (!Array.isArray(lyrics) || lyrics.length === 0) return
    if (record === null) {
      var saved = lyricDocRef.current
      if (saved !== null && saved.path === trackPath) {
        setLyrics(mpPrepareLyrics(saved.document, saved.path, saved.chorusRanges).lyrics)
        return
      }
      setLyrics(
        lyrics.map(function (line) {
          var copy = Object.assign({}, line)
          delete copy.wordSegments
          return copy
        }),
      )
      return
    }
    var next = MPFoliaLyrics.applyLyricWordSegmentation({ lines: lyrics }, record)
    if (next && Array.isArray(next.lines)) setLyrics(next.lines)
  }

  function openLyricSegmentation() {
    if (!Array.isArray(lyrics) || lyrics.length === 0) {
      if (typeof showToast === 'function') showToast(t('sheet.lyricSegNoLyrics'))
      return
    }
    pushLayer('lyricSeg', { songKey: trackPath, lyrics: lyrics, onSaved: applyLyricSegmentation })
  }

  function openOnlineLyric() {
    if (!track) return
    // Folia's match window: the pick goes onto the song's record (lyrics) and, if asked,
    // into the file's tags (metadata and cover). An online song has no file, so the same
    // window keeps only the lyric half (`OnlineSongLyricMatch`).
    pushLayer('lyricMatch', {
      track: {
        path: trackPath,
        title: trackTitleOf(track),
        offsetMs: offsetMs,
        sourceInfo: sourceInfo,
        artist: trackArtistOf(track),
        album: track.album || '',
        durationSec: Number(track.durationSec) || 0,
        coverUrl: cover,
        markedPureMusic: sourceInfo !== null && sourceInfo.markedPureMusic === true,
        onlineProvider: track.onlineProvider || '',
        onlineId: track.onlineId || '',
      },
      online: Boolean(track.onlineProvider),
      applyToRecord: true,
      onSaved: function () {
        MPLyricLoader.refresh(trackPath)
      },
    })
  }

  useEffect(
    function () {
      if (props.open !== true) setEditorOpen(false)
    },
    [props.open],
  )

  useEffect(
    function () {
      function onChange() {
        setIsFullscreen(typeof document !== 'undefined' && document.fullscreenElement === npRef.current)
      }
      onChange()
      document.addEventListener('fullscreenchange', onChange)
      return function () {
        document.removeEventListener('fullscreenchange', onChange)
        if (document.fullscreenElement === npRef.current) exitFullscreenQuietly()
      }
    },
    [],
  )

  useEffect(
    function () {
      if (props.open !== true && document.fullscreenElement === npRef.current) {
        exitFullscreenQuietly()
      }
    },
    [props.open],
  )

  function toggleLyricSettings() {
    if (settingsOpen) {
      setSettingsOpen(false)
      return
    }
    var np = npRef.current
    var btn = settingsBtnRef.current
    if (np !== null && btn !== null) {
      var nr = np.getBoundingClientRect()
      var br = btn.getBoundingClientRect()
      var width = Math.min(320, Math.max(240, nr.width - 24))
      var left = Math.max(12, Math.min(br.left - nr.left, nr.width - width - 12))
      var bottom = Math.max(12, nr.bottom - br.top + 10)
      setSettingsPos({ left: left, bottom: bottom, width: width })
    }
    setSettingsOpen(true)
  }

  // Folia puts the player panel behind one round button at the page's bottom-right.
  // The old "词" badge next to the translation toggle was the same panel; this is the
  // same trigger, moved out of the lyrics column so it is always reachable.
  function togglePlayerSheet() {
    if (sheetOpen) {
      setSheetOpen(false)
      return
    }
    var element = wordBtnRef.current
    if (element !== null && typeof element.getBoundingClientRect === 'function') {
      var rect = element.getBoundingClientRect()
      setSheetAnchor({
        right: Math.max(8, window.innerWidth - rect.right),
        bottom: Math.max(8, window.innerHeight - rect.top + 10),
      })
    }
    setSheetOpen(true)
  }

  // Folia seeds the visualizer with the displayed song's identity, not its
  // storage path (App.tsx: visualizerGeometrySeed = displaySong.id). Hanabi and
  // Lumiere use that seed for every deterministic layout choice; feeding them
  // "online:provider:id" instead of the provider's id selects different
  // variants, including vertical lyric layouts. Keep path only as a fallback
  // for tracks that do not expose a platform id.

  return {
    lyricSegCount: lyricSegCount,
    setLyricOffset: setLyricOffset,
    applyOffset: applyOffset,
    setSleep: setSleep,
    toggleFullscreen: toggleFullscreen,
    applySleepCustom: applySleepCustom,
    writeLyricsBack: writeLyricsBack,
    applyLyricSegmentation: applyLyricSegmentation,
    openLyricSegmentation: openLyricSegmentation,
    openOnlineLyric: openOnlineLyric,
    toggleLyricSettings: toggleLyricSettings,
    togglePlayerSheet: togglePlayerSheet,
  }
}

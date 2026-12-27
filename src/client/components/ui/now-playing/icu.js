/**
 * 当前播放页的 icu-folia 分词：按歌词与词典回填分词记录。
 *
 * 从 NowPlaying 提出；歌词状态与 ref 经 deps 注入为局部别名。
 */
function createNowPlayingIcu(deps) {
  var props = deps.props
  var snap = deps.snap
  var time = deps.time
  var prefs = deps.prefs
  var trackPath = deps.trackPath
  var lyrics = deps.lyrics
  var setLyrics = deps.setLyrics
  var setLyricsLoading = deps.setLyricsLoading
  var setLyricError = deps.setLyricError
  var setLyricSource = deps.setLyricSource
  var setChromeVisible = deps.setChromeVisible
  var chromePinned = deps.chromePinned
  var offsetMs = deps.offsetMs
  var setOffsetMs = deps.setOffsetMs
  var lyricReload = deps.lyricReload
  var setLyricReload = deps.setLyricReload
  var setSourceInfo = deps.setSourceInfo
  var lyricPriorityKey = deps.lyricPriorityKey
  var lyricDocRef = deps.lyricDocRef
  var lyricRulesKey = deps.lyricRulesKey

  function armIcuFolia() {
    ensureIcuFoliaData().then(function (ready) {
      if (!ready || icuFoliaRebaked) return
      icuFoliaRebaked = true
      setLyricReload(function (value) {
        return value + 1
      })
    })
  }

  useEffect(
    function () {
      if (props.open !== true || trackPath === '') return undefined
      var cancelled = false
      MPLyricLoader.syncPriority(lyricPriorityKey)
      lyricDocRef.current = null
      setLyrics([])
      setLyricSource('')
      setLyricError('')
      setLyricsLoading(true)
      var current = snap.queue[snap.index]
      // Folia's `autoUseBestLyric` runs in the shared loader once the first lyric is on its
      // way; this is where its replacement lands. The listener is also the diagnostics
      // point: an upgrade is a second lyric load, told apart from the platform's own.
      var unsubscribe = MPLyricLoader.subscribe(trackPath, function (next) {
        if (cancelled) return
        if (next.invalidated) {
          cancelled = true
          setLyricReload(function (value) { return value + 1 })
          return
        }
        if (next.rebaked) return setLyrics(next.lyrics)
        if (next.offsetOnly) return setOffsetMs(next.offsetMs)
        if (next.upgraded === undefined) return
        setLyrics(next.document === null ? legacyLinesToFolia(next.lyrics) : next.lyrics)
        lyricDocRef.current = next.document === null
          ? null
          : { path: trackPath, document: next.document, chorusRanges: next.chorusRanges }
        if (typeof console !== 'undefined' && typeof console.info === 'function') {
          console.info(
            '[dsh-music] lyric upgrade',
            String((current && current.onlineProvider) || '') + '/' + String((current && current.onlineId) || ''),
            'from=' + String(next.upgraded.source || '') + '/' + String(next.upgraded.id || ''),
            'wordLevel=' + String(next.upgraded.wordLevel === true),
          )
        }
        if (typeof postJson === 'function' && typeof API === 'string') {
          void postJson(API + 'debug/report', {
            kind: 'lyric-upgrade',
            provider: String((current && current.onlineProvider) || ''),
            id: String((current && current.onlineId) || ''),
            from: String(next.upgraded.source || ''),
            fromId: String(next.upgraded.id || ''),
            hadRaw: next.document !== null,
            lines: next.lyrics.length,
          }).catch(function () {})
        }
        if (typeof showToast === 'function') {
          // Folia can settle on a line-level match too (the preferred source's translation,
          // say); only say "word-by-word" when it really is.
          showToast(
            t(next.upgraded.wordLevel === true ? 'sheet.lyricUpgraded' : 'sheet.lyricSwitched', {
              source: mpLyricSourceLabel(next.upgraded.source),
            }),
          )
        }
      })
      async function load() {
        try {
          // One load per song, shared with the player's start gate. Folia resolves the
          // lyric where playback starts, so this asks the same module the gate already
          // did instead of fetching a second copy.
          var loaded = await MPLyricLoader.load(current)
          if (cancelled) return
          var lyricsNow = loaded.lyrics
          var usedFolia = loaded.document !== null
          if (current.onlineProvider) {
            // One line of diagnostics per lyric load: if a word-by-word effect is missing,
            // this says whether the client ever received word timings at all.
            if (typeof console !== 'undefined' && typeof console.info === 'function') {
              console.info(
                '[dsh-music] lyric',
                String(current.onlineProvider || '') + '/' + String(current.onlineId || ''),
                'style=' + String(prefs.lyricStyle || ''),
                'lines=' + String(lyricsNow.length),
                'wordLevel=' + String(
                  lyricsNow.filter(function (line) {
                    return line && Array.isArray(line.words) && line.words.length > 1
                  }).length,
                ),
                usedFolia ? '(folia)' : '(legacy)',
              )
            }
            if (typeof postJson === 'function' && typeof API === 'string') {
              void postJson(API + 'debug/report', {
                kind: 'lyric',
                provider: String(current.onlineProvider || ''),
                id: String(current.onlineId || ''),
                style: String((typeof prefs !== 'undefined' && prefs && prefs.lyricStyle) || ''),
                usedFolia: usedFolia,
                hasFolia: typeof MPFoliaLyrics !== 'undefined' && MPFoliaLyrics !== null,
                hasRaw: loaded.document !== null,
                appVersion: typeof APP_VERSION === 'string' ? APP_VERSION : '',
                lines: lyricsNow.length,
                wordLevel: lyricsNow.filter(function (line) {
                  return line && Array.isArray(line.words) && line.words.length > 1
                }).length,
                first: lyricsNow[0]
                  ? {
                      start: mpLineStart(lyricsNow[0]),
                      end: mpLineEnd(lyricsNow[0]),
                      words: Array.isArray(lyricsNow[0].words) ? lyricsNow[0].words.length : 0,
                      text: String((lyricsNow[0].fullText !== undefined ? lyricsNow[0].fullText : lyricsNow[0].text) || '').slice(0, 40),
                    }
                  : null,
              }).catch(function () {})
            }
          }
          // Keep the parsed document: the display-time pass below, and again whenever the
          // listener's line rules change, runs on this rather than a new fetch.
          lyricDocRef.current = loaded.document === null
            ? null
            : { path: trackPath, document: loaded.document, chorusRanges: loaded.chorusRanges }
          // A lyric that is only the pure-music notice, or the song's stored instrumental
          // verdict, is no lyric at all: Folia does not auto-match over it either.
          if (loaded.pureMusic === true) {
            if (!cancelled) {
              setLyrics([])
              setLyricSource('pure')
              setOffsetMs(loaded.offsetMs)
            }
            return
          }
          // icu-folia's engines are armed here so their split lands on this surface too.
          armIcuFolia()
          if (!cancelled) {
            setLyrics(lyricsNow)
            // Folia's SourceTab names the imported lyric separately from the platform's.
            setLyricSource(String(loaded.source || ''))
            setOffsetMs(loaded.offsetMs)
          }
          // The auto-match wrote a new record: refresh the source switcher's data.
          if (loaded.matchedUpdated === true && !cancelled) {
            getJson(
              API +
                'lyrics/sources?path=' +
                encodeURIComponent(current.path) +
                '&priority=' +
                encodeURIComponent(prefs.lyricLocalPriority === 'online' ? 'online' : 'local'),
            )
              .then(function (body) {
                if (!cancelled) setSourceInfo(body)
              })
              .catch(function () {})
          }
          // The loader already asked the other sources for better timing (Folia's
          // `autoUseBestLyric`); a match arrives through the subscription above.
        } catch (error) {
          if (!cancelled) setLyricError(errorText(error))
        } finally {
          if (!cancelled) setLyricsLoading(false)
        }
      }
      load()
      return function () {
        cancelled = true
        // Stops the upgrade notification from reaching this song's UI.
        if (typeof unsubscribe === 'function') unsubscribe()
      }
    },
    [props.open, trackPath, lyricReload, lyricPriorityKey],
  )

  // A change of the listener's line rules re-runs the display pass on the document the
  // lines on screen came from. Folia's setter does the same: the rules run on the
  // pre-rule lines, so changing one never needs another fetch or another parse.
  useEffect(
    function () {
      var saved = lyricDocRef.current
      if (saved === null || saved.path !== trackPath) return
      setLyrics(mpPrepareLyrics(saved.document, saved.path, saved.chorusRanges).lyrics)
    },
    [lyricRulesKey],
  )

  // 存储与备份 → 清空歌词: re-read this song once the files and the loader cache are gone.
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

  // The per-song correction plus Folia's device-wide offset: one clock for every surface.

  return {
    armIcuFolia: armIcuFolia,
  }
}

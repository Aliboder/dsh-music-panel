/**
 * 播放会话：恢复位置、听歌统计上报、播放状态持久化。
 *
 * 从 createPlayer 内部提出；state/audio/emit/currentItem/media/load/leader 由 deps 提供。
 */
function createPlayerSession(deps) {
  // ── resume + listening statistics ───────────────────────────────────
  // Counting follows the Last.fm / MusicBee rule (half the track or four
  // minutes, whichever comes first); resume follows the NetEase / Spotify
  // pattern (restore the queue and position, then stay paused). The clock
  // only counts time that naturally advanced while playing, so dragging
  // the seek bar never inflates the statistics.
  var session = { path: '', seconds: 0, pending: 0, lastTime: 0, counted: false }
  var lastStateSave = 0
  var restoreAttempted = false
  /** Only the tab holding the player lock may produce sound / write stats. */

  function resetSession(item) {
    session = {
      path: item ? item.path : '',
      seconds: 0,
      pending: 0,
      lastTime: 0,
      counted: false,
      reported: false,
      preview: false,
      // Where a preview clip starts inside the whole song (Folia's clipStartMs); 0 for a
      // whole song and for every source that does not tell.
      clipStartMs: 0,
    }
  }

  /**
   * Send the one listening report a track earned, if its platform takes them.
   * The Host still checks the capability; this client-side check only avoids a
   * request for local tracks and platforms without reports.
   */
  function reportProviderPlayback(item) {
    if (item === null || item === undefined || item.kind === 'podcast' || session.reported === true) return
    if (session.preview === true) return
    if (session.seconds < 30) return
    if (readPrefs().playbackReports !== true) return
    var provider = String(item.onlineProvider || '')
    if (provider === '' || typeof supports !== 'function' || !supports(provider, 'playbackReports')) return
    session.reported = true
    try {
      postJson(API + 'online/report-playback', {
        provider: provider,
        id: String(item.onlineId || ''),
        title: trackTitleOf(item),
        artist: trackArtistOf(item),
        playedSeconds: Math.round(session.seconds),
        totalSeconds: Math.round(durationOf(item)),
        quality: String(readPrefs().onlineQuality || 'standard'),
      }).catch(function () {
        // Reporting is a background courtesy; a failure never touches playback.
      })
    } catch (error) {
      // Best effort.
    }
  }

  /**
   * Folia caches an online song only once it was heard to its end: the Host downloads it
   * then. This says which song, at which quality, and with which stated length/cover — the
   * decision (preview / half song / limit) belongs to the Host.
   */
  function reportPlayed(item) {
    if (item === null || item === undefined || item.kind === 'podcast') return
    if (!item.onlineProvider || !item.onlineId) return
    var settings = readPrefs()
    if (settings.onlineCacheEnabled !== true) return
    var limitGb = Number(settings.onlineCacheLimitGb)
    try {
      postJson(API + 'online/played', {
        provider: String(item.onlineProvider),
        id: String(item.onlineId),
        quality: String(settings.onlineQuality || 'standard'),
        limitGb: isFinite(limitGb) && limitGb >= 0 ? limitGb : 5,
        durationSec: Number(item.durationSec) || 0,
        coverUrl: typeof item.coverUrl === 'string' ? item.coverUrl : '',
      }).catch(function () {
        // Caching is a background courtesy; a failure never touches playback.
      })
    } catch (error) {
      // Best effort.
    }
  }

  /**
   * Folia's light prefetch window (the next two songs and the previous one): a queue move
   * should start with its lyric already local. Lyrics only — the Host resolves stream URLs
   * per play, so there is nothing to prefetch for the audio element.
   */
  function prefetchLyricsAround() {
    if (typeof MPLyricLoader === 'undefined' || MPLyricLoader === null) return
    if (typeof MPLyricLoader.prefetch !== 'function') return
    if (deps.getState().index < 0 || deps.getState().queue.length === 0) return
    var around = []
    for (var offset = -1; offset <= 2; offset += 1) {
      var at = deps.getState().index + offset
      if (at < 0 || at >= deps.getState().queue.length) continue
      var item = deps.getState().queue[at]
      if (item && item.onlineProvider) around.push(item)
    }
    if (around.length > 0) MPLyricLoader.prefetch(around)
  }

  /** The cached copy failed to play: the Host bypasses it until a new one is written. */
  function reportCacheDistrust(item) {
    if (item === null || item === undefined) return
    if (!item.onlineProvider || !item.onlineId) return
    try {
      postJson(API + 'online/cache/distrust', {
        provider: String(item.onlineProvider),
        id: String(item.onlineId),
      }).catch(function () {})
    } catch (error) {
      // Best effort.
    }
  }

  function durationOf(item) {
    if (deps.getAudio() !== null && isFinite(deps.getAudio().duration) && deps.getAudio().duration > 0) return deps.getAudio().duration
    return item && item.durationSec > 0 ? item.durationSec : 0
  }

  /** 统计/位置接口只接受曲库目录里的本地文件；在线曲目传 online:<provider>:<id> 会被 Host 判 404。 */
  function isLocalTrack(item) {
    if (item === null || item === undefined) return false
    if (item.onlineProvider) return false
    return typeof item.path === 'string' && item.path !== '' && item.path.indexOf('online:') !== 0
  }

  function recordStatsPlay(item) {
    if (!isLocalTrack(item)) return
    try {
      postJson(API + 'play', { path: item.path }).catch(function () {})
    } catch (error) {
      // Statistics never block playback.
    }
  }

  /** Flush the seconds that have not been reported yet (>= 30s only). */
  function flushListening(force) {
    if (session.preview === true) return
    if (session.path.indexOf('online:') === 0) {
      session.pending = 0
      return
    }
    if (session.path === '' || session.pending <= 0) return
    if (session.seconds < 30) {
      if (force) session.pending = 0
      return
    }
    var seconds = session.pending
    session.pending = 0
    try {
      postJson(API + 'playback', { path: session.path, seconds: seconds }).catch(function () {})
    } catch (error) {
      // Best effort.
    }
  }

  function flushSessionPosition() {
    if (session.path === '' || session.path.indexOf('online:') === 0 || readPrefs().rememberPerTrack !== true) return
    var item = deps.currentItem()
    if (item === null || item.path !== session.path) return
    var seconds = deps.getState().currentTime
    if (!(seconds > 0)) return
    try {
      postJson(API + 'position', { path: session.path, seconds: seconds }).catch(function () {})
    } catch (error) {
      // Best effort.
    }
  }

  function playbackTrackSnapshot(track) {
    var snapshot = {
      path: track.path,
      title: trackTitleOf(track),
      artist: trackArtistOf(track),
      album: track.album || '',
      albumId: track.albumId || '',
      durationSec: Number(track.durationSec) || 0,
      coverUrl: track.coverUrl || '',
      hasCover: track.hasCover === true,
      // Self-hosted artwork is addressed by id; persisting it keeps the
      // restored queue's covers intact.
      coverArtId: track.coverArtId || '',
      onlineProvider: track.onlineProvider || '',
      onlineId: track.onlineId || '',
      qualityHint: track.qualityHint || '',
      // The artist page opens on catalog ids; a restored queue must keep them too.
      artistsDetail: Array.isArray(track.artistsDetail) ? track.artistsDetail : [],
    }
    // 来源歌单跟着队列持久化：重启后「定位歌曲」仍能回到那张歌单。
    if (track.sourcePlaylist && typeof track.sourcePlaylist === 'object') snapshot.sourcePlaylist = track.sourcePlaylist
    return snapshot
  }

  function savePlaybackState() {
    if (!deps.isLeader()) return
    var item = deps.currentItem()
    if (item === null) return
    var duration = deps.getState().duration > 0 ? deps.getState().duration : item.durationSec || 0
    // Keep the saved queue bounded (playback.json caps at 500): store a
    // window around the current track so restore never picks the wrong one.
    var queueItems = deps.getState().queue.map(playbackTrackSnapshot)
    var index = deps.getState().index
    if (queueItems.length > 500) {
      var start = Math.max(0, Math.min(index - 250, queueItems.length - 500))
      queueItems = queueItems.slice(start, start + 500)
      index -= start
    }
    // The original order is saved too: 切回顺序时要按它还原。Same 500 cap, windowed
    // around the playing track so its own spot survives.
    var baseItems = deps.getState().baseQueue.map(playbackTrackSnapshot)
    if (baseItems.length > 500) {
      var baseAt = queueIndexOf(deps.getState().baseQueue, item)
      var baseStart = Math.max(0, Math.min((baseAt >= 0 ? baseAt : 0) - 250, baseItems.length - 500))
      baseItems = baseItems.slice(baseStart, baseStart + 500)
    }
    try {
      postJson(API + 'state', {
        playMode: deps.getState().playMode,
        queue: queueItems,
        baseQueue: baseItems.length > 0 ? baseItems : queueItems,
        index: index,
        positionSec: deps.getState().currentTime,
        durationSec: duration,
        loop: deps.getState().loop,
      }).catch(function () {})
    } catch (error) {
      // Best effort.
    }
  }

  function trackListening() {
    if (deps.getAudio() === null) return
    var item = deps.currentItem()
    if (item === null) return
    if (session.path !== item.path) resetSession(item)

    var current = deps.getAudio().currentTime
    var expected = Number(item.durationSec) || 0
    if (
      session.preview !== true &&
      item.onlineProvider &&
      expected > 0 &&
      isFinite(deps.getAudio().duration) &&
      deps.getAudio().duration > 0 &&
      deps.getAudio().duration < expected * 0.5
    ) {
      session.preview = true
      showToast(t('online.previewOnly'))
    }
    if (deps.getState().playing && !deps.getAudio().paused) {
      var delta = current - session.lastTime
      // A seek produces a large or negative jump; only natural playback
      // advances count toward listening time.
      if (delta > 0 && delta <= 3) {
        session.seconds += delta
        session.pending += delta
      }
    }
    session.lastTime = current

    var duration = durationOf(item)
    var threshold = playThresholdOf(duration)
    if (!session.preview && !session.counted && duration > 30 && session.seconds >= threshold) {
      session.counted = true
      recordStatsPlay(item)
    }

    if (!session.preview && session.seconds >= 30 && session.pending >= 10) flushListening(false)

    var now = Date.now()
    if (now - lastStateSave >= 5000) {
      lastStateSave = now
      savePlaybackState()
    }
  }

  function trackFromSaved(entry, byPath) {
    if (typeof entry === 'string') return byPath[entry] || null
    if (entry === null || typeof entry !== 'object') return null
    if (entry.onlineProvider && entry.onlineId) {
      return {
        path: entry.path || 'online:' + entry.onlineProvider + ':' + entry.onlineId,
        title: entry.title || '',
        artist: entry.artist || '',
        album: entry.album || '',
        albumId: entry.albumId || '',
        durationSec: Number(entry.durationSec) || 0,
        hasCover: entry.hasCover === true,
        coverUrl: entry.coverUrl || '',
        coverArtId: entry.coverArtId || '',
        onlineUrl: onlineStreamUrl(entry.onlineProvider, entry.onlineId),
        onlineProvider: entry.onlineProvider,
        onlineId: entry.onlineId,
        qualityHint: entry.qualityHint || '',
        artistsDetail: Array.isArray(entry.artistsDetail) ? entry.artistsDetail : [],
        ...(entry.sourcePlaylist && typeof entry.sourcePlaylist === 'object' ? { sourcePlaylist: entry.sourcePlaylist } : {}),
        sampleRate: 0,
        size: 0,
        mtime: 0,
      }
    }
    var local = byPath[entry.path] || null
    if (local !== null && entry.sourcePlaylist && typeof entry.sourcePlaylist === 'object') {
      return Object.assign({}, local, { sourcePlaylist: entry.sourcePlaylist })
    }
    return local
  }

  function restorePlayback(saved, tracks) {
    if (!saved || !Array.isArray(saved.queue) || saved.queue.length === 0) return false
    var byPath = {}
    ;(Array.isArray(tracks) ? tracks : []).forEach(function (track) {
      byPath[track.path] = track
    })
    function tracksFrom(entries) {
      var list = []
      ;(Array.isArray(entries) ? entries : []).forEach(function (entry) {
        var track = trackFromSaved(entry, byPath)
        if (track !== null && typeof track.path === 'string' && track.path !== '') list.push(track)
      })
      return list
    }
    var activeQueue = tracksFrom(saved.queue)
    if (activeQueue.length === 0) return false
    // Older saves had no baseQueue (their queue was the only order); older still had no
    // playMode (their loop/order pair is migrated by storedPlayMode).
    var savedMode = storedPlayMode(saved)
    var baseQueue = tracksFrom(saved.baseQueue)
    if (baseQueue.length === 0) baseQueue = activeQueue.slice()
    // 随机模式保留上次那张随机表；其它模式按原顺序开始。
    var queue = savedMode === 'random' ? activeQueue : baseQueue
    var wanted = saved.queue[saved.index]
    var wantedPath = typeof wanted === 'string' ? wanted : wanted && wanted.path ? wanted.path : ''
    var index = 0
    for (var i = 0; i < queue.length; i += 1) {
      if (wantedPath !== '' && queue[i].path === wantedPath) {
        index = i
        break
      }
    }
    // `patch` merges and notifies once; the old inline assignment stopped being valid
    // when the closure moved out of `createPlayer` (it must not write the state object).
    deps.patch({
      queue: queue,
      baseQueue: baseQueue,
      index: index,
      playMode: savedMode,
      loop: LOOP_OF_MODE[savedMode],
      currentTime: saved.positionSec > 0 ? saved.positionSec : 0,
      duration: saved.durationSec > 0 ? saved.durationSec : 0,
      playing: false,
    })
    deps.getMedia().syncMediaSession()
    resetSession(queue[index])
    deps.setPendingResume(saved.positionSec > 0 ? saved.positionSec : null)
    // Paused by default (NetEase/Spotify behaviour); the setting can ask
    // for playback to start right after restore.
    deps.load(index, readPrefs().autoResume === true)
    return true
  }

  function tryRestore() {
    if (restoreAttempted) return
    restoreAttempted = true
    if (readPrefs().resumeOnStart !== true) return
    Promise.all([getJson(API + 'state'), getJson(API + 'library')])
      .then(function (results) {
        var saved = results[0] !== null && results[0].state !== undefined ? results[0].state : null
        var tracks = results[1] !== null && Array.isArray(results[1].tracks) ? results[1].tracks : []
        restorePlayback(saved, tracks)
      })
      .catch(function () {
        // Resume is best effort.
      })
  }

  function flushOnHide() {
    flushListening(true)
    flushSessionPosition()
    savePlaybackState()
  }

  return {
    get: function () { return session },
    resetSession: resetSession,
    reportProviderPlayback: reportProviderPlayback,
    reportPlayed: reportPlayed,
    prefetchLyricsAround: prefetchLyricsAround,
    reportCacheDistrust: reportCacheDistrust,
    durationOf: durationOf,
    isLocalTrack: isLocalTrack,
    recordStatsPlay: recordStatsPlay,
    flushListening: flushListening,
    flushSessionPosition: flushSessionPosition,
    playbackTrackSnapshot: playbackTrackSnapshot,
    savePlaybackState: savePlaybackState,
    trackListening: trackListening,
    trackFromSaved: trackFromSaved,
    restorePlayback: restorePlayback,
    tryRestore: tryRestore,
    flushOnHide: flushOnHide,
  }
}

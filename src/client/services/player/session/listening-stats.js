/**
 * 聆听会话：起播/切歌时重置计数，按「自然推进」累计秒数，按阈值上报。
 *
 * 从 player/session.js 拆出（批次 2）。这一半只关心「听了多久、该不该记一次播放」，
 * 另一半（session/persist.js）关心「队列与位置怎么存回去」。上一轮的事故就出在
 * 这两半被硬塞进一个闭包、又用字符串替换搬家的那一步。
 *
 * 计数规则跟 Last.fm / MusicBee：半首歌或四分钟，先到者算一次；
 * 拖动进度条不会让统计虚高（只认自然推进）。
 */
function createListeningSession(deps) {
  var session = { path: '', seconds: 0, pending: 0, lastTime: 0, counted: false }
  var lastStateSave = 0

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
      deps.savePlaybackState()
    }
  }

  return {
    get: function () { return session },
    resetSession: resetSession,
    reportProviderPlayback: reportProviderPlayback,
    reportPlayed: reportPlayed,
    reportCacheDistrust: reportCacheDistrust,
    durationOf: durationOf,
    isLocalTrack: isLocalTrack,
    recordStatsPlay: recordStatsPlay,
    flushListening: flushListening,
    trackListening: trackListening,
  }
}

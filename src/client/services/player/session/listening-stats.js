/**
 * 聆听会话：起播/切歌时重置计数，按「自然推进」累计秒数，按阈值上报。
 *
 * 这一半只关心「听了多久、该不该记一次播放」，
 * 另一半（session/persist.js）关心「队列与位置怎么存回去」。上一轮的事故就出在
 * 这两半被硬塞进一个闭包、又用字符串替换搬家的那一步。
 *
 * 计数规则跟 Last.fm / MusicBee：半首歌或四分钟，先到者算一次；
 * 拖动进度条不会让统计虚高（只认自然推进）。
 */
function createListeningSession(deps) {
  var session = { path: '', seconds: 0, pending: 0, lastTime: 0, counted: false }
  var lastStateSave = 0
  // Folia src/components/app/home/explore/useRecentPlaysRecorder.ts
  var RECENT_PLAY_SECONDS = 5
  var MAX_STEP_SECONDS = 2

  // 只在开始收听时绑定账号。切换账号后未送达的进度不能算给新账号。
  function sessionScope(item) {
    if (!item || !item.onlineProvider || typeof onlineStore === 'undefined') return undefined
    var row = (onlineStore.get().providers || {})[item.onlineProvider]
    return row ? row.statsScope : null
  }

  function resetSession(item) {
    session = {
      id: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2),
      item: item,
      statsScope: sessionScope(item),
      historyOwner: item && item.onlineProvider && typeof mpPlaysAccountOf === 'function' ? mpPlaysAccountOf(item.onlineProvider) : null,
      path: item ? item.path : '',
      seconds: 0,
      pending: 0,
      lastTime: 0,
      counted: false,
      preview: false,
      // Where a preview clip starts inside the whole song (Folia's clipStartMs); 0 for a
      // whole song and for every source that does not tell.
      clipStartMs: 0,
    }
  }

  function mayReport(item) {
    if (!item || !item.onlineProvider || !item.onlineId || item.onlineProvider === 'navidrome' ||
        item.kind === 'podcast' || session.preview || typeof supports !== 'function') return false
    if (readPrefs().playbackReports !== true || !supports(item.onlineProvider, 'playbackReports')) return false
    return session.statsScope === sessionScope(item)
  }

  // 两条播放通路共用 Folia 的时长、重播与墙钟判定。只推进实际播放的时间步，
  // 让显式短距离 seek（lastTime 为 NaN）、暂停时校准都不计入报告。
  function sampleProviderPlayback(item, duration, current, step, paused) {
    if (!mayReport(item)) {
      session.tracker = null
      return
    }
    if (!session.tracker) {
      var Tracker = mpLibraryTools().PlaybackListenTracker
      session.tracker = new Tracker()
      session.tracker.start({ songKey: session.path, mediaId: String(item.onlineId), totalSeconds: duration })
      session.tracker.handleProgress(0)
      session.cursor = 0
    }
    var rewound = current < session.previousPosition
    session.previousPosition = current
    if (rewound) {
      session.cursor = Math.min(current, session.cursor)
      if (session.tracker.handleProgress(session.cursor).restarted) reportProviderPlayback()
    } else if (!paused && step > 0 && isFinite(step)) {
      session.cursor += step
      session.tracker.handleProgress(session.cursor)
    }
  }

  // Folia playedTrackCache 用发放音频地址时的档位。播放时改变偏好只影响下一次取流。
  function playedQuality() {
    var state = deps.getState()
    return state.quality || state.qualityRequested || 'standard'
  }

  // 结算时队列可能已经改动，必须使用这次收听开始时的曲目与账号。
  function reportProviderPlayback() {
    var item = session.item
    var tracker = session.tracker
    if (!tracker) return
    session.tracker = null
    var report = tracker.settle()
    if (!report || !mayReport(item)) return
    var provider = item.onlineProvider
    try {
      postJson(API + 'online/report-playback', {
        provider: provider,
        id: report.mediaId,
        title: trackTitleOf(item),
        artist: trackArtistOf(item),
        playedSeconds: report.playedSeconds,
        totalSeconds: report.totalSeconds,
        quality: playedQuality(),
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
  function reportPlayed(item, outgoingQuality) {
    if (item === null || item === undefined || item.kind === 'podcast') return
    if (!item.onlineProvider || !item.onlineId) return
    var settings = readPrefs()
    if (settings.onlineCacheEnabled !== true) return
    var limitGb = Number(settings.onlineCacheLimitGb)
    try {
      postJson(API + 'online/played', {
        provider: String(item.onlineProvider),
        id: String(item.onlineId),
        quality: outgoingQuality || playedQuality(),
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

  /** The cached copy failed to play: the Host bypasses it until a new one is written. */
  function reportCacheDistrust(item) {
    if (item === null || item === undefined) return
    if (!item.onlineProvider || !item.onlineId) return
    try {
      return postJson(API + 'online/cache/distrust', {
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

  /** 断点续播仍只针对曲库目录里的本地文件。 */
  function isLocalTrack(item) {
    if (item === null || item === undefined) return false
    if (item.onlineProvider) return false
    return typeof item.path === 'string' && item.path !== '' && item.path.indexOf('online:') !== 0
  }

  // 每次提交同一会话的累计值。只传歌曲标识与展示信息，避免保存带凭据的地址。
  function flushListening(force) {
    var item = session.item
    if (!item || session.preview || item.kind === 'podcast' || session.pending <= 0) return
    if (session.seconds < RECENT_PLAY_SECONDS) return
    if (!force && session.sent && session.pending < 15) return
    var sample = {
      id: session.id, seconds: session.seconds, counted: session.counted,
      title: item.title || '', artist: item.artist || '', durationSec: Number(item.durationSec) || 0,
    }
    if (item.onlineProvider && item.onlineId != null) {
      if (session.statsScope == null) session.statsScope = sessionScope(item)
      if (session.statsScope === null) return
      if (session.statsScope) sample.statsScope = session.statsScope
      sample.onlineProvider = String(item.onlineProvider)
      sample.onlineId = String(item.onlineId)
      if (item.onlineProvider === 'navidrome') {
        if (item.coverArtId) sample.coverArtId = item.coverArtId
      } else if (typeof item.coverUrl === 'string' && item.coverUrl.length <= 2048 && /^(https?:|folia-mod:)/i.test(item.coverUrl)) {
        sample.coverUrl = item.coverUrl
      }
    } else if (isLocalTrack(item)) {
      sample.path = session.path
    } else return
    session.pending = 0
    session.sent = true
    try {
      postJson(API + 'stats/listen', sample).then(function () {
        if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
          window.dispatchEvent(new Event('dsh-music:stats'))
        }
      }).catch(function () {
        if (sample.id === session.id) session.sent = false
      })
    } catch (error) {
      session.sent = false
    }
  }

  // Folia whenHeard 的自然进度判断。DSH 已有 timeupdate 和 mpv 两条采样通路。
  function reportNavidrome(item, duration) {
    if (session.preview || !item.onlineId || item.kind === 'podcast' || prefsStore.get().navidromeReports !== true) return
    if (!session.scrobble) {
      var Tracker = mpLibraryTools().NavidromeScrobbleSessionTracker
      var total = duration
      session.scrobble = new Tracker(function (event) {
        postJson(API + 'online/report-playback', {
          provider: 'navidrome', id: event.songId, kind: event.kind,
          playedSeconds: session.seconds, totalSeconds: total,
        }).catch(function () {})
      })
      session.scrobble.startSession(String(item.onlineId), total * 1000)
      session.scrobble.handlePlaybackStart(session.seconds)
    } else {
      session.scrobble.handleProgress(session.seconds)
    }
  }

  function trackListening(snapshot) {
    var audio = snapshot || deps.getAudio()
    var item = deps.currentItem()
    if (!audio || !item) return
    if (session.path !== item.path) resetSession(item)
    var current = Number(snapshot ? snapshot.position : audio.currentTime) || 0
    var step = current - session.lastTime
    session.lastTime = current
    var expected = Number(item.durationSec) || 0
    var duration = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : expected
    // MSE 的 duration 可能只是已经追加的前缀，试听由媒体响应头判定。
    if (item.onlineProvider && typeof onlineMse !== 'undefined' && onlineMse !== null) {
      duration = expected || duration
    } else if (!session.preview && item.onlineProvider && expected > 0 && duration < expected * 0.5) {
      session.preview = true
      showToast(t('online.previewOnly'))
    }
    var paused = snapshot ? !snapshot.playing : audio.paused || audio.seeking || !deps.getState().playing
    sampleProviderPlayback(item, duration, current, step, paused)
    if (!paused && step > 0 && step <= MAX_STEP_SECONDS) {
      session.seconds += step
      session.pending += step
      if (item.onlineProvider === 'navidrome') reportNavidrome(item, duration)
      var count = !session.preview && !session.counted && (duration > 30 || !duration)
        && session.seconds >= playThresholdOf(duration)
      if (count) session.counted = true
      flushListening(count)
      if (typeof mpRecordHeard === 'function') mpRecordHeard(session, item, duration)
    }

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
    flushListening: flushListening,
    trackListening: trackListening,
  }
}

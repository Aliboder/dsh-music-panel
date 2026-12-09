/**
 * 媒体会话：Media Session / Windows SMTC 的 metadata、artwork 与位置状态。
 *
 * 从 createPlayer 内部提出；state/audio/currentItem/api 由 deps 提供，私有状态留在本文件。
 */

function createMediaSession(deps) {
var lastPositionSync = 0
var mediaMetadataKey = ''
  // 封面流水线各自成文件；这里只提供它需要的两件事：当前 key 与「重新发布卡片」。
  var artworkPipeline = createMediaArtwork({
    currentKey: function () { return mediaMetadataKey },
    publish: function (item, art) {
      if (publishMediaMetadata(item, [art]) && typeof navigator.mediaSession.setPlaybackState === 'function') {
        navigator.mediaSession.setPlaybackState(deps.getState().playing ? 'playing' : 'paused')
      }
    },
  })

var mediaTimelineReady = false
// 装载时就报一句：这条日志是「模块活着没」的唯一证据（0.50.8 实测里一行都看不到，
// 才知道不能只依赖调用点打日志）。
mediaLog('info', '媒体会话模块已装载', {
  hasMediaSession: typeof navigator !== 'undefined' && 'mediaSession' in navigator,
  hasMediaMetadata: typeof MediaMetadata !== 'undefined',
})
// 一发布失败就记下 key，等时间轴可用时补发；同时保证同一首歌只写一行日志。
var pendingPublishKey = ''
var reportedKey = ''

/**
 * 诊断：媒体卡片是「系统看不到」和「我们没写进去」两种完全不同的故障，
 * 只靠用户截图分不出来，所以把每次发布的结果记进插件日志（同一首歌只记一次）。
 */
function mediaLog(level, message, data) {
  // 两条通道都走：__mpMusicLog 进插件日志文件，console 走客户端捕获（已证实可达）。
  // 只留一条通道会在「一方没接线」时让问题彻底失声——本次就是没看到任何 MediaSession 行。
  try {
    if (typeof window !== 'undefined' && typeof window.__mpMusicLog === 'function') {
      window.__mpMusicLog(level, 'MediaSession', message, data)
    }
    var text = '[Music:MediaSession] ' + message
    if (typeof console !== 'undefined' && typeof console.warn === 'function') {
      if (data === undefined) console.warn(text)
      else console.warn(text, data)
    }
  } catch (error) {
    /* 日志失败不影响播放 */
  }
}

// ── media session (system media keys, lock screen, OS media panel) ──

function mediaPositionState() {
  var duration = Number(deps.getState().duration)
  // 上游直接拿元素的时长；我们的 state.duration 是曲目表里的时长，MSE 期间可能一直是 0。
  // 两个都取，别因为媒体时间轴「还没标记就绪」就把整张卡片卡住。
  if (!(duration > 0) && deps.getAudio() !== null && isFinite(deps.getAudio().duration) && deps.getAudio().duration > 0) {
    duration = Number(deps.getAudio().duration)
  }
  if (!(duration > 0)) return null
  var position = Number(deps.getState().currentTime)
  if (!isFinite(position)) position = deps.getAudio() !== null && isFinite(deps.getAudio().currentTime) ? deps.getAudio().currentTime : 0
  return {
    duration: duration,
    position: clamp(position, 0, duration),
    playbackRate: 1,
  }
}

function syncMediaPosition(force) {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return
  var session = navigator.mediaSession
  if (typeof session.setPositionState !== 'function') return
  // 自愈：只要还没成功发布过（或上次失败），就在时间同步这条高频路径上补一次。
  // 不能只依赖元素事件——实测里元素在播、时间在走，却一次 syncMediaSession 都没被调到。
  // 只在「自然的时间同步」里自愈（force=false）；syncMediaSession 自己的收尾调用是
  // force=true，不能再回到这里，否则一失败就互相递归。
  if (force !== true && deps.currentItem() !== null && (pendingPublishKey !== '' || mediaMetadataKey === '') && mediaPositionState() !== null) {
    pendingPublishKey = ''
    syncMediaSession()
    return
  }
  var now = Date.now()
  if (force !== true && now - lastPositionSync < 1000) return
  var positionState = mediaPositionState()
  if (positionState === null) {
    // Do not clear the platform session between two tracks: Chromium drops the
    // SMTC card when the position state is cleared before the next metadata lands.
    if (deps.getState().queue.length === 0) {
      lastPositionSync = now
      try { session.setPositionState() } catch (error) { /* best effort */ }
    }
    return
  }
  lastPositionSync = now
  try {
    session.setPositionState(positionState)
  } catch (error) {
    // Media Session is best effort.
  }
}

/** Folia's ordering: a valid position state must exist before metadata is replaced. */
function publishMediaMetadata(item, artwork) {
  var positionState = mediaPositionState()
  if (positionState === null) return false
  try {
    if (typeof navigator.mediaSession.setPositionState === 'function') {
      navigator.mediaSession.setPositionState(positionState)
    }
    navigator.mediaSession.metadata = mediaMetadataFor(item, artwork)
    return true
  } catch (error) {
    // 这里抛错就是「卡片一直只有应用名」的另一种原因：记下来，别只在控制台里消失。
    if (reportedKey !== 'error:' + item.path) {
      reportedKey = 'error:' + item.path
      mediaLog('warn', '卡片元数据写入失败', {
        title: String(item.title || ''),
        error: error instanceof Error ? error.message : String(error),
      })
    }
    return false
  }
}

function mediaMetadataFor(item, artwork) {
  return new MediaMetadata({
    title: item.title,
    artist: item.artist || '',
    album: item.album || '',
    artwork: artwork
  })
}

function syncMediaSession() {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) {
    if (reportedKey !== 'no-session') {
      reportedKey = 'no-session'
      mediaLog('warn', '这个渲染进程没有 Media Session，系统卡片不可能出现', {})
    }
    return
  }
  if (typeof MediaMetadata === 'undefined' && reportedKey !== 'no-metadata') {
    reportedKey = 'no-metadata'
    mediaLog('warn', '这个渲染进程没有 MediaMetadata 构造器', {})
  }
  var item = deps.currentItem()
  try {
    if (item === null) {
      // 没有当前曲目时系统卡片会退回显示网页标题（实测看到的就是对话标题）。
      // 只在第一次记一句，免得切歌时刷屏。
      if (reportedKey !== 'no-item') {
        reportedKey = 'no-item'
        mediaLog('warn', '系统卡片没有曲目可写（会退回显示网页标题）', {
          queueLength: deps.getState().queue.length,
          index: Number(deps.getState().index),
        })
      }
      // A track change can briefly leave no current item while the next load is
      // being prepared. Clearing metadata there makes Windows drop the whole SMTC
      // card; keep the last card until there is truly no queue.
      if (deps.getState().queue.length === 0 && mediaMetadataKey !== '') {
        mediaMetadataKey = ''
        artworkPipeline.cancel()
        navigator.mediaSession.metadata = null
      }
    } else if (typeof MediaMetadata !== 'undefined') {
      var artworkSrc = artworkPipeline.srcOf(item)
      var key = [item.path, item.title, item.artist, item.album, artworkSrc].join('\u0001')
      var artwork = []
      var needsFetch = false
      if (artworkSrc !== '') {
        if (artworkPipeline.isDirect(item, artworkSrc)) {
          artwork = [{ src: artworkSrc, sizes: '512x512' }]
        } else {
          var cached = artworkPipeline.cached(artworkSrc)
          if (cached !== undefined) artwork = [cached]
          else needsFetch = true
        }
      }
      // Publish only after the element has a usable timeline. Chromium clears the
      // platform media session when metadata is replaced while duration is still 0
      // (the state during a track switch), which is what removed the Windows card.
      // The loadedmetadata/durationchange handlers call this again when it is ready.
      if (publishMediaMetadata(item, artwork)) {
        pendingPublishKey = ''
        if (key !== mediaMetadataKey) {
          mediaMetadataKey = key
          artworkPipeline.cancel()
          if (needsFetch) artworkPipeline.schedule(item, artworkSrc, key)
        }
        if (reportedKey !== key) {
          reportedKey = key
          mediaLog('info', '系统卡片已发布', {
            title: String(item.title || ''),
            artist: String(item.artist || ''),
            hasArtwork: artwork.length > 0,
            artworkPending: needsFetch,
            positionOk: mediaPositionState() !== null,
          })
        }
      } else {
        pendingPublishKey = key
        if (reportedKey !== 'pending:' + key) {
          reportedKey = 'pending:' + key
          var audio = deps.getAudio()
          mediaLog('warn', '系统卡片未发布：还没有可用的播放位置', {
            title: String(item.title || ''),
            stateDuration: Number(deps.getState().duration) || 0,
            audioDuration: audio !== null && isFinite(audio.duration) ? Number(audio.duration) : -1,
            timelineReady: mediaTimelineReady === true,
            readyState: audio !== null ? Number(audio.readyState) : -1,
            hasCurrentSrc: audio !== null && String(audio.currentSrc || '') !== '',
          })
        }
      }
    }
    if (typeof navigator.mediaSession.setPlaybackState === 'function') {
      navigator.mediaSession.setPlaybackState(deps.getState().playing ? 'playing' : 'paused')
    }
  } catch (error) {
    // 这里以前是静默的：同步过程中抛错就什么都没有，卡片停在网页标题上。
    var detail = error instanceof Error ? error.message : String(error)
    if (reportedKey !== 'throw:' + detail) {
      reportedKey = 'throw:' + detail
      mediaLog('warn', '媒体会话同步抛错', { error: detail })
    }
  }
  syncMediaPosition(true)
}

function markTimelineReady() {
  if (deps.getAudio() !== null && isFinite(deps.getAudio().duration) && deps.getAudio().duration > 0) mediaTimelineReady = true
}

function resetTimeline() {
  mediaTimelineReady = false
}

function noteMediaTimelineReady() {
  if (deps.getAudio() !== null && isFinite(deps.getAudio().duration) && deps.getAudio().duration > 0) mediaTimelineReady = true
  syncMediaSession()
}

function syncMediaHandlers() {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return
  try {
    navigator.mediaSession.setActionHandler('play', function () {
      deps.getApi().play()
    })
    navigator.mediaSession.setActionHandler('pause', function () {
      deps.getApi().pause()
    })
    navigator.mediaSession.setActionHandler('previoustrack', function () {
      deps.getApi().prev()
    })
    navigator.mediaSession.setActionHandler('nexttrack', function () {
      deps.getApi().next()
    })
    navigator.mediaSession.setActionHandler('seekto', function (details) {
      if (details && typeof details.seekTime === 'number') deps.getApi().seek(details.seekTime)
    })
  } catch (error) {
    // Older browsers expose a partial action list.
  }
}

  return {
    syncMediaSession: syncMediaSession,
    syncMediaPosition: syncMediaPosition,
    noteMediaTimelineReady: noteMediaTimelineReady,
    markTimelineReady: markTimelineReady,
    resetTimeline: resetTimeline,
    syncMediaHandlers: syncMediaHandlers,
  }
}

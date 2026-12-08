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

// ── media session (system media keys, lock screen, OS media panel) ──

function mediaPositionState() {
  var duration = Number(deps.getState().duration)
  if (!(duration > 0) && mediaTimelineReady && deps.getAudio() !== null && isFinite(deps.getAudio().duration) && deps.getAudio().duration > 0) {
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
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return
  var item = deps.currentItem()
  try {
    if (item === null) {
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
      if (publishMediaMetadata(item, artwork) && key !== mediaMetadataKey) {
        mediaMetadataKey = key
        artworkPipeline.cancel()
        if (needsFetch) artworkPipeline.schedule(item, artworkSrc, key)
      }
    }
    if (typeof navigator.mediaSession.setPlaybackState === 'function') {
      navigator.mediaSession.setPlaybackState(deps.getState().playing ? 'playing' : 'paused')
    }
  } catch (error) {
    // Media Session is best effort.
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

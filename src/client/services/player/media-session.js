/**
 * 媒体会话：Media Session / Windows SMTC 的 metadata、artwork 与位置状态。
 *
 * 从 createPlayer 内部提出；state/audio/currentItem/api 由 deps 提供，私有状态留在本文件。
 */

function createMediaSession(deps) {
var lastPositionSync = 0
var mediaMetadataKey = ''
var mediaArtworkCache = new Map()
var mediaArtworkTimer = 0
var mediaArtworkController = null
var mediaArtworkToken = 0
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
    // SMTC card when position deps.getState() is cleared before the next metadata lands.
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

/** Folia's ordering: a valid position deps.getState() must exist before metadata is replaced. */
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

var MEDIA_ARTWORK_MAX = 512
var MEDIA_ARTWORK_DELAY_MS = 1500
var MEDIA_ARTWORK_CACHE_MAX = 24

function mediaArtworkSrc(item) {
  if (item === null || typeof item !== 'object') return ''
  // Online tracks deliberately have hasCover=false: their art is a provider URL or a
  // self-hosted coverArtId, both resolved by trackCoverSrc(). Checking hasCover alone
  // dropped all online artwork from Windows SMTC (the panel still showed it).
  var src = typeof trackCoverSrc === 'function'
    ? trackCoverSrc(item)
    : item.hasCover === true && item.path ? coverUrl(item.path) : ''
  if (typeof src !== 'string' || src === '') return ''
  try {
    return new URL(src, window.location.href).href
  } catch (error) {
    return src
  }
}

function mediaArtworkIsDirect(item, src) {
  // Local embedded covers already work as /music/cover URLs. Provider proxies do not:
  // SMTC's image loader fails on the long proxy URL even though it returns image bytes.
  return /^data:/i.test(src) || (!item.onlineProvider && item.hasCover === true)
}

function mediaMetadataFor(item, artwork) {
  return new MediaMetadata({
    title: item.title,
    artist: item.artist || '',
    album: item.album || '',
    artwork: artwork
  })
}

function cancelMediaArtwork() {
  mediaArtworkToken += 1
  if (mediaArtworkTimer !== 0) {
    window.clearTimeout(mediaArtworkTimer)
    mediaArtworkTimer = 0
  }
  if (mediaArtworkController !== null) {
    try { mediaArtworkController.abort() } catch (error) { /* already gone */ }
    mediaArtworkController = null
  }
}

function rememberMediaArtwork(src, art) {
  mediaArtworkCache.delete(src)
  mediaArtworkCache.set(src, art)
  while (mediaArtworkCache.size > MEDIA_ARTWORK_CACHE_MAX) {
    var oldest = mediaArtworkCache.keys().next().value
    if (oldest === undefined) break
    mediaArtworkCache.delete(oldest)
  }
}

function imageFromBlob(blob) {
  if (typeof createImageBitmap === 'function') {
    return createImageBitmap(blob).then(function (bitmap) {
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        close: function () { if (typeof bitmap.close === 'function') bitmap.close() },
      }
    })
  }
  return new Promise(function (resolve, reject) {
    var objectUrl = URL.createObjectURL(blob)
    var image = new Image()
    image.onload = function () {
      resolve({
        source: image,
        width: image.naturalWidth || image.width,
        height: image.naturalHeight || image.height,
        close: function () { URL.revokeObjectURL(objectUrl) },
      })
    }
    image.onerror = function () {
      URL.revokeObjectURL(objectUrl)
      reject(new Error('artwork decode failed'))
    }
    image.src = objectUrl
  })
}

async function artworkDataFromBlob(blob) {
  var image = await imageFromBlob(blob)
  try {
    var width = Number(image.width) || 0
    var height = Number(image.height) || 0
    if (width <= 0 || height <= 0) throw new Error('empty artwork')
    var scale = Math.min(1, MEDIA_ARTWORK_MAX / Math.max(width, height))
    var canvasWidth = Math.max(1, Math.round(width * scale))
    var canvasHeight = Math.max(1, Math.round(height * scale))
    var canvas = document.createElement('canvas')
    canvas.width = canvasWidth
    canvas.height = canvasHeight
    var context = canvas.getContext('2d')
    if (context === null) throw new Error('canvas unavailable')
    context.drawImage(image.source, 0, 0, canvasWidth, canvasHeight)
    return {
      src: canvas.toDataURL('image/jpeg', 0.86),
      sizes: String(canvasWidth) + 'x' + String(canvasHeight),
    }
  } finally {
    if (typeof image.close === 'function') image.close()
  }
}

function scheduleMediaArtwork(item, src, key) {
  cancelMediaArtwork()
  var token = mediaArtworkToken
  mediaArtworkTimer = window.setTimeout(function () {
    mediaArtworkTimer = 0
    if (token !== mediaArtworkToken || mediaMetadataKey !== key) return
    var controller = typeof AbortController === 'function' ? new AbortController() : null
    mediaArtworkController = controller
    var timeout = window.setTimeout(function () {
      if (controller !== null) {
        try { controller.abort() } catch (error) { /* already gone */ }
      }
    }, 12000)
    fetch(src, {
      credentials: 'include',
      ...(controller === null ? {} : { signal: controller.signal }),
    })
      .then(function (response) {
        if (response.ok !== true) throw new Error('artwork HTTP ' + response.status)
        return response.blob()
      })
      .then(artworkDataFromBlob)
      .then(function (art) {
        if (token !== mediaArtworkToken || mediaMetadataKey !== key) return
        rememberMediaArtwork(src, art)
        try {
          if (publishMediaMetadata(item, [art]) && typeof navigator.mediaSession.setPlaybackState === 'function') {
            navigator.mediaSession.setPlaybackState(deps.getState().playing ? 'playing' : 'paused')
          }
        } catch (error) {
          // Media Session is best effort.
        }
      })
      .catch(function () {
        // Leave the no-artwork metadata rather than handing SMTC a URL it cannot load.
      })
      .finally(function () {
        window.clearTimeout(timeout)
        if (mediaArtworkController === controller) mediaArtworkController = null
      })
  }, MEDIA_ARTWORK_DELAY_MS)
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
        cancelMediaArtwork()
        navigator.mediaSession.metadata = null
      }
    } else if (typeof MediaMetadata !== 'undefined') {
      var artworkSrc = mediaArtworkSrc(item)
      var key = [item.path, item.title, item.artist, item.album, artworkSrc].join('\u0001')
      var artwork = []
      var needsFetch = false
      if (artworkSrc !== '') {
        if (mediaArtworkIsDirect(item, artworkSrc)) {
          artwork = [{ src: artworkSrc, sizes: '512x512' }]
        } else {
          var cached = mediaArtworkCache.get(artworkSrc)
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
        cancelMediaArtwork()
        if (needsFetch) scheduleMediaArtwork(item, artworkSrc, key)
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

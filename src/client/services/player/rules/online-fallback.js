/**
 * Pure decisions for an online stream that cannot stay in MediaSource.
 *
 * Chromium gives an audio SourceBuffer roughly 12 MiB. A long 320 kbps track is
 * larger than that, so the player must stream it through the media element instead
 * of appending the whole file. These helpers keep the threshold and the resume
 * decision testable without a browser.
 */

var MP_MSE_MAX_STREAM_BYTES = 10 * 1024 * 1024

function mpDesktopPlayback() {
  return typeof window !== 'undefined' && window.location && window.location.protocol === 'dsh-app:'
}

/** Only the desktop protocol loses Content-Length. Never accept a remote address here. */
function mpDesktopMediaUrl(headers) {
  if (!mpDesktopPlayback() || !headers || typeof headers.get !== 'function') return ''
  var url = headers.get('x-music-seek-url') || ''
  return /^http:\/\/127\.0\.0\.1:\d{1,5}\/media\/[a-f0-9]{48}$/.test(url) ? url : ''
}

function mpOnlineRequestHeaders() {
  return mpDesktopPlayback() ? { 'x-music-seek-after': String(MP_MSE_MAX_STREAM_BYTES) } : {}
}

/**
 * Total bytes of the resource. The Host's own `x-music-total-bytes` wins: the desktop shell
 * relays our responses without connection-level headers (it strips `content-length`), so a
 * stream's declared length only reaches the page under the custom name.
 */
function mpStreamTotalBytes(headers) {
  if (!headers || typeof headers.get !== 'function') return null
  var declared = Number(headers.get('x-music-total-bytes'))
  if (isFinite(declared) && declared > 0) return declared
  var range = headers.get('content-range')
  if (typeof range === 'string' && range !== '') {
    var slash = range.lastIndexOf('/')
    if (slash >= 0) {
      var total = Number(range.slice(slash + 1))
      if (isFinite(total) && total > 0) return total
    }
  }
  var length = Number(headers.get('content-length'))
  return isFinite(length) && length > 0 ? length : null
}

function mpMseStreamTooLarge(headers, limit) {
  var cap = typeof limit === 'number' && isFinite(limit) && limit > 0 ? limit : MP_MSE_MAX_STREAM_BYTES
  var total = mpStreamTotalBytes(headers)
  return total !== null && total > cap
}

/**
 * Where an MSE session that cannot continue goes. Direct is the element's own route — Folia
 * hands the media element a URL and lets it read as it goes. Buffering into a Blob only pays
 * off for a file known to be small: an unreadable size may be tens of megabytes, and those
 * never finish as a Blob behind the desktop shell (issue: lossless track > 20 MB).
 */
function mpMseFallbackRoute(headers, limit) {
  var total = mpStreamTotalBytes(headers)
  if (total === null) return 'direct'
  return mpMseStreamTooLarge(headers, limit) ? 'direct' : 'blob'
}

/**
 * What the listener asked for at the moment MSE failed. A pending autoplay, an
 * already-playing deck, or an element that is mid-play all mean "keep going"; a
 * deliberate pause means "stay paused". The position is kept separately so direct
 * playback can resume where MSE stopped.
 */
function mpFallbackPlaybackState(input) {
  var source = input || {}
  var shouldResume = source.pendingAutoplay === true || source.playing === true ||
    (source.paused === false && source.ended !== true)
  var seconds = Number(source.currentTime)
  var resumeAt = isFinite(seconds) && seconds > 0.5 ? seconds : null
  return { shouldResume: shouldResume, resumeAt: resumeAt }
}

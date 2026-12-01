/**
 * Shared RAF gate ported from Folia src/utils/frameRateLimiter.ts.
 * A single queue means all visualizer callbacks flush on the same allowed frame.
 */
var MP_FRAME_RATE_OPTIONS = [60, 90, 120]
var MP_FRAME_RATE_STORAGE_KEY = 'dsh_music_visualizer_frame_rate'
var MP_FRAME_INTERVAL_TOLERANCE_MS = 1
var mpInstalledFrameLimiter = null

function mpParseFrameRate(value) {
  if (value === 'off' || value === 'auto' || value === null || value === undefined) return 'off'
  var parsed = Number(value)
  return MP_FRAME_RATE_OPTIONS.indexOf(parsed) >= 0 ? parsed : 'off'
}

function mpShouldProcessFrameAtRate(timestampMs, lastProcessedTimestampMs, frameRate) {
  if (frameRate === 'off') return true
  var intervalMs = 1000 / frameRate - MP_FRAME_INTERVAL_TOLERANCE_MS
  return lastProcessedTimestampMs === 0 || timestampMs - lastProcessedTimestampMs >= intervalMs
}

function mpCreateFrameRateLimitedRaf(nativeRequest, nativeCancel, initialFrameRate) {
  var frameRate = initialFrameRate
  var nextHandle = 1
  var nativeFrameHandle = null
  var lastProcessedTimestamp = 0
  var callbacks = new Map()
  function scheduleNativeFrame() {
    if (nativeFrameHandle !== null || callbacks.size === 0) return
    nativeFrameHandle = nativeRequest(processNativeFrame)
  }
  function processNativeFrame(timestamp) {
    nativeFrameHandle = null
    if (!mpShouldProcessFrameAtRate(timestamp, lastProcessedTimestamp, frameRate)) {
      scheduleNativeFrame()
      return
    }
    lastProcessedTimestamp = timestamp
    var handles = Array.from(callbacks.keys())
    for (var i = 0; i < handles.length; i += 1) {
      var callback = callbacks.get(handles[i])
      if (callback === undefined) continue
      callbacks.delete(handles[i])
      try { callback(timestamp) } catch (error) { setTimeout(function () { throw error }, 0) }
    }
    scheduleNativeFrame()
  }
  return {
    requestAnimationFrame: function (callback) {
      var handle = nextHandle
      nextHandle += 1
      callbacks.set(handle, callback)
      scheduleNativeFrame()
      return handle
    },
    cancelAnimationFrame: function (handle) {
      callbacks.delete(handle)
      if (callbacks.size === 0 && nativeFrameHandle !== null) {
        nativeCancel(nativeFrameHandle)
        nativeFrameHandle = null
      }
    },
    setFrameRate: function (nextFrameRate) {
      frameRate = nextFrameRate
      lastProcessedTimestamp = 0
      if (nativeFrameHandle !== null) { nativeCancel(nativeFrameHandle); nativeFrameHandle = null }
      scheduleNativeFrame()
    },
    getFrameRate: function () { return frameRate },
  }
}

function mpRestoreGlobalFrameRateLimiter() {
  if (typeof window === 'undefined') return
  if (window.__dshMusicNativeRAF) window.requestAnimationFrame = window.__dshMusicNativeRAF
  if (window.__dshMusicNativeCAF) window.cancelAnimationFrame = window.__dshMusicNativeCAF
  mpInstalledFrameLimiter = null
}

function mpSetGlobalFrameRate(frameRate) {
  if (typeof window === 'undefined') return
  var rate = mpParseFrameRate(frameRate)
  if (rate === 'off') { mpRestoreGlobalFrameRateLimiter(); return }
  if (mpInstalledFrameLimiter !== null) { mpInstalledFrameLimiter.setFrameRate(rate); return }
  window.__dshMusicNativeRAF = window.__dshMusicNativeRAF || window.requestAnimationFrame
  window.__dshMusicNativeCAF = window.__dshMusicNativeCAF || window.cancelAnimationFrame
  var nativeRequest = function (cb) { return window.__dshMusicNativeRAF.call(window, cb) }
  var nativeCancel = function (handle) { window.__dshMusicNativeCAF.call(window, handle) }
  mpInstalledFrameLimiter = mpCreateFrameRateLimitedRaf(nativeRequest, nativeCancel, rate)
  window.requestAnimationFrame = mpInstalledFrameLimiter.requestAnimationFrame
  window.cancelAnimationFrame = mpInstalledFrameLimiter.cancelAnimationFrame
}

function mpApplyVisualizerFrameRate() {
  try { mpSetGlobalFrameRate(prefsStore.get().visualizerFrameRate) } catch (error) {}
}

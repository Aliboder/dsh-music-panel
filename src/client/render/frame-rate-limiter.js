/**
 * Shared RAF gate ported from Folia src/utils/frameRateLimiter.ts.
 * A single queue means all visualizer callbacks flush on the same allowed frame.
 */
var MP_FRAME_RATE_OPTIONS = [60, 90, 120]
var MP_CHAT_FRAME_RATE_OPTIONS = [15, 24, 30, 60]
var MP_FRAME_RATE_STORAGE_KEY = 'dsh_music_visualizer_frame_rate'
var MP_FRAME_INTERVAL_TOLERANCE_MS = 1
var mpInstalledFrameLimiter = null

function mpParseFrameRate(value) {
  if (value === 'off' || value === 'auto' || value === null || value === undefined) return 'off'
  var parsed = Number(value)
  return MP_FRAME_RATE_OPTIONS.indexOf(parsed) >= 0 ? parsed : 'off'
}

function mpParseChatFrameRate(value) {
  var rate = typeof value === 'string' ? Number(value) : value
  return MP_CHAT_FRAME_RATE_OPTIONS.includes(rate) ? rate : 'off'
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
  var hidden = false
  function scheduleNativeFrame() {
    if (hidden || nativeFrameHandle !== null || callbacks.size === 0) return
    nativeFrameHandle = nativeRequest(processNativeFrame)
  }
  function processNativeFrame(timestamp) {
    nativeFrameHandle = null
    if (!mpShouldProcessFrameAtRate(timestamp, lastProcessedTimestamp, frameRate)) {
      scheduleNativeFrame()
      return
    }
    // 按目标时钟推进，90/120 Hz 时保留不足一帧的余量。
    var interval = frameRate === 'off' ? 0 : 1000 / frameRate
    lastProcessedTimestamp = !lastProcessedTimestamp || !interval || timestamp - lastProcessedTimestamp > interval * 2
      ? timestamp : lastProcessedTimestamp + interval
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
    setHidden: function (next) {
      if (hidden === next) return
      hidden = next
      if (nativeFrameHandle !== null) { nativeCancel(nativeFrameHandle); nativeFrameHandle = null }
      lastProcessedTimestamp = 0
      scheduleNativeFrame()
    },
    setFrameRate: function (nextFrameRate) {
      if (frameRate === nextFrameRate) return
      frameRate = nextFrameRate
      lastProcessedTimestamp = 0
      if (nativeFrameHandle !== null) { nativeCancel(nativeFrameHandle); nativeFrameHandle = null }
      scheduleNativeFrame()
    },
    getFrameRate: function () { return frameRate },
  }
}

// 调度器随视觉组件使用，不劫持宿主窗口的 RAF。关掉限帧时保留待处理的 handle。
// 环境歌词与播放页可能短暂重叠。只有单独显示聊天背景时采用较低的上限。
var mpChatFrames = 0
var mpPlayerFrames = 0
var mpScreenHidden = false

function mpUseStageFrameRate(chat) {
  if (chat) mpChatFrames++
  else mpPlayerFrames++
  mpApplyVisualizerFrameRate()
  return function () {
    if (chat) mpChatFrames--
    else mpPlayerFrames--
    mpApplyVisualizerFrameRate()
  }
}

function mpTrackFrameVisibility() {
  if (typeof document === 'undefined' || !document.addEventListener) return
  function sync() {
    mpScreenHidden = document.hidden === true
    if (mpInstalledFrameLimiter) mpInstalledFrameLimiter.setHidden(mpScreenHidden)
  }
  sync()
  document.addEventListener('visibilitychange', sync)
  return function () { document.removeEventListener('visibilitychange', sync) }
}

function mpEffectiveFrameRate(value, chatRate) {
  var base = mpParseFrameRate(value)
  var cap = mpParseChatFrameRate(chatRate)
  if (!mpChatFrames || mpPlayerFrames || cap === 'off') return base
  return base === 'off' ? cap : Math.min(base, cap)
}

function mpSetGlobalFrameRate(frameRate) {
  if (typeof window === 'undefined') return
  var rate = mpEffectiveFrameRate(frameRate, typeof prefsStore === 'undefined' ? null : prefsStore.get().chatLyricsFrameRate)
  if (mpInstalledFrameLimiter) mpInstalledFrameLimiter.setFrameRate(rate)
  else mpInstalledFrameLimiter = mpCreateFrameRateLimitedRaf(
    function (cb) { return window.requestAnimationFrame(cb) },
    function (id) { window.cancelAnimationFrame(id) }, rate)
  mpInstalledFrameLimiter.setHidden(mpScreenHidden)
  if (typeof FOLIA_STYLES !== 'undefined' && FOLIA_STYLES && FOLIA_STYLES.setStageFrameRate) FOLIA_STYLES.setStageFrameRate(rate)
}

function mpRequestVisualFrame(callback) {
  if (!mpInstalledFrameLimiter) mpApplyVisualizerFrameRate()
  return mpInstalledFrameLimiter.requestAnimationFrame(callback)
}

function mpCancelVisualFrame(id) {
  if (mpInstalledFrameLimiter) mpInstalledFrameLimiter.cancelAnimationFrame(id)
}

function mpApplyVisualizerFrameRate() {
  try { mpSetGlobalFrameRate(prefsStore.get().visualizerFrameRate) } catch (error) {}
}

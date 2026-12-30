/**
 * Client-side HiFi transport.
 *
 * The host owns mpv; this module is the thin HTTP adapter and the virtual clock the
 * player uses while mpv is sounding. Local tracks and Navidrome can use this route.
 */

var mpHifi = {
  active: false,
  blocked: false,
  itemPath: '',
  trackKey: '',
  songKey: '',
  position: 0,
  duration: 0,
  playing: false,
  status: 'idle',
  sampledAt: 0,
  endedKey: '',
  timer: null,
  inFlight: null,
  loading: null,
  handlers: null,
}

function mpHifiReset() {
  mpHifi.blocked = false
}

function mpHifiEligible(item) {
  if (mpHifi.blocked) return false
  if (!item || typeof item.path !== 'string' || item.path === '') return false
  if (item.onlineProvider === 'navidrome' && typeof item.onlineId === 'string' && item.onlineId !== '') {
    return readPrefs().hifiEnabled === true
  }
  if (item.onlineProvider || item.path.indexOf('online:') === 0) return false
  return readPrefs().hifiEnabled === true
}

function mpHifiActive() {
  return mpHifi.active === true
}

function mpHifiPosition() {
  if (!mpHifi.active) return 0
  if (mpHifi.playing && mpHifi.sampledAt > 0) {
    return mpHifi.position + (Date.now() - mpHifi.sampledAt) / 1000
  }
  return mpHifi.position
}

function mpHifiDuration() {
  return mpHifi.duration
}

/** 外部播放器是否真的在放（不看 UI 状态）：playing 的判据从这里来。 */
function mpHifiPlayingNow() {
  return mpHifi.active === true && mpHifi.playing === true
}

function mpHifiSetHandlers(handlers) {
  mpHifi.handlers = handlers
}

function mpHifiNotifyState() {
  if (mpHifi.handlers && typeof mpHifi.handlers.onState === 'function') {
    mpHifi.handlers.onState({
      active: mpHifi.active,
      playing: mpHifi.playing,
      position: mpHifiPosition(),
      duration: mpHifi.duration,
      status: mpHifi.status,
    })
  }
}

function mpHifiStopTimer() {
  mpHifi.inFlight = null
  if (mpHifiVolumeTimer !== null) clearTimeout(mpHifiVolumeTimer)
  mpHifiVolumeTimer = null
  mpHifiVolumePending = null
  if (mpHifi.timer !== null) {
    clearInterval(mpHifi.timer)
    mpHifi.timer = null
  }
}

function mpHifiStop() {
  mpLibraryTools().nextHifiAttempt()
  mpHifi.loading = null
  mpHifiStopTimer()
  var wasActive = mpHifi.active
  mpHifi.active = false
  mpHifi.playing = false
  mpHifi.status = 'stopped'
  mpHifi.itemPath = ''
  mpHifi.trackKey = ''
  mpHifi.songKey = ''
  mpHifi.position = 0
  mpHifi.duration = 0
  mpHifi.sampledAt = 0
  mpHifi.endedKey = ''
  if (wasActive) {
    postJson(API + 'hifi/stop', {}).catch(function () {})
    mpHifiNotifyState()
  }
}

function mpHifiApplyState(state) {
  if (!state || typeof state !== 'object') return
  if (state.trackKey && mpHifi.trackKey && state.trackKey !== mpHifi.trackKey) return
  mpHifi.status = String(state.status || mpHifi.status)
  mpHifi.playing = state.status === 'playing' && state.paused !== true
  if (isFinite(Number(state.positionSec))) {
    mpHifi.position = Number(state.positionSec)
    mpHifi.sampledAt = Date.now()
  }
  if (isFinite(Number(state.durationSec)) && Number(state.durationSec) > 0) {
    mpHifi.duration = Number(state.durationSec)
  }
  if (state.status === 'ended' && mpHifi.endedKey !== mpHifi.trackKey) {
    mpHifi.endedKey = mpHifi.trackKey
    mpHifi.playing = false
    mpHifiNotifyState()
    if (mpHifi.handlers && typeof mpHifi.handlers.onEnded === 'function') mpHifi.handlers.onEnded()
    return
  }
  mpHifiNotifyState()
}

function mpHifiPoll() {
  if (!mpHifi.active || mpHifi.loading || mpHifi.inFlight) return
  var poll = mpHifi.inFlight = getJson(API + 'hifi/session')
  return poll
    .then(function (body) {
      if (mpHifi.inFlight !== poll) return
      mpHifiApplyState(body.state)
      if (mpHifi.inFlight === poll && body.clock && body.clock.trackKey === mpHifi.trackKey) {
        mpHifi.position = Number(body.clock.positionSec) || mpHifi.position
        mpHifi.sampledAt = Number(body.clock.sampledAtMs) || Date.now()
        // The state snapshot's positionSec only moves when another state field
        // changes; the clock is the value the player must follow.
        if (mpHifi.active) mpHifiNotifyState()
      }
    })
    .catch(function () {})
    .finally(function () { if (mpHifi.inFlight === poll) mpHifi.inFlight = null })
}

function mpHifiStartTimer() {
  if (mpHifi.timer !== null) return
  mpHifi.timer = setInterval(mpHifiPoll, 500)
}

var mpHifiVolumeTimer = null
var mpHifiVolumePending = null

/**
 * 音量滑动时合并请求：每 90ms 最多发一次 configure，发的是最后一次的值。
 * 之前每个 input 事件都发一次 HTTP，滑起来会滞后（用户说的"不灵敏"）。
 */
function mpHifiFlushVolume() {
  var pending = mpHifiVolumePending
  mpHifiVolumePending = null
  if (!mpHifi.active || pending === null) return
  mpHifiConfigure(readPrefs(), pending).catch(function () {})
}

/**
 * 音量滑动：第一次立即发（手感跟手），之后每 90ms 最多补发一次最后的值，
 * 避免每个 input 事件都发 HTTP 造成滞后。
 */
function mpHifiSendVolume(value, muted) {
  if (!mpHifi.active) return
  mpHifiVolumePending = { volume: value, muted: muted === true }
  if (mpHifiVolumeTimer !== null) return
  mpHifiFlushVolume()
  mpHifiVolumeTimer = setTimeout(function tick() {
    mpHifiVolumeTimer = null
    if (!mpHifi.active || mpHifiVolumePending === null) return
    mpHifiFlushVolume()
    mpHifiVolumeTimer = setTimeout(tick, 90)
  }, 90)
}

function mpHifiConfigure(prefs, output) {
  // 关闭软件音量时 mpv 固定 100%，零音量必须显式静音才能保持无声。
  var muted = output.muted === true || (prefs.hifiSoftwareVolume !== true && output.volume === 0)
  return hifiConfigure(mpLibraryTools().selectHifiEngineConfig({
    mpvPath: '',
    audioDevice: prefs.hifiDevice,
    exclusive: prefs.hifiExclusive !== false,
    dsdMode: prefs.hifiDsdMode,
    softwareVolume: prefs.hifiSoftwareVolume === true,
  }, output.volume, muted))
}

async function mpHifiLoad(item, startSec, autoplay, output) {
  mpHifiStopTimer()
  var tools = mpLibraryTools()
  var attempt = tools.nextHifiAttempt()
  var intent = mpHifi.loading = { play: autoplay === true }
  var trackKey = String(item.path) + '#' + Date.now() + '-' + attempt
  var songKey = String(item.path)
  mpHifi.active = true
  mpHifi.itemPath = String(item.path)
  mpHifi.trackKey = trackKey
  mpHifi.songKey = songKey
  mpHifi.position = Number(startSec) || 0
  mpHifi.duration = Number(item.durationSec) || 0
  mpHifi.playing = false
  mpHifi.status = 'loading'
  mpHifi.sampledAt = Date.now()
  mpHifi.endedKey = ''
  var navidrome = item.onlineProvider === 'navidrome' && typeof item.onlineId === 'string' && item.onlineId !== ''
  var navidromeUrl = ''
  if (navidrome) {
    try {
      navidromeUrl = new URL(onlineStreamUrl('navidrome', item.onlineId), window.location.href).toString()
    } catch (error) {
      navidromeUrl = ''
    }
  }
  try {
    await mpHifiConfigure(readPrefs(), output)
    if (!tools.isCurrentHifiAttempt(attempt)) return
    // Folia runHifiLoad 一律暂停载入。DSH 还要等 HTTP 返回后应用用户最后一次暂停或跳转。
    var position = mpHifi.position
    await postJson(API + 'hifi/load', {
      ...(navidrome ? { url: navidromeUrl, fileName: item.title || 'stream' } : { path: item.path }),
      trackKey: trackKey, songKey: songKey, startSec: position, paused: true, loopFile: false,
    })
    if (!tools.isCurrentHifiAttempt(attempt)) return
    while (mpHifi.position !== position) {
      position = mpHifi.position
      await postJson(API + 'hifi/seek', { positionSec: position })
      if (!tools.isCurrentHifiAttempt(attempt)) return
    }
    mpHifi.loading = null
    mpHifiStartTimer()
    mpHifi.playing = intent.play
    mpHifi.status = intent.play ? 'playing' : 'paused'
    mpHifi.sampledAt = Date.now()
    mpHifiNotifyState()
    if (intent.play && tools.isCurrentHifiAttempt(attempt) && mpHifi.playing) await postJson(API + 'hifi/play', {})
    return true
  } catch (error) {
    if (!tools.isCurrentHifiAttempt(attempt)) return
    mpHifi.blocked = true
    mpHifiStop()
    return false
  }
}

function mpHifiPlay() {
  if (!mpHifi.active) return Promise.resolve(false)
  mpHifi.inFlight = null
  if (mpHifi.loading) {
    mpHifi.loading.play = true
    return Promise.resolve(true)
  }
  mpHifi.playing = true
  mpHifi.status = 'playing'
  mpHifi.sampledAt = Date.now()
  mpHifiNotifyState()
  return postJson(API + 'hifi/play', {}).catch(function () { return null })
}

function mpHifiPause() {
  if (!mpHifi.active) return Promise.resolve(false)
  mpHifi.inFlight = null
  if (mpHifi.loading) mpHifi.loading.play = false
  mpHifi.position = mpHifiPosition()
  mpHifi.playing = false
  mpHifi.status = 'paused'
  mpHifi.sampledAt = Date.now()
  mpHifiNotifyState()
  return postJson(API + 'hifi/pause', {}).catch(function () { return null })
}

function mpHifiSeek(seconds) {
  if (!mpHifi.active) return Promise.resolve(false)
  mpHifi.inFlight = null
  var target = Math.max(0, Number(seconds) || 0)
  if (mpHifi.duration > 0) target = Math.min(target, mpHifi.duration)
  mpHifi.position = target
  mpHifi.sampledAt = Date.now()
  if (mpHifi.loading) return Promise.resolve(true)
  return postJson(API + 'hifi/seek', { positionSec: target }).catch(function () { return null })
}

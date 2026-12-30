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
  clock: null,
  clockSeq: -1,
  stateSeq: -1,
  duration: 0,
  playing: false,
  status: 'idle',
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
  return mpHifi.active && mpHifi.clock ? mpHifi.clock.read() : 0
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
  mpHifi.clock = null
  mpHifi.duration = 0
  mpHifi.endedKey = ''
  if (wasActive) {
    postJson(API + 'hifi/stop', {}).catch(function () {})
    mpHifiNotifyState()
  }
}

function mpHifiApplyState(state, update) {
  // Host 返回两份独立快照。状态决定播放键，时钟决定位置，缓冲时二者的 paused 可以不同。
  var hasState = state && state.trackKey === mpHifi.trackKey &&
    (!Number.isFinite(state.seq) || state.seq > mpHifi.stateSeq)
  var hasClock = update && update.trackKey === mpHifi.trackKey && Number.isFinite(update.positionSec) &&
    (!Number.isFinite(update.seq) || update.seq > mpHifi.clockSeq)
  if (!hasState && !hasClock) return
  var clock = mpHifi.clock
  var wasPlaying = mpHifi.playing
  if (hasState) {
    if (Number.isFinite(state.seq)) mpHifi.stateSeq = state.seq
    mpHifi.status = String(state.status || mpHifi.status)
    mpHifi.playing = state.status === 'playing' && state.paused !== true
    if (Number.isFinite(state.durationSec) && state.durationSec > 0) {
      mpHifi.duration = state.durationSec
      clock.setDuration(state.durationSec)
    }
    if (state.status !== 'ended') mpHifi.endedKey = ''
  }
  if (hasClock && Number.isFinite(update.seq)) mpHifi.clockSeq = update.seq
  var ended = hasState && state.status === 'ended' && mpHifi.endedKey !== mpHifi.trackKey
  if (ended) {
    mpHifi.endedKey = mpHifi.trackKey
    clock.sync({ positionSec: mpHifi.duration || clock.read(), paused: true })
  } else if (hasClock) {
    var ageSec = update.paused ? 0 : mpLibraryTools().clockUpdateAgeSec(update, Date.now())
    clock.sync({
      positionSec: update.positionSec + ageSec,
      paused: update.paused,
      holdBackward: update.reason === 'tick',
    })
  } else if (hasState && wasPlaying !== mpHifi.playing) {
    clock.sync({ positionSec: clock.read(), paused: !mpHifi.playing })
  }
  mpHifiNotifyState()
  if (ended && mpHifi.handlers && typeof mpHifi.handlers.onEnded === 'function') mpHifi.handlers.onEnded()
}

function mpHifiPoll() {
  if (!mpHifi.active || mpHifi.loading || mpHifi.inFlight) return
  var poll = mpHifi.inFlight = getJson(API + 'hifi/session')
  return poll
    .then(function (body) {
      if (mpHifi.inFlight !== poll) return
      mpHifiApplyState(body.state, body.clock)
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
  mpHifi.duration = Number(item.durationSec) || 0
  mpHifi.clock = tools.createHifiClock()
  mpHifi.clock.sync({ positionSec: startSec, paused: true, durationSec: mpHifi.duration })
  mpHifi.stateSeq = mpHifi.clockSeq = -1
  mpHifi.playing = false
  mpHifi.status = 'loading'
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
    var position = mpHifiPosition()
    await postJson(API + 'hifi/load', {
      ...(navidrome ? { url: navidromeUrl, fileName: item.title || 'stream' } : { path: item.path }),
      trackKey: trackKey, songKey: songKey, startSec: position, paused: true, loopFile: false,
    })
    if (!tools.isCurrentHifiAttempt(attempt)) return
    while (mpHifiPosition() !== position) {
      position = mpHifiPosition()
      await postJson(API + 'hifi/seek', { positionSec: position })
      if (!tools.isCurrentHifiAttempt(attempt)) return
    }
    mpHifi.loading = null
    mpHifiStartTimer()
    mpHifi.playing = intent.play
    mpHifi.status = intent.play ? 'playing' : 'paused'
    mpHifi.clock.sync({ positionSec: position, paused: !intent.play })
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
  mpHifi.clock.sync({ positionSec: mpHifiPosition(), paused: false })
  mpHifiNotifyState()
  return postJson(API + 'hifi/play', {}).catch(function () { return null })
}

function mpHifiPause() {
  if (!mpHifi.active) return Promise.resolve(false)
  mpHifi.inFlight = null
  if (mpHifi.loading) mpHifi.loading.play = false
  mpHifi.clock.sync({ positionSec: mpHifiPosition(), paused: true })
  mpHifi.playing = false
  mpHifi.status = 'paused'
  mpHifiNotifyState()
  return postJson(API + 'hifi/pause', {}).catch(function () { return null })
}

function mpHifiSeek(seconds) {
  if (!mpHifi.active) return Promise.resolve(false)
  mpHifi.inFlight = null
  var target = Math.max(0, Number(seconds) || 0)
  if (mpHifi.duration > 0) target = Math.min(target, mpHifi.duration)
  mpHifi.clock.sync({ positionSec: target, paused: !mpHifi.playing })
  if (mpHifi.loading) return Promise.resolve(true)
  return postJson(API + 'hifi/seek', { positionSec: target }).catch(function () { return null })
}

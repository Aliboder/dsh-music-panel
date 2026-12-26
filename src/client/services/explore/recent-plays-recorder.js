/**
 * 播放器侧的「最近播放 / 再听一次」上报：Folia useRecentPlaysRecorder.ts 的移植。
 * 听到 5 秒算播放过；听到 min(半首, 4 分钟) 算一次听过，之后每多听整首再算一次；
 * 暂停时间与 seek 不计。只在客户端记录，面板折叠也一直在跑（跟着插件生命周期启动）。
 */

var MP_PLAYS_PLAY_SECONDS = 5
var MP_PLAYS_LISTEN_SHARE = 0.5
var MP_PLAYS_LISTEN_AT_MOST_SECONDS = 4 * 60
var MP_PLAYS_USUAL_SECONDS = 4 * 60
var MP_PLAYS_MAX_STEP_SECONDS = 2

function mpPlaysAccountOf(provider) {
  try {
    var info = (onlineStore.get().providers || {})[provider] || {}
    return String(info.libraryScope || info.accountId || (info.user && info.user.id) || info.nickname || '')
  } catch (error) { return '' }
}

function startRecentPlaysRecorder() {
  if (typeof player === 'undefined' || player === null || typeof player.subscribeTime !== 'function') {
    return function () {}
  }
  var state = { key: '', heard: 0, reports: 0, last: 0, lengthSeconds: MP_PLAYS_USUAL_SECONDS }

  function currentTrack() {
    try {
      var snap = player.getSnapshot()
      var track = snap && Array.isArray(snap.queue) ? snap.queue[snap.index] : null
      if (!track || !track.onlineProvider || track.onlineProvider === 'local') return null
      return track
    } catch (error) { return null }
  }

  function playbackTime() {
    try {
      if (typeof player.getPlaybackTime === 'function') {
        var playback = player.getPlaybackTime()
        if (playback && isFinite(playback.currentTime)) return Number(playback.currentTime)
      }
      var time = player.getTime()
      return time && isFinite(time.currentTime) ? Number(time.currentTime) : null
    } catch (error) { return null }
  }

  function dueAt(reports) {
    var length = state.lengthSeconds
    if (reports === 0) return MP_PLAYS_PLAY_SECONDS
    return Math.min(length * MP_PLAYS_LISTEN_SHARE, MP_PLAYS_LISTEN_AT_MOST_SECONDS) + (reports - 1) * length
  }

  function tick() {
    var track = currentTrack()
    if (!track) { state.key = ''; return }
    var key = mpPlaysAccountOf(track.onlineProvider) + ':' + String(track.onlineProvider) + ':' + String(track.onlineId || track.id || '')
    if (state.key !== key) {
      state.key = key
      state.heard = 0
      state.reports = 0
      state.last = 0
      var length = Number(track.durationMs) ? Number(track.durationMs) / 1000 : Number(track.durationSec) || 0
      state.lengthSeconds = Math.max(length > 0 ? length : MP_PLAYS_USUAL_SECONDS, 2 * MP_PLAYS_PLAY_SECONDS)
    }
    var time = playbackTime()
    if (time === null) return
    var step = time - state.last
    state.last = time
    if (step <= 0 || step > MP_PLAYS_MAX_STEP_SECONDS) return
    state.heard += step
    var provider = String(track.onlineProvider)
    while (state.heard >= dueAt(state.reports)) {
      var reports = state.reports
      state.reports += 1
      var account = mpPlaysAccountOf(provider)
      if (reports === 0) mpNoteSongPlayed(track, provider, account)
      else mpNoteSongListened(track, provider, account, state.lengthSeconds * 1000, reports > 1)
    }
  }

  return player.subscribeTime(tick)
}

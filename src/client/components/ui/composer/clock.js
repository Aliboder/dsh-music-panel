/**
 * 输入框只有一个帧循环，读当前发声的 deck（含 HiFi / 试听）或外部播放器。
 * 沿用 Folia remote/useRemoteClock 的订阅接口，直接读播放器，避免再次外推时间。
 */
function composerPlaybackSeconds(external, offsetMs, globalOffsetMs) {
  if (external) return lyricClock(mpExternalSeconds(), offsetMs, globalOffsetMs)
  var playback = player.getPlaybackTime()
  return lyricClock(playback.currentTime + (Number(playback.clipStartMs) || 0) / 1000, offsetMs, globalOffsetMs)
}

function createComposerClock(external, offsetMs, globalOffsetMs) {
  var listeners = new Set()
  function read() { return composerPlaybackSeconds(external, offsetMs, globalOffsetMs) }
  var time = read()
  var clock = {
    getTime: function () { return time },
    playing: false,
    reduced: false,
    jumped: false,
    subscribe: function (listener) {
      listeners.add(listener)
      return function () { listeners.delete(listener) }
    },
    start: function (root, playing) {
      var motion = window.matchMedia('(prefers-reduced-motion: reduce)')
      var visible = true
      var stopped = false
      var frame = null
      var observer = null
      clock.playing = playing
      function tick() {
        frame = null
        if (stopped || !visible || document.hidden) return
        var next = read()
        clock.jumped = next < time - 0.05 || next > time + 0.35
        clock.reduced = motion.matches
        time = next
        listeners.forEach(function (listener) { listener() })
        if (playing && !stopped) frame = mpRequestVisualFrame(tick)
      }
      function refresh() {
        if (frame !== null) mpCancelVisualFrame(frame)
        tick()
      }
      if (typeof IntersectionObserver === 'function') {
        observer = new IntersectionObserver(function (entries) {
          visible = entries[entries.length - 1].isIntersecting
          refresh()
        })
        observer.observe(root)
      }
      // Paused seeking still changes the position. It never needs a polling loop.
      var off = !playing && !external ? player.subscribeTime(refresh) : null
      document.addEventListener('visibilitychange', refresh)
      motion.addEventListener('change', refresh)
      tick()
      return function () {
        stopped = true
        if (frame !== null) mpCancelVisualFrame(frame)
        if (observer) observer.disconnect()
        if (off) off()
        document.removeEventListener('visibilitychange', refresh)
        motion.removeEventListener('change', refresh)
      }
    },
  }
  return clock
}

// lyricActiveIndex already changes the current line 50 ms early. Use that
// boundary for both halves of the transition. Fill always uses the raw clock.
function composerLineMotion(time, start, next, simple, skipEntry) {
  var elapsed = time - start + 0.05
  var remaining = next - time - 0.05
  if (simple || next - start < 0.75) {
    var fade = skipEntry ? 1 : Math.max(0, Math.min(1, elapsed / 0.08))
    return { y: 0, opacity: 1 - 0.48 * Math.pow(1 - fade, 3) }
  }
  var enter = skipEntry ? 0 : Math.pow(1 - Math.max(0, Math.min(1, elapsed / 0.16)), 3)
  var leave = Math.pow(1 - Math.max(0, Math.min(1, remaining / 0.09)), 2)
  return { y: 4 * enter - 3 * leave, opacity: (1 - enter) * (1 - leave) }
}

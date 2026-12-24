// Read-only display input, never insert the other player's song into the queue.
var mpExternalLyrics = createStore({ status: 'disabled', track: null, paused: true, revision: '' })

function mpExternalSeconds() {
  var state = mpExternalLyrics.get()
  if (!state.track) return 0
  var elapsed = state.paused ? 0 : Math.max(0, Date.now() - state.stamp)
  return Math.min(state.track.durationSec || Infinity, (state.progressMs + elapsed) / 1000)
}

function startExternalLyrics() {
  var active = true
  var timer
  var generation = 0
  function reset(status) {
    mpExternalLyrics.set({ status: status, track: null, paused: true, revision: '' })
  }
  async function poll() {
    var token = ++generation
    try {
      var before = mpExternalLyrics.get()
      var next = await postJson(API + 'now-playing', { active: true, revision: before.revision })
      if (!active || token !== generation) return
      if (!next.track) reset(next.status)
      else {
        var track = before.track
        if (!track || next.revision !== before.revision) {
          track = Object.assign({}, next.track, { path: 'external:' + next.revision, externalLyric: next.lyric || {} })
        }
        mpExternalLyrics.set({ track: track, revision: next.revision, paused: next.paused,
          progressMs: Number(next.progressMs) || 0, stamp: Date.now(), status: next.status })
      }
    } catch (e) { if (active && token === generation) reset('error') }
    if (active && token === generation) timer = setTimeout(poll, mpExternalLyrics.get().status === 'connected' ? 750 : 2000)
  }
  function clear() {
    clearTimeout(timer)
    reset('connecting')
    void poll()
  }
  window.addEventListener('dsh-music:lyrics-cleared', clear)
  clear()
  return function () {
    active = false
    clearTimeout(timer)
    window.removeEventListener('dsh-music:lyrics-cleared', clear)
    reset('disabled')
    postJson(API + 'now-playing', { active: false }).catch(function () {})
  }
}

function useLyricDisplay(snap, time, force) {
  var remote = useStore(mpExternalLyrics)
  var enabled = Boolean(remote.track && (force || (!snap.playing && !remote.paused)))
  // The composer supplies its own frame clock. Only snapshot-based screens need a pulse.
  var needsPulse = enabled && time !== null && !remote.paused
  var pulse = useState(0)
  useEffect(function () {
    if (!needsPulse) return undefined
    var timer = setInterval(function () { pulse[1](function (value) { return value + 1 }) }, 200)
    return function () { clearInterval(timer) }
  }, [needsPulse])
  if (!enabled) return { snap: snap, time: time, external: false }
  return { external: true, snap: { queue: [remote.track], index: 0, playing: !remote.paused, duration: remote.track.durationSec },
    time: { currentTime: mpExternalSeconds(), duration: remote.track.durationSec, clipStartMs: 0 } }
}

async function externalLyricResult(track) {
  var raw = track.externalLyric
  var result = await mpLocalLyricLines({ raw: raw.karaoke || raw.raw, translation: raw.translation }, track.path)
  if (!result.lyrics.length && raw.raw && raw.karaoke) {
    result = await mpLocalLyricLines({ raw: raw.raw, translation: raw.translation }, track.path)
  }
  return Object.assign({}, result, { key: track.path, source: 'external', offsetMs: 0, chorusRanges: [] })
}

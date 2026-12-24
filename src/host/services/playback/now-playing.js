import { randomUUID } from 'node:crypto'
import { NowPlayingProvider } from '../../vendor/local-library-folia/scan.bundle.mjs'

// One loopback-only socket, never a URL supplied by a client. No cover URLs,
// source identifiers, session data or audio are forwarded to the renderer.
export function createNowPlaying({ now = Date.now, Provider = NowPlayingProvider } = {}) {
  let service = null
  let idle = null
  let revision = ''
  let epoch = 0
  let lyrics = null
  let clock = 0
  let stamp = 0
  let paused = true
  let lastPrecise = 0
  let pauseUpdate = false
  function changed() { revision = randomUUID() }
  function progress() { return Math.max(0, clock + (paused ? 0 : now() - stamp)) }
  function reset() {
    changed()
    stamp = now()
    lastPrecise = 0
    pauseUpdate = false
    lyrics = null
    clock = 0
    paused = true
  }
  function stop() {
    epoch++
    clearTimeout(idle)
    idle = null
    const previous = service
    service = null
    previous?.stop()
    reset()
  }
  function connect() {
    reset()
    const session = ++epoch
    service = new Provider({
      onTrack() {
        if (session !== epoch) return
        const playing = service.getSnapshot().isPaused === false
        reset()
        paused = !playing
      },
      onLyric(value) {
        if (session !== epoch) return
        lyrics = value
        changed()
      },
      onPauseState(value) {
        if (session !== epoch) return
        clock = progress()
        stamp = now()
        paused = value
        pauseUpdate = true
      },
      onProgress(value) {
        if (session !== epoch) return
        // Folia echoes the previous precise position after each pause event.
        // Keeping that echo would jump back by the interval since the last tick.
        const echo = pauseUpdate
        pauseUpdate = false
        if (echo && value.quality === 'precise') return
        if (value.quality === 'coarse' && now() - lastPrecise < 5000) return
        clock = value.progressMs
        stamp = now()
        if (value.quality === 'precise') lastPrecise = stamp
      },
      onConnectionStatusChange(status) {
        if (session !== epoch || status !== 'error') return
        reset()
      },
    }, { wsUrl: 'ws://127.0.0.1:9863/api/ws/lyric' })
    try { service.start() } catch (error) { stop(); throw error }
  }
  function poll(previous) {
    // Folia retains the last track through reconnect. A new local reader must
    // not see the previous app's metadata after the server has disappeared.
    if (service?.getSnapshot().connectionStatus === 'error') {
      stop()
      return { status: 'error', track: null }
    }
    if (!service) connect()
    clearTimeout(idle)
    idle = setTimeout(stop, 8000)
    idle.unref?.()
    const { connectionStatus, track } = service.getSnapshot()
    if (connectionStatus !== 'connected' || !track) return { status: connectionStatus, track: null }
    const duration = Number(track.durationMs) || 0
    const result = { status: connectionStatus, revision, paused, progressMs: Math.min(duration || Infinity, progress()),
      track: { title: track.title.slice(0, 500), artist: track.artist.slice(0, 500), album: track.album.slice(0, 500), durationSec: duration / 1000 } }
    if (revision !== previous) {
      const clean = value => typeof value === 'string' && value.length <= 1024 * 1024 ? value : ''
      result.lyric = { raw: clean(lyrics?.lrc), translation: clean(lyrics?.translatedLyric), karaoke: clean(lyrics?.karaokeLyric) }
    }
    return result
  }
  return { poll, stop }
}

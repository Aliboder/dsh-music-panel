/**
 * Client HiFi routing: local songs call the Host's mpv endpoints, and the
 * player follows the Host's clock instead of an <audio> element.
 */
import assert from 'node:assert/strict'

function createAudioElement() {
  return {
    parentNode: null,
    nextSibling: null,
    className: '',
    preload: '',
    src: '',
    currentSrc: '',
    paused: true,
    ended: false,
    readyState: 4,
    duration: 180,
    currentTime: 0,
    volume: 1,
    muted: false,
    error: null,
    buffered: { length: 0 },
    addEventListener() {},
    removeEventListener() {},
    setAttribute() {},
    removeAttribute(name) { if (name === 'src') this.src = '' },
    play() { this.paused = false; return Promise.resolve() },
    pause() { this.paused = true },
    load() {},
  }
}

const calls = []
let lastLoad = null
function response(payload, status = 200) {
  return { ok: status >= 200 && status < 300, status, json: async () => payload }
}
globalThis.fetch = async (url, options) => {
  const path = String(url).replace(/^https?:\/\/localhost\//, '')
  const body = options && typeof options.body === 'string' ? JSON.parse(options.body) : null
  calls.push({ path, body })
  if (path === 'music/state' && !body) return response({ ok: true, state: {
    queue: ['D:/music/resume.flac'], index: 0, positionSec: 36.4, durationSec: 125,
  } })
  if (path === 'music/library') return response({ ok: true, tracks: [
    { path: 'D:/music/resume.flac', durationSec: 125, title: 'Resume' },
  ] })
  if (path === 'music/hifi/config') return response({ ok: true, config: body })
  if (path === 'music/hifi/load') { lastLoad = body; return response({ ok: true, result: { ok: true } }) }
  if (path === 'music/hifi/play' || path === 'music/hifi/pause' || path === 'music/hifi/seek' || path === 'music/hifi/stop') {
    return response({ ok: true })
  }
  if (path === 'music/hifi/session') {
    return response({
      ok: true,
      state: {
        status: 'playing',
        trackKey: lastLoad ? lastLoad.trackKey : null,
        durationSec: 200,
        positionSec: 12,
        paused: false,
      },
      clock: lastLoad ? { trackKey: lastLoad.trackKey, positionSec: 12, paused: false, sampledAtMs: Date.now() } : null,
      error: null,
    })
  }
  if (path.indexOf('music/hifi/status') === 0) return response({ ok: true, status: { available: true, version: '0.42.0' } })
  return response({ ok: true })
}

let savedPrefs = JSON.stringify({ hifiEnabled: true, hifiExclusive: true, volume: 0.8, resumeOnStart: true })
const window = {
  __ModuleLoader__: { load(definition) { globalThis.__dshMusicDef = definition } },
  AudioContext: function () { return { state: 'running', currentTime: 0, createGain: () => ({ gain: { value: 1, setValueAtTime() {}, setTargetAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, cancelScheduledValues() {}, cancelAndHoldAtTime() {} }, connect() {}, disconnect() {} }), destination: {}, resume() { return Promise.resolve() }, close() {} } },
  webkitAudioContext: function () { return this.AudioContext() },
  localStorage: {
    getItem: key => key === 'music.prefs.v2' ? savedPrefs : null,
    setItem(key, value) { if (key === 'music.prefs.v2') savedPrefs = value },
  },
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent() {},
  setTimeout: (callback, ms) => setTimeout(callback, ms),
  clearTimeout: (id) => clearTimeout(id),
  setInterval: (callback, ms) => setInterval(callback, ms),
  clearInterval: (id) => clearInterval(id),
  requestAnimationFrame: (callback) => setTimeout(callback, 0),
  cancelAnimationFrame: (id) => clearTimeout(id),
  location: { href: 'http://localhost/' },
}
globalThis.window = window
globalThis.document = {
  head: { appendChild() {} },
  createElement(tag) { return tag === 'audio' ? createAudioElement() : { dataset: {}, textContent: '', appendChild() {}, remove() {}, setAttribute() {} } },
  documentElement: { getAttribute: () => 'zh-CN' },
  visibilityState: 'visible',
  addEventListener() {},
  removeEventListener() {},
}
if (typeof global.navigator === 'undefined') global.navigator = { language: 'zh-CN' }
const React = {
  createElement: (type, props, ...children) => ({ type, props, children }),
  useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
  useEffect() {},
  useRef: (initial) => ({ current: initial }),
  useMemo: (factory) => factory(),
  useCallback: (factory) => factory,
  Component: class Component { constructor(props) { this.props = props; this.state = {} } setState() {} },
}
await import('../../client.js')
const definition = globalThis.__dshMusicDef
const plugin = definition.factory((name) => {
  assert.equal(name, 'react')
  return React
})
const player = plugin.__internals.player
player.attachAudio(createAudioElement())
player.playList([
  { path: 'D:/music/hifi-test.flac', title: 'HiFi Test', artist: 'Test', durationSec: 200 },
  { path: 'D:/music/hifi-next.flac', title: 'HiFi Next', artist: 'Test', durationSec: 180 },
], 0)
await new Promise((resolve) => setTimeout(resolve, 30))
assert.ok(calls.some((call) => call.path === 'music/hifi/config'), 'the output config is pushed before loading')
const loadCall = calls.find((call) => call.path === 'music/hifi/load')
assert.ok(loadCall, 'local playback calls the Host mpv load endpoint')
assert.equal(loadCall.body.path, 'D:/music/hifi-test.flac')
assert.equal(loadCall.body.paused, false)
assert.ok(calls.some((call) => call.path === 'music/hifi/play'), 'autoplay starts mpv')
assert.equal(player.getSnapshot().playing, true)
await new Promise((resolve) => setTimeout(resolve, 600))
assert.ok(player.getSnapshot().currentTime >= 12 && player.getSnapshot().currentTime < 13, 'the player follows the Host clock')
player.seek(42)
await new Promise((resolve) => setTimeout(resolve, 10))
assert.ok(calls.some((call) => call.path === 'music/hifi/seek' && call.body.positionSec === 42), 'seek goes to mpv')
player.pause()
await new Promise((resolve) => setTimeout(resolve, 10))
assert.ok(calls.some((call) => call.path === 'music/hifi/pause'), 'pause goes to mpv')
player.setVolume(0.5)
await new Promise((resolve) => setTimeout(resolve, 10))
const volumeCall = calls.filter((call) => call.path === 'music/hifi/config').at(-1)
assert.ok(volumeCall.body.volume > 70 && volumeCall.body.volume < 85, 'the player volume reaches mpv config')
player.next()
await new Promise((resolve) => setTimeout(resolve, 30))
assert.equal(calls.filter((call) => call.path === 'music/hifi/load').at(-1).body.path, 'D:/music/hifi-next.flac', 'next loads the next song through mpv')
const libraryScope = 'a'.repeat(64)
plugin.__internals.onlineStore.set({providersPhase:'ready',providers:{navidrome:{enabled:true,loggedIn:true,libraryScope}}})
const nas = { path: 'online:navidrome:7', title: 'Navidrome Test', onlineProvider: 'navidrome', onlineId: '7', durationSec: 100 }
const beforeNas = calls.filter(call=>call.path==='music/hifi/load').length
player.playList([nas], 0)
player.playList([{...nas,libraryScope:'b'.repeat(64)}], 0)
await new Promise(resolve=>setTimeout(resolve,30))
assert.equal(calls.filter(call=>call.path==='music/hifi/load').length,beforeNas,'unbound or foreign NAS tracks must not reach mpv')
player.playList([{...nas, libraryScope}], 0)
await new Promise((resolve) => setTimeout(resolve, 30))
const navLoad = calls.filter((call) => call.path === 'music/hifi/load').at(-1)
assert.ok(navLoad, 'Navidrome playback calls the Host mpv load endpoint')
assert.ok(String(navLoad.body.url).includes('/music/online/stream'), 'Navidrome goes through the local stream proxy')
assert.ok(String(navLoad.body.url).includes('provider=navidrome'))
assert.equal(navLoad.body.path, undefined)
player.tryRestore()
await new Promise(resolve => setTimeout(resolve, 30))
const restored = calls.filter(call => call.path === 'music/hifi/load').at(-1)
assert.equal(restored.body.path, 'D:/music/resume.flac')
assert.equal(restored.body.startSec, 36.4, 'HiFi restores the saved playback position')
async function configOnLoad(volume, muted) {
  player.setVolume(volume)
  player.setMuted(muted)
  const from = calls.length
  player.playList([{ path: 'D:/music/level.flac', title: '音量测试', durationSec: 125 }], 0)
  await new Promise(resolve => setImmediate(resolve))
  return calls.slice(from).find(call => call.path === 'music/hifi/config').body
}
const silent = await configOnLoad(0, false)
assert.equal(silent.volume, 0, '切歌不能把零音量当成未设置')
assert.ok(silent.softwareVolume || silent.muted, '关闭软件音量时零音量也保持静音')
const muted = await configOnLoad(0.25, true)
assert.equal(muted.muted, true, '静音切歌不能恢复声音')
assert.equal(muted.volume, Math.cbrt(0.25) * 100, '静音仍保留应用增益，按 Folia 的三次方曲线转换')
const audible = await configOnLoad(0.125, false)
assert.equal(audible.volume, 50)
assert.equal(audible.muted, false)
player.attachAudio(null)
console.log('hifi-routing.test.mjs ok')

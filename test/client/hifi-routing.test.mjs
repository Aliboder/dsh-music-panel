/**
 * Client HiFi routing: local songs call the Host's mpv endpoints, and the
 * player follows the Host's clock instead of an <audio> element.
 */
import assert from 'node:assert/strict'
import { loadFragment } from './helpers/fragment.mjs'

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
  if (path.startsWith('music/stream?path=')) return new Response(new Uint8Array(32))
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
assert.equal(loadCall.body.paused, true, 'mpv must stay paused until the load is accepted')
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

// 按指定顺序放行配置和载入的回复，不用计时器猜测网络时序。
const fetchHost = globalThis.fetch
const settle = () => new Promise(resolve => setImmediate(resolve))
function delayOne(action) {
  const gate = Promise.withResolvers()
  const started = Promise.withResolvers()
  globalThis.fetch = async (url, options) => {
    if (!String(url).endsWith('hifi/' + action)) return fetchHost(url, options)
    globalThis.fetch = fetchHost
    const result = await fetchHost(url, options)
    started.resolve()
    return await gate.promise || result
  }
  return { started: started.promise, finish: gate.resolve }
}
const song = id => ({ path: 'D:/music/' + id + '.flac', title: id, durationSec: 100 })
const actionCalls = action => calls.filter(call => call.path === 'music/hifi/' + action)
try {
  const oldConfig = delayOne('config')
  player.playList([song('old-window')], 0)
  await oldConfig.started
  const beforeYield = actionCalls('load').length
  const stopsBefore = actionCalls('stop').length
  player.setLeader(false)
  oldConfig.finish()
  await settle()
  assert.equal(actionCalls('stop').length, stopsBefore + 1)
  assert.equal(actionCalls('load').length, beforeYield, '旧窗口不能在交接后载入 mpv')
  player.setLeader(true)
  await settle()
  assert.equal(player.getSnapshot().playing, false)

  const config = delayOne('config')
  player.playList([song('obsolete')], 0)
  await config.started
  player.playList([song('current')], 0)
  await settle()
  config.finish()
  await settle()
  assert.equal(lastLoad.path, song('current').path, '迟到的配置不能载入旧曲目')
  assert.equal(lastLoad.paused, true, '沿用 Folia 的暂停载入，确认仍是本次点播后才播放')

  const older = delayOne('load')
  player.playList([song('late-error')], 0)
  await older.started
  player.playList([song('new')], 0)
  await settle()
  older.finish(response({ ok: false }, 502))
  await settle()
  assert.ok(player.getSnapshot().playing, '旧的载入失败不能禁用新歌的 HiFi')
  assert.equal(lastLoad.path, song('new').path)

  const loading = delayOne('load')
  player.playList([song('pause')], 0)
  await loading.started
  const plays = actionCalls('play').length
  const seeks = actionCalls('seek').length
  player.seek(30)
  player.seek(41)
  player.pause()
  loading.finish()
  await settle()
  assert.equal(actionCalls('play').length, plays, '暂停后不能被载入回复抢播')
  assert.equal(actionCalls('seek').length, seeks + 1, '载入期间只提交最后一次跳转')
  assert.equal(actionCalls('seek').at(-1).body.positionSec, 41)
  assert.equal(player.getTime().currentTime, 41)
  assert.equal(player.getSnapshot().playing, false)

  const cleared = delayOne('load')
  player.playList([song('cleared')], 0)
  await cleared.started
  player.clearQueue()
  cleared.finish()
  await settle()
  assert.equal(actionCalls('play').length, plays, '清空队列之后不能再让 mpv 播放')
  assert.equal(player.getSnapshot().index, -1)

  const suspended = delayOne('config')
  player.playList([song('suspend')], 0)
  await suspended.started
  player.suspend()
  suspended.finish()
  await settle()
  assert.equal(actionCalls('play').length, plays, '插件挂起后，迟到的请求不能抢播')
  assert.equal(player.getSnapshot().playing, false)
  player.play()
  await settle()
  assert.equal(actionCalls('play').length, plays + 1)
  assert.equal(player.getSnapshot().playing, true)
  const stops = actionCalls('stop').length
  player.attachAudio(player.getActiveAudio())
  assert.equal(actionCalls('stop').length, stops, '重复挂载同一个音频元素不应停止 HiFi')
  const stalePoll = delayOne('session')
  await stalePoll.started
  player.pause()
  player.seek(17)
  stalePoll.finish()
  await settle()
  assert.equal(player.getTime().currentTime, 17, '跳转之前发出的轮询不能覆盖新位置')
  assert.equal(player.getSnapshot().playing, false, '暂停之前发出的轮询不能把图标改回正在播放')

  const failed = delayOne('load')
  player.playList([song('fallback'), song('other')], 0)
  await failed.started
  player.moveQueue(0, 1)
  player.pause()
  const start = calls.length
  failed.finish(response({ ok: false }, 502))
  await settle()
  const fallback = player.getSnapshot()
  assert.equal(fallback.queue[fallback.index].title, 'fallback', '载入失败时按最新下标退回 Web Audio')
  assert.equal(fallback.playing, false)
  assert.ok(calls.slice(start).some(call => call.path.includes('stream?path=') && call.path.includes('fallback.flac')))
} finally {
  globalThis.fetch = fetchHost
  player.clearQueue()
}
player.attachAudio(null)

// 使用可控的单调时钟模拟断流、缓冲、位置归零和连续单曲循环。
let now = 100000
let reply
let ended = 0
const snapshots = []
const tools = loadFragment('src/client/components/library/tools.bundle.js', { performance: { now: () => now } }).createLibraryTools()
const engine = loadFragment('src/client/services/player/host/hifi.js', {
  API: '', Date: { now: () => now }, mpLibraryTools: () => tools, readPrefs: () => ({}),
  setInterval: () => 1, clearInterval() {}, hifiConfigure: async () => ({}),
  postJson: async () => ({ ok: true }), getJson: async () => reply,
})
engine.mpHifiSetHandlers({ onState: snapshot => snapshots.push(snapshot), onEnded: () => ended++ })
await engine.mpHifiLoad(song('clock'), 10, true, { volume: 0.5 })
const trackKey = engine.mpHifi.trackKey
function poll(seq, positionSec, options = {}) {
  reply = {
    state: { trackKey, seq, status: options.status || 'playing', positionSec: 53, durationSec: 100 },
    clock: { trackKey, seq, positionSec, paused: options.paused === true, reason: options.reason || 'tick', sampledAtMs: now },
  }
  return engine.mpHifiPoll()
}
now += 8000
assert.equal(engine.mpHifiPosition(), 11, '没有新时钟时最多向前推一秒')
snapshots.length = 0
await poll(1, 0, { paused: true, reason: 'seek' })
now += 5000
assert.equal(engine.mpHifiPosition(), 0, '缓冲中的时钟停止，0 秒不能被旧位置覆盖')
assert.equal(engine.mpHifiPlayingNow(), true, '缓冲不改变播放意图')
assert.deepEqual(snapshots.map(row => row.position), [0], '一轮只通知一次，不先发送旧位置')
await poll(2, 20)
now += 500
await poll(3, 20.25)
assert.equal(engine.mpHifiPosition(), 20.5, '稍晚到达的 tick 不应让歌词回跳')
now += 4000
await engine.mpHifiPoll()
assert.equal(engine.mpHifiPosition(), 21.25, '重复的时钟不能续上外推窗口')
await poll(4, 99.7)
now += 1000
assert.equal(engine.mpHifiPosition(), 100, '不能走过歌曲结尾')
await poll(5, 100, { status: 'ended', paused: true })
await engine.mpHifiPoll()
assert.equal(ended, 1)
await poll(6, 0, { reason: 'seek' })
await poll(7, 100, { status: 'ended', paused: true })
assert.equal(ended, 2, '同一首第二次播完也必须触发结束')
reply = {
  state: { trackKey: 'other', seq: 100, status: 'playing', durationSec: 600 },
  clock: { trackKey: 'other', seq: 101, positionSec: 87, paused: false },
}
await engine.mpHifiPoll()
assert.equal(engine.mpHifiPosition(), 100, '其他歌曲的状态和时钟都必须忽略')
reply = {
  state: { trackKey, seq: 8, status: 'playing', durationSec: 100 },
  clock: { trackKey, seq: 8, positionSec: 12, paused: false, reason: 'tick', sampledAtMs: now - 350 },
}
await engine.mpHifiPoll()
assert.equal(engine.mpHifiPosition(), 12.35, '使用 Host 采样时间补偿回传延迟')
await engine.mpHifiSeek(0)
await engine.mpHifiPoll()
assert.equal(engine.mpHifiPosition(), 0, '已消费过的旧时钟不能覆盖手动跳转')
engine.mpHifiStop()
assert.equal(engine.mpHifiPosition(), 0)
console.log('hifi-routing.test.mjs ok')

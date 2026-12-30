/**
 * 媒体会话（Windows SMTC 卡片）能拿到歌名与封面。
 *
 * 起因：系统媒体弹窗只显示应用名「DeepSeek Harness」，没有歌名/歌手/封面。
 * 这里用一个能派发事件的假 <audio> 走真实播放路径：本地曲目必须发布 metadata；
 * 换成在线曲目且时间轴先无效、后来才可用（MSE 的真实时序）时，也要在时间轴就绪后补发，
 * 而不是一直停在空卡片上。
 */
import assert from 'node:assert/strict'
import { loadFragment } from './helpers/fragment.mjs'

const mediaSession = {
  metadata: null,
  positions: [],
  playbackState: 'none',
  handlers: {},
  setPositionState(state) { this.positions.push(state) },
  setActionHandler(action, handler) { this.handlers[action] = handler },
}
Object.defineProperty(navigator, 'mediaSession', { value: mediaSession, configurable: true })
globalThis.MediaMetadata = function MediaMetadata(init) { Object.assign(this, init) }

// 切换过程中的短暂无当前行和主动卸载音频，队列都可以非空。
{
  const { createMediaSession } = loadFragment('src/client/services/player/host/media-session.js', {
    navigator, MediaMetadata, clamp: (value, lo, hi) => Math.min(hi, Math.max(lo, value)),
    createMediaArtwork: () => ({ srcOf: () => '', read: () => ({ list: [] }), cancel() {} }),
  })
  const queue = [{ path: 'online:qq:1', title: '过渡前' }]
  let current = queue[0]
  const bridge = createMediaSession({
    getState: () => ({ queue, duration: 123, currentTime: 15 }),
    currentItem: () => current,
  })
  bridge.syncMediaSession()
  assert.equal(mediaSession.metadata.title, '过渡前')
  current = null
  bridge.syncMediaSession()
  assert.equal(mediaSession.metadata.title, '过渡前', '切歌时短暂没有当前行不能撤卡')
  bridge.syncMediaSession(true)
  assert.equal(mediaSession.metadata, null)
  mediaSession.positions.length = 0
}

function createAudioElement() {
  const listeners = new Map()
  const element = {
    parentNode: null, nextSibling: null, className: '', preload: '', src: '', currentSrc: '',
    paused: true, ended: false, readyState: 4, duration: 0, currentTime: 0, volume: 1, muted: false,
    error: null, buffered: { length: 0 },
    addEventListener(type, handler) {
      const list = listeners.get(type) || []
      list.push(handler)
      listeners.set(type, list)
    },
    removeEventListener(type, handler) {
      const list = listeners.get(type) || []
      const at = list.indexOf(handler)
      if (at >= 0) list.splice(at, 1)
    },
    setAttribute() {},
    removeAttribute(name) { if (name === 'src') this.src = '' },
    play() { this.paused = false; return Promise.resolve() },
    pause() { this.paused = true },
    load() {},
    fire(type) {
      for (const handler of (listeners.get(type) || []).slice()) handler({ type: type, target: this })
    },
  }
  return element
}

const window = {
  __ModuleLoader__: { load(definition) { globalThis.__dshMusicDef = definition } },
  AudioContext: function () {
    return {
      state: 'running', currentTime: 0,
      createGain: () => ({ gain: { value: 1, setValueAtTime() {}, setTargetAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, cancelScheduledValues() {}, cancelAndHoldAtTime() {} }, connect() {}, disconnect() {} }),
      destination: {}, resume() { return Promise.resolve() }, close() {},
    }
  },
  webkitAudioContext: function () { return this.AudioContext() },
  localStorage: { getItem: () => null, setItem() {} },
  addEventListener() {}, removeEventListener() {}, dispatchEvent() {},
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
  createElement(tag) {
    return tag === 'audio' ? createAudioElement() : { dataset: {}, textContent: '', appendChild() {}, remove() {}, setAttribute() {} }
  },
  documentElement: { getAttribute: () => 'zh-CN' },
  visibilityState: 'visible',
  addEventListener() {}, removeEventListener() {},
}
globalThis.fetch = async () => ({ ok: false, status: 404, json: async () => ({}) })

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
const plugin = definition.factory(() => React)
const player = plugin.__internals.player

const audio = createAudioElement()
audio.duration = 203
audio.currentSrc = 'http://localhost/music/stream?path=D%3A%2Fmusic%2Fa.flac'
player.attachAudio(audio)
player.playList([{ path: 'D:/music/a.flac', title: '本地歌', artist: '本地歌手', album: '本地专辑', durationSec: 203 }], 0)
audio.fire('loadedmetadata')
assert.equal(mediaSession.playbackState, 'paused', '已选曲但尚未开始')
audio.paused = false
audio.fire('playing')
assert.equal(mediaSession.playbackState, 'playing')
audio.paused = true
audio.fire('pause')
assert.equal(mediaSession.playbackState, 'paused')

assert.ok(mediaSession.metadata !== null, '本地曲目必须发布 metadata')
assert.equal(mediaSession.metadata.title, '本地歌')
assert.equal(mediaSession.metadata.artist, '本地歌手')
assert.ok(mediaSession.positions.length > 0, '发布 metadata 前必须先给位置状态')

// 在线曲目：MSE 类路径里时间轴先是 0，durationchange 之后才可用。
audio.duration = 0
audio.currentSrc = ''
// 带封面 URL 是关键：这条路径会走 artworkPipeline.cached()/cancel()，
// 曾经因为那几个状态变量没声明而抛 ReferenceError，卡片就停在网页标题上。
player.playList([{
  path: 'online:netease:42', title: '在线歌', artist: '在线歌手', album: '在线专辑',
  durationSec: 0, onlineProvider: 'netease', onlineId: '42',
  coverUrl: 'https://p1.music.126.net/cover.jpg',
}], 0)
audio.fire('loadedmetadata')
assert.equal(mediaSession.metadata.title, '本地歌', '时间轴无效时不要用空信息覆盖卡片')

audio.duration = 241
audio.currentSrc = 'http://localhost/music/online/stream?provider=netease&id=42'
audio.fire('durationchange')
assert.equal(mediaSession.metadata.title, '在线歌', '时间轴就绪后必须补发 metadata')
assert.equal(mediaSession.metadata.artist, '在线歌手')
assert.ok(Array.isArray(mediaSession.metadata.artwork), '在线歌的 artwork 字段必须存在（先空，抓到图后补）')

audio.src = audio.currentSrc
player.clearQueue()
assert.equal(mediaSession.playbackState, 'none')
assert.equal(mediaSession.metadata, null, '清空播放队列时立即撤下系统卡片')
assert.equal(audio.src, '', '清空播放队列后不能继续占用旧媒体源')
audio.fire('timeupdate')
assert.equal(player.getTime().duration, 0, '旧媒体的迟到事件不能把时长带回空队列')
player.playList([
  { path: '/a.mp3', title: '唯一可用', durationSec: 120 },
  { path: '/b.mp3', title: '文件遗失', unavailable: true },
], 0)
audio.currentSrc = 'blob:available'
audio.duration = 120
audio.fire('loadedmetadata')
assert.equal(mediaSession.metadata.title, '唯一可用')
player.removeQueueAt(0)
assert.equal(mediaSession.playbackState, 'none')
assert.equal(mediaSession.metadata, null, '只剩不可播放的行时，不保留已删除歌曲的卡片')
console.log('media-session.test ok')

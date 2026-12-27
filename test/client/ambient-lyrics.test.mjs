/**
 * 待机舞台运行时：计时、让位，以及「全屏的第一下输入被吞掉」。
 *
 * 运行时只依赖 window/document/播放快照/偏好四样东西，所以这里用假的 DOM 与假时钟
 * 直接驱动它：不需要浏览器，也能把「什么时候出现、什么时候不该出现」钉住。
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { createContext, runInContext } from 'node:vm'
import { prefsSrc } from './helpers/prefs-src.mjs'

const readClient = (path) => readFileSync(new URL('../../src/client/' + path, import.meta.url), 'utf8')
const runtimeSource = readClient('app/ambient-lyrics-runtime.js')
const { startAmbientLyrics } = runInContext(runtimeSource + '\n;({ startAmbientLyrics })', createContext({}))

function source(state) {
  const listeners = new Set()
  return {
    get: () => state,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    patch(patch) {
      state = { ...state, ...patch }
      listeners.forEach((listener) => listener())
    },
  }
}

function fixture(settings = {}, options = {}) {
  const win = new EventTarget()
  const doc = new EventTarget()
  const motion = Object.assign(new EventTarget(), { matches: false })
  const intervals = new Map()
  const chat = { isConnected: true, parentElement: { closest: () => null }, getClientRects: () => [{}] }
  let nextId = 0
  let now = 0
  let view = { mode: '', target: null }
  Object.assign(win, {
    HTMLElement: options.canOpen === false ? class {} : class { showPopover() {} },
    matchMedia: () => motion,
    performance: { now: () => now },
    getComputedStyle: () => ({ visibility: 'visible' }),
    setInterval(handler) {
      const id = ++nextId
      intervals.set(id, handler)
      return id
    },
    clearInterval(id) {
      intervals.delete(id)
    },
  })
  Object.assign(doc, {
    hidden: false,
    fullscreenElement: null,
    hasChat: true,
    manual: false,
    busy: false,
    querySelector(selector) {
      if (selector === '.mp-np.is-open') return this.manual ? {} : null
      if (selector.indexOf('[role="dialog"]') >= 0) return this.busy ? {} : null
      return null
    },
    querySelectorAll() {
      return this.hasChat ? [chat] : []
    },
  })
  const preferences = source({ idleLyricsEnabled: true, idleLyricsDelaySec: 2, chatLyricsBackgroundEnabled: false, ...settings })
  const playback = source({ playing: false, queue: [{ path: 'song.flac' }], index: 0 })
  const runtime = startAmbientLyrics(
    win,
    doc,
    { ...playback, getSnapshot: playback.get },
    preferences,
    (next) => {
      view = { mode: next.mode, target: next.target }
    },
  )
  function step(ms) {
    const end = now + ms
    while (now < end) {
      now = Math.min(end, now + 100)
      Array.from(intervals.values()).forEach((handler) => handler())
    }
  }
  return { win, doc, motion, intervals, chat, preferences, playback, runtime, step, view: () => view }
}

test('待机：活动重置计时，到点才全屏，第一次输入被吞掉', () => {
  const f = fixture({ idleLyricsDelaySec: 2 })
  f.playback.patch({ playing: true })
  f.step(1000)
  assert.equal(f.view().mode, '', '还没有到延时')
  const move = new Event('pointermove', { cancelable: true })
  f.win.dispatchEvent(move)
  assert.equal(move.defaultPrevented, false, '不在全屏时，活动不会被拦')
  f.step(1500)
  assert.equal(f.view().mode, '', '活动把计时推后了')
  f.step(1000)
  assert.equal(f.view().mode, 'fullscreen')
  const click = new Event('pointerdown', { cancelable: true })
  f.win.dispatchEvent(click)
  assert.equal(click.defaultPrevented, true, '全屏的第一下点击被吞掉，不会传到下面的界面')
  assert.equal(f.view().mode, '')
  const again = new Event('pointerdown', { cancelable: true })
  f.win.dispatchEvent(again)
  assert.equal(again.defaultPrevented, false, '退出之后输入恢复')
  // 暂停/隐藏等原因离开全屏时，吞输入的监听也必须撤掉。
  f.playback.patch({ playing: true })
  f.step(2100)
  assert.equal(f.view().mode, 'fullscreen')
  f.playback.patch({ playing: false })
  f.step(400)
  const paused = new Event('pointerdown', { cancelable: true })
  f.win.dispatchEvent(paused)
  assert.equal(paused.defaultPrevented, false, '离开全屏后不再吞输入')
  f.runtime.stop()
})

test('弹窗、播放页与隐藏的页面都不让待机出现', () => {
  const f = fixture()
  f.playback.patch({ playing: true })
  f.doc.busy = true
  f.step(5000)
  assert.equal(f.view().mode, '', '宿主弹窗挡着时不进待机')
  f.doc.busy = false
  f.step(2100)
  assert.equal(f.view().mode, 'fullscreen')
  f.win.dispatchEvent(new Event('keydown', { cancelable: true }))
  assert.equal(f.view().mode, '')
  f.doc.manual = true
  f.step(3000)
  assert.equal(f.view().mode, '', '播放页开着时不进待机')
  f.doc.manual = false
  f.doc.hidden = true
  f.doc.dispatchEvent(new Event('visibilitychange'))
  f.step(3000)
  assert.equal(f.view().mode, '', '页面隐藏后不再出现')
  f.runtime.stop()
})

test('聊天背景独立工作：锚点没了就撤，开关关掉立刻撤', () => {
  const f = fixture({ idleLyricsEnabled: false, chatLyricsBackgroundEnabled: true })
  f.playback.patch({ playing: true })
  f.step(100)
  assert.equal(f.view().mode, 'chat')
  assert.equal(f.view().target, f.chat)
  f.chat.isConnected = false
  f.step(400)
  assert.equal(f.view().mode, '', '锚点断开后撤掉舞台')
  f.chat.isConnected = true
  f.step(400)
  assert.equal(f.view().mode, 'chat')
  f.preferences.patch({ chatLyricsBackgroundEnabled: false })
  f.step(400)
  assert.equal(f.view().mode, '')
  f.runtime.stop()
  assert.equal(f.intervals.size, 0, '停止后不留计时器')
})

test('全屏时关闭待机立即恢复聊天，不吞下一次输入；暂停、隐藏与减少动效同步让位', () => {
  const f = fixture({ chatLyricsBackgroundEnabled: true })
  f.playback.patch({ playing: true })
  f.step(2100)
  assert.equal(f.view().mode, 'fullscreen')
  f.preferences.patch({ idleLyricsEnabled: false })
  assert.equal(f.view().mode, 'chat')
  const key = new Event('keydown', { cancelable: true })
  f.win.dispatchEvent(key)
  assert.equal(key.defaultPrevented, false)
  f.doc.hidden = true
  f.doc.dispatchEvent(new Event('visibilitychange'))
  assert.equal(f.view().mode, '')
  f.doc.hidden = false
  f.doc.dispatchEvent(new Event('visibilitychange'))
  assert.equal(f.view().mode, 'chat')
  f.motion.matches = true
  f.motion.dispatchEvent(new Event('change'))
  assert.equal(f.view().mode, '')
  f.motion.matches = false
  f.motion.dispatchEvent(new Event('change'))
  assert.equal(f.view().mode, 'chat')
  f.playback.patch({ playing: false })
  assert.equal(f.view().mode, '')
  f.runtime.stop()
})

test('旧宿主没有 showPopover 时只保留聊天背景', () => {
  const f = fixture({ chatLyricsBackgroundEnabled: true }, { canOpen: false })
  f.playback.patch({ playing: true })
  f.step(5000)
  assert.equal(f.view().mode, 'chat', '没有 showPopover 就只走聊天背景')
  f.runtime.stop()
})

test('偏好：默认关闭、延时夹在 1–600、旧数据保持关闭', () => {
  let raw = JSON.stringify({ lyricStyle: 'monet', lyricStyleChosen: true })
  const context = createContext({
    window: {
      localStorage: {
        getItem: (key) => (key === 'music.prefs.v2' ? raw : null),
        setItem: (_, next) => {
          raw = next
        },
      },
    },
    createStore: () => ({ set() {} }),
  })
  const prefs = runInContext(prefsSrc() + '\n;({ readPrefs, savePrefs, prefKeys })', context)
  const legacy = prefs.readPrefs()
  assert.equal(legacy.idleLyricsEnabled, false)
  assert.equal(legacy.chatLyricsBackgroundEnabled, false)
  assert.equal(legacy.chatLyricsFrameRate, 'off')
  assert.equal(legacy.idleLyricsDelaySec, 30)
  const saved = prefs.savePrefs({ idleLyricsEnabled: true, idleLyricsDelaySec: 800, chatLyricsBackgroundEnabled: true })
  assert.equal(saved.idleLyricsDelaySec, 600, '上限 600')
  assert.equal(prefs.readPrefs().chatLyricsBackgroundEnabled, true)
  for (const rate of [15, 24, 30, 60]) {
    prefs.savePrefs({ chatLyricsFrameRate: String(rate) })
    assert.equal(prefs.readPrefs().chatLyricsFrameRate, rate)
  }
  for (const rate of ['off', 0, 90, 'auto', [30], '损坏']) {
    raw = JSON.stringify({ chatLyricsFrameRate: rate })
    assert.equal(prefs.readPrefs().chatLyricsFrameRate, 'off')
    assert.equal(prefs.savePrefs({ chatLyricsFrameRate: rate }).chatLyricsFrameRate, 'off')
  }
  assert.ok(prefs.prefKeys().includes('idleLyricsDelaySec'))
  raw = JSON.stringify({ idleLyricsEnabled: 'false', idleLyricsDelaySec: 'broken' })
  assert.equal(prefs.readPrefs().idleLyricsEnabled, false)
  assert.equal(prefs.readPrefs().idleLyricsDelaySec, 30)
})

console.log('ambient-lyrics.test.mjs ok')

import { createNowPlaying } from '../../src/host/services/playback/now-playing.js'
test('Now Playing 只访问回环地址，跟随逐字/译文、时间轴和暂停，不保存音频地址或重发歌词', () => {
  const original = globalThis.WebSocket
  let socket
  let time = 100000
  globalThis.WebSocket = class {
    constructor(url) { this.url = url; socket = this }
    close() { this.closed = true }
    event(event, data) { this.onmessage({ data: JSON.stringify({ event, data }) }) }
  }
  const bridge = createNowPlaying({ now: () => time })
  try {
    assert.equal(socket, undefined)
    assert.equal(bridge.poll().status, 'connecting')
    assert.equal(socket.url, 'ws://127.0.0.1:9863/api/ws/lyric')
    socket.onopen()
    socket.event('Track', { id:'secret', title:'Test', author:'A', cover:'http://example.invalid/secret', duration:125 })
    socket.event('Lyric',{lrc:'[00:01]sample',translatedLyric:'[00:01]测试'})
    socket.event('PlayerPauseState',{isPaused:false})
    socket.event('PlayerProgress',{progress:92000})
    const a = bridge.poll()
    assert.equal(a.track.durationSec,125)
    assert.equal(a.lyric.translation,'[00:01]测试')
    assert.doesNotMatch(JSON.stringify(a),/secret/)
    time += 500
    const b = bridge.poll(a.revision)
    assert.equal(b.progressMs,92500)
    assert.equal(b.lyric,undefined)
    socket.event('PlayerPauseState',{isPaused:true})
    time += 500
    assert.equal(bridge.poll().progressMs,92500)
    socket.event('Track',{title:'Next'})
    assert.equal(bridge.poll().lyric.raw,'')
    assert.equal(bridge.poll().progressMs,0)
    socket.onerror()
    assert.equal(bridge.poll().track,null)
    assert.equal(socket.closed,true)
    bridge.poll()
    bridge.stop()
    assert.equal(socket.closed,true)
  } finally { bridge.stop(); globalThis.WebSocket = original }
})

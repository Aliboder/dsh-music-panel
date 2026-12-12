import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { createContext, runInContext } from 'node:vm'
import { prefsSrc } from './helpers/prefs-src.mjs'

const readClient = (path) => readFileSync(new URL('../../src/client/' + path, import.meta.url), 'utf8')
const runtimeSource = readClient('app/ambient-lyrics-runtime.js')
const { startAmbientLyrics } = runInContext(runtimeSource + '\n;({ startAmbientLyrics })', createContext({}))

function source(state) {
  const listeners = new Set()
  return {
    get: () => state,
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener) },
    patch(patch) {
      state = { ...state, ...patch }
      listeners.forEach((listener) => listener())
    },
  }
}

function fixture(settings = {}) {
  const win = new EventTarget()
  const doc = new EventTarget()
  const motion = Object.assign(new EventTarget(), { matches: false })
  const timers = new Map()
  const chat = { parentElement: { closest: () => null }, getClientRects: () => [{}] }
  let now = 0
  let nextTimer = 0
  let view = { mode: '', target: null }
  Object.assign(win, {
    HTMLElement: class { showPopover() {} },
    matchMedia: () => motion,
    performance: { now: () => now },
    getComputedStyle: () => ({ visibility: 'visible' }),
    setInterval(handler, interval) { timers.set(++nextTimer, { handler, interval, next: now + interval }); return nextTimer },
    clearInterval(id) { timers.delete(id) },
  })
  Object.assign(doc, {
    hidden: false,
    hasChat: true,
    manual: false,
    busy: '',
    querySelector(selector) {
      if (selector === '.mp-np.is-open') return this.manual
      return this.busy !== '' && selector.includes(this.busy)
    },
    querySelectorAll: () => doc.hasChat ? [chat] : [],
  })
  const preferences = source({ idleLyricsEnabled: true, idleLyricsDelaySec: 2, ...settings })
  const playback = source({ playing: false, queue: [{ path: 'instrumental.flac' }, { path: 'song.flac' }], index: 0 })
  const runtime = startAmbientLyrics(win, doc, { ...playback, getSnapshot: playback.get }, preferences, (next) => { view = next })
  function wait(ms) {
    const end = now + ms
    while (now < end) {
      now = Math.min(end, ...Array.from(timers.values(), (timer) => timer.next))
      for (const timer of timers.values()) {
        if (timer.next !== now) continue
        timer.next += timer.interval
        timer.handler()
      }
    }
  }
  return { win, doc, motion, timers, chat, preferences, playback, runtime, wait, view: () => view }
}

test('background and fullscreen share playback, restart after activity, and use the current track even without lyrics', () => {
  const f = fixture({ chatLyricsBackgroundEnabled: true })
  assert.equal(f.timers.size, 0)
  f.playback.patch({ playing: true })
  assert.equal(f.view().mode, 'chat')
  assert.equal(f.view().target, f.chat)
  f.wait(1900)
  assert.equal(f.view().mode, 'chat')
  f.playback.patch({ index: 1 })
  f.wait(100)
  assert.equal(f.view().mode, 'fullscreen')
  for (const type of ['pointermove', 'pointerdown', 'keydown', 'scroll', 'wheel', 'touchstart']) {
    const activity = new Event(type, { cancelable: true })
    assert.equal(f.win.dispatchEvent(activity), true, 'the first action still reaches the host')
    assert.equal(f.view().mode, 'chat')
    f.wait(2000)
    assert.equal(f.view().mode, 'fullscreen')
  }
  f.playback.patch({ playing: false })
  assert.equal(f.view().mode, '')
  assert.equal(f.timers.size, 0)
  f.playback.patch({ playing: true })
  assert.equal(f.view().mode, 'chat')
  f.wait(2000)
  assert.equal(f.view().mode, 'fullscreen')
  f.runtime.stop()
  assert.equal(f.view().mode, '')
  assert.equal(f.timers.size, 0)
})

test('blur keeps the idle clock, hiding stops it and visibility, recording and dialogs rearm it', () => {
  const f = fixture()
  f.playback.patch({ playing: true })
  f.wait(1000)
  f.win.dispatchEvent(new Event('blur'))
  f.wait(1000)
  assert.equal(f.view().mode, 'fullscreen')
  f.doc.hidden = true
  f.doc.dispatchEvent(new Event('visibilitychange'))
  assert.equal(f.view().mode, '')
  f.wait(4000)
  f.doc.hidden = false
  f.doc.dispatchEvent(new Event('visibilitychange'))
  f.wait(1000)
  for (const blocker of ['dialog[open]', 'data-voice-activity="recording"', ':popover-open']) {
    f.doc.busy = blocker
    f.wait(3000)
    assert.equal(f.view().mode, '')
    f.doc.busy = ''
    f.wait(2100)
    assert.equal(f.view().mode, 'fullscreen')
  }
  f.doc.manual = true
  f.wait(100)
  assert.equal(f.view().mode, '')
  f.doc.manual = false
  f.motion.matches = true
  f.motion.dispatchEvent(new Event('change'))
  f.wait(2500)
  assert.equal(f.view().mode, '')
  f.runtime.stop()
})

test('chat works independently, resetting options clears the stage and its timer immediately', () => {
  const f = fixture({ idleLyricsEnabled: false, chatLyricsBackgroundEnabled: true })
  f.playback.patch({ playing: true })
  f.wait(5000)
  assert.equal(f.view().mode, 'chat')
  f.doc.hasChat = false
  f.wait(100)
  assert.equal(f.view().mode, '')
  f.doc.hasChat = true
  f.preferences.patch({ idleLyricsEnabled: true, idleLyricsDelaySec: 1 })
  f.wait(1000)
  assert.equal(f.view().mode, 'fullscreen')
  f.preferences.patch({ idleLyricsDelaySec: 4 })
  assert.equal(f.view().mode, 'chat')
  f.wait(4000)
  assert.equal(f.view().mode, 'fullscreen')
  f.preferences.patch({ idleLyricsEnabled: false, chatLyricsBackgroundEnabled: false, idleLyricsDelaySec: 15 })
  assert.equal(f.view().mode, '')
  assert.equal(f.timers.size, 0)
  f.runtime.stop()
})

test('old preferences are opt-in and a backup or saved delay is normalized on both read and write', () => {
  let raw = JSON.stringify({ lyricStyle: 'monet', lyricStyleChosen: true })
  const listeners = source({})
  const context = createContext({
    window: { localStorage: {
      getItem: (key) => key === 'music.prefs.v2' ? raw : null,
      setItem: (_, next) => { raw = next },
    } },
    createStore: () => ({ set: (next) => listeners.patch(next) }),
  })
  const prefs = runInContext(prefsSrc() + '\n;({ readPrefs, savePrefs, prefKeys })', context)
  const legacy = prefs.readPrefs()
  assert.equal(legacy.lyricStyle, 'monet')
  assert.equal(legacy.idleLyricsEnabled, false)
  assert.equal(legacy.chatLyricsBackgroundEnabled, false)
  assert.equal(legacy.idleLyricsDelaySec, 15)
  const saved = prefs.savePrefs({ idleLyricsEnabled: true, idleLyricsDelaySec: 800, chatLyricsBackgroundEnabled: true })
  assert.equal(saved.idleLyricsDelaySec, 600)
  assert.equal(prefs.readPrefs().chatLyricsBackgroundEnabled, true)
  assert.ok(prefs.prefKeys().includes('idleLyricsDelaySec'))
  raw = JSON.stringify({ idleLyricsEnabled: 'false', idleLyricsDelaySec: 'broken' })
  assert.equal(prefs.readPrefs().idleLyricsEnabled, false)
  assert.equal(prefs.readPrefs().idleLyricsDelaySec, 15)
  raw = null
  assert.equal(prefs.readPrefs().idleLyricsEnabled, false)
  assert.equal(prefs.readPrefs().chatLyricsBackgroundEnabled, false)
  assert.match(readClient('components/ui/settings/shell.js'), /clearPluginLocalStorage\(\)\s+prefsStore\.set/)
})

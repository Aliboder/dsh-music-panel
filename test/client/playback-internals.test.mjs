/**
 * Folia 移植模块的行为测试：ReplayGain 算术、按轮洗牌、睡眠定时。
 *
 * 这三块从 Folia 逐段搬来（replay-gain.ts / shuffleRound.ts / useSleepTimer.ts），
 * 纯函数与生命周期逻辑直接用 vm 加载源码验证，不依赖面板渲染。
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const playerDir = join(root, 'src/client/services/player')

function sandboxWith(extra = {}) {
  const stored = new Map()
  const sandbox = {
    console,
    Math,
    Set,
    Map,
    JSON,
    Date,
    isFinite,
    encodeURIComponent,
    setInterval,
    clearInterval,
    setTimeout,
    clearTimeout,
    window: {
      localStorage: {
        getItem: (key) => (stored.has(key) ? stored.get(key) : null),
        setItem: (key, value) => stored.set(key, String(value)),
        removeItem: (key) => stored.delete(key),
      },
    },
    __stored: stored,
    ...extra,
  }
  sandbox.globalThis = sandbox
  sandbox.window = Object.assign(sandbox.window, {})
  vm.createContext(sandbox)
  return sandbox
}

function loadPlayerModule(name, extra) {
  const sandbox = sandboxWith(extra)
  // 三层各放一个：replay-gain 在 rules/、shuffle-round 在 engine/、sleep-timer 在 host/。
  const SUBDIR = { 'replay-gain.js': 'rules', 'shuffle-round.js': 'engine', 'sleep-timer.js': 'host' }
  const relative = SUBDIR[name] === undefined ? name : SUBDIR[name] + '/' + name
  vm.runInContext(readFileSync(join(playerDir, relative), 'utf8'), sandbox, { filename: name })
  return sandbox
}

function leaseWindow(stored, navigator = {}) {
  const listeners = new Map()
  const timers = new Set()
  const events = []
  const s = loadPlayerModule('engine/leader.js', {
    navigator, AbortController,
    window: {
      get localStorage() {
        if (!stored) throw new Error('storage disabled')
        return {
          getItem: key => stored.get(key) ?? null,
          setItem: (key, value) => stored.set(key, value),
          removeItem: key => stored.delete(key),
        }
      },
      addEventListener: (event, listener) => listeners.set(event, listener),
      removeEventListener(event, listener) {
        if (listeners.get(event) === listener) listeners.delete(event)
      },
    },
    setInterval(fn) { timers.add(fn); return fn },
    clearInterval: fn => timers.delete(fn),
  })
  const election = s.createLeaderElection({
    emit: () => events.push(election.isLeader()),
    yieldPlayback: () => events.push('yield'),
  })
  const stop = election.startLeaderElection()
  return { listeners, timers, events, stop, isLeader: election.isLeader }
}

test('无 Web Locks 时由租约交接，页面往返不重复启动，卸载只移除自己的租约', () => {
  const key = 'dsh-music-panel.player.leader'
  const stored = new Map([[key, JSON.stringify({ id: 'expired', at: Date.now() - 10000 })]])
  const a = leaseWindow(stored)
  const b = leaseWindow(stored)
  assert.equal(a.isLeader(), true)
  assert.equal(b.isLeader(), false)
  a.listeners.get('pagehide')()
  assert.equal(stored.size, 0)
  assert.equal(a.timers.size, 0)
  assert.equal(a.isLeader(), false)
  b.listeners.get('storage')({ key })
  assert.equal(b.isLeader(), true)
  const lease = stored.get(key)
  a.listeners.get('pageshow')()
  a.listeners.get('pageshow')()
  assert.equal(a.timers.size, 1)
  assert.equal(a.isLeader(), false)
  a.stop()
  a.stop()
  assert.equal(stored.get(key), lease)
  b.stop()
  assert.equal(stored.size, 0)
  assert.deepEqual(a.events, ['yield', false])
  assert.deepEqual(b.events, ['yield', false, true, 'yield', false])
  for (const tab of [a, b]) assert.equal(tab.listeners.size + tab.timers.size, 0)
})

test('浏览器拒绝锁申请时回退到租约，已经卸载的申请不会重新占用播放权', async () => {
  const stored = new Map()
  const blocked = { locks: { request: () => Promise.reject(new Error('locks disabled')) } }
  const a = leaseWindow(stored, blocked)
  const b = leaseWindow(stored, blocked)
  b.stop()
  await Promise.resolve()
  assert.equal(a.isLeader(), true)
  assert.equal(a.timers.size, 1)
  assert.equal(b.isLeader(), false)
  assert.equal(b.timers.size, 0)
  assert.equal(stored.size, 1)
  a.stop()
  assert.equal(stored.size, 0)
  const c = leaseWindow(null, { get locks() { throw new Error('unavailable') } })
  assert.equal(c.isLeader(), true)
  assert.equal(c.timers.size, 0)
  c.stop()
})

test('ReplayGain: 选模式、专辑回退、正增益防削波', () => {
  const s = loadPlayerModule('replay-gain.js')
  assert.deepEqual(
    { gain: s.calculateReplayGain({ trackGain: 3 }, 'off').effectiveGainDb, linear: s.calculateReplayGain({ trackGain: 3 }, 'off').linearGain },
    { gain: 0, linear: 1 },
    'off applies nothing',
  )
  const track = s.calculateReplayGain({ trackGain: -5, albumGain: -7 }, 'track')
  assert.equal(track.effectiveGainDb, -5)
  const album = s.calculateReplayGain({ trackGain: -5 }, 'album')
  assert.equal(album.effectiveGainDb, -5, 'album falls back to the track gain')
  const clipped = s.calculateReplayGain({ trackGain: 6, trackPeak: 2 }, 'track')
  assert.equal(clipped.gainDb, 6)
  assert.ok(Math.abs(clipped.effectiveGainDb + 6.0206) < 0.001, 'a positive gain is capped by the peak')
  assert.ok(clipped.linearGain < 0.51)
  const missing = s.calculateReplayGain(null, 'track')
  assert.equal(missing.linearGain, 1, 'a song without tags plays at its original level')
})

test('一轮不重复: 钉住当前、先没听过的、整轮重洗', () => {
  const s = loadPlayerModule('shuffle-round.js')
  const songs = ['a', 'b', 'c', 'd'].map((key) => ({ path: key }))
  const keyOf = (song) => song.path
  // First shuffle: current (c) pinned first, nothing played yet.
  const first = s.shuffleForRound({ songs, keyOf, pinnedIndex: 2, state: null, random: () => 0.5 })
  assert.equal(first.queue[0].path, 'c', 'the current song stays pinned first')
  assert.equal(first.newRound, false)
  assert.deepEqual(first.state.played, ['c'], 'the current song counts as played')
  assert.equal(first.state.orderHash, s.shuffleRoundOrderHash(first.queue.map(keyOf)))
  // The whole queue has been heard: a new round starts.
  const towardEnd = Object.assign({}, first.state, { played: ['a', 'b', 'c', 'd'] })
  const last = s.shuffleForRound({ songs, keyOf, pinnedIndex: 2, state: towardEnd, random: () => 0.2 })
  assert.equal(last.newRound, true)
  assert.deepEqual(last.state.played, ['c'], 'the new round only remembers the pinned song')
  assert.equal(last.queue[0].path, 'c')
  // decideShuffleRoundStep: complete + list loop + more than one countable song = reshuffle.
  const state = Object.assign({}, first.state, { played: ['a', 'b'] })
  const queueKeys = first.queue.map(keyOf)
  const step = s.decideShuffleRoundStep({
    state,
    keys: queueKeys,
    currentKey: 'c',
    countedKeys: ['a', 'b', 'c', 'd'],
    loopMode: 'all',
  })
  assert.equal(step.kind, 'write', 'playing c marks it heard but does not finish the round')
  const finish = s.decideShuffleRoundStep({
    state: Object.assign({}, first.state, { played: ['a', 'b', 'c'] }),
    keys: queueKeys,
    currentKey: 'd',
    countedKeys: ['a', 'b', 'c', 'd'],
    loopMode: 'all',
  })
  assert.equal(finish.kind, 'reshuffle')
  const single = s.decideShuffleRoundStep({
    state,
    keys: ['c'],
    currentKey: 'c',
    countedKeys: ['c'],
    loopMode: 'all',
  })
  assert.equal(single.kind, 'none', 'one countable song never loops the reshuffle')
  // Persisted state round-trips and belongs to this exact order.
  s.writeShuffleRoundState(first.state)
  assert.deepEqual(s.readShuffleRoundState(), first.state)
  assert.equal(s.isShuffleRoundQueue(first.state, first.queue.map(keyOf)), true)
  assert.equal(s.isShuffleRoundQueue(first.state, songs.map(keyOf)), false)
})

test('窗口禁用存储时仍可按轮随机播放，只略过历史读写', () => {
  const s = loadPlayerModule('shuffle-round.js', {
    window: { get localStorage() { throw new DOMException('disabled', 'SecurityError') } },
    console: { warn() {} },
  })
  assert.equal(s.readShuffleRoundState(), null)
  const songs = ['a', 'b', 'c'].map(path => ({ path }))
  const shuffled = s.shuffleQueueInRounds(songs, songs[1])
  assert.equal(shuffled[0].path, 'b')
  assert.equal(new Set(shuffled).size, 3)
})

test('睡眠定时: 到点暂停并清空，面板是否卸载无关', () => {
  const calls = { paused: 0, toasts: 0, prefs: [] }
  const prefs = { sleepTimerMinutes: 1, sleepDeadline: Date.now() - 10 }
  const sandbox = loadPlayerModule('sleep-timer.js', {
    prefsStore: { get: () => prefs, subscribe: () => () => {} },
    player: { pause: () => { calls.paused += 1 } },
    setPrefs: (patch) => { calls.prefs.push(patch) },
    showToast: () => { calls.toasts += 1 },
    t: (key) => key,
  })
  const stop = sandbox.startSleepTimer()
  assert.equal(calls.paused, 1, 'an already-due deadline pauses immediately')
  assert.equal(calls.toasts, 1)
  assert.equal(JSON.stringify(calls.prefs[0]), JSON.stringify({ sleepTimerMinutes: 0, sleepDeadline: 0 }))
  stop()
})

console.log('playback-internals.test.mjs ok')

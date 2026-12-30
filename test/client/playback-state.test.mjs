/** 播放状态容器（createPlaybackState）的单测。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragment } from './helpers/fragment.mjs'

const { createPlaybackState } = loadFragment('src/client/services/player/engine/playback-state.js')

const make = () => createPlaybackState({ initial: { playing: false, index: -1, volume: 1 } })

test('merge 换新对象但不通知（内部改写不该触发渲染）', () => {
  const store = make()
  let notified = 0
  store.subscribe(() => { notified += 1 })
  const before = store.get()
  const after = store.merge({ index: 2 })
  assert.equal(notified, 0)
  assert.notEqual(after, before, 'state is replaced, not mutated')
  assert.equal(before.index, -1, 'the old snapshot is untouched')
  assert.equal(store.get().index, 2)
  assert.equal(store.get().playing, false, 'merge keeps the other fields')
})

test('patch 合并并通知一次（playing 不再由容器记录，由元素现算）', () => {
  const store = make()
  let notified = 0
  let timeNotified = 0
  store.subscribe(() => { notified += 1 })
  store.subscribeTime(() => { timeNotified += 1 })
  const result = store.patch({ index: 1 })
  // 重做后容器只存事实与意图：是否在播由 core 的 snapshot() 从元素现算，
  // 所以这里不该再冒出第二份「playing 变了没」的判定。
  assert.equal(result.playingChanged, undefined)
  assert.equal(store.get().index, 1)
  assert.equal(notified, 1)
  assert.equal(timeNotified, 1, '整体订阅与时间订阅都在 patch 里收到一次')
})

test('订阅可以退订，且互不干扰', () => {
  const store = make()
  let a = 0
  let b = 0
  const offA = store.subscribe(() => { a += 1 })
  store.subscribe(() => { b += 1 })
  store.emit()
  assert.deepEqual([a, b], [1, 1])
  offA()
  store.emit()
  assert.deepEqual([a, b], [1, 2])
})

test('emitTime 只通知时间订阅者', () => {
  const store = make()
  let whole = 0
  let time = 0
  store.subscribe(() => { whole += 1 })
  store.subscribeTime(() => { time += 1 })
  store.emitTime()
  assert.deepEqual([whole, time], [0, 1])
})

test('emitError 把失败信息交给错误订阅者', () => {
  const store = make()
  const seen = []
  store.subscribeError((payload) => seen.push(payload))
  store.emitError({ track: { path: '/a.mp3' }, streak: 2, reason: '坏了' })
  assert.equal(seen.length, 1)
  assert.equal(seen[0].streak, 2)
  assert.equal(seen[0].reason, '坏了')
})
test('一万首队列只保存一份歌曲并在确认版本后仅发进度，版本丢失补全', async () => {
  let count = 0
  const sent = []
  const { createPlaybackPersistence } = loadFragment('src/client/services/player/session/persist.js', {
    API: '', TextEncoder, trackTitleOf: t => { count++; return t.title }, trackArtistOf: () => '',
    queueIndexOf: (q, t) => q.indexOf(t),
    postJson: async (_url, body) => {
      sent.push(body)
      return sent.length === 3 ? { needsSnapshot: true } : { revision: 'ok' }
    },
  })
  const queue = Array.from({length: 10000}, (_, i) => ({ path: 'test-' + i }))
  const state = { queue, baseQueue: queue, index: 7600, duration: 150, currentTime: 1 }
  const api = createPlaybackPersistence({ getState: () => state, currentItem: () => queue[state.index], isLeader: () => true })
  api.savePlaybackState()
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(sent[0].queue[sent[0].index].path, 'test-7600')
  assert.equal(sent[0].queue.length, 10000)
  assert.ok(count <= queue.length)
  api.savePlaybackState()
  assert.equal(sent[1].queue, undefined)
  assert.equal(sent[1].progressOnly, true)
  api.savePlaybackState()
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(sent[3].queue.length, 10000)
})

function harness(overrides = {}) {
  const sent = []
  let saved
  const state = { queue: [], baseQueue: [], index: -1, playMode: 'sequence', duration: 0, currentTime: 0 }
  const { createPlaybackPersistence } = loadFragment('src/client/services/player/session/persist.js', {
    API: '', TextEncoder, trackTitleOf: t => t.title, trackArtistOf: () => '',
    onlineStreamUrl: () => 'mock', storedPlayMode: s => s.playMode || 'sequence',
    readPrefs: () => ({resumeOnStart:true,autoResume:true}), LOOP_OF_MODE: {},
    getJson: async url => url === 'state' ? {state: saved} : {tracks:[{path:'a'}]},
    postJson: async (_url, body) => {sent.push(body); return {revision:'r'}},
    ...overrides,
  })
  const api = createPlaybackPersistence({ getState: () => state,
    currentItem: () => state.queue[state.index] || null, isLeader: () => true,
    patch: p => Object.assign(state,p), getMedia:()=>({syncMediaSession(){}}),resetSession(){},
    restoreMusic: music => { state.music = music },
    setPendingResume: n => {state.pending=n}, load: (i, play) => {state.loaded=i;state.autoplay=play} })
  return {sent,state,api,read:s=>{saved=s;api.tryRestore()}}
}
test('原歌曲缺失时保留剩余曲目，不转移进度或自动播放', () => {
  const {state,api}=harness()
  api.restorePlayback({queue:['a','b'],index:1,positionSec:42,durationSec:150},[{path:'a'}])
  assert.equal(state.queue.length,1)
  assert.equal(state.currentTime,0)
  assert.equal(state.loaded,undefined)
  assert.ok(!state.pending)
})
test('启动时所有节目都已不可恢复，回到原音乐队列并保持暂停', () => {
  const { state, api } = harness({ mpCanPlayTrack: item => item.kind !== 'podcast' })
  const record = { format: 2, podcastMode: true, index: 0, positionSec: 12, queue: [{
    path: 'online:netease:podcast:12', kind: 'podcast', onlineProvider: 'netease', onlineId: '22',
  }], music: { queue: ['a', 'b'], index: 1, positionSec: 51, durationSec: 200 } }
  assert.equal(api.restorePlayback(record, [{ path: 'a' }, { path: 'b' }]), true)
  assert.equal(state.podcastMode, false)
  assert.equal(state.music, null)
  assert.equal(state.queue[state.index].path, 'b')
  assert.equal(state.pending, 51)
  assert.equal(state.loaded, 1)
  assert.equal(state.autoplay, false)
})
test('队列清空写回空快照，启动期间换队列使旧的读取失效', async () => {
  const {state,api,read,sent}=harness()
  read({queue:['a'],index:0})
  state.queue=[]
  api.savePlaybackState(true)
  await new Promise(r=>setImmediate(r))
  assert.equal(sent.at(-1).queue.length,0)
  assert.equal(state.queue.length,0)
})
test('长随机队列往返保持原次序、同名重复行、播客和歌手信息', async () => {
  const {sanitizePlayback}=await import('../../src/host/services/playback/playback.js')
  const {state,api,sent}=harness()
  const base=Array.from({length:1500},(_,i)=>({path:'p'+(i%1499),onlineProvider:'netease',onlineId:String(i%1499+1),title:String(i),albumId:'a',artistsDetail:[{name:'n',id:'1'}]}))
  base.at(-1).statsCover='cache'
  state.queue=base.slice().reverse()
  state.baseQueue=base
  state.playMode='random'
  state.index=0
  api.savePlaybackState()
  const restored=harness()
  restored.api.restorePlayback(sanitizePlayback(sent[0]),[])
  assert.equal(restored.state.queue.length,1500)
  assert.equal(restored.state.queue[0],restored.state.baseQueue[1499])
  assert.equal(restored.state.queue[0].artistsDetail[0].id,'1')
  assert.equal(restored.state.queue[0].albumId,'a')
  assert.equal(restored.state.queue[0].statsCover,'cache')
  assert.equal(restored.state.baseQueue.map(t=>t.title).join(),base.map(t=>t.title).join())
  state.queue=state.baseQueue=[{...base[1],kind:'podcast',podcastProgramId:'12',podcastChannelId:'23'}]
  state.podcastMode=true
  api.savePlaybackState()
  const pod=harness()
  pod.api.restorePlayback(sanitizePlayback(sent[1]),[])
  assert.equal(pod.state.podcastMode,true)
  assert.equal(pod.state.queue[0].podcastProgramId,'12')
})

test('节目按节目 ID 分别续听，听完删除断点，清理覆盖播放记录', () => {
  const saved = new Map()
  const {createPlaybackPersistence} = loadFragment('src/client/services/player/session/persist.js', {
    storageGet:(k, d)=>saved.get(k) || d, storageSet:(k,v)=>saved.set(k,v)
  })
  const {episodePosition} = createPlaybackPersistence({})
  const episode = id => ({kind:'podcast', podcastProgramId:id, durationSec:10800})
  episodePosition(episode('A'),4321)
  episodePosition(episode('B'),340)
  assert.equal(episodePosition(episode('A')),4321)
  episodePosition(episode('A'),10799)
  assert.equal(episodePosition(episode('A')),0)
  assert.equal(episodePosition(episode('B')),340)
  assert.equal([...saved.keys()][0],'music.podcastPositions')
})

test('装载时的零位置和试听片段不会覆盖完整节目的断点', async () => {
  const saved = new Map()
  const sent = []
  const { createPlaybackPersistence } = loadFragment('src/client/services/player/session/persist.js', {
    storageGet: (k, d) => saved.get(k) || d, storageSet: (k, v) => saved.set(k, v),
    API: '', postJson: async (_, body) => { sent.push(body); return { revision: 'r' } },
  })
  const item = { path: 'online:netease:podcast:20', kind: 'podcast', podcastProgramId: '20', durationSec: 600 }
  const state = { queue: [item], index: 0, currentTime: 0, podcastMode: true }
  const session = { path: item.path, preview: false }
  const api = createPlaybackPersistence({
    getSession: () => session, sessionPath: () => item.path, currentItem: () => item,
    getState: () => state, isLeader: () => true,
  })
  api.episodePosition(item, 356)
  api.flushSessionPosition()
  assert.equal(api.episodePosition(item), 356)
  session.preview = true
  state.currentTime = 30
  api.flushSessionPosition()
  await api.savePlaybackState()
  assert.equal(api.episodePosition(item), 356)
  assert.equal(sent.at(-1).positionSec, 0)
})

test('长队列分批保存，清空后取消仍在处理的旧快照', async () => {
  const sent = []
  let turns = 0
  const { createPlaybackPersistence } = loadFragment('src/client/services/player/session/persist.js', {
    API: '', scheduler: { yield: async () => { turns++ } },
    postJson: async (_, body) => { sent.push(body); return { revision: 'r' } },
  })
  let state = { queue: Array.from({ length: 10000 }, (_, n) => ({ path: 't' + n })), index: 12 }
  const api = createPlaybackPersistence({ getState: () => state, currentItem: () => state.queue[state.index], isLeader: () => true })
  const saving = api.savePlaybackState()
  assert.equal(turns, 1)
  assert.equal(sent.length, 0)
  state = { queue: [], index: -1 }
  await api.savePlaybackState(true)
  await saving
  assert.equal(sent.length, 1)
  assert.equal(sent[0].queue.length, 0)
})

test('数字型歌曲、来源歌单和播客 ID 保存后不会被当作缺失的本地文件', async () => {
  const { sanitizePlayback } = await import('../../src/host/services/playback/playback.js')
  const saved = sanitizePlayback({ format: 2, index: 0, queue: [{
    path: 'online:netease:podcast:2', onlineId: 123, onlineProvider: 'netease', kind: 'podcast',
    podcastProgramId: 2, podcastChannelId: 12, sourcePlaylist: { id: 3, provider: 'netease' },
  }] })
  const { api, state } = harness()
  assert.ok(api.restorePlayback(saved, []))
  assert.equal(state.queue[0].onlineId, '123')
  assert.equal(state.queue[0].sourcePlaylist.id, '3')
  assert.equal(state.queue[0].podcastProgramId, '2')
  assert.equal(state.queue[0].podcastChannelId, '12')
})

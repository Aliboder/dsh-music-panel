/**
 * 播放器可执行沙箱：把 client.js 装进最小浏览器桩，真实调用播放器公开 API。
 *
 * 为什么需要它：现有播放器用例把片段源码当**字符串**做正则断言，从不执行逻辑。
 * 于是「pendingResumeSeconds 留在别的闭包」这类只在运行到某一行才炸的错误，
 * 测试全绿也发现不了。
 *
 * 这里跑的是真代码：factory → createPlayer() → setQueue / playList / load，
 * 断言状态推进、音频元素拿到 src、且没有 error 事件冒出来。
 */
import assert from 'node:assert/strict'
import test from 'node:test'

// ── 最小浏览器桩 ────────────────────────────────────────────────────────
const audioElements = []
class FakeAudio {
  constructor() {
    this.src = ''
    this.currentSrc = ''
    this.paused = true
    this.currentTime = 0
    this.duration = 120
    this.volume = 1
    this.muted = false
    this.preload = ''
    this.crossOrigin = null
    this.error = null
    this.listeners = Object.create(null)
    // 引擎会把 deck 当成普通元素用（属性、样式、挂载），桩要一并给足。
    this.dataset = {}
    this.style = {}
    this.attributes = Object.create(null)
    this.children = []
    audioElements.push(this)
  }
  addEventListener(type, fn, options) {
    const once = event => { this.removeEventListener(type, once); fn(event) }
    ;(this.listeners[type] || (this.listeners[type] = [])).push(options?.once ? once : fn)
  }
  removeEventListener(type, fn) {
    const list = this.listeners[type] || []
    const at = list.indexOf(fn)
    if (at >= 0) list.splice(at, 1)
  }
  play() { this.paused = false; return Promise.resolve() }
  pause() { this.paused = true }
  load() {}
  setAttribute(name, value) { this.attributes[name] = String(value) }
  getAttribute(name) { return this.attributes[name] === undefined ? null : this.attributes[name] }
  removeAttribute(name) { delete this.attributes[name] }
  appendChild(child) { this.children.push(child); return child }
  removeChild(child) { this.children = this.children.filter((item) => item !== child); return child }
  remove() {}
  setPointerCapture() {}
  releasePointerCapture() {}
  getBoundingClientRect() { return { left: 0, top: 0, width: 320, height: 48 } }
  /** Fire one of the media events the engine subscribes to. */
  dispatch(type) {
    for (const fn of [...(this.listeners[type] || [])]) fn({ type, target: this })
  }
}

const fakeBlob = {
  size: 4096,
  type: 'audio/mpeg',
  arrayBuffer: async () => new ArrayBuffer(64),
}

globalThis.Audio = FakeAudio
globalThis.window = {
  __ModuleLoader__: {
    load(definition) {
      globalThis.__dshMusicDef = definition
    },
  },
  localStorage: {
    store: new Map(),
    getItem(key) { return this.store.has(key) ? this.store.get(key) : null },
    setItem(key, value) { this.store.set(key, String(value)) },
    removeItem(key) { this.store.delete(key) },
  },
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent() {},
  setTimeout: (fn, ms) => setTimeout(fn, 0),
  clearTimeout: (id) => clearTimeout(id),
  setInterval: () => 0,
  clearInterval: () => {},
  requestAnimationFrame: () => 0,
  cancelAnimationFrame: () => {},
  matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
  devicePixelRatio: 1,
}
globalThis.document = {
  head: { appendChild() {} },
  body: { appendChild() {}, removeChild() {} },
  createElement(tag) {
    // 引擎自己会造第二个 deck（audio），它同样要被事件桩覆盖。
    if (String(tag).toLowerCase() === 'audio') return new FakeAudio()
    return { dataset: {}, style: {}, textContent: '', remove() {}, setAttribute() {}, appendChild() {} }
  },
  documentElement: { getAttribute: () => 'zh-CN', setAttribute() {} },
  visibilityState: 'visible',
  addEventListener() {},
  removeEventListener() {},
}
const fetchedUrls = []
/** 测试可以替换这几条 JSON 路由（恢复上次播放要用到 state 与 library）。 */
const jsonRoutes = new Map()
const savedStates = []
globalThis.fetch = async (url, options) => {
  const href = String(url)
  if (href.endsWith('/state') && options?.method === 'POST') savedStates.push(JSON.parse(options.body))
  fetchedUrls.push(href)
  const key = [...jsonRoutes.keys()].find((candidate) => href.includes(candidate))
  return {
    ok: true,
    status: 200,
    headers: { get: () => null },
    blob: async () => fakeBlob,
    json: async () => (key === undefined ? { ok: true } : jsonRoutes.get(key)),
  }
}
const createdUrls = []
globalThis.URL.createObjectURL = (value) => {
  const url = 'blob:sandbox-' + createdUrls.length
  createdUrls.push(url)
  return url
}
globalThis.URL.revokeObjectURL = () => {}

const React = {
  createElement: (type, props, ...children) => ({ type, props, children }),
  useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
  useEffect() {},
  useRef: (initial) => ({ current: initial }),
  useMemo: (factory) => factory(),
  useCallback: (factory) => factory,
  Component: class Component {
    constructor(props) { this.props = props; this.state = {} }
    setState() {}
  },
}

await import('../../client.js')

const definition = globalThis.__dshMusicDef
assert.ok(definition, 'client.js must register through window.__ModuleLoader__')
const plugin = definition.factory(() => React)
const player = plugin.__internals && plugin.__internals.player
assert.ok(player, 'the engine must be reachable for tests via __internals.player')

const settle = async (rounds = 12) => {
  for (let at = 0; at < rounds; at += 1) await new Promise((resolve) => setImmediate(resolve))
}

const track = (name) => ({
  path: '/music/' + name + '.mp3',
  title: name,
  artist: '沙箱',
  album: 'sandbox',
  durationSec: 120,
})

test('引擎构造出来的状态是完整的', () => {
  const state = player.getSnapshot()
  assert.deepEqual(state.queue, [])
  assert.equal(state.index, -1)
  assert.equal(state.playing, false)
  assert.ok(state.volume > 0 && state.volume <= 1, 'volume starts inside [0,1]')
  assert.equal(typeof state.playMode, 'string')
})

test('非播放窗口点歌、下一首和电台不能绕过播放权，接手后可正常播放', async t => {
  const element = new FakeAudio()
  player.attachAudio(element)
  player.setQueue([track('original'), track('other')])
  player.setLeader(false)
  t.after(() => { player.setLeader(true); player.clear(); player.attachAudio(null) })
  const before = fetchedUrls.length
  player.playList([track('background')], 0)
  await settle()
  assert.equal(element.paused, true)
  assert.equal(player.getSnapshot().index, -1)
  player.next()
  assert.equal(player.startRadio([track('radio')], 0), false)
  await settle()
  assert.equal(element.paused, true)
  assert.equal(fetchedUrls.slice(before).some(url => url.includes('stream?path=')), false)
  player.setLeader(true)
  player.play()
  await settle()
  assert.equal(element.paused, false)
  assert.equal(player.getSnapshot().queue[0].title, 'original')
  player.setLeader(false)
  await settle()
  assert.equal(element.paused, true)
})

test('setQueue 同时维护播放顺序与原始顺序', () => {
  const list = [track('a'), track('b'), track('c')]
  player.setQueue(list)
  const state = player.getSnapshot()
  assert.equal(state.queue.length, 3)
  assert.equal(state.baseQueue.length, 3)
  assert.equal(state.queue[0].title, 'a')
})

test('随机模式把当前歌钉在第一位，切回顺序播放能还原', () => {
  player.setQueue([track('a'), track('b'), track('c'), track('d')])
  player.setPlayMode('random')
  const shuffled = player.getSnapshot()
  assert.equal(shuffled.playMode, 'random')
  assert.equal(shuffled.queue.length, 4)
  assert.deepEqual(
    shuffled.queue.map((item) => item.title).sort(),
    ['a', 'b', 'c', 'd'],
    'random mode must keep the same set of tracks',
  )
  player.setPlayMode('sequence')
  assert.deepEqual(player.getSnapshot().queue.map((item) => item.title), ['a', 'b', 'c', 'd'])
  assert.equal(player.getSnapshot().index, -1, '切换模式不能替尚未播放的队列选歌')
})

test('本地曲目能走完一次真实装载（这是上一轮回归会炸的地方）', async () => {
  const errors = []
  const off = player.subscribeError((message) => errors.push(String(message || '')))
  // 真正的界面会先把音频元素交给引擎（attachAudio），装载才有落点。
  const element = new FakeAudio()
  player.attachAudio(element)
  player.setQueue([track('first'), track('second')])
  player.playList([track('first'), track('second')], 0)
  await settle()
  off()
  assert.deepEqual(errors, [], '装载本地曲目不应产生任何 error 事件')
  assert.equal(player.getSnapshot().index, 0, 'the first track becomes current')
  assert.ok(player.getActiveAudio(), 'an audio element must be attached by now')
  // 装载真的走到了「向 Host 要字节」这一步——上一轮的自由变量就炸在这之后的那段链上。
  const asked = fetchedUrls.some((url) => url.includes('stream?path=') && url.includes('first.mp3'))
  assert.ok(asked, 'load must ask the Host for the track: ' + JSON.stringify(fetchedUrls))
  assert.equal(element.src, createdUrls.at(-1), '没有 AudioContext 时也要把音频源交给实际的媒体元素')
  assert.equal(element.paused, false)
})

test('退到焦点丢失时 pause 不会抛错，且状态回到未播放', () => {
  player.pause()
  assert.equal(player.getSnapshot().playing, false)
})

console.log('player-sandbox.test.mjs ok')
test('保存的队列能被恢复（save → state → restore 往返）', async () => {
  player.attachAudio(new FakeAudio())
  const list = [track('one'), track('two'), track('three')]
  player.setQueue(list)
  player.setPlayMode('sequence')
  // Host 的 /music/state 与 /music/library 各给一份答案；恢复只看这两条。
  jsonRoutes.set('state', {
    ok: true,
    state: {
      playMode: 'sequence',
      queue: list.map((item) => ({ path: item.path, title: item.title, artist: item.artist, durationSec: 120 })),
      baseQueue: list.map((item) => ({ path: item.path, title: item.title, artist: item.artist, durationSec: 120 })),
      index: 1,
      positionSec: 42,
      durationSec: 120,
      loop: 'none',
    },
  })
  // 本地曲目要能在曲库里对上才恢复得了（在线曲目靠行内字段重建）。
  jsonRoutes.set('library', {
    ok: true,
    tracks: list.map((item) => ({ path: item.path, title: item.title, artist: item.artist, durationSec: 120, hasCover: false })),
  })
  player.tryRestore()
  await settle()
  const state = player.getSnapshot()
  assert.equal(state.queue.length, 3, '恢复的队列长度')
  assert.equal(state.index, 1, '恢复到上次那一首')
  assert.equal(state.playMode, 'sequence')
  assert.equal(Math.round(state.currentTime), 42, '恢复到上次的位置')
  assert.equal(state.playing, false, '恢复后默认暂停（和网易云/Spotify 一致）')
  jsonRoutes.clear()
})
test('均衡器设置能往返：归一化 → 存盘 → 读回', () => {
  player.setEq({ enabled: true, bands: [6, 5, 4, 3, 2, 1, 0, -1, -2, -3] })
  const eq = player.getEq()
  assert.equal(eq.enabled, true)
  assert.equal(eq.bands.length, 10, '十个频段原样保留')
  assert.equal(eq.bands[0], 6)
  assert.equal(eq.available, false, '沙箱没有 AudioContext，所以如实报告不可用')
  // 读回来的 band 是副本：改它不该影响引擎里的状态。
  eq.bands[0] = 99
  assert.equal(player.getEq().bands[0], 6)
  // 关掉之后仍然记得曲线。
  player.setEq({ enabled: false })
  assert.equal(player.getEq().enabled, false)
  assert.equal(player.getEq().bands[0], 6, '关掉均衡器不清空曲线')
})
test('放完一首会自动进入下一首（deck 的 ended 事件）', async () => {
  const list = [track('e1'), track('e2'), track('e3')]
  player.setQueue(list)
  player.playList(list, 0)
  await settle()
  const audio = player.getActiveAudio()
  assert.ok(audio, 'a deck must be attached')
  audio.dispatch('ended')
  await settle(20)
  assert.equal(player.getSnapshot().index, 1, 'ended 之后前进一首')
})

test('电台只在播放期间使用顺序模式，连续续批不覆盖用户的单曲循环存档', async () => {
  player.setPlayMode('one')
  let batch = 0
  const before = savedStates.length
  player.startRadio([track('fm0')], 0, async () => {
    player.appendTracks([track('fm' + (++batch))])
    return true
  })
  await settle()
  player.getActiveAudio().dispatch('ended')
  await settle()
  player.next()
  await settle()
  assert.equal(player.getSnapshot().index, 2)
  assert.equal(player.getSnapshot().playMode, 'sequence')
  player.playList([track('ordinary')], 0)
  assert.equal(player.getSnapshot().playMode, 'one')
  const writes = savedStates.slice(before).filter(s => s.queue[0]?.title === 'fm0')
  assert.ok(writes.length)
  assert.ok(writes.every(s => s.playMode === 'one' && s.loop === 'one'))
})

test('队尾续歌时连点下一首只取一批，暂停后到达的歌曲不抢播', async () => {
  player.setPlayMode('random')
  let finish
  let calls = 0
  player.startRadio([track('waiting')], 0, () => new Promise(resolve => {
    calls++
    finish = () => { player.appendTracks([track('late')]); resolve(true) }
  }))
  await settle()
  player.next()
  player.next()
  assert.equal(calls, 1)
  player.pause()
  finish()
  await settle()
  const state = player.getSnapshot()
  player.clearQueue()
  assert.equal(player.getSnapshot().playMode, 'random')
  assert.equal(state.index, 0)
  assert.equal(state.playing, false)
})

test('等待元数据时切换歌曲，旧音轨的延迟跳转不影响新歌', async () => {
  player.setPlayMode('sequence')
  const list = [track('first-seek'), track('second-seek')]
  player.playList(list, 0)
  await settle()
  player.seek(37)
  player.getActiveAudio().dispatch('loadedmetadata')
  await settle()
  assert.equal(player.getActiveAudio().currentTime, 37)
  player.playList(list, 1)
  await settle()
  player.seek(93)
  player.playList(list, 0)
  await settle()
  const audio = player.getActiveAudio()
  audio.currentTime = 0
  audio.dispatch('loadedmetadata')
  assert.equal(audio.currentTime, 0)
  player.clearQueue()
})

test('清空队列释放本地音频地址，随后入队不载入上一首', async t => {
  const revoked = []
  t.mock.method(URL, 'revokeObjectURL', url => revoked.push(url))
  player.attachAudio(new FakeAudio())
  const before = createdUrls.length
  player.playList([track('release')], 0)
  await settle()
  const url = createdUrls[before]
  assert.match(url, /^blob:/)
  player.clearQueue()
  await settle()
  assert.ok(revoked.includes(url))
  assert.deepEqual(savedStates.at(-1).queue, [])
  player.enqueue(track('queued'))
  player.attachAudio(new FakeAudio())
  await settle()
  assert.equal(player.getActiveAudio().src, '')
  assert.equal(player.getSnapshot().index, -1)
})

test('删除当前行跨过失效项，优先后继、其次前驱，暂停状态与存档跟随新行', async () => {
  const bad = { ...track('missing'), unavailable: true }
  for (const [at, expected] of [[0, 'right'], [2, 'left']]) {
    player.clear()
    player.setPlayMode('sequence')
    player.attachAudio(new FakeAudio())
    player.playList([track('left'), bad, track('right')], at)
    await settle()
    player.pause()
    player.removeQueueAt(at)
    await settle()
    const snap = player.getSnapshot()
    assert.equal(snap.queue[snap.index]?.title, expected)
    assert.equal(snap.playing, false)
    assert.equal(snap.queue.length, 2)
    const saved = savedStates.at(-1)
    assert.equal(saved.queue[saved.index].title, expected)
  }
})

test('删除唯一可播行后停止并保留失效行，不合法的删除位置不改队列', async () => {
  player.clear()
  player.attachAudio(new FakeAudio())
  const bad = { ...track('missing'), unavailable: true }
  player.playList([bad, track('only')], 1)
  await settle()
  const before = player.getSnapshot().queue
  for (const at of [NaN, 0.5, undefined, '1', -1, 2]) player.removeQueueAt(at)
  assert.equal(player.getSnapshot().queue, before)
  player.removeQueueAt(1)
  await settle()
  const snap = player.getSnapshot()
  assert.equal(snap.index, -1)
  assert.equal(snap.playing, false)
  assert.deepEqual(snap.queue, [bad])
  assert.deepEqual(snap.baseQueue, [bad])
  assert.equal(savedStates.at(-1).index, -1)
  assert.equal(savedStates.at(-1).queue.length, 1)
})

test('退出一个平台只移除该来源，保留本地当前项并同步快照', async () => {
  player.attachAudio(new FakeAudio())
  const online = provider => ({ ...track(provider), onlineProvider:provider, onlineId:'1', path:'online:'+provider+':1' })
  player.setPlayMode('sequence')
  player.playList([online('qq'), track('local'), online('netease')],1)
  await settle()
  player.dropProviderSongs('qq')
  await settle()
  const state=player.getSnapshot()
  assert.equal(state.queue[state.index].title,'local')
  assert.deepEqual(state.queue.map(t=>t.title),['local','netease'])
  assert.deepEqual(state.baseQueue.map(t=>t.title),['local','netease'])
  assert.equal(savedStates.at(-1).queue.length,2)
  player.dropProviderSongs('netease')
  assert.equal(player.getSnapshot().queue.length,1)
})

test('退出正在播放的平台后停止，其他平台的歌曲仍可选', async () => {
  player.attachAudio(new FakeAudio())
  const online = { ...track('x'),onlineProvider:'qq',onlineId:'1',path:'online:qq:1' }
  player.playList([online,track('other')],0)
  await settle()
  player.dropProviderSongs('qq')
  await settle()
  const state=player.getSnapshot()
  assert.equal(state.queue.length,1)
  assert.equal(state.index,-1)
  assert.equal(state.playing,false)
  assert.equal(savedStates.at(-1).index,-1)
})

test('单曲和批量按 Folia 规则移动已有行，保留当前行与未操作的重复项', async () => {
  player.clear()
  player.attachAudio(new FakeAudio())
  player.setPlayMode('sequence')
  assert.equal(player.enqueueNext(track('a')), 1)
  assert.equal(player.getSnapshot().index, -1)
  player.playList(['a', 'b', 'c', 'd', 'd'].map(track), 0)
  await settle()
  const titles = () => player.getSnapshot().queue.map(row => row.title)
  assert.equal(player.enqueueNext(track('c')), 1)
  assert.deepEqual(titles(), ['a', 'c', 'b', 'd', 'd'])
  assert.equal(player.enqueueNext(track('c')), 0)
  assert.equal(player.enqueue(track('a')), 0)
  assert.equal(player.enqueueMany([track('c'), track('c')]), 1)
  assert.deepEqual(titles(), ['a', 'b', 'd', 'd', 'c'])
  player.playList(['c', 'a', 'a', 'b'].map(track), 2)
  await settle()
  const current = player.getSnapshot().queue[2]
  assert.equal(player.enqueueNext(track('c')), 1)
  assert.deepEqual(titles(), ['a', 'a', 'c', 'b'])
  assert.equal(player.getSnapshot().index, 1)
  assert.equal(player.getSnapshot().queue[1], current)
})

test('随机表删除同路径的后一行，切回顺序保留前一行、来源和正在播放的位置', async () => {
  for (const batch of [false, true]) {
    player.clear()
    player.attachAudio(new FakeAudio())
    const first = { ...track('same'), sourcePlaylist: { id: 'a' } }
    const second = { ...track('same'), sourcePlaylist: { id: 'b' } }
    const middle = track('middle')
    player.setPlayMode('sequence')
    player.playList([first, middle, second], 0)
    await settle()
    player.setPlayMode('random')
    const { queue } = player.getSnapshot()
    const at = queue.indexOf(second)
    assert.ok(at > 0)
    if (batch) assert.equal(player.batchQueue(queue, [at], 'remove'), true)
    else player.removeQueueAt(at)
    player.setPlayMode('sequence')
    const state = player.getSnapshot()
    assert.deepEqual(state.queue, [first, middle])
    assert.equal(state.queue[state.index], first)
  }
})

test('批量入队不抢播，空队列、重复和不可用歌曲只写入一次', async () => {
  player.clear()
  player.attachAudio(new FakeAudio())
  await settle()
  const before = savedStates.length
  assert.equal(player.enqueueMany([track('a'), track('a'), { ...track('b'), unavailable: true }]), 1)
  assert.equal(player.getSnapshot().playing, false)
  assert.equal(player.getSnapshot().index, -1)
  assert.equal(player.enqueueMany([track('a')]), 0)
  await settle()
  assert.equal(savedStates.length, before + 1)
  player.play()
  await settle()
  const old = player.getSnapshot()
  assert.equal(player.enqueueMany([track('a'), track('b')]), 1)
  const state = player.getSnapshot()
  assert.equal(state.queue[state.index], old.queue[old.index])
  assert.equal(state.playing, old.playing)
  assert.equal(state.baseQueue.length, 2)
})

test('只入队不播放也保存改序、单删、批量删除和随机模式，空队列切模式不覆盖存档', async () => {
  player.clear()
  const before = savedStates.length
  player.setPlayMode('random')
  player.setPlayMode('sequence')
  assert.equal(savedStates.length, before)
  player.enqueueMany(['a', 'b', 'c', 'd', 'e'].map(track))
  async function verify(names) {
    await settle()
    const data = savedStates.at(-1)
    assert.equal(data.index, -1)
    assert.equal(player.getSnapshot().index, -1)
    assert.deepEqual(data.queue.map(row => row.title), names)
  }
  player.moveQueue(4, 0)
  await verify(['e', 'a', 'b', 'c', 'd'])
  player.reorderQueue([2, 1, 0, 3, 4])
  await verify(['b', 'a', 'e', 'c', 'd'])
  player.removeQueueAt(2)
  await verify(['b', 'a', 'c', 'd'])
  player.batchQueue(player.getSnapshot().queue, [0, 3], 'remove')
  await verify(['a', 'c'])
  player.setPlayMode('random')
  await verify(player.getSnapshot().queue.map(row => row.title))
  const random = savedStates.at(-1)
  assert.equal(random.playMode, 'random')
  assert.deepEqual(random.baseOrder.map(i => random.queue[i].title), ['a', 'c'])
  player.setPlayMode('sequence')
  await verify(['a', 'c'])
  assert.equal(savedStates.at(-1).playMode, 'sequence')
  player.clearQueue()
})

test('同一对象在列表中出现两次，随机再还原或跨页补齐都保留选中的那一行', async () => {
  player.clear()
  player.attachAudio(new FakeAudio())
  player.setPlayMode('sequence')
  const repeat = track('same')
  const list = [repeat, track('between'), repeat]
  player.playList(list, 2)
  await settle()
  function checkRoundTrip(at) {
    assert.equal(player.getSnapshot().index, at)
    player.setPlayMode('random')
    assert.equal(player.getSnapshot().index, 0)
    player.setPlayMode('sequence')
    assert.equal(player.getSnapshot().index, at)
    assert.deepEqual(player.getSnapshot().queue.map(row => row.title), ['same', 'between', 'same'])
  }
  checkRoundTrip(2)
  assert.equal(list[0], list[2], '不改写外部列表')
  player.clear()
  const append = player.playList(list.slice(0, 2), 0)
  assert.equal(append([repeat]), true)
  player.select(player.getSnapshot().queue, 2)
  await settle()
  checkRoundTrip(2)
  player.clear()
  player.setQueue(list)
  player.select(list, 2)
  await settle()
  checkRoundTrip(2)
  player.clear()
  player.playList(list.slice(0, 2), 0)
  assert.equal(player.appendTracks([repeat]), 1)
  player.select(player.getSnapshot().queue, 2)
  await settle()
  const key = 'music.prefs.v2'
  const prefs = window.localStorage.getItem(key)
  try {
    window.localStorage.setItem(key, JSON.stringify({ ...JSON.parse(prefs), shuffleRoundNoRepeat: true }))
    checkRoundTrip(2)
  } finally {
    window.localStorage.setItem(key, prefs)
  }
})

test('批量下一首在重复项后顺序插入，切换随机再还原保留当前项', async () => {
  player.setPlayMode('sequence')
  player.playList([track('same'), track('same'), track('last')], 1)
  await settle()
  const key = 'music.prefs.v2'
  const prefs = window.localStorage.getItem(key)
  window.localStorage.setItem(key, JSON.stringify({ ...JSON.parse(prefs), queueAddBehavior: 'next' }))
  try {
    assert.equal(player.enqueueMany([track('x'), track('y')]), 2)
    player.setPlayMode('random')
    player.setPlayMode('sequence')
    const snap = player.getSnapshot()
    assert.equal(snap.index, 1)
    assert.deepEqual(snap.queue.map(row => row.title), ['same', 'same', 'x', 'y', 'last'])
  } finally {
    window.localStorage.setItem(key, prefs)
  }
})

test('退出节目来源恢复原音乐队列，播客期间不混入热门歌', async () => {
  player.playList([track('music')], 0)
  await settle()
  player.playPodcastList([{ ...track('talk'), onlineProvider: 'netease', onlineId: '22', path: 'online:netease:22' }], 0)
  await settle()
  assert.equal(player.getSnapshot().podcastMode, true)
  assert.equal(player.enqueueMany([track('pop')]), 0)
  assert.equal(player.enqueueNext(track('pop')), 0)
  assert.equal(player.enqueue(track('pop')), 0)
  assert.deepEqual(player.getSnapshot().queue.map(row => row.title), ['talk'])
  player.dropProviderSongs('netease')
  await settle()
  const snap = player.getSnapshot()
  assert.equal(snap.podcastMode, false)
  assert.equal(snap.queue[snap.index].title, 'music')
})

test('随机音乐进入播客按节目顺序播放，退出后还原原来的模式', async () => {
  player.attachAudio(new FakeAudio())
  player.playList([track('left'), track('right')], 1)
  player.setPlayMode('random')
  await settle()
  player.getActiveAudio().readyState = 4
  player.seek(47)
  player.playPodcastList([track('intro'), track('talk'), track('end')], 1)
  await settle()
  assert.equal(player.getSnapshot().index, 1)
  assert.equal(player.getSnapshot().playMode, 'sequence')
  const before = savedStates.length
  player.exitPodcast()
  assert.equal(savedStates.length, before + 1)
  assert.equal(savedStates.at(-1).podcastMode, false)
  assert.equal(savedStates.at(-1).positionSec, 47)
  assert.equal(savedStates.at(-1).queue[savedStates.at(-1).index].title, 'right')
  await settle()
  const snap = player.getSnapshot()
  assert.equal(snap.playMode, 'random')
  assert.equal(snap.queue[snap.index].title, 'right')
  player.setPlayMode('sequence')
})

test('旧播客快照没有原音乐，退出时停止节目并清空节目列表', async t => {
  // 每个窗口只创建一个引擎，启动恢复只尝试一次。
  const previous = globalThis.window
  globalThis.window = { ...previous, __dshMusicPlayer: null, localStorage: { ...previous.localStorage, store: new Map() } }
  const restored = definition.factory(() => React).__internals.player
  restored.attachAudio(new FakeAudio())
  t.after(() => { restored.clear(); restored.attachAudio(null); jsonRoutes.clear(); globalThis.window = previous })
  const item = track('legacy')
  jsonRoutes.set('state', { ok: true, state: { format: 2, index: 0, queue: [item], podcastMode: true } })
  jsonRoutes.set('library', { ok: true, tracks: [item] })
  restored.tryRestore()
  await settle()
  assert.equal(restored.getSnapshot().podcastMode, true)
  restored.setLeader(true)
  restored.exitPodcast()
  assert.equal(restored.getSnapshot().podcastMode, false)
  assert.equal(restored.getSnapshot().playing, false)
  assert.equal(restored.getSnapshot().index, -1)
  assert.deepEqual(restored.getSnapshot().queue, [])
  assert.deepEqual(savedStates.at(-1).queue, [])
})

test('播客前只入队没选歌，退出时直接保存原队列且不自动选歌', async () => {
  player.clear()
  player.attachAudio(new FakeAudio())
  player.enqueue(track('queued'))
  player.playPodcastList([track('talk')], 0)
  await settle()
  const before = savedStates.length
  player.exitPodcast()
  const snap = player.getSnapshot()
  assert.equal(snap.podcastMode, false)
  assert.equal(snap.index, -1)
  assert.equal(snap.playing, false)
  assert.deepEqual(snap.queue.map(row => row.title), ['queued'])
  assert.equal(savedStates.length, before + 1)
  assert.equal(savedStates.at(-1).index, -1)
})

test('退出播客时原音乐暂不可用，保留队列、选择与进度并停止节目，恢复后可手动续播', async () => {
  player.attachAudio(new FakeAudio())
  const current = track('waiting')
  player.playList([track('previous'), current], 1)
  await settle()
  player.getActiveAudio().readyState = 4
  player.seek(38)
  player.playPodcastList([track('talk')], 0)
  await settle()
  current.unavailable = true
  player.exitPodcast()
  await settle()
  const snap = player.getSnapshot()
  assert.equal(snap.podcastMode, false)
  assert.equal(snap.playing, false)
  assert.equal(snap.index, 1)
  assert.equal(snap.queue[1].title, 'waiting')
  assert.equal(snap.currentTime, 38)
  assert.equal(savedStates.at(-1).positionSec, 38)
  assert.equal(savedStates.at(-1).podcastMode, false)
  current.unavailable = false
  player.play()
  await settle()
  assert.equal(player.getSnapshot().currentTime, 38)
  assert.equal(player.getSnapshot().queue[1].resumeWaiting, undefined)
  player.clear()
})

test('节目自然结束会清除断点，即使标称时长不准、结束后又收到暂停事件', async t => {
  const key = 'music.podcastPositions'
  const previous = window.localStorage.getItem(key)
  t.after(() => {
    player.clear()
    if (previous === null) window.localStorage.removeItem(key)
    else window.localStorage.setItem(key, previous)
  })
  const other = { id: 'another', at: 18 }
  window.localStorage.setItem(key, JSON.stringify([other]))
  const episode = { ...track('talk'), kind: 'podcast', podcastProgramId: 'p1', durationSec: 3600 }
  player.attachAudio(new FakeAudio())
  player.setPlayMode('sequence')
  player.playPodcastList([episode], 0)
  await settle()
  const audio = player.getActiveAudio()
  audio.readyState = 4
  audio.paused = false
  audio.dispatch('playing')
  audio.currentTime = 3472
  audio.dispatch('timeupdate')
  audio.paused = true
  audio.dispatch('pause')
  const positions = () => JSON.parse(window.localStorage.getItem(key))
  assert.deepEqual(positions(), [{ id: 'p1', at: 3472 }, other])
  audio.dispatch('ended')
  assert.deepEqual(positions(), [other])
  audio.dispatch('pause')
  assert.equal(savedStates.at(-1).positionSec, 0)
  assert.deepEqual(positions(), [other])
  audio.currentTime = 0
  audio.paused = false
  audio.dispatch('playing')
  audio.currentTime = 64
  audio.dispatch('timeupdate')
  audio.paused = true
  audio.dispatch('pause')
  assert.deepEqual(positions(), [{ id: 'p1', at: 64 }, other])
  player.seek(0)
  player.exitPodcast()
  await settle()
  assert.deepEqual(positions(), [other])
})

test('下架候选只在确认后播放，换歌后旧弹窗失效', async () => {
  const { onlineStore, overlayStore } = plugin.__internals
  onlineStore.set({ providers: { qq: { enabled: true, loggedIn: true, accountId: 'test' } }, providersPhase: 'ready' })
  jsonRoutes.set('/online/replacement?', { ok: true, replacement: {
    song: { provider: 'qq', id: '2', title: 'Alternative', artist: 'Artist' },
  } })
  const list = [{ onlineProvider: 'qq', onlineId: '1', path: 'online:qq:1', title: 'Original',
    unavailable: true, unavailableReason: 'taken-down' }]
  player.pause()
  const before = player.getSnapshot().queue
  await player.offerReplacement(list, 0)
  const dialog = overlayStore.get().layers.at(-1)
  assert.equal(dialog.kind, 'confirm')
  assert.ok(dialog.props.text.includes('Alternative'))
  assert.equal(player.getSnapshot().queue, before)
  player.playList([track('later')], 0)
  dialog.props.onConfirm()
  assert.equal(player.getSnapshot().queue[0].title, 'later')
  player.pause()
  await player.offerReplacement(list, 0)
  overlayStore.get().layers.at(-1).props.onConfirm()
  await settle()
  assert.equal(list[0].onlineId, '1')
  assert.equal(player.getSnapshot().queue[0].onlineId, '2')
  jsonRoutes.delete('/online/replacement?')
  player.pause()
})

/**
 * Player runtime wiring: attach a real `<audio>` shape to the Folia graph.
 *
 * The client smoke test mounts UI; this one builds the actual player graph with
 * a fake AudioContext, then exercises attach/ensure/volume/EQ/dispose. It is
 * the closest check to the Desktop path without an audio device.
 */

import assert from 'node:assert/strict'
import test from 'node:test'

function param(value) {
  return {
    value,
    setValueAtTime(next) {
      this.value = next
    },
    setTargetAtTime(next) {
      this.value = next
    },
    linearRampToValueAtTime(next) {
      this.value = next
    },
    exponentialRampToValueAtTime(next) {
      this.value = next
    },
    cancelScheduledValues() {},
    cancelAndHoldAtTime() {},
    setValueCurveAtTime(curve) {
      this.value = curve[curve.length - 1]
    },
  }
}

function node(kind) {
  return {
    kind,
    connections: [],
    connect(target) {
      this.connections.push(target)
      return target
    },
    disconnect(target) {
      if (target === undefined) this.connections.length = 0
      else this.connections = this.connections.filter((item) => item !== target)
    },
  }
}

function createContext() {
  return {
    state: 'running',
    currentTime: 0,
    sampleRate: 48000,
    destination: node('destination'),
    nodes: [],
    resume() {
      this.state = 'running'
      return Promise.resolve()
    },
    close() {
      this.state = 'closed'
    },
    createGain() {
      const value = { ...node('gain'), gain: param(1) }
      this.nodes.push(value)
      return value
    },
    createBiquadFilter() {
      const value = { ...node('biquad'), type: 'peaking', frequency: param(1000), Q: param(1), gain: param(0) }
      this.nodes.push(value)
      return value
    },
    createWaveShaper() {
      const value = { ...node('waveshaper'), oversample: 'none', curve: null }
      this.nodes.push(value)
      return value
    },
    createDelay() {
      const value = { ...node('delay'), delayTime: param(0) }
      this.nodes.push(value)
      return value
    },
    createDynamicsCompressor() {
      const value = {
        ...node('compressor'),
        threshold: param(0),
        knee: param(30),
        ratio: param(1),
        attack: param(0.008),
        release: param(0.18),
      }
      this.nodes.push(value)
      return value
    },
    createChannelSplitter() {
      const value = node('splitter')
      this.nodes.push(value)
      return value
    },
    createChannelMerger() {
      const value = node('merger')
      this.nodes.push(value)
      return value
    },
    createAnalyser() {
      const value = {
        ...node('analyser'),
        fftSize: 2048,
        smoothingTimeConstant: 0.6,
        frequencyBinCount: 1024,
        getByteFrequencyData(data) {
          data.fill(0)
        },
      }
      this.nodes.push(value)
      return value
    },
    createBuffer(numberOfChannels, length, sampleRate) {
      return { numberOfChannels, length, sampleRate, getChannelData: () => new Float32Array(length) }
    },
    createBufferSource() {
      const value = { ...node('buffer-source'), buffer: null, loop: false, start() {}, stop() {} }
      this.nodes.push(value)
      return value
    },
    createConvolver() {
      const value = { ...node('convolver'), normalize: false, buffer: null }
      this.nodes.push(value)
      return value
    },
    createOscillator() {
      const value = { ...node('oscillator'), frequency: param(440), start() {}, stop() {} }
      this.nodes.push(value)
      return value
    },
    createMediaElementSource() {
      const value = node('media-source')
      this.nodes.push(value)
      return value
    },
  }
}

function createAudioElement() {
  const handlers = new Map()
  const element = {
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
    dispatch(type) {
      for (const fn of [...(handlers.get(type) || [])]) fn({ type, target: element })
    },
    addEventListener(type, handler, options) {
      const once = event => { element.removeEventListener(type, once); handler(event) }
      const list = handlers.get(type) || []
      list.push(options?.once ? once : handler)
      handlers.set(type, list)
    },
    removeEventListener(type, handler) {
      handlers.set(type, (handlers.get(type) || []).filter((item) => item !== handler))
    },
    setAttribute() {},
    removeAttribute(name) {
      if (name === 'src') element.src = ''
    },
    play() {
      element.paused = false
      return Promise.resolve()
    },
    pause() {
      element.paused = true
    },
    load() {},
  }
  return element
}

// 和浏览器一致，离线解码不依赖任何一副播放音轨的生命周期。
const decoder = createContext()
const window = {
  __ModuleLoader__: {
    load(definition) {
      globalThis.__dshMusicDef = definition
    },
  },
  AudioContext: function () {
    return createContext()
  },
  webkitAudioContext: function () {
    return createContext()
  },
  OfflineAudioContext: function () { return decoder },
  localStorage: {
    getItem: (key) => {
      if (key === 'music.profile.v1') {
        const profile = bpm => ({
          bpm, outroBpm: bpm, beatOffset: 0.1, downbeatOffset: 0.1, headDownbeatOffset: 0.1,
          beatsPerBar: 4, leadIn: 0.2, bodyOut: 2, headDb: -18, tailDb: -18, programLoudness: -14,
          partial: false, sections: [],
        })
        return JSON.stringify({ 'from.wav': profile(120), 'to.wav': profile(122) })
      }
      return key === 'music.prefs.v2' ? JSON.stringify({ volume: 0.37 }) : null
    },
    setItem: (key, value) => { window.localStorage.__saved = { key, value } },
  },
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent() {},
  setTimeout: (callback, ms) => setTimeout(callback, ms),
  clearTimeout: (id) => clearTimeout(id),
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
  addEventListener() {},
  removeEventListener() {},
}
if (typeof global.navigator === 'undefined') {
  global.navigator = { language: 'zh-CN' }
}

const React = {
  createElement: (type, props, ...children) => ({ type, props, children }),
  useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
  useEffect() {},
  useRef: (initial) => ({ current: initial }),
  useMemo: (factory) => factory(),
  useCallback: (factory) => factory,
  Component: class Component {
    constructor(props) {
      this.props = props
      this.state = {}
    }
    setState() {}
  },
}

await import('../../client.js')
const definition = globalThis.__dshMusicDef
const plugin = definition.factory((name) => {
  assert.equal(name, 'react')
  return React
})
const player = plugin.__internals.player
assert.ok(player && typeof player.attachAudio === 'function')
assert.equal(player.getSnapshot().volume, 0.37, 'the saved volume is restored on engine creation')

const primary = createAudioElement()
primary.parentNode = { insertBefore(child) { child.parentNode = this }, removeChild(child) { child.parentNode = null } }
primary.nextSibling = null
player.attachAudio(primary)
assert.ok(primary.volume <= 1, 'the resident element is accepted')
primary.currentTime = 42.5
assert.equal(player.getActiveAudio(), primary, 'the player exposes the deck producing sound')
assert.equal(player.getPlaybackTime().currentTime, 42.5, 'the lyric clock follows that deck at frame rate')

const analyser = player.ensureAnalyser()
assert.ok(analyser !== null, 'the Folia graph builds from the player')
assert.equal(analyser.fftSize, 2048)
assert.equal(analyser.smoothingTimeConstant, 0.6)
assert.ok(player.getWave() !== null, 'the player exposes the Folia analyser')

player.setVolume(0.35)
assert.equal(JSON.parse(window.localStorage.__saved.value).volume, 0.35, 'changing volume persists it')
player.setMuted(true)
player.setMuted(false)
player.setVolume(1)
player.setEq({ enabled: true, bands: [3, 0, 0, 0, 0, 0, 0, 0, 0, -2], preset: 'flat' })
assert.equal(player.getEq().enabled, true)
assert.equal(player.getEq().bands[0], 3)

player.attachAudio(null)
console.log('player-folia-runtime.test.mjs ok')

async function settle(rounds = 12) {
  for (let i = 0; i < rounds; i++) await new Promise(resolve => setImmediate(resolve))
}

const episode = (id, durationSec = 3497) => ({
  title: id, path: 'online:netease:podcast:' + id, onlineProvider: 'netease', onlineId: id,
  kind: 'podcast', durationSec,
})

// 桌面壳没有 Content-Length。这里用可辨认的字节检查分段边界，不请求平台音频。
function podcastServer(t, total, respond, cached = false) {
  const fakeBlob = new Blob([new Uint8Array(64)])
  const requests = []
  const blobs = []
  const played = []
  t.mock.method(URL, 'createObjectURL', blob => { blobs.push(blob); return 'blob:podcast-' + blobs.length })
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    if (String(url).includes('online/played')) played.push(JSON.parse(options.body))
    if (String(url).includes('online/cache-info')) return Response.json({ cached, quality: 'standard' })
    if (!String(url).includes('online/stream?') || options?.method === 'HEAD') {
      if (String(url).includes('stream?path=')) return { ok: true, blob: async () => fakeBlob }
      return Response.json({ ok: true })
    }
    const range = /^bytes=(\d+)-(\d+)$/.exec(options?.headers?.Range || '')
    const start = range ? Number(range[1]) : 0
    const end = range ? Math.min(Number(range[2]), total - 1) : total - 1
    const headers = { 'x-music-total-bytes': String(total), 'content-type': 'audio/mpeg' }
    if (range) headers['content-range'] = 'bytes ' + start + '-' + end + '/' + total
    requests.push({ start, end, signal: options?.signal, after: options?.headers?.['x-music-seek-after'] })
    const index = requests.length
    const reply = () => new Response(new Uint8Array(end - start + 1).fill(index), { status: range ? 206 : 200, headers })
    return respond ? respond(index, reply) : reply()
  })
  const audio = createAudioElement()
  player.attachAudio(audio)
  audio.readyState = 0
  audio.duration = 120 // 上一首歌的时长
  audio.currentTime = 0
  t.after(() => { player.clear(); player.attachAudio(null) })
  return { audio, requests, blobs, played }
}

test('在线歌曲听完后按实际收到的音质写缓存，播放中途改偏好不影响本首', async t => {
  let quality = 'lossless'
  const original = window.localStorage.getItem
  t.mock.method(window.localStorage, 'getItem', key => key === 'music.prefs.v2'
    ? JSON.stringify({ onlineQuality: quality, onlineCacheEnabled: true }) : original(key))
  const { audio, played } = podcastServer(t, 512, (index, reply) => {
    const response = reply()
    response.headers.set('x-music-quality', 'high')
    return response
  }, true)
  player.setPlayMode('sequence')
  player.playList([{ title: 'served', path: 'online:netease:served', onlineProvider: 'netease',
    onlineId: 'served', durationSec: 120 }], 0)
  await settle()
  audio.readyState = 4
  audio.dispatch('loadedmetadata')
  await settle()
  assert.equal(player.getSnapshot().quality, 'high')
  quality = 'standard'
  audio.currentTime = audio.duration
  audio.ended = true
  audio.dispatch('ended')
  await settle()
  assert.deepEqual(played.map(row => [row.id, row.quality]), [['served', 'high']])
})

test('卸下播放器会暂停并清空旧元素，保留队列和进度供新元素手动续播', async t => {
  const { audio } = podcastServer(t, 512)
  const tracks = ['first', 'second'].map(title => ({ title, path: '/' + title + '.mp3', durationSec: 120 }))
  player.playList(tracks, 1)
  await settle()
  audio.readyState = 4
  audio.currentTime = 42
  audio.dispatch('playing')
  audio.dispatch('timeupdate')
  assert.equal(audio.paused, false)
  assert.ok(audio.src)
  player.attachAudio(null)
  assert.equal(audio.paused, true)
  assert.equal(audio.src, '')
  assert.equal(player.getActiveAudio(), null)
  assert.equal(player.getSnapshot().playing, false)
  assert.equal(player.getSnapshot().currentTime, 42)
  assert.equal(player.getSnapshot().index, 1)
  const next = createAudioElement()
  player.attachAudio(next)
  await settle()
  audio.currentTime = 59
  audio.dispatch('timeupdate')
  audio.dispatch('ended')
  assert.equal(next.paused, true)
  assert.equal(next.currentTime, 42)
  assert.equal(player.getSnapshot().currentTime, 42)
  assert.equal(player.getSnapshot().index, 1)
  player.play()
  await settle()
  assert.equal(next.paused, false)
  assert.equal(audio.paused, true)
})

test('暂停淡出期间再按播放或切换键会撤销暂停，原歌曲不中断也不重新起播', async t => {
  const { audio } = podcastServer(t, 512)
  player.setPlaybackFade(true)
  player.playList([{ title: 'fading', path: '/fading.mp3', durationSec: 120 }], 0)
  await settle()
  audio.readyState = 4
  audio.paused = false
  audio.dispatch('playing')
  const start = t.mock.method(audio, 'play')
  t.mock.timers.enable({ apis: ['setTimeout'] })
  for (const resume of ['toggle', 'play', 'select']) {
    player.toggle()
    assert.equal(audio.paused, false, '声音仍在淡出')
    if (resume === 'select') player.select(player.getSnapshot().queue, 0)
    else player[resume]()
    await settle()
    t.mock.timers.tick(2000)
    assert.equal(audio.paused, false, resume + ' 应撤销待执行的暂停')
    assert.equal(start.mock.callCount(), 0, '已经在放时不重复调用 play()')
  }
  player.pause()
  t.mock.timers.tick(2000)
  assert.equal(audio.paused, true, '未撤销的暂停必须正常执行')
})

for (const kind of ['本地', '在线缓存']) {
  test(kind + '自动播放受限时保留当前歌曲，手动播放不跳曲也不重新请求音频', async t => {
    const { audio, requests } = podcastServer(t, 512, null, true)
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const failures = []
    const off = player.subscribeError(event => failures.push(event))
    t.after(off)
    const blocked = t.mock.method(audio, 'play', async () => {
      audio.paused = true
      throw new DOMException('User gesture required', 'NotAllowedError')
    })
    const tracks = ['first', 'second'].map(title => kind === '本地'
      ? { title, path: '/' + title + '.mp3', durationSec: 120 }
      : { ...episode(title, 120), kind: 'song' })
    player.playList(tracks, 0)
    await settle()
    audio.readyState = 4
    audio.dispatch('loadedmetadata')
    await settle()
    const source = audio.src
    assert.ok(source)
    t.mock.timers.tick(15000)
    await settle()
    assert.equal(player.getSnapshot().index, 0)
    assert.equal(player.getSnapshot().playing, false)
    assert.deepEqual(failures, [])
    assert.equal(blocked.mock.callCount(), 1)
    blocked.mock.restore()
    player.play()
    await settle()
    assert.equal(audio.src, source)
    assert.equal(audio.paused, false)
    assert.equal(requests.length, kind === '本地' ? 0 : 1)
  })
}

test('没有渐进播放地址时，长播客合并完整内容后从最后一次选择的位置起播', async t => {
  const total = 18 * 1024 * 1024 + 7
  const pending = Promise.withResolvers()
  const { audio, requests, blobs } = podcastServer(t, total, (index, reply) =>
    index === 2 ? pending.promise.then(reply) : reply())
  player.playPodcastList([episode('long')], 0)
  player.seek(765)
  await settle()
  assert.equal(requests.length, 2)
  assert.equal(blobs.length, 0)
  assert.equal(audio.paused, true)
  assert.ok(player.getSnapshot().buffered > 0)
  player.seek(1512)
  audio.dispatch('timeupdate')
  assert.equal(player.getSnapshot().currentTime, 1512)
  assert.equal(player.getPlaybackTime().currentTime, 1512)
  pending.resolve()
  await settle(30)
  assert.equal(blobs.length, 1)
  assert.equal(blobs[0].type, 'audio/mpeg')
  assert.equal(blobs[0].size, total)
  let cursor = 0
  for (const [i, { start, end }] of requests.entries()) {
    assert.equal(start, cursor)
    assert.ok(end - start + 1 <= 10 * 1024 * 1024)
    assert.equal(new Uint8Array(await blobs[0].slice(start, start + 1).arrayBuffer())[0], i + 1)
    cursor = end + 1
  }
  assert.equal(cursor, total)
  assert.match(audio.src, /^blob:/)
  audio.duration = 3497
  audio.readyState = 1
  audio.dispatch('loadedmetadata')
  await settle()
  assert.equal(audio.currentTime, 1512)
  assert.equal(audio.paused, false)
  player.seek(3100)
  assert.equal(audio.currentTime, 3100)
})

test('长播客切歌后中止旧分段，迟到的响应与跳转都不能污染新歌', async t => {
  const pending = Promise.withResolvers()
  const { audio, requests, blobs } = podcastServer(t, 22 * 1024 * 1024, (index, reply) =>
    index === 2 ? pending.promise.then(reply) : reply(), true)
  player.playPodcastList([episode('cached')], 0)
  await settle()
  player.seek(1200)
  player.playList([{ title: 'other', path: '/music/other.mp3', durationSec: 120 }], 0)
  await settle()
  const src = audio.src
  assert.equal(requests[1].signal.aborted, true)
  pending.resolve()
  await settle()
  audio.readyState = 1
  audio.dispatch('loadedmetadata')
  assert.equal(audio.src, src)
  assert.equal(audio.currentTime, 0)
  assert.equal(requests.length, 2)
  assert.equal(blobs.length, 1)
  assert.equal(blobs[0].size, 64)
})

test('卸载时取消尚未完成的播客请求，重新挂载保留加载中选择的进度', async t => {
  const pending = Promise.withResolvers()
  const { audio, requests, blobs } = podcastServer(t, 4096, (index, reply) =>
    index === 1 ? pending.promise.then(reply) : reply(), true)
  player.playPodcastList([episode('waiting', 369)], 0)
  await settle()
  player.seek(130)
  player.attachAudio(null)
  assert.equal(requests[0].signal.aborted, true)
  assert.equal(player.getSnapshot().currentTime, 130)
  const next = createAudioElement()
  next.duration = 369
  player.attachAudio(next)
  await settle()
  pending.resolve()
  await settle()
  assert.equal(requests.length, 2)
  assert.equal(blobs.length, 1)
  assert.equal(audio.src, '')
  assert.equal(next.currentTime, 130)
  assert.equal(next.paused, true)
})

test('短播客只取一次，等待时暂停仍保留用户选择的位置', async t => {
  const { audio, requests } = podcastServer(t, 4096)
  player.playPodcastList([episode('short', 369)], 0)
  player.seek(130)
  player.pause()
  await settle()
  assert.equal(requests.length, 1)
  audio.duration = 369
  audio.readyState = 1
  audio.dispatch('loadedmetadata')
  await settle()
  assert.equal(audio.currentTime, 130)
  assert.equal(audio.paused, true)
  player.seek(284)
  assert.equal(audio.currentTime, 284)
})

test('播客源忽略 Range 且没有总长时，流式组装，不调用整段 response.blob()', async t => {
  const { audio, requests, blobs } = podcastServer(t, 100, () => {
    const response = new Response(new ReadableStream({
      start(controller) {
        controller.enqueue(new Uint8Array(8 * 1024 * 1024).fill(1))
        controller.enqueue(new Uint8Array([2, 3]))
        controller.close()
      },
    }), { headers: { 'content-type': 'audio/mpeg' } })
    response.blob = () => { throw new Error('oversized blob') }
    return response
  })
  player.playPodcastList([episode('unknown')], 0)
  await settle()
  assert.equal(requests.length, 1)
  assert.equal(blobs[0].size, 8 * 1024 * 1024 + 2)
  assert.deepEqual([...new Uint8Array(await blobs[0].slice(-3).arrayBuffer())], [1, 2, 3])
  player.seek(300)
  player.seek(0)
  audio.duration = 3497
  audio.readyState = 1
  audio.dispatch('loadedmetadata')
  await settle()
  assert.equal(audio.currentTime, 0)
  assert.equal(audio.paused, false)
})

test('后续分段如果重复返回开头，拒绝拼接并停止播放', async t => {
  const { audio, requests, blobs } = podcastServer(t, 12, () =>
    new Response(new Uint8Array(6), { status: 206, headers: { 'content-range': 'bytes 0-5/12' } }))
  const failures = []
  const off = player.subscribeError(event => failures.push(event))
  t.after(off)
  player.playPodcastList([episode('bad-range')], 0)
  await settle()
  assert.equal(requests.length, 2)
  assert.equal(failures.length, 1)
  assert.equal(blobs.length, 0)
  assert.equal(audio.paused, true)
})

test('网页端超过 10 MiB 的普通在线歌曲使用同源 HTTP 路径', async t => {
  const { audio, blobs } = podcastServer(t, 15 * 1024 * 1024, null, true)
  player.playList([{ ...episode('song'), kind: 'song', path: 'online:netease:song' }], 0)
  await settle()
  assert.match(audio.src, /online\/stream\?/)
  assert.equal(blobs.length, 0)
})

const localMedia = 'http://127.0.0.1:19876/media/' + 'a'.repeat(48)
function desktopStream(t, cached = false, probes = 1) {
  const saved = window.location
  window.location = { protocol: 'dsh-app:', href: 'dsh-app://app/', origin: 'dsh-app://app' }
  window.MediaSource = class { static isTypeSupported() { return true } }
  t.after(() => { window.location = saved; delete window.MediaSource })
  const size = 15 * 1024 * 1024
  const server = podcastServer(t, size, (index, reply) => {
    if (index > probes) return reply()
    // 只给响应头，第一段永远不结束。若播放器等全曲下载，测试就无法拿到音源。
    const probe = new Response(new ReadableStream({ cancel() { server.cancelled = true } }), {
      headers: { 'content-type': 'audio/mpeg', 'x-music-total-bytes': String(size), 'x-music-seek-url': localMedia },
    })
    return probe
  }, cached)
  server.audio.seekable = { length: 1, end: () => 3497 }
  return server
}

for (const kind of ['song', 'podcast']) {
  test('桌面 ' + kind + ' 不等整段读完，支持起播前定位和未缓冲跳转', async t => {
    const server = desktopStream(t, kind === 'podcast')
    const { audio, requests, blobs } = server
    const item = { ...episode('long-' + kind), kind }
    if (kind === 'podcast') player.playPodcastList([item], 0)
    else player.playList([item], 0)
    player.seek(650)
    await settle()
    assert.equal(requests[0].after, String(10 * 1024 * 1024))
    assert.equal(server.cancelled, true)
    assert.equal(audio.src, localMedia)
    assert.equal(audio.crossOrigin, 'anonymous')
    assert.ok(player.ensureAnalyser())
    player.seek(1512)
    audio.duration = 3497
    audio.readyState = 1
    audio.dispatch('loadedmetadata')
    await settle()
    assert.equal(audio.currentTime, 1512)
    assert.equal(audio.paused, false)
    audio.dispatch('seeked')
    player.seek(60)
    player.seek(3100)
    audio.dispatch('seeked')
    assert.equal(audio.currentTime, 3100)
    assert.equal(player.getTime().currentTime, 3100)
    assert.equal(requests.length, 1)
    assert.equal(blobs.length, 0)
  })
}

test('代理拒绝分段时只回退一次，保留暂停和最后一次选择的位置', async t => {
  const { audio, requests, blobs } = desktopStream(t)
  player.playPodcastList([episode('fallback')], 0)
  await settle()
  audio.duration = 3497
  audio.readyState = 1
  audio.dispatch('loadedmetadata')
  await settle()
  player.pause()
  player.seek(1560)
  audio.readyState = 0
  audio.currentTime = 0
  audio.dispatch('error')
  player.seek(1770)
  await settle()
  assert.equal(requests.length, 2)
  assert.equal(requests[1].after, undefined)
  assert.equal(blobs.length, 1)
  audio.readyState = 1
  audio.dispatch('loadedmetadata')
  await settle()
  assert.equal(audio.currentTime, 1770)
  assert.equal(audio.paused, true)
})

test('在线切歌只接管最后一次成功的响应，首个请求未完成时保留原曲', async t => {
  let finishSecond
  const { audio, requests } = podcastServer(t, 512, (n, reply) =>
    n === 2 ? new Promise(resolve => { finishSecond = () => resolve(reply()) }) : reply())
  const queue = ['a','b','c'].map(id => ({ ...episode(id), kind: 'song' }))
  player.playList(queue, 0)
  await settle()
  audio.readyState = 4
  audio.paused = false
  const first = audio.src
  player.next()
  await settle()
  assert.equal(player.getSnapshot().index, 0)
  assert.equal(audio.src, first)
  assert.equal(audio.paused, false)
  player.next()
  await settle()
  assert.equal(requests[1].signal.aborted, true)
  assert.equal(player.getSnapshot().index, 2)
  finishSecond()
  await settle()
  assert.equal(player.getSnapshot().index, 2)
  assert.equal(requests.length, 3)
})

test('交出播放权会停止当前音轨并取消慢切歌，接手后等待手动播放原曲', async t => {
  let finishSecond
  const { audio, requests } = podcastServer(t, 512, (n, reply) =>
    n === 2 ? new Promise(resolve => { finishSecond = () => resolve(reply()) }) : reply())
  t.after(() => player.setLeader(true))
  const queue = ['first', 'second'].map(id => ({ ...episode(id), kind: 'song' }))
  player.playList(queue, 0)
  await settle()
  audio.readyState = 4
  audio.paused = false
  player.next()
  await settle()
  player.setLeader(false)
  assert.equal(audio.paused, true)
  assert.equal(requests[1].signal.aborted, true)
  finishSecond()
  await settle()
  assert.equal(player.getSnapshot().index, 0)
  player.setLeader(true)
  await settle()
  assert.equal(requests.length, 2)
  assert.equal(audio.paused, true)
  player.play()
  await settle()
  assert.equal(requests.length, 3)
  assert.equal(player.getSnapshot().index, 0)
})

test('在线切歌等待期间补齐同一歌单不会取消切换，手动改序仍会取消并停止补页', async t => {
  const gates = [Promise.withResolvers(), Promise.withResolvers()]
  const { audio, requests } = podcastServer(t, 512, (n, reply) =>
    n === 1 ? reply() : gates[n - 2].promise.then(reply))
  const song = id => ({ ...episode(id), kind: 'song' })
  const append = player.playList(['a', 'b'].map(song), 0)
  await settle()
  audio.readyState = 4
  audio.paused = false
  player.next()
  await settle()
  assert.equal(append([song('c')]), true)
  assert.equal(requests[1].signal.aborted, false)
  gates[0].resolve()
  await settle()
  assert.equal(player.getSnapshot().index, 1)
  audio.readyState = 4
  audio.paused = false
  player.next()
  await settle()
  player.moveQueue(2, 0)
  assert.equal(requests[2].signal.aborted, true)
  assert.equal(append([song('d')]), false)
  gates[1].resolve()
  await settle()
  const snap = player.getSnapshot()
  assert.equal(snap.queue[snap.index].onlineId, 'b')
  assert.deepEqual(snap.queue.map(row => row.onlineId), ['c', 'a', 'b'])
})

test('取消首次播客点播后改序、跳转，退出下一期时还原最近的音乐进度和暂停状态', async t => {
  const gate = Promise.withResolvers()
  const { audio, requests } = podcastServer(t, 512, (n, reply) => n === 1 ? gate.promise.then(reply) : reply())
  const music = ['song-a', 'song-b'].map(title => ({ title, path: '/' + title + '.mp3', durationSec: 120 }))
  player.playList(music, 0)
  await settle()
  audio.readyState = 4
  audio.paused = false
  player.playPodcastList([episode('cancel')], 0)
  await settle()
  player.pause()
  gate.resolve()
  await settle()
  assert.equal(requests[0].signal.aborted, true)
  assert.equal(player.getSnapshot().podcastMode, false)
  player.moveQueue(0, 1)
  player.seek(32)
  player.playPodcastList([episode('listen')], 0)
  await settle()
  assert.equal(player.getSnapshot().podcastMode, true)
  player.exitPodcast()
  await settle()
  const snap = player.getSnapshot()
  assert.deepEqual(snap.queue.map(row => row.title), ['song-b', 'song-a'])
  assert.equal(snap.index, 1)
  assert.equal(snap.currentTime, 32)
  assert.equal(snap.playing, false)
})

test('节目准备期间音乐继续前进，连续换节目后退出恢复到实际切换时刻', async t => {
  const gate = Promise.withResolvers()
  const { audio } = podcastServer(t, 512, (n, reply) => n === 1 ? gate.promise.then(reply) : reply())
  player.playList([{ title: 'song', path: '/song.mp3', durationSec: 120 }], 0)
  await settle()
  audio.readyState = 4
  audio.paused = false
  audio.currentTime = 15
  audio.dispatch('timeupdate')
  player.playPodcastList([episode('first')], 0)
  await settle()
  audio.currentTime = 22
  audio.dispatch('timeupdate')
  assert.equal(player.getSnapshot().podcastMode, false)
  gate.resolve()
  await settle()
  assert.equal(player.getSnapshot().queue[0].title, 'first')
  player.playPodcastList([episode('second')], 0)
  await settle()
  assert.equal(player.getSnapshot().queue[0].title, 'second')
  player.exitPodcast()
  await settle()
  assert.equal(player.getSnapshot().queue[0].title, 'song')
  assert.equal(player.getSnapshot().currentTime, 22)
  assert.equal(audio.paused, false)
})

test('退出播客会取消准备中的下一期，迟到的响应不能重新切入节目', async t => {
  const gate = Promise.withResolvers()
  const { audio, requests } = podcastServer(t, 512, (n, reply) => n === 2 ? gate.promise.then(reply) : reply())
  player.playList([{ title: 'music', path: '/music.mp3', durationSec: 120 }], 0)
  await settle()
  player.playPodcastList([episode('first')], 0)
  await settle()
  audio.readyState = 4
  audio.paused = false
  player.playPodcastList([episode('delayed')], 0)
  await settle()
  assert.equal(player.getSnapshot().queue[0].title, 'first')
  player.exitPodcast()
  gate.resolve()
  await settle()
  assert.equal(player.getSnapshot().queue[0].title, 'music')
  assert.equal(player.getSnapshot().podcastMode, false)
  assert.equal(requests[1].signal.aborted, true)
})

test('新队列准备时暂停会丢弃这次切换', async t => {
  let finish
  const { audio } = podcastServer(t, 512, (n, reply) =>
    n === 2 ? new Promise(resolve => { finish = () => resolve(reply()) }) : reply())
  player.playList([episode('a')], 0)
  await settle()
  audio.readyState = 4
  audio.paused = false
  player.playList([episode('b')], 0)
  await settle()
  player.pause()
  finish()
  await settle()
  assert.equal(audio.paused, true)
  assert.equal(player.getSnapshot().queue[0].onlineId, 'a')
})

test('列表循环轻预取下一、下二和上一首，只解析地址，不下载邻曲', async t => {
  const { audio, requests } = podcastServer(t, 512)
  const urls = []
  const fetchMock = globalThis.fetch
  t.mock.method(globalThis, 'fetch', (url, options) => {
    if (String(url).includes('prefetch=1')) urls.push(new URL(String(url), 'https://example.test').searchParams.get('id'))
    return fetchMock(url, options)
  })
  const queue = ['a','b','c','d'].map(id => ({ ...episode(id), kind: 'song' }))
  player.setPlayMode('random')
  t.after(() => player.setPlayMode('sequence'))
  player.playList(queue, 3)
  await settle()
  const order = player.getSnapshot().queue.map(track => track.onlineId)
  audio.readyState = 4
  audio.paused = false
  audio.dispatch('playing')
  await new Promise(resolve => setTimeout(resolve, 480))
  assert.deepEqual(urls, order.slice(1))
  assert.equal(requests.length, 1)
})

test('原生网络错误只刷新一次地址，刷新期间改位置和暂停仍然有效', async t => {
  const {audio, requests} = desktopStream(t, false, 2)
  const fetchMock = globalThis.fetch
  let renewals = 0
  t.mock.method(globalThis, 'fetch', (url, options) => {
    if (String(url).includes('renew=1')) renewals++
    return fetchMock(url, options)
  })
  player.playPodcastList([episode('renew')], 0)
  await settle()
  audio.duration = 3497
  audio.readyState = 1
  audio.dispatch('loadedmetadata')
  await settle()
  player.seek(1810)
  audio.error = {code:2, message:'network'}
  audio.readyState = 0
  audio.dispatch('error')
  player.seek(1920)
  player.pause()
  await settle()
  assert.equal(renewals, 1)
  assert.equal(requests.length, 2)
  audio.readyState = 1
  audio.dispatch('loadedmetadata')
  await settle()
  assert.equal(audio.currentTime, 1920)
  assert.equal(audio.paused, true)
})

function prepareAutomixTest(t, respond) {
  const original = window.localStorage.getItem
  t.mock.method(window.localStorage, 'getItem', key => key === 'music.prefs.v2'
    ? JSON.stringify({ crossfadeEnabled:true, automixEnabled:true, replayGainMode:'off' })
    : original(key))
  // 空白样本只走解码接口，节拍来自画像元数据，不播放外部文件。
  decoder.decodeAudioData = async () => ({
    sampleRate: 1000, duration: 180, numberOfChannels: 1, getChannelData: () => new Float32Array(180000),
  })
  t.after(() => { delete decoder.decodeAudioData })
  const { audio } = podcastServer(t, 512, respond)
  audio.duration = 180
  audio.readyState = 4
  return audio
}

for (const onlineFirst of [true, false]) {
  test('交叉淡入时切换实际音质和缓存来源 ' + (onlineFirst ? '在线到本地' : '本地到在线'), async t => {
    const audio = prepareAutomixTest(t, (index, reply) => {
      const response = reply()
      response.headers.set('x-music-quality', 'high')
      response.headers.set('x-music-cache-hit', '1')
      return response
    })
    const queue = ['from.wav', 'to.wav'].map((path, i) => ({
      path, durationSec: 180,
      ...((i === 0) === onlineFirst ? { onlineProvider: 'netease', onlineId: 'cached' } : {}),
    }))
    player.setPlayMode('sequence')
    player.playList(queue, 0)
    await settle()
    audio.dispatch('loadedmetadata')
    await settle()
    assert.equal(player.getSnapshot().quality, onlineFirst ? 'high' : 'local')
    audio.paused = false
    audio.currentTime = 142
    audio.dispatch('timeupdate')
    await settle()
    audio.currentTime = 169
    audio.dispatch('timeupdate')
    await settle()
    const snapshot = player.getSnapshot()
    assert.equal(snapshot.index, 1)
    assert.equal(snapshot.quality, onlineFirst ? 'local' : 'high')
    assert.equal(snapshot.qualitySource, onlineFirst ? 'local' : 'cache')
    player.pause()
  })
}

test('移动当前曲目前面的歌到下一首，原计划的数组下标未变也应取消旧混音', async t => {
  const audio = prepareAutomixTest(t)
  const first = { path: 'earlier.wav', durationSec: 180 }
  player.setPlayMode('sequence')
  player.playList([first, { path: 'from.wav', durationSec: 180 }, { path: 'to.wav', durationSec: 180 }], 1)
  await settle()
  audio.paused = false
  audio.currentTime = 142
  audio.dispatch('timeupdate')
  await settle()
  assert.equal(player.getCrossfadeState().next, 2)
  assert.equal(player.enqueueNext(first), 1)
  assert.deepEqual(player.getSnapshot().queue.map(row => row.path), ['from.wav', 'earlier.wav', 'to.wav'])
  assert.equal(player.getCrossfadeState().next, -1)
})

test('轻量 Automix 使用已有画像对拍，暂停会复原退出的 deck', async t => {
  const audio = prepareAutomixTest(t)
  player.playList([{path:'from.wav', durationSec:180}, {path:'to.wav', durationSec:180}], 0)
  await settle()
  assert.equal(player.getSnapshot().index, 0)
  audio.paused = false
  audio.currentTime = 142
  audio.dispatch('timeupdate')
  await settle()
  assert.equal(player.getCrossfadeState().next, 1)
  assert.equal(player.getVisualizerHandoff(), null)
  const previousPath = player.getSnapshot().queue[0].path
  audio.currentTime = 169
  audio.dispatch('timeupdate')
  await settle()
  assert.equal(player.getSnapshot().index, 1)
  assert.notEqual(player.getActiveAudio(), audio)
  const handoff = player.getVisualizerHandoff()
  assert.equal(handoff.path, previousPath)
  assert.equal(handoff.currentTime, 169)
  assert.ok(handoff.progress >= 0 && handoff.progress <= 1)
  assert.equal(audio.preservesPitch, true)
  assert.ok(Math.abs(audio.playbackRate - 122 / 120) < 0.001)
  player.pause()
  assert.equal(audio.playbackRate, 1)
  assert.equal(player.getCrossfadeState().active, false)
  assert.equal(player.getVisualizerHandoff(), null)
  assert.equal(player.getActiveAudio().paused, true)
})

test('命中过的缓存解码失败只标记一次，重新取流保留进度', async t => {
  const {audio, requests} = podcastServer(t, 8192, (index, reply) => {
    const response = reply()
    if (index === 1) response.headers.set('x-music-cache-hit','1')
    return response
  }, true)
  const fetch = globalThis.fetch
  let marked = 0
  t.mock.method(globalThis, 'fetch', async (url, opts) => {
    if (String(url).includes('cache/distrust')) marked++
    return fetch(url, opts)
  })
  player.playPodcastList([episode('repair')], 0)
  await settle()
  audio.duration=3497
  audio.readyState=1
  audio.dispatch('loadedmetadata')
  await settle()
  player.seek(1234)
  audio.dispatch('timeupdate')
  audio.error={code:3}
  audio.dispatch('error')
  await settle(32)
  assert.equal(marked,1)
  assert.equal(requests.length,2)
  audio.error=null
  audio.readyState=1
  audio.dispatch('loadedmetadata')
  await settle()
  assert.equal(audio.currentTime,1234)
})

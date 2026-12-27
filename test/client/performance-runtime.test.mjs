/** Folia runtime guardrails: hidden work, frame cap, render quality. */
import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadFragment } from './helpers/fragment.mjs'
import { prefsSrc } from './helpers/prefs-src.mjs'
import { settingsSrc } from './helpers/settings-src.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (path) => readFileSync(join(root, path), 'utf8')

test('performance defaults follow Folia', () => {
  const prefs = prefsSrc()
  assert.match(prefs, /visualizerFrameRate: 'off'/)
  assert.match(prefs, /lyricRenderScale: 1/)
  assert.match(prefs, /lyricAntialias: 'auto'/)
})

test('the hidden player does not drive time or mount GPU stages', () => {
  const page = read('src/client/components/ui/now-playing/index.js')
  assert.match(page, /usePlayerTime\(props\.open === true && pageHidden !== true\)/)
  assert.doesNotMatch(page, /h\(FoliaBackgroundHost,/, '背景由同一舞台绘制，不能再挂第二份')
  assert.match(page, /var lyricStage = presentation\.mounted/)
  assert.match(page, /presentation\.visible && 'is-open'/)
})

test('播放页等首帧再滑入，滑出完成前保留画面，反向展开复用舞台', async () => {
  const state = []
  const timers = new Set()
  const effects = []
  let cursor
  function effect(run, deps) {
    const slot = cursor++
    const old = effects[slot]
    if (old && deps.every((value, i) => value === old.deps[i])) return
    old?.cleanup?.()
    effects[slot] = { deps, cleanup: run() }
  }
  const { useNowPlayingPresentation } = loadFragment('src/client/components/ui/now-playing/visuals.js', {
    useState(initial) {
      const slot = cursor++
      return [state[slot] ?? initial, value => { state[slot] = value }]
    },
    useLayoutEffect: effect,
    useEffect: effect,
    setTimeout(fn) { timers.add(fn); return fn },
    clearTimeout(fn) { timers.delete(fn) },
  })
  let animations = []
  const panel = { current: { getAnimations: () => animations } }
  function render(open, hidden = false) {
    cursor = 0
    return useNowPlayingPresentation(open, hidden, panel, true)
  }
  assert.equal(render(false).mounted, false)
  const entry = render(true)
  assert.ok(entry.mounted && !entry.visible)
  entry.setStyleReady(true)
  assert.equal(render(true).visible, false)
  entry.setBackgroundReady(true)
  render(true)
  assert.ok(render(true).visible)
  assert.equal(timers.size, 0)

  let finish
  animations = [{ transitionProperty: 'transform', finished: new Promise(resolve => { finish = resolve }) }]
  const closing = render(false)
  assert.ok(closing.mounted && !closing.visible)
  assert.ok(render(true).visible)
  finish()
  await Promise.resolve()
  assert.ok(render(true).visible, '旧动画不能卸载刚重新打开的舞台')
  assert.ok(render(false).mounted)
  await Promise.resolve()
  assert.equal(render(false).mounted, false)

  // 模拟慢分包、无动画以及窗口切到后台。
  assert.equal(render(true).visible, false)
  for (const fn of timers) fn()
  assert.ok(render(true).visible)
  animations = []
  render(false)
  assert.equal(render(false).mounted, false)
  render(true)
  assert.equal(render(true, true).mounted, false)
  assert.equal(timers.size, 0)
})

// The sidebar waveform loop that used to live in app/plugin.js was retired when the panel
// grew its own visualizer; there is no longer a hidden-state gate to assert here.

test('lyric canvases read the shared quality prefs', () => {
  const canvas = read('src/client/render/canvas-stage.js')
  const pixi = read('src/client/render/pixi-stage.js')
  const three = read('src/client/render/three-stage.js')
  assert.match(canvas, /mpLyricPixelRatio\(Math\.min\(2, window\.devicePixelRatio \|\| 1\), mpLyricRenderScale\(\)\)/)
  assert.match(pixi, /antialias: mpLyricAntialias\(true\)/)
  assert.match(pixi, /resolution: mpLyricPixelRatio/)
  assert.match(three, /antialias: mpLyricAntialias\(true\)/)
  assert.match(three, /setPixelRatio\(mpLyricPixelRatio/)
})

test('the performance settings expose all three Folia controls', () => {
const settings = settingsSrc()
  assert.match(settings, /settings\.visualizerFrameRate/)
  assert.match(settings, /settings\.lyricRenderScale/)
  assert.match(settings, /settings\.lyricAntialias/)
  assert.match(settings, /mpSetGlobalFrameRate\(next\)/)
})
test('the lyric parser runs in a worker when the browser allows it', () => {
  const source = read('src/client/render/lyrics/worker-inline.ts')
  const worker = read('src/client/render/lyrics/worker-source.js')
  assert.match(source, /new Worker\(url\)/)
  assert.match(source, /MP_LYRIC_WORKER_SOURCE/)
  assert.ok(worker.length > 1000, 'worker source is bundled')
  // 生成物被 minify，内部的解析函数名会被改写；这里只钉住 worker 的稳定表面。
  assert.match(worker, /onmessage/, 'the worker entry receives messages')
  assert.match(worker, /postMessage/, 'the worker answers on the same port')
})

test('the performance ladder follows Folia order', () => {
  const source = read('src/client/utils/perf-check.js')
  assert.match(source, /if \(antialiased\) next\(\{ antialias: 'off' \}\)/)
  assert.match(source, /if \(current\.scale > 0\.75\) next\(\{ scale: 0\.75 \}\)/)
  assert.match(source, /next\(\{ frameRate: 60 \}\)/)
  assert.match(source, /if \(steps\[steps\.length - 1\]\.settings\.scale > 0\.5\) next\(\{ scale: 0\.5 \}\)/)
})

test('视觉器独立调度，120 Hz 下限制到 90 帧，宿主和取消语义不变', () => {
  let id = 0
  const tasks = new Map()
  const host = { requestAnimationFrame(cb) { tasks.set(++id, cb); return id }, cancelAnimationFrame(h) { tasks.delete(h) } }
  const original = host.requestAnimationFrame
  const api = new Function('window', read('src/client/render/frame-rate-limiter.js') +
    '\nreturn { set:mpSetGlobalFrameRate, request:mpRequestVisualFrame, cancel:mpCancelVisualFrame }')(host)
  api.set(90)
  assert.equal(host.requestAnimationFrame, original)
  let shared = 0, visual = 0, cancelled = 0
  function tick() { shared++; host.requestAnimationFrame(tick) }
  function stage() { visual++; api.request(stage) }
  host.requestAnimationFrame(tick)
  api.request(stage)
  api.cancel(api.request(() => cancelled++))
  for (let i = 1; i <= 120; i++) {
    const callbacks = [...tasks.values()]
    tasks.clear()
    callbacks.forEach(cb => cb(i * 1000 / 120))
  }
  assert.deepEqual([shared, visual, cancelled], [120, 90, 0])
})

test('在 Worker 里原地计算中侧声道，转移后异常仍能从原声道恢复', async () => {
  const raw = [new Float32Array([1, 0]), new Float32Array([0, 1])]
  const buffer = { numberOfChannels: 2, sampleRate: 22050, getChannelData: i => raw[i] }
  const make = new Function('__mpProfileBundle', 'worker', read('src/client/services/player/effects/loudness/profile-worker.js') +
    '\nprofileWorker = worker; return { analyse:fullProfileOfBuffer, convert:profileMidSide, pending:profileWorkerPending }')
  const worker = { postMessage(msg, parts) {
    const copy = structuredClone(msg, { transfer: parts })
    api.convert(copy.mono, copy.side)
    assert.deepEqual([...copy.mono], [0.5, 0.5])
    assert.deepEqual([...copy.side], [0.5, -0.5])
    api.pending[msg.id].reject(new Error('worker closed'))
  } }
  const api = make(() => ({ analyseTrack: async (mid, hz, opts) => [...mid, ...opts.side] }), worker)
  assert.deepEqual(await api.analyse(buffer, false), [0.5, 0.5, 0.5, -0.5])
  assert.deepEqual([...raw[0]], [1, 0])
})

test('画质按实际样式独立解析，跟随全局与调谐初始化保持一致', () => {
  const prefs = { lyricRenderScale: 1.5, lyricAntialias: 'off', lyricStyleQuality: {
    tune: { scale: 0.75, antialias: 'on' }, pendolo: { scale: 0.5 }, monet: { scale: -3 }
  } }
  const scope = { devicePixelRatio: 2 }
  const resolve = Function('window', 'prefsStore', read('src/client/components/library/tools.bundle.js') +
    read('src/client/render/render-quality.js') + '\nreturn mpStyleQuality')(scope, {get: () => prefs})
  assert.deepEqual(scope.__mpTuneQuality(), { density: 1.5, aa: true })
  assert.deepEqual(resolve(prefs, 'pendolo'), { scale: 0.5, antialias: 'off' })
  assert.deepEqual(resolve(prefs, 'monet'), { scale: 1.5, antialias: 'off' })
  prefs.lyricStyleQuality = {}
  assert.deepEqual(scope.__mpTuneQuality(), { density: 3, aa: false })
})

test('聊天舞台在 60、120 Hz 宿主下按各档限帧，跟随全局，切回前台立即复原', () => {
  for (const hz of [60, 120]) {
    const frames = new Map()
    let id = 0
    const host = { requestAnimationFrame(cb) { frames.set(++id, cb); return id }, cancelAnimationFrame(h) { frames.delete(h) } }
    const prefs = { visualizerFrameRate: 'off', chatLyricsFrameRate: 15 }
    const api = new Function('window', 'prefsStore', read('src/client/render/frame-rate-limiter.js') +
      '\nreturn { mount:mpUseStageFrameRate, apply:mpApplyVisualizerFrameRate, request:mpRequestVisualFrame }')(host, { get: () => prefs })
    const closeChat = api.mount(true)
    let count = 0, stamp = 0
    function draw() { count++; api.request(draw) }
    api.request(draw)
    function sample(expected) {
      count = 0
      for (let i = 0; i < hz; i++) {
        const callbacks = [...frames.values()]
        frames.clear()
        stamp += 1000 / hz
        callbacks.forEach(cb => cb(stamp))
      }
      assert.equal(count, expected, hz + ' Hz 下的舞台回调次数')
    }
    for (const cap of [15, 24, 30, 60, 'off']) {
      prefs.chatLyricsFrameRate = cap
      api.apply()
      sample(cap === 'off' ? hz : cap)
    }
    prefs.visualizerFrameRate = 60
    api.apply()
    sample(60)
    prefs.chatLyricsFrameRate = 15
    api.apply()
    sample(15)
    const closePlayer = api.mount(false)
    sample(60)
    closePlayer()
    sample(15)
    closeChat()
    sample(60)
  }
})

test('聊天背景单独限帧，前台优先，隐藏后保留回调但不请求帧', () => {
  let id = 0
  const frames = new Map()
  const host = { requestAnimationFrame(cb) { frames.set(++id, cb); return id }, cancelAnimationFrame(id) { frames.delete(id) } }
  const doc = { addEventListener(_, cb) { this.changed = cb }, removeEventListener() {} }
  const prefs = { visualizerFrameRate: 90, chatLyricsFrameRate: 24 }
  const api = new Function('window', 'document', 'prefsStore', read('src/client/render/frame-rate-limiter.js') +
    '\nmpTrackFrameVisibility(); return { mount:mpUseStageFrameRate, rate:()=>mpInstalledFrameLimiter.getFrameRate(), request:mpRequestVisualFrame }')(host, doc, { get: () => prefs })
  const leaveChat = api.mount(true)
  assert.equal(api.rate(), 24)
  const close = api.mount(false)
  assert.equal(api.rate(), 90)
  close()
  assert.equal(api.rate(), 24)
  let calls = 0
  api.request(() => calls++)
  doc.hidden = true
  doc.changed()
  assert.equal(frames.size, 0)
  doc.hidden = false
  doc.changed()
  assert.equal(frames.size, 1)
  frames.values().next().value(1000)
  assert.equal(calls, 1)
  leaveChat()
  assert.equal(api.rate(), 90)
})

/**
 * 在线电台会话（panel-v3/model/radio-session.js）：续批、跨批去重、耗尽与退出。
 */

import assert from 'node:assert/strict'
import { loadFragment } from './helpers/fragment.mjs'

const plain = (value) => JSON.parse(JSON.stringify(value))

function makeTracks(ids) {
  return ids.map((id) => ({
    path: 'online:qq:' + id,
    onlineProvider: 'qq',
    onlineId: String(id),
    title: 'Song ' + id,
    coverUrl: 'https://img.test/' + id + '.jpg',
  }))
}

function makeStore(initial) {
  let state = initial
  return {
    get: () => state,
    set: (patch) => {
      state = Object.assign({}, state, patch)
      return state
    },
    subscribe: () => () => {},
  }
}

function deferred() {
  let resolve
  let reject
  const promise = new Promise((res, rej) => { resolve = res; reject = rej })
  return { promise, resolve, reject }
}

function harness(options = {}) {
  const calls = { fetch: [], toast: [], start: [], append: [], remember: [] }
  const responses = []
  const deferreds = []
  const extras = {
    createStore: makeStore,
    API: '/music/',
    getJson: (url) => {
      calls.fetch.push(url)
      if (options.manual === true) {
        const d = deferred()
        deferreds.push(d)
        return d.promise
      }
      const step = responses.length > 0 ? responses.shift() : { ok: true, songs: [] }
      if (step instanceof Error) return Promise.reject(step)
      return Promise.resolve(step)
    },
    p3OnlineTrackList: (raw) => raw.filter((s) => s && s.id !== undefined).map((s) => Object.assign({}, makeTracks([s.id])[0], s)),
    showToast: (text) => { calls.toast.push(text) },
    errorText: (error) => String(error && error.message ? error.message : error),
    t: (key) => key,
    p3ActivePlaylistContext: () => (options.context === undefined ? null : options.context),
    rememberOnline: (track) => { calls.remember.push(track) },
    player: {
      getSnapshot: () => ({ queue: options.queue || [] }),
      startRadio: (list, at, onContinue, onExit) => {
        calls.start.push({ list, at, onContinue, onExit })
        return true
      },
      appendTracks: (list) => {
        calls.append.push(list.map((track) => track.onlineId))
        return list.length
      },
    },
  }
  const ctx = loadFragment('src/client/panel-v3/model/radio-session.js', extras)
  return { ctx, calls, responses, deferreds }
}

// 1) 首批开始会话：状态、队列与播放入口
{
  const h = harness()
  const tracks = makeTracks(['a', 'b'])
  assert.equal(h.ctx.p3RadioStartSession({
    key: 'fm',
    source: 'qq',
    name: '私人 FM',
    launch: { mode: 'SCENE_RCMD', scene: '12345', station: 'guess-you-like' },
    tracks,
  }), true)
  const store = h.ctx.p3RadioStore.get()
  assert.deepEqual(
    { active: store.active, key: store.key, source: store.source, name: store.name, queued: store.queued, loading: store.loading, exhausted: store.exhausted },
    { active: true, key: 'fm', source: 'qq', name: '私人 FM', queued: 2, loading: false, exhausted: false },
  )
  assert.equal(h.calls.start.length, 1)
  assert.equal(h.calls.start[0].list.length, 2)
  assert.equal(h.calls.start[0].at, 0)
  assert.equal(typeof h.calls.start[0].onContinue, 'function')
  assert.equal(typeof h.calls.start[0].onExit, 'function')
  assert.equal(h.calls.remember.length, 0, 'starting a queue is not five seconds of listening')
}

// 首批也去重，等待续批时用户手动加入的歌不会被追加第二次。
{
  const queue = []
  const h = harness({ queue, manual: true })
  const tracks = makeTracks(['a', 'a'])
  tracks[1].path = 'alternate-path'
  h.ctx.p3RadioStartSession({ key: 'fm', source: 'qq', tracks })
  assert.equal(h.calls.start[0].list.length, 1)
  const pending = h.calls.start[0].onContinue()
  queue.push(...makeTracks(['b']))
  h.deferreds[0].resolve({ songs: [{ id: 'a' }, { id: 'b' }, { id: 'c' }] })
  assert.equal(await pending, true)
  assert.deepEqual(plain(h.calls.append), [['c']])
}

// 2) 续批：按歌曲 id 跨批去重、批内去重、追加并计数
{
  const h = harness()
  h.ctx.p3RadioStartSession({ key: 'fm', source: 'qq', name: '私人 FM', launch: { mode: 'SCENE_RCMD', scene: '12345', station: 'guess-you-like' }, tracks: makeTracks(['a', 'b']) })
  const onContinue = h.calls.start[0].onContinue
  h.responses.push({ ok: true, songs: [{ id: 'c' }, { id: 'a' }, { id: 'c' }] })
  assert.equal(await onContinue(), true)
  assert.deepEqual(plain(h.calls.append), [['c']], '每批只追加没见过的歌曲 id')
  assert.equal(h.ctx.p3RadioStore.get().queued, 3)
  assert.equal(h.ctx.p3RadioStore.get().loading, false)
  assert.equal(h.calls.fetch.length, 1)
  assert.match(h.calls.fetch[0], /online\/personal-fm\?provider=qq&mode=SCENE_RCMD&scene=12345&station=guess-you-like/)
  assert.match(h.calls.fetch[0], /^\/music\//)
}

// 3) 连续两批全是听过的歌 → 耗尽；耗尽后的自动续播不再发请求
{
  const h = harness()
  h.ctx.p3RadioStartSession({ key: 'fm', source: 'qq', name: '私人 FM', tracks: makeTracks(['a', 'b']) })
  const onContinue = h.calls.start[0].onContinue
  h.responses.push({ ok: true, songs: [{ id: 'a' }] })
  h.responses.push({ ok: true, songs: [{ id: 'b' }] })
  assert.equal(await onContinue(), false)
  assert.equal(h.calls.fetch.length, 2, '连续两批没新歌才判定耗尽')
  assert.deepEqual(plain(h.calls.append), [])
  assert.equal(h.ctx.p3RadioStore.get().exhausted, true)
  assert.equal(await onContinue(), false)
  assert.equal(h.calls.fetch.length, 2, '耗尽后自动续播不重复请求')
}

// 4) 请求失败 → 耗尽并提示错误
{
  const h = harness()
  h.ctx.p3RadioStartSession({ key: 'fm', source: 'qq', name: '私人 FM', tracks: makeTracks(['a']) })
  h.responses.push(new Error('FM_FAILED'))
  assert.equal(await h.calls.start[0].onContinue(), false)
  assert.equal(h.ctx.p3RadioStore.get().exhausted, true)
  assert.deepEqual(h.calls.toast, ['FM_FAILED'])
}

// 5) 手动「推荐更多歌曲」：耗尽后重置重试；再无新歌提示；成功后恢复未耗尽
{
  const h = harness()
  h.ctx.p3RadioStartSession({ key: 'fm', source: 'qq', name: '私人 FM', tracks: makeTracks(['a']) })
  const onContinue = h.calls.start[0].onContinue
  h.responses.push({ ok: true, songs: [{ id: 'a' }] })
  h.responses.push({ ok: true, songs: [{ id: 'a' }] })
  assert.equal(await onContinue(), false)
  assert.equal(h.ctx.p3RadioStore.get().exhausted, true)

  h.responses.push({ ok: true, songs: [{ id: 'd' }] })
  assert.equal(await h.ctx.p3RadioMore(), true)
  assert.deepEqual(plain(h.calls.append), [['d']])
  assert.equal(h.ctx.p3RadioStore.get().exhausted, false)
  assert.equal(h.ctx.p3RadioStore.get().queued, 2)
  assert.equal(h.calls.fetch.length, 3)

  h.responses.push({ ok: true, songs: [{ id: 'a' }] })
  h.responses.push({ ok: true, songs: [{ id: 'd' }] })
  assert.equal(await h.ctx.p3RadioMore(), false)
  assert.equal(h.calls.fetch.length, 5)
  assert.equal(h.ctx.p3RadioStore.get().exhausted, true)
  assert.equal(h.calls.toast[h.calls.toast.length - 1], 'p3.radioNoMore')
}

// 6) 请求在途复用：连点续播只发一次请求；加载中界面状态为 loading
{
  const h = harness({ manual: true })
  h.ctx.p3RadioStartSession({ key: 'fm', source: 'qq', name: '私人 FM', tracks: makeTracks(['a']) })
  const onContinue = h.calls.start[0].onContinue
  const first = onContinue()
  assert.equal(h.ctx.p3RadioStore.get().loading, true)
  const second = onContinue()
  assert.equal(first, second, '请求在途时复用同一个 Promise')
  assert.equal(h.calls.fetch.length, 1)
  h.deferreds[0].resolve({ ok: true, songs: [{ id: 'c' }] })
  assert.equal(await first, true)
  assert.deepEqual(plain(h.calls.append), [['c']])
  assert.equal(h.ctx.p3RadioStore.get().loading, false)
}

// 7) 退出会话：store 清空、不再发请求；在途请求晚到也不追加
{
  const h = harness({ manual: true })
  h.ctx.p3RadioStartSession({ key: 'fm', source: 'qq', name: '私人 FM', tracks: makeTracks(['a']) })
  const entry = h.calls.start[0]
  const pending = entry.onContinue()
  assert.equal(h.calls.fetch.length, 1)
  entry.onExit('replaced')
  assert.deepEqual(
    { active: h.ctx.p3RadioStore.get().active, queued: h.ctx.p3RadioStore.get().queued, loading: h.ctx.p3RadioStore.get().loading },
    { active: false, queued: 0, loading: false },
  )
  h.deferreds[0].resolve({ ok: true, songs: [{ id: 'z' }] })
  assert.equal(await pending, false)
  assert.deepEqual(plain(h.calls.append), [])
  assert.equal(await entry.onContinue(), false)
  assert.equal(h.calls.fetch.length, 1, '退出后旧会话的 continue 不再发请求')
}

// 8) 来源歌单上下文：进入电台时给每首带上来源（不污染原对象）
{
  const context = { id: 'pl-1', name: '我的歌单' }
  const h = harness({ context })
  const tracks = makeTracks(['a'])
  h.ctx.p3RadioStartSession({ key: 'fm', source: 'qq', name: '私人 FM', tracks })
  assert.deepEqual(plain(h.calls.start[0].list[0]), Object.assign({}, tracks[0], { sourcePlaylist: context }))
  assert.notEqual(h.calls.start[0].list[0], tracks[0])
  assert.equal('sourcePlaylist' in tracks[0], false)
}

// 9) 空首批/无会话：不开始也不发请求
{
  const h = harness()
  assert.equal(h.ctx.p3RadioStartSession({ key: 'fm', source: 'qq', name: '私人 FM', tracks: [] }), false)
  assert.equal(h.calls.start.length, 0)
  assert.equal(await h.ctx.p3RadioMore(), false)
  assert.equal(await h.ctx.p3RadioContinue(null), false)
  assert.equal(h.calls.fetch.length, 0)
  assert.equal(h.ctx.p3RadioTrackKey(null), '')
  assert.equal(h.ctx.p3RadioTrackKey({ path: '' }), '')
  assert.equal(h.ctx.p3RadioTrackKey({ onlineProvider: 'qq', onlineId: 'x' }), 'online:qq:x')
}

console.log('p3-radio-session.test.mjs ok')

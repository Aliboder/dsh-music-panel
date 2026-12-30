import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import vm from 'node:vm'

const source = file => readFileSync(new URL('../../src/client/' + file, import.meta.url), 'utf8')
const script = new vm.Script([
  source('stores/store.js').split('var useStore =')[0],
  ...['components/online/store.js', 'components/online/playlist.js', 'components/online/login.js', 'components/ui/online-add-to-playlist-dialog.js',
    'services/player/effects/likes.bundle.js', 'services/player/effects/likes.js'].map(source),
].join('\n'))
const turn = () => new Promise(resolve => setImmediate(resolve))
function delayed() {
  let resolve, reject
  const promise = new Promise((yes, no) => { resolve = yes; reject = no })
  return { promise, resolve, reject }
}
function fixture(provider = 'netease', size = 3) {
  const data = new Set(Array.from({ length: size }, (_, i) => String(i + 1)))
  const row = id => ({ provider, id: String(id), title: 'Track ' + id })
  const track = id => ({ ...row(id), path: 'online:' + provider + ':' + id, onlineId: String(id), onlineProvider: provider })
  const card = { provider, id: '999', isLike: true, name: 'My Music', trackCount: size }
  const info = { loggedIn: true, user: { id: 'u1' }, capabilities: { likes: true, likeWrite: true } }
  const writes = [], events = [], notices = []
  const ctx = vm.createContext({
    API: '', storageGet: (_, d) => d, artistLoadToken: 0, AbortController, setTimeout, clearTimeout,
    showToast: text => notices.push(text), t: x => x, errorText: e => e.message,
    getJson: async url => {
      const { pathname, searchParams: params } = new URL(url, 'http://localhost/')
      events.push(pathname)
      if (pathname === '/online/providers') return { providers: { [provider]: info } }
      if (pathname === '/online/my-playlists') return { playlists: [{ ...card, trackCount: data.size }] }
      if (pathname === '/online/liked-ids') {
        if (params.has('count')) return { count: data.size }
        return { ids: Array.from(data, id => track(id).path), whole: true, canCount: true }
      }
      assert.equal(pathname, '/online/playlist-songs')
      const offset = +params.get('offset')
      const songs = Array.from(data).slice(offset, offset + 100).map(row)
      const nextOffset = offset + songs.length
      return { songs, nextOffset, trackCount: data.size, hasMore: nextOffset < data.size }
    },
    postJson: async (path, body) => {
      assert.equal(path, 'online/like')
      events.push(path)
      writes.push(body.on)
      if (body.on) data.add(body.song.onlineId)
      else data.delete(body.song.onlineId)
      return { liked: body.on }
    },
  })
  script.runInContext(ctx)
  const state = () => ctx.onlineStore.get()
  ctx.onlineStore.set({ provider, providers: { [provider]: info }, playlistsProvider: provider, playlists: [card] })
  const shown = () => Array.from(state().playlistSongs, song => song.id)
  const heart = id => ctx.likeStateOf(track(id))
  const open = () => ctx.openOnlinePlaylist(card, true, provider)
  return { ctx, provider, card, data, row, track, info, events, writes, notices, state, shown, heart, open }
}

test('先等平台确认，再就地移除，强制重载不复活，收藏后立即出现', async () => {
  const f = fixture()
  await f.open()
  const wait = delayed()
  const send = f.ctx.postJson
  f.ctx.postJson = async (...args) => { await wait.promise; return send(...args) }
  f.events.length = 0
  const done = f.heart(1).onLike()
  assert.equal(f.heart(1).isLiked, false)
  assert.deepEqual(f.shown(), ['1', '2', '3'])
  assert.deepEqual(f.events, [])
  wait.resolve()
  await done
  assert.deepEqual(f.events, ['online/like'])
  assert.deepEqual(f.shown(), ['2', '3'])
  assert.equal(f.state().playlists[0].trackCount, 2)
  assert.equal(f.state().playlistTrackCount, 2)
  await f.open()
  assert.deepEqual(f.shown(), ['2', '3'])
  await f.heart(1).onLike()
  assert.equal(f.heart(1).isLiked, true)
  assert.deepEqual(f.shown(), ['1', '2', '3'])
})

test('快速点击合并写入，失败回退到已经确认的操作，每轮只提示一次', async () => {
  const f = fixture()
  await f.open()
  const wait = delayed()
  f.ctx.postJson = async (_, body) => {
    f.writes.push(body.on)
    if (body.on) throw new Error('offline')
    await wait.promise
  }
  const first = f.heart(2).onLike()
  for (const n of [1, 2, 3]) assert.equal(f.heart(2).onLike(), first)
  assert.deepEqual(f.writes, [false])
  assert.equal(f.heart(2).isLiked, true)
  wait.resolve()
  await first
  assert.deepEqual(f.writes, [false, true])
  assert.deepEqual(f.notices, ['offline'])
  assert.equal(f.heart(2).isLiked, false)
  assert.deepEqual(f.shown(), ['1', '3'])
  f.ctx.postJson = async () => { throw new Error('denied') }
  await f.heart(1).onLike()
  assert.equal(f.heart(1).isLiked, true)
  assert.deepEqual(f.shown(), ['1', '3'])
})

test('旧分页和迟到的收藏读取都不能恢复已取消项，千首歌单后续页不重不漏', async () => {
  const f = fixture('netease', 1001)
  await f.open()
  const original = f.ctx.getJson
  const slow = delayed()
  f.ctx.getJson = async url => { const body = await original(url); await slow.promise; return body }
  const oldPage = f.ctx.loadMoreOnlinePlaylist()
  const oldLikes = f.ctx.loadLikedIds(f.provider)
  await f.heart(50).onLike()
  assert.equal(f.state().playlistNextOffset, 99)
  slow.resolve()
  await Promise.all([oldPage, oldLikes])
  assert.equal(f.heart(50).isLiked, false)
  assert.equal(f.ctx.playlistCache.size, 0)
  for (let n = 0; n < 12 && f.state().playlistHasMore; n++) await f.ctx.loadMoreOnlinePlaylist()
  assert.deepEqual(f.shown(), [...f.data])
  assert.equal(f.state().playlistTrackCount, 1000)
})

test('短暂读到平台旧数据时仍保留用户操作，最后一首取消后数量为零', async () => {
  const f = fixture('netease', 1)
  await f.open()
  await f.heart(1).onLike()
  f.data.add('1')
  await f.open()
  assert.equal(f.heart(1).isLiked, false)
  assert.deepEqual(f.shown(), [])
  assert.equal(f.state().playlistTrackCount, 0)
})

test('部分读取不清除未返回项，QQ 优先核对播放中曲目，核对结果能明确取消', async () => {
  const f = fixture('qq')
  await f.ctx.loadLikedIds('qq')
  const checked = []
  f.ctx.getJson = async url => {
    const checks = new URL(url, 'http://localhost/').searchParams.getAll('check')
    if (!checks.length) return { ids: ['1'], whole: false, canCheck: true }
    checked.push(...checks)
    return { states: { 2: false, 4: true } }
  }
  await f.ctx.loadLikedIds('qq')
  assert.equal(f.heart(2).isLiked, true)
  f.ctx.checkPlayingLikes([f.track(2), f.track(4), f.track(4)], 1)
  await turn()
  assert.deepEqual(checked, ['4', '2'])
  assert.equal(f.heart(2).isLiked, false)
  assert.equal(f.heart(3).isLiked, true)
  assert.equal(f.heart(4).isLiked, true)
})

test('账号切换、清空数据后不接收旧账号的写回或旧分页', async () => {
  const f = fixture()
  await f.open()
  const wait = delayed()
  f.ctx.postJson = () => wait.promise
  const old = f.heart(9).onLike()
  f.ctx.resetOnlineAccountData()
  assert.equal(f.ctx.onlineLikeAccounts.size, 0)
  assert.equal(f.ctx.playlistCache.size, 0)
  f.ctx.onlineStore.set({ providers: { netease: { ...f.info, user: { id: 'u2' } } } })
  await f.ctx.loadLikedIds('netease')
  wait.resolve()
  await old
  assert.equal(f.heart(9).isLiked, false)
  assert.equal(f.heart(1).isLiked, true)
  assert.deepEqual(f.shown(), [])
})

test('普通歌单、其他平台和播放队列保持原样，不支持写入的音源不发请求', async () => {
  const f = fixture()
  const queue = Object.freeze([Object.freeze(f.track(1))])
  f.ctx.player = { getSnapshot: () => ({ queue, index: 0 }) }
  const original = { id: 'ordinary', name: '我喜欢的摇滚', isLike: false, trackCount: 3 }
  f.ctx.onlineStore.set({ playlists: [original, f.card] })
  await f.ctx.loadLikedIds('netease')
  await f.ctx.openOnlinePlaylist(original, true)
  await f.heart(1).onLike()
  assert.deepEqual(f.shown(), ['1', '2', '3'])
  assert.equal(f.ctx.player.getSnapshot().queue, queue)
  assert.equal(f.state().playlists[0].trackCount, 3)
  assert.equal(f.state().playlists[1].trackCount, 2)
  f.ctx.onlineStore.set({ providers: { netease: f.info, lxmusic: { loggedIn: true, capabilities: {} } } })
  const unsupported = f.ctx.likeStateOf({ onlineProvider: 'lxmusic', onlineId: '1' })
  assert.equal(unsupported.disabled, true)
  unsupported.onLike()
  assert.deepEqual(f.writes, [false])
})

test('返回窗口检查数量，有变化才同步，连续回到首页不重复读', async () => {
  const f = fixture()
  await f.open()
  f.data.delete('2')
  f.events.length = 0
  f.ctx.checkLikeMoment('window-returned')
  await turn()
  f.ctx.checkLikeMoment('home-entered')
  await turn()
  assert.equal(f.heart(2).isLiked, false)
  assert.deepEqual(f.shown(), ['1', '3'])
  assert.equal(f.events.filter(name => name === '/online/liked-ids').length, 2)
})

test('超时会中止请求，迟到的成功不改变红心、曲目和数量', async () => {
  const f = fixture()
  await f.open()
  const wait = delayed()
  let signal
  f.ctx.postJson = (_, body, options) => { signal = options.signal; return wait.promise }
  f.ctx.setTimeout = (fn, ms) => setTimeout(fn, ms === 20000 ? 5 : ms)
  const outcome = await f.heart(1).onLike()
  assert.equal(outcome.ok, false)
  assert.equal(signal.aborted, true)
  wait.resolve({ liked: false })
  await turn()
  assert.equal(f.heart(1).isLiked, true)
  assert.deepEqual(f.shown(), ['1', '2', '3'])
  assert.equal(f.state().playlists[0].trackCount, 3)
  assert.equal(f.notices.length, 1)
})

test('播放条跨来源操作时，不修改当前来源同编号的歌曲和歌单', async () => {
  const f = fixture()
  await f.open()
  f.ctx.onlineStore.set({
    providers: { netease: f.info, qq: f.info }, provider: 'qq', playlistsProvider: 'qq',
    playlists: [{ ...f.card, provider: 'qq' }], playlistSongs: [{ provider: 'qq', id: '1' }],
  })
  const send = f.ctx.postJson
  f.ctx.postJson = (url, body) => { assert.equal(body.provider, 'netease'); return send(url, body) }
  await f.heart(1).onLike()
  assert.deepEqual(f.shown(), ['1'])
  assert.equal(f.state().playlists[0].trackCount, 3)
  assert.equal(f.heart(1).isLiked, false)
})

test('刚收藏就刷新时，旧详情不能吞掉新行。平台排在末尾时继续加载不漏歌', async () => {
  const f = fixture('netease', 201)
  await f.open()
  await f.heart(202).onLike()
  assert.equal(f.state().playlistNextOffset, 100)
  f.data.delete('202')
  await f.open()
  assert.equal(f.shown()[0], '202')
  f.data.add('202')
  for (let i = 0; i < 3 && f.state().playlistHasMore; i++) await f.ctx.loadMoreOnlinePlaylist()
  assert.deepEqual(f.shown(), ['202', ...Array.from(f.data).slice(0, 201)])
  assert.equal(f.state().playlistTrackCount, 202)
})

test('完整读取晚于旧详情时移除过期行，刷新时更早的完整读取不覆盖新结果', async () => {
  const f = fixture()
  await f.open()
  const get = f.ctx.getJson
  const old = delayed(), fresh = delayed()
  f.ctx.getJson = url => url.includes('liked-ids') ? old.promise : get(url)
  const pending = f.ctx.loadLikedIds('netease')
  f.ctx.getJson = url => url.includes('liked-ids') ? fresh.promise : get(url)
  await f.open()
  fresh.resolve({ whole: true, ids: ['1', '3'] })
  await turn()
  old.resolve({ whole: true, ids: ['1', '2', '3'] })
  await pending
  assert.deepEqual(f.shown(), ['1', '3'])
  assert.equal(f.heart(2).isLiked, false)
})

test('读到空列表先向平台查数量，同样是零才接受清空', async () => {
  const f = fixture()
  await f.open()
  let count = 3
  f.ctx.getJson = async url => url.includes('count=1') ? { count } : { ids: [], whole: true, canCount: true }
  await f.ctx.loadLikedIds('netease')
  assert.equal(f.heart(1).isLiked, true)
  assert.deepEqual(f.shown(), ['1', '2', '3'])
  count = 0
  await f.ctx.loadLikedIds('netease')
  assert.equal(f.heart(1).isLiked, false)
  assert.deepEqual(f.shown(), [])
})

test('清空时取消重试，旧账号状态、歌曲页和缓存都不能重新写回', async () => {
  const f = fixture()
  const slow = delayed()
  const get = f.ctx.getJson
  f.ctx.getJson = async url => { await slow.promise; return get(url) }
  const status = f.ctx.loadProviders()
  const page = f.open()
  let retried = false
  f.ctx.playlistRetryTimer = setTimeout(() => { retried = true }, 0)
  f.ctx.providersRetryTimer = setTimeout(() => { retried = true }, 0)
  f.ctx.resetOnlineAccountData()
  slow.resolve()
  await Promise.all([status, page])
  await new Promise(resolve => setTimeout(resolve, 5))
  assert.equal(retried, false)
  assert.equal(f.ctx.playlistCache.size, 0)
  assert.equal(f.ctx.onlineLikeAccounts.size, 0)
  assert.equal(f.state().providers.netease, undefined)
  assert.deepEqual(f.shown(), [])
})

function enableCollectionSync(f) {
  vm.runInContext(source('components/library/tools.bundle.js'), f.ctx)
  const tools = f.ctx.createLibraryTools()
  f.ctx.mpLibraryTools = () => ({ ...tools, syncRemainingCollectionPages: options =>
    tools.syncRemainingCollectionPages({ ...options, wait: async () => {} }) })
  f.ctx.p3OnlineTrackList = list => list.map(song => f.track(song.id))
}

test('4500 首歌补到末页，点播和检索共用补页，不重复请求', async () => {
  const f = fixture('kugouLite', 4500)
  enableCollectionSync(f)
  await f.open()
  const queue = f.shown()
  const play = f.ctx.syncPlaylistPages(rows => queue.push(...rows.map(row => row.onlineId)))
  assert.equal(f.ctx.syncPlaylistPages(null, () => false), play)
  await play
  assert.deepEqual(queue, [...f.data])
  assert.deepEqual(f.shown(), [...f.data])
  assert.equal(f.events.filter(e => e.endsWith('/playlist-songs')).length, 45)
})

test('补页失败只重试三次，点击重试后从原游标补齐并保留当前队列', async () => {
  const f = fixture('netease', 305)
  enableCollectionSync(f)
  await f.open()
  const queue = f.shown()
  const get = f.ctx.getJson
  let calls = 0
  f.ctx.getJson = async () => { calls++; throw new Error('busy') }
  await f.ctx.syncPlaylistPages(rows => queue.push(...rows.map(row => row.onlineId)))
  assert.equal(calls, 4)
  assert.equal(queue.length, 100)
  assert.equal(f.state().playlistPageError, 'busy')
  f.ctx.getJson = get
  await f.ctx.loadMoreOnlinePlaylist()
  assert.deepEqual(queue, [...f.data])
  assert.equal(f.state().playlistPageError, '')
})

function collections(f) {
  for (const file of ['components/library/tools.bundle.js', 'panel-v3/nav/page-cache.js', 'panel-v3/pages/online-lists.js']) {
    vm.runInContext(source(file), f.ctx)
  }
  return f.ctx.onlineAccountSession(f.provider)
}

test('登录会话隔离推荐、探索和收藏专辑，清空后拒绝旧页面回填', async () => {
  const f = fixture()
  const owner = collections(f)
  const kinds = ['explore', 'discover', 'userAlbums']
  for (const key of kinds) f.ctx.p3PageCacheSet(key, f.provider, 'A', owner)
  f.ctx.getJson = async url => url.includes('providers')
    ? { providers: { netease: { ...f.info, user: { id: 'user2' } } } }
    : { ids: [], whole: true }
  await f.ctx.loadProviders()
  const second = f.ctx.onlineAccountSession(f.provider)
  for (const key of kinds) {
    assert.equal(f.ctx.p3PageCacheGet(key, f.provider), null)
    f.ctx.p3PageCacheSet(key, f.provider, 'B', second)
    f.ctx.p3PageCacheSet(key, f.provider, 'A', owner)
    assert.equal(f.ctx.p3PageCacheGet(key, f.provider), 'B')
  }
  f.ctx.resetOnlineAccountData()
  assert.equal(f.ctx.onlineSessions.size, 0)
  for (const key of kinds) assert.equal(f.ctx.p3PageCacheGet(key, f.provider), null)
})

test('专辑星标不接受过期的查询，确认后只丢弃专辑缓存，连点与失败回滚', async () => {
  const f = fixture()
  const session = collections(f)
  const { ctx } = f
  const pending = delayed(), write = delayed()
  ctx.p3PageCacheSet('userAlbums', 'netease', ['A'], session)
  ctx.p3PageCacheSet('discover', 'netease', ['B'], session)
  let index, cleanup
  const state = []
  Object.assign(ctx, {
    h: (type, props, label) => typeof type === 'function' ? type(props) : { props, label },
    Button: 'button', useStore: s => s.get(), p3SourceCaps: () => ({ playlistSubscription: true }),
    useState: initial => {
      const k = index++
      if (!(k in state)) state[k] = typeof initial === 'function' ? initial() : initial
      return [state[k], v => { state[k] = v }]
    },
    useEffect: cb => { if (!cleanup) cleanup = cb() },
    getJson: () => pending.promise,
    postJson: (_, body) => { f.writes.push(body.subscribed); return write.promise },
  })
  const render = () => { index = 0; return ctx.P3SubscribeButton({ provider: 'netease', type: 'album', id: '42' }) }
  render().props.onClick()
  render().props.onClick()
  render().props.onClick()
  write.resolve()
  await turn()
  pending.resolve({ subscribed: false })
  await turn()
  assert.deepEqual(f.writes, [true])
  assert.equal(render().label, 'p3.subscribed')
  assert.equal(ctx.p3PageCacheGet('userAlbums', 'netease'), null)
  assert.deepEqual(ctx.p3PageCacheGet('discover', 'netease'), ['B'])
  ctx.postJson = async () => { throw Error('denied') }
  render().props.onClick()
  await turn()
  assert.equal(render().label, 'p3.subscribed')
  assert.deepEqual(f.notices, ['denied'])
  cleanup()
})

test('普通歌单写入后清除原页，立即重进可见，晚到的刷新不会抢回页面', async () => {
  const f = fixture()
  const { ctx, provider } = f
  const owner = ctx.onlineAccountSession(provider)
  const card = { provider, id: '90', name: 'normal' }
  await ctx.openOnlinePlaylist(card)
  ctx.closeOnlinePlaylist()
  f.data.add('4')
  await ctx.refreshChangedOnlinePlaylist(owner, card)
  assert.equal(f.state().playlistId, '')
  await ctx.openOnlinePlaylist(card)
  assert.deepEqual(f.shown(), ['1', '2', '3', '4'])
  f.data.delete('3')
  await ctx.refreshChangedOnlinePlaylist(owner, card)
  assert.deepEqual(f.shown(), ['1', '2', '4'])
  await ctx.openOnlinePlaylist({ ...card, id: '91' })
  await ctx.refreshChangedOnlinePlaylist(owner, card)
  assert.equal(f.state().playlistId, '91')
})

test('先校验全部歌曲，去重后依次写 50 首，失败仅刷新已经完成的批次', async () => {
  const f = fixture()
  const { ctx, provider, track } = f
  const owner = ctx.onlineAccountSession(provider)
  const target = { id: '80', name: 'list' }
  f.info.capabilities.playlistTrackMutations = true
  const tracks = Array.from({ length: 103 }, (_, i) => track(i + 1))
  const writes = [], progress = []
  ctx.postJson = async (url, body) => {
    assert.equal(url, 'online/playlist-add')
    writes.push(body.songs?.length || 1)
    if (writes.length === 2) throw Error('stopped')
  }
  const send = rows => ctx.addOnlineSongs(owner, target, rows, (...args) => progress.push(args))
  await assert.rejects(send([...tracks, { ...track(104), onlineProvider: 'qq' }]))
  assert.deepEqual(writes, [])
  await assert.rejects(send([track(1), ...tracks]), /stopped/)
  assert.deepEqual(writes, [50, 50])
  assert.deepEqual(progress, [[50, 103]])
  assert.deepEqual(f.events, ['/online/my-playlists'])
  await send(tracks.slice(50))
  assert.deepEqual(writes, [50, 50, 50, 3])
})

test('单曲接口逐首发送，换号后不再写下一首也不污染新账号', async () => {
  const { ctx, provider, track, events } = fixture('navidrome')
  const owner = ctx.onlineAccountSession(provider)
  const ids = []
  ctx.postJson = async (_, body) => { ids.push(body.song.onlineId); ctx.forgetOnlineSession(provider) }
  await assert.rejects(ctx.addOnlineSongs(owner, { id: '80' }, [track(4), track(5)], () => {}), /accountChanged/)
  assert.deepEqual(ids, ['4'])
  assert.deepEqual(events, [])
})

test('保留译名、别名和下架原因，明确点播不跳歌，播放全部只略过已下架项', () => {
  const notices = [], played = []
  const ctx = vm.createContext({
    t: k => k, onlineStreamUrl: () => '', p3ActivePlaylistContext: () => null,
    showToast: text => notices.push(text), player: { playList: (list, at) => { played.push([list.length, list[at].onlineId]) } },
    rememberOnline() {},
  })
  vm.runInContext(['stores/store.js','components/library/tools.bundle.js','components/library/library.js',
    'services/api/online-shape.js', 'panel-v3/model/play-actions.js', 'panel-v3/pages/common.js'].map(source).join('\n'), ctx)
  const tools = ctx.createLibraryTools()
  ctx.mpLibraryTools = () => tools
  ctx.onlineStore = ctx.createStore({providers:{qq:{enabled:true}},providersPhase:'ready'})
  const removed = ctx.onlineTrackOf({ id: '1', provider: 'qq', resourceState: false, unavailableReason: 'taken-down' })
  const active = ctx.onlineTrackOf({ id: '2', provider: 'qq', resourceState: null, aliases: ['alias'], translatedNames: ['translated'] })
  assert.equal(active.aliases[0], 'alias')
  assert.equal(active.translatedNames[0], 'translated')
  const list = [removed, active]
  const offers = []
  ctx.player.offerReplacement = (queue, at) => offers.push(queue[at].onlineId)
  ctx.p3PlayTrack(list, removed)
  assert.deepEqual(offers, ['1'])
  assert.deepEqual(played, [])
  ctx.p3PlayTrack([], { unavailable: true })
  assert.deepEqual(notices, ['index.reconnect'])
  ctx.p3PlayAll(list)
  ctx.p3PlayTrack(list, active)
  assert.deepEqual(played, [[1, '2'], [1, '2']])
})

test('搜索与详情页多选右键可直接打开同平台批量添加，忽略其他页面的选中项', () => {
  const { ctx, provider, track } = fixture()
  const list = [track(1), track(2), track(3)]
  let layer
  Object.assign(ctx, {
    window: { innerWidth: 1200, innerHeight: 800 }, useEffect() {}, useStore() {}, clearSelection() {}, popLayer() {},
    p3ActivePlaylistContext: () => null, libraryStore: { get: () => ({ favorites: [] }) },
    p3SourceCaps: () => ({ playlistAdd: true }), p3SourceLoggedIn: () => true, likeStateOf: () => ({}),
    pushLayer(kind, props) { layer = { kind, props } }, topLayer: () => layer, P3ActionList:'menu', icon: k => k,
    h(type, props, ...children) { return { type, props, children } },
  })
  vm.runInContext(['components/common/select.js', 'panel-v3/model/play-actions.js', 'components/ui/dialogs/context-menu.js'].map(source).join('\n'), ctx)
  ctx.selectionStore.set({ active: true, paths: [track(1).path, track(3).path, track(9).path] })
  ctx.p3OpenTrackMenu(list[0], null, list)
  const menu = ctx.ContextMenu({ layer })
  menu.props.onSelect(menu.props.items.find(row => row.key === 'add-cloud-selected'))
  assert.equal(layer.kind, 'onlineAddTo')
  assert.equal(layer.props.provider, provider)
  assert.deepEqual(Array.from(layer.props.songs, row => row.onlineId), ['1', '3'])
  assert.equal(ctx.canAddOnlineSelection(provider, [track(1), { onlineProvider: 'qq', onlineId: '3' }]), false)
})

test('切到未登录平台不请求歌单，旧来源迟到的成功和错误不能回写', async () => {
  for (const fail of [false, true]) {
    const { ctx, provider, info, state } = fixture()
    const wait = delayed()
    const requests = []
    ctx.getJson = url => { requests.push(url); return wait.promise }
    const pending = ctx.loadMyPlaylists(provider)
    ctx.onlineStore.set({ provider: 'fnmusic', providers: { [provider]: info, fnmusic: { loggedIn: false, configured: true } } })
    if (fail) wait.reject(Error('401 from old provider'))
    else wait.resolve({ playlists: [{ name: 'Late' }] })
    await pending
    assert.notEqual(state().playlists[0]?.name, 'Late')
    assert.equal(state().authExpired, '')
    await ctx.loadMyPlaylists('fnmusic')
    await ctx.loadMyPlaylists(provider)
    assert.equal(requests.length, 1)
  }
})

test('账号尚未确认时不读歌单，重新登录后只接受当前会话的返回', async () => {
  const { ctx, provider, info, state, events } = fixture()
  ctx.onlineStore.set({ providers: { [provider]: { ...info, hydration: 'loading' } } })
  await ctx.loadMyPlaylists(provider)
  assert.deepEqual(events, [])
  ctx.onlineStore.set({ providers: { [provider]: info } })
  const wait = delayed()
  ctx.getJson = () => wait.promise
  const load = ctx.loadMyPlaylists(provider)
  ctx.forgetOnlineSession(provider)
  wait.resolve({ playlists: [{ name: 'Old account' }] })
  await load
  assert.notEqual(state().playlists[0]?.name, 'Old account')
})

test('更新账号状态时撤销旧轮询，迟到的回调不会覆盖手动刷新', async () => {
  const f = fixture()
  const timers = new Set()
  f.ctx.setTimeout = fn => { timers.add(fn); return fn }
  f.ctx.clearTimeout = fn => timers.delete(fn)
  f.ctx.getJson = async () => ({ providers: { netease: { status: 'unknown' } } })
  await f.ctx.loadProviders()
  assert.equal(timers.size, 1)
  const old = f.ctx.providersRetryTimer
  const wait = delayed()
  let reads = 0
  f.ctx.getJson = () => { reads += 1; return wait.promise }
  const manual = f.ctx.loadProviders()
  assert.equal(timers.size, 0, '请求开始时就应撤销前一次轮询')
  old()
  assert.equal(reads, 1, '旧回调已经排进事件循环时也不能再发请求')
  wait.resolve({ providers: { netease: { status: 'anonymous', loggedIn: false } } })
  await manual
  assert.equal(f.ctx.providersRetryTimer, null)
  assert.equal(f.ctx.providersRetryCount, 0)
  assert.equal(f.state().providers.netease.status, 'anonymous')
})

test('账号经多次待确认后才切换或退出，仅在确认变化时清理旧来源的播放队列', async () => {
  for (const outcome of ['原账号', '新账号', '退出', '清空数据']) {
    const f = fixture()
    const dropped = []
    f.ctx.player = { dropProviderSongs: id => dropped.push(id) }
    f.ctx.setTimeout = fn => fn
    f.ctx.clearTimeout = () => {}
    let info = { loggedIn: true, status: 'unknown', hydration: 'loading', user: null }
    f.ctx.getJson = async () => ({ providers: { netease: info } })
    await f.ctx.loadProviders()
    await f.ctx.loadProviders()
    assert.deepEqual(dropped, [])
    assert.equal(f.state().providers.netease.user, null)
    assert.equal(JSON.stringify(f.state().providers).includes('u1'), false)
    if (outcome === '清空数据') f.ctx.resetOnlineAccountData()
    info = outcome === '退出' ? { loggedIn: false, status: 'anonymous' }
      : { loggedIn: true, status: 'authenticated', user: { id: outcome === '原账号' ? 'u1' : 'u2' } }
    await f.ctx.loadProviders()
    await f.ctx.loadProviders()
    assert.deepEqual(dropped, ['新账号', '退出'].includes(outcome) ? ['netease'] : [], outcome)
  }
})

test('刷新失败不吞掉已有的状态确认，连续未确认时轮询仍有上限', async () => {
  const f = fixture()
  const timers = new Set()
  f.ctx.setTimeout = fn => { timers.add(fn); return fn }
  f.ctx.clearTimeout = fn => timers.delete(fn)
  const loading = async () => ({ providers: { netease: { hydration: 'loading' } } })
  f.ctx.getJson = loading
  await f.ctx.loadProviders()
  f.ctx.getJson = async () => { throw Error('offline') }
  await f.ctx.loadProviders()
  assert.equal(timers.size, 1)
  f.ctx.getJson = loading
  for (let n = 0; n < 6; n += 1) {
    const [fn] = timers
    assert.equal(timers.size, 1)
    timers.delete(fn)
    fn()
    await turn()
  }
  assert.equal(timers.size, 0)
  assert.equal(f.ctx.providersRetryTimer, null)
})

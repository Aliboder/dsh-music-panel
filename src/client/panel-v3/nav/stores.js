/**
 * 导航 stores：页签/搜索/集合/定位与持久化 key。
 */
/**
 * panel-v3 navigation: Folia-style browse / search / collection layers.
 *
 * The canonical state is three stores:
 * - browse: which source + library tab is underneath everything
 * - search: the search overlay and its query
 * - collection: { origin, stack } for album/artist/playlist detail pages
 *
 * p3RouteStore is only a derived read projection for the existing page
 * components; navigation actions never write it directly.
 */

var P3_NAV_KEY = 'music.ui.v4'
var P3_LEGACY_UI_KEY = 'music.ui.v3'
var P3_LEGACY_UI_KEY_V2 = 'music.ui.v2'

var p3SearchKindStore = createStore('song')

var p3BrowseStore = createStore({
  source: 'local',
  tab: 'songs',
  filter: null,
  scroll: {},
})

var p3SearchStore = createStore({
  open: false,
  query: '',
  submittedQuery: '',
  source: 'local',
  returnTab: 'songs',
  scroll: 0,
})

var p3CollectionNavStore = createStore({
  snapshot: null,
  scroll: {},
})

/** Top-descriptor payload kept for the existing detail page components. */
var p3Collection = createStore({ album: null, artist: null, playlist: null, artistSongs: null, daily: null })

// 定位请求：页面切换后由目标歌单页消费，负责补充分页直到当前歌曲进入列表。
var p3LocateStore = createStore({ token: 0, path: '', playlist: null, target: null })

function p3RequestLocate(path, playlist, target) {
  var token = Number(p3LocateStore.get().token) || 0
  token += 1
  p3LocateStore.set({
    token: token,
    path: String(path || ''),
    playlist: playlist || null,
    target: target || null,
  })
  return token
}

function p3ClearLocate(token) {
  if (Number(p3LocateStore.get().token) !== Number(token)) return
  p3LocateStore.set({ token: Number(token), path: '', playlist: null, target: null })
}

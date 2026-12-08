/**
 * 在线源状态仓库：provider/账号/搜索/歌单/歌手/专辑的共享 store 与缓存、错误分类、账号数据重置。
 */
/**
 * online: NetEase / QQ / KuGou state.
 *
 * Only the client half lives here: the Host performs every provider request.
 */

var ONLINE_HISTORY_KEY = 'mu.onlineHistory'
var ONLINE_HISTORY_MAX = 50

function readOnlineHistory() {
  var list = storageGet(ONLINE_HISTORY_KEY, [])
  return Array.isArray(list) ? list : []
}

function writeOnlineHistory(list) {
  storageSet(ONLINE_HISTORY_KEY, list.slice(0, ONLINE_HISTORY_MAX))
}

function onlineHistoryOfProvider(provider) {
  return onlineStore.get().history.filter(function (item) {
    return item.provider === provider
  })
}

var onlineStore = createStore({
  provider: 'netease',
  phase: 'idle', // idle | searching | ready | error
  query: '',
  results: [],
  searchPage: 1,
  searchTotal: 0,
  searchHasMore: false,
  searchLoadingMore: false,
  error: '',
  playlistsPhase: 'idle',
  playlistsProvider: '',
  playlistsRefreshing: false,
  playlists: [],
  authExpired: '',
  playlistId: '',
  playlistName: '',
  playlistSongs: [],
  playlistTrackCount: 0,
  playlistHasMore: false,
  playlistNextOffset: 0,
  playlistLoadingMore: false,
  playlistPageError: '',
  playlistPhase: 'idle',
  playlistRefreshing: false,
  albumId: '',
  albumName: '',
  albumArtist: '',
  albumCover: '',
  albumProvider: '',
  albumSongs: [],
  albumPhase: 'idle',
  albumError: '',
  artistName: '',
  artistProvider: '',
  artistFrom: '',
  artistId: '',
  artistSongs: [],
  artistTotal: 0,
  artistHasMore: false,
  // Folia's artist_songs layer (#918): the artist page only loads the top ten; this layer is
  // a pushed collection with its own cursor and its own artist ref.
  artistAllProvider: '',
  artistAllArtist: '',
  artistAllArtistId: '',
  artistAllSongs: [],
  artistAllOffset: 0,
  artistAllTotal: 0,
  artistAllHasMore: false,
  artistAllPhase: 'idle',
  artistAllLoading: false,
  artistAllError: '',
  artistPhase: 'idle',
  artistError: '',
  history: readOnlineHistory(),
  liked: {},
  providers: {},
  providersPhase: 'idle',
})

var onlineSearchToken = 0
var providersRetryTimer = null
var providersRetryCount = 0
var playlistRetryTimer = null
var playlistRetryCount = 0
var playlistLoadToken = 0
var playlistCache = new Map()
var playlistInflight = new Map()
var PLAYLIST_CACHE_TTL = 60 * 1000
var searchCache = new Map()
var SEARCH_CACHE_TTL = 5 * 60 * 1000
var SEARCH_CACHE_LIMIT = 40

function isAuthError(message) {
  return /20017|登录态|重新扫码|未登录|登录.*(失效|过期)|session|cookie|token|鉴权|401|403/i.test(
    String(message || ''),
  )
}

function mergePlaylists(previous, incoming) {
  var next = new Map()
  ;(incoming || []).forEach(function (item) {
    if (item && item.id !== undefined) next.set(String(item.id), item)
  })
  var merged = []
  ;(previous || []).forEach(function (item) {
    var fresh = next.get(String(item.id))
    if (fresh) {
      merged.push(Object.assign({}, item, fresh))
      next.delete(String(item.id))
    }
  })
  next.forEach(function (item) {
    merged.push(item)
  })
  return merged
}

/** Re-read the likes playlist after a cloud like/unlike from any surface. */
function refreshLikedPlaylist(delta) {
  var state = onlineStore.get()
  var liked = (state.playlists || []).find(function (item) {
    return item.isLike === true
  }) || (state.playlists || []).find(function (item) {
    return item.kind === 'default' || item.isDefault === true
  })
  if (liked) {
    var count = Math.max(0, (Number(liked.trackCount) || 0) + (Number(delta) || 0))
    var playlists = (state.playlists || []).map(function (item) {
      return String(item.id) === String(liked.id) ? Object.assign({}, item, { trackCount: count }) : item
    })
    onlineStore.set({ playlists: playlists, playlistsRefreshing: true })
    if (String(state.playlistId) === String(liked.id)) void openOnlinePlaylist(Object.assign({}, liked, { trackCount: count }), true)
  }
  void loadMyPlaylists(state.provider)
}

function resetOnlineAccountData() {
  playlistLoadToken += 1
  onlineSearchToken += 1
  artistLoadToken += 1
  playlistCache.clear()
  playlistInflight.clear()
  onlineStore.set({
    playlistsPhase: 'idle',
    playlistsRefreshing: false,
    playlistsProvider: '',
    playlists: [],
    playlistId: '',
    playlistName: '',
    playlistSongs: [],
    playlistTrackCount: 0,
    playlistHasMore: false,
    playlistNextOffset: 0,
    playlistLoadingMore: false,
    playlistPageError: '',
    playlistPhase: 'idle',
    playlistRefreshing: false,
    albumId: '',
    albumName: '',
    albumArtist: '',
    albumCover: '',
    albumProvider: '',
    albumSongs: [],
    albumPhase: 'idle',
    albumError: '',
    artistName: '',
    artistProvider: '',
    artistFrom: '',
    artistId: '',
    artistSongs: [],
    artistTotal: 0,
    artistHasMore: false,
    artistAllProvider: '',
    artistAllArtist: '',
    artistAllArtistId: '',
    artistAllSongs: [],
    artistAllOffset: 0,
    artistAllTotal: 0,
    artistAllHasMore: false,
    artistAllPhase: 'idle',
    artistAllLoading: false,
    artistAllError: '',
    artistPhase: 'idle',
    artistError: '',
    liked: {},
    error: '',
    authExpired: '',
  })
}

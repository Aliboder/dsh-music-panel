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

function mpHistoryScope(provider) {
  var info = onlineStore.get().providers[provider]
  return info && info.libraryScope || (provider === 'navidrome' || provider === 'fnmusic' ? 'signed-out' : '')
}

function onlineHistoryOfProvider(provider) {
  var scope = mpHistoryScope(provider)
  return onlineStore.get().history.filter(function (item) {
    return item.provider === provider && (item.scope || '') === scope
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
var providersLoadToken = 0
var playlistViewVersion = 0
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

// 一次登录拥有一份首页资源和一套 Folia 订阅请求。退出后，即使原账号再次登录也不复用。
var onlineSessions = new Map()
var onlineSessionSerial = 0

function onlineAccountSession(provider) {
  var user = onlineLikeUser(onlineStore.get().providers[provider])
  var session = onlineSessions.get(provider)
  if (!session || session.user !== user) {
    session = { provider: provider, user: user, serial: ++onlineSessionSerial }
    onlineSessions.set(provider, session)
  }
  return session
}

function onlineSessionCurrent(session) {
  return onlineSessions.get(session.provider) === session &&
    onlineLikeUser(onlineStore.get().providers[session.provider]) === session.user
}

function forgetOnlineSession(provider) {
  var state = onlineStore.get()
  if (!provider || state.albumProvider === provider) {
    if (typeof albumLoadToken !== 'undefined') albumLoadToken++
    onlineStore.set({ albumProvider: '', albumId: '', albumPhase: 'idle', albumSongs: [], albumName: '', albumCover: '', albumArtist: '' })
  }
  if (!provider || state.artistProvider === provider || state.artistAllProvider === provider) {
    if (typeof artistLoadToken !== 'undefined') artistLoadToken++
    if (typeof artistAllLoadToken !== 'undefined') artistAllLoadToken++
    onlineStore.set({ artistProvider: '', artistAllProvider: '', artistPhase: 'idle', artistAllPhase: 'idle',
      artistName: '', artistId: '', artistSongs: [], artistAllSongs: [], artistAllLoading: false })
  }
  if (provider) onlineSessions.delete(provider)
  else onlineSessions.clear()
  if (typeof p3PageData !== 'undefined') {
    if (provider) {
      ;['discover', 'explore', 'userAlbums'].forEach(function (kind) { p3PageCacheDelete(kind, provider) })
    } else p3PageData.set({ discover: {}, explore: {}, userAlbums: {} })
  }
  if (!provider || onlineStore.get().provider === provider) {
    onlineSearchToken += 1
    onlineStore.set({ results: [], searchPage: 0, searchTotal: 0, searchHasMore: false, searchLoadingMore: false, phase: 'idle' })
  }
  searchCache.forEach(function (_, key) { if (!provider || key.startsWith(provider + '|')) searchCache.delete(key) })
}

function resetOnlineAccountData(provider) {
  if (provider && typeof player !== 'undefined' && player.dropProviderSongs) player.dropProviderSongs(provider)
  if (typeof MPLyricLoader !== 'undefined') MPLyricLoader.invalidate()
  forgetOnlineSession()
  if (providersRetryTimer !== null) clearTimeout(providersRetryTimer)
  if (playlistRetryTimer !== null) clearTimeout(playlistRetryTimer)
  providersRetryTimer = playlistRetryTimer = null
  providersRetryCount = playlistRetryCount = 0
  providersLoadToken += 1
  playlistViewVersion += 1
  playlistResume = playlistSync = playlistMoreFlight = null
  forgetOnlineLikes()
  playlistLoadToken += 1
  onlineSearchToken += 1
  artistLoadToken += 1
  playlistCache.clear()
  playlistInflight.clear()
  onlineStore.set({
    providers: {},
    providersPhase: 'idle',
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

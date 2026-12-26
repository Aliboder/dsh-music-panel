/**
 * 路由投影：默认页签、集合 key、路由同步。
 */

var p3RouteStore = createStore({
  source: 'local',
  page: 'songs',
  param: null,
  filter: null,
  query: '',
})

function p3NavDefaultTab(source) {
  return source === 'local' || (source === 'navidrome' || source === 'fnmusic') ? 'songs' : 'recent'
}

function p3NavIsTab(page) {
  return ['songs', 'albums', 'artists', 'folders', 'favorites', 'playlists', 'stats', 'recent', 'discover', 'cloud', 'podcasts'].indexOf(page) >= 0
}

function p3CollectionKey(item) {
  if (!item) return ''
  return [item.source || 'local', item.provider || '', item.type || '', item.id || item.param || ''].join(':')
}

function p3ProjectedRoute() {
  var browse = p3BrowseStore.get()
  var search = p3SearchStore.get()
  var snapshot = p3CollectionNavStore.get().snapshot
  var route = {
    source: browse.source,
    page: browse.tab,
    param: null,
    filter: browse.filter || null,
    query: '',
  }
  if (snapshot && snapshot.stack.length > 0) {
    var top = snapshot.stack[snapshot.stack.length - 1]
    route.source = top.source === 'local' ? 'local' : (top.provider || browse.source)
    route.page = top.type
    route.param = top.param || top.id || null
    route.filter = null
    // 搜索专辑网格这类层要把搜索词带进路由（否则返回/恢复后查不到）。
    route.query = top.type === 'searchAlbums' ? String(top.query || '') : ''
    return route
  }
  if (search.open) {
    route.source = search.source || browse.source
    route.page = 'search'
    route.param = null
    route.filter = null
    route.query = search.query || ''
  }
  return route
}

function p3SyncCollectionPayload() {
  var snapshot = p3CollectionNavStore.get().snapshot
  var top = snapshot && snapshot.stack.length > 0 ? snapshot.stack[snapshot.stack.length - 1] : null
  p3Collection.set({
    album: top && top.type === 'album' ? top : null,
    artist: top && top.type === 'artist' ? top : null,
    playlist: top && top.type === 'playlist' ? top : null,
    // Folia's artist_songs layer (#918): the id is the artist's, the name is
    // 「全部歌曲 · <artist>」, and the tracks page through catalog.getArtistSongs.
    artistSongs: top && top.type === 'artistSongs' ? top : null,
    daily: top && top.type === 'daily' ? top : null,
  })
}

function p3SyncRoute(options) {
  var route = p3ProjectedRoute()
  var saved = options?.scroll === false ? null : p3NavPositionFor(route)
  route.restore = saved ? { ...saved, focus: !!options?.back } : null
  p3RouteStore.set(route)
  p3SyncCollectionPayload()
}

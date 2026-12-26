/**
 * 页面分发：按路由渲染对应页面。
 */
function P3PageSwitch(props) {
  var route = props.route
  if (route.source && route.source !== 'local') {
    props = Object.assign({}, props, { key: [route.source, onlineAccountSession(route.source).serial, route.param || '', route.page === 'search' || route.page === 'searchAlbums' ? route.query : ''].join(':') })
  }
  if (route.page === 'songs') {
    if (route.source === 'local') return h(P3LocalSongsPage, props)
    return h(P3OnlineSongsPage, props)
  }
  if (route.page === 'favorites') return h(P3FavoritesPage, props)
  if (route.page === 'albums') return h(P3AlbumsPage, props)
  if (route.page === 'artists') return h(P3ArtistsPage, props)
  if (route.page === 'folders') return h(P3FoldersPage, props)
  if (route.page === 'playlists') return h(P3PlaylistsPage, props)
  if (route.page === 'stats') return h(P3StatsPage, Object.assign({}, props, { key: route.source + ':' + (props.key || '') }))
  if (route.page === 'recent') return h(P3RecentPage, props)
    if (route.page === 'discover') return h(P3DiscoverPage, props)
    if (route.page === 'explore') return h(P3ExplorePage, props)
    if (route.page === 'daily') return h(P3DailyPage, props)
    if (route.page === 'userAlbums') return h(P3UserAlbumsPage, props)
  if (route.page === 'cloud') return h(P3CloudPage, props)
  if (route.page === 'podcasts') return h(P3PodcastPage, props)
  if (route.page === 'album') return h(P3AlbumPage, props)
  if (route.page === 'artist') return h(P3ArtistPage, props)
  if (route.page === 'artistSongs' && route.source === 'local') {
    return h(P3LocalList, Object.assign({}, props, { items: p3LocalTracksFor(route, props.library, props.prefs) }))
  }
  if (route.page === 'artistSongs') return h(P3OnlineArtistSongsPage, props)
  if (route.page === 'playlist') return h(P3PlaylistPage, props)
  if (route.page === 'search' && route.source === 'lxmusic') return h(P3LxSearchPage, props)
  if (route.page === 'search') return h(P3CollectionSearch, props)
  if (route.page === 'searchAlbums') return h(route.source === 'local' ? P3AlbumsPage : P3SearchAlbumsPage, props)
  return h(P3GridPage, { route: route, library: props.library, online: props.online, prefs: props.prefs }, h(P3Empty, { icon: 'search', title: t('p3.pageMissing') }))
}

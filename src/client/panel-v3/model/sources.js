/**
 * 面板数据层的源与页签：provider 能力、登录状态、页签与页面标题。
 */
/**
 * panel-v3 core: route store, runtime sources, data helpers and shared view parts.
 */

function trackTitleOf(track) {
  if (!track) return ''
  return track.title || stemOf(track.path || '') || basename(track.path || '')
}

function trackArtistOf(track) {
  if (!track) return ''
  return track.artist || t('page.unknownArtist')
}

/* ============================================================
   sources
   ============================================================ */

var P3_LOCAL_CAPS = {
  songs: true,
  albums: true,
  artists: true,
  folders: true,
  favorites: true,
  playlists: true,
  stats: true,
  likes: true,
  likeWrite: true,
  playlistAdd: true,
}

function p3ProviderMap() {
  return onlineStore.get().providers || {}
}

const P3_SOURCE_ORDER = ['netease', 'qq', 'kugouLite', 'navidrome', 'fnmusic', 'bodian', 'qishui']

function p3SourceList() {
  var state = onlineStore.get()
  var providers = state.providers || {}
  var phase = state.providersPhase || 'idle'
  var list = [{ id: 'local', name: t('page.tabLocal'), short: t('page.tabLocal'), local: true }]
  var seen = { local: true }
  // Render the known platforms immediately while /online/providers is in flight.
  // They are disabled placeholders, not tappable sources; the loaded metadata
  // replaces them in place. Without this the menu visibly grew on every first open.
  P3_SOURCE_ORDER.forEach(function (id) {
    if (providers[id]) {
      seen[id] = true
      list.push({ id: id, name: sourceLabelOf(id), short: sourceLabelOf(id), local: false })
    } else if (phase !== 'ready') {
      list.push({ id: id, name: sourceLabelOf(id), short: sourceLabelOf(id), local: false, pending: true })
    }
  })
  Object.keys(providers).forEach(function (id) {
    if (seen[id] === true || id === 'local') return
    list.push({ id: id, name: sourceLabelOf(id), short: sourceLabelOf(id), local: false })
  })
  return list
}

function p3SourceCaps(source) {
  if (source === 'local') return P3_LOCAL_CAPS
  var info = p3ProviderMap()[source]
  return (info && info.capabilities) || {}
}

function p3SourceInfo(source) {
  if (source === 'local') return { id: 'local', local: true, name: t('page.tabLocal') }
  return p3ProviderMap()[source] || { id: source, name: sourceLabelOf(source) }
}

function p3SourceLabel(source) {
  return source === 'local' ? t('page.tabLocal') : sourceLabelOf(source)
}

function p3SourceChecking(source) {
  if (source === 'local') return false
  var info = p3SourceInfo(source)
  var phase = onlineStore.get().providersPhase || 'idle'
  if (info === null || info.id === source && info.status === undefined) return phase !== 'ready'
  return info.status === 'unknown' || info.hydration === 'loading'
}

function p3SourceLoggedIn(source) {
  if (source === 'local') return true
  var info = p3SourceInfo(source)
  // configured 只说明「这个源不用再配置」（Navidrome 填了服务器），不代表登录了。
  // 之前把两者并在一起，未登录的平台也会显示出「重新登录 / 退出登录」，歌单页还会把
  // 平台的原始报错当成失败正文；登录态只认 loggedIn。
  return info.loggedIn === true
}

function p3SourceLoginMode(source) {
  if (source === 'local') return ''
  var info = p3SourceInfo(source)
  var methods = Array.isArray(info.loginMethods) ? info.loginMethods : []
  if (methods.indexOf('password') >= 0) return 'password'
  if (methods.indexOf('qr') >= 0) return 'qr'
  if (info.capabilities && info.capabilities.loginPassword === true) return 'password'
  if (info.capabilities && info.capabilities.loginQr === true) return 'qr'
  return ''
}

function p3SourceStatus(source) {
  if (source === 'local') return t('p3.statusLocal')
  var info = p3SourceInfo(source)
  if (info.configured === false) return t('p3.statusUnconfigured')
  if (source === 'lxmusic') return lxPlatformName(info.platform)
  if (p3SourceChecking(source)) return t('p3.statusChecking')
  if (info.loggedIn === true) return t('p3.statusOnline')
  return t('p3.statusOffline')
}

function p3Tabs(source) {
  var caps = p3SourceCaps(source)
  var tabs = []
  if (source === 'local') {
    tabs = ['songs', 'albums', 'artists', 'folders', 'favorites', 'playlists', 'stats']
    return tabs
  }
  if (caps.userPlaylists === true) tabs.push('playlists')
  if (caps.recommendations === true) tabs.push('discover')
  if (caps.explore === true) tabs.push('explore')
  // NetEase podcasts/radio: Folia has no such capability, so this is a plugin tab.
  if (source === 'netease') tabs.push('podcasts')
  tabs.push('recent')
  if (caps.userCloud === true && p3SourceLoggedIn(source)) tabs.push('cloud')
  // Folia 的收藏专辑（library@1.getUserAlbums）：账号有这一族才有这一页。
  if (caps.userAlbums === true && p3SourceLoggedIn(source)) tabs.push('userAlbums')
  if ((source === 'navidrome' || source === 'fnmusic')) tabs.push('songs')
  if (caps.browseAlbums === true) tabs.push('albums')
  if (caps.browseArtists === true) tabs.push('artists')
  tabs.push('stats')
  return tabs
}

function p3SearchKinds(source) {
  if (source === 'local') return ['song', 'album', 'playlist']
  var info = p3SourceInfo(source)
  if (Array.isArray(info.searchKinds) && info.searchKinds.length > 0) return info.searchKinds.slice()
  var caps = p3SourceCaps(source)
  var kinds = ['song']
  if (caps.searchAlbums === true) kinds.push('album')
  if (caps.searchPlaylists === true) kinds.push('playlist')
  return kinds
}

// 按实际来源保留可用的搜索类别，和 Folia resolveSearchKind 一致。
function p3SearchOptions(source) {
  var ownLists = source === 'local' || source === 'navidrome' || source === 'fnmusic'
  var supported = p3SearchKinds(source)
  return ['song', 'album', 'playlist'].filter(function (kind) {
    return supported.includes(kind) || (ownLists && kind === 'playlist')
  })
}

function p3DefaultPage(source) {
  if (source === 'local' || source === 'fnmusic') return 'songs'
  if (source === 'lxmusic') return 'explore'
  if (p3SourceCaps(source).userPlaylists === true) return 'playlists'
  return 'recent'
}

function p3PageLabel(page) {
  var labels = {
    songs: t('v2.songs'),
    albums: t('v2.albums'),
    artists: t('v2.artists'),
    folders: t('v2.folders'),
    favorites: t('v2.favorites'),
    playlists: t('v2.playlists'),
    stats: t('v2.stats'),
    recent: t('v2.recent'),
    discover: t('p3.discover'),
    explore: t('p3.explore'),
    daily: t('p3.dailyRecommendations'),
    userAlbums: t('p3.userAlbums'),
    cloud: t('p3.cloud'),
    podcasts: t('p3.podcasts'),
    album: t('v2.album'),
    artist: t('v2.artist'),
    playlist: t('v2.playlist'),
    // Folia's artist_songs collection layer.
    artistSongs: t('p3.allSongs'),
    search: t('page.search'),
  }
  return labels[page] || page
}

function p3ParentLabel(page) {
  if (page === 'album') return t('v2.album')
  if (page === 'artist' || page === 'artistSongs') return t('v2.artist')
  if (page === 'playlist') return t('v2.playlist')
  if (page === 'search') return t('page.search')
  if (page === 'favorites' || page === 'playlists' || page === 'stats') return t('v2.sectionCollection')
  if (page === 'recent' || page === 'discover' || page === 'explore' || page === 'daily' || page === 'cloud' || page === 'userAlbums' || page === 'podcasts') return t('v2.sectionOnline')
  return t('v2.sectionLibrary')
}

/**
 * 页面公共层：播放全部/随机、页面元信息、当前集合、失败空态与登录动作。
 */
/**
 * panel-v3 pages: local library, online browse/detail, search and statistics.
 */

function p3PlayAll(items) {
  if (!items || items.length === 0) return
  p3PlayList(items, 0, true)
}

function p3ShuffleAll(items) {
  if (!items || items.length === 0) return
  // 随机是播放模式：先切到随机，再把这批歌按随机顺序排（点的那首/随机一首固定第一位）。
  var playable = items.filter(function (item) { return mpCanPlayTrack(item) })
  if (!playable.length) return showToast(p3UnavailableText(items[0]))
  player.setPlayMode('random')
  p3PlayList(playable, Math.floor(Math.random() * playable.length))
}

function p3UsesLibraryIndex(route) {
  return route.source === 'local' && !['stats', 'playlists', 'playlist', 'recent'].includes(route.page)
}

function p3PageMeta(state, library, online, prefs) {
  var route = state || p3RouteStore.get()
  var page = route.page
  var source = route.source
  var title = p3PageLabel(page)
  var parent = p3ParentLabel(page)
  var count = ''
  if (page === 'songs') {
    if (source === 'local') {
      var songs = p3CurrentTracks(route, library, online, prefs)
      title = t('v2.allSongs')
      count = songs.length + ' ' + t('p3.unitSong')
      var status = library.phase === 'error' ? '' : libraryScanText(library)
      if (status) count = songs.length ? count + ' · ' + status : status
    } else {
      title = t('v2.allSongs')
      count = (onlineStore.get().songsTotal || 0) + ' ' + t('p3.unitSong')
    }
  } else if (page === 'favorites') {
    var favorites = p3CurrentTracks(route, library, online, prefs)
    count = favorites.length + ' ' + t('p3.unitSong')
  } else if (page === 'albums') {
    count = source === 'local'
      ? p3LocalAlbums(library, prefs).length + ' ' + t('p3.unitAlbum')
      : (onlineStore.get().browseAlbumsTotal || 0) + ' ' + t('p3.unitAlbum')
  } else if (page === 'artists') {
    count = source === 'local'
      ? p3LocalArtists(library, prefs).length + ' ' + t('p3.unitArtist')
      : (onlineStore.get().browseArtistsTotal || 0) + ' ' + t('p3.unitArtist')
  } else if (page === 'folders') {
    count = p3LocalFolders(library).length + ' ' + t('p3.unitFolder')
  } else if (page === 'playlists') {
    var lists = source === 'local' ? library.playlists : myPlaylistsFor(online, source)
    if (lists && (source === 'local' || online.playlistsPhase === 'ready')) count = lists.length + ' ' + t('p3.unitPlaylist')
  } else if (page === 'stats') {
    count = ''
  } else if (page === 'recent') {
    var recent = p3OnlineHistory(source)
    count = recent.length + ' ' + t('p3.unitSong')
  } else if (page === 'album') {
    var album = p3CurrentAlbum(source)
    title = album ? album.name : t('v2.album')
    count = album && album.tracks ? album.tracks.length + ' ' + t('p3.unitSong') : ''
  } else if (page === 'artist') {
    var artist = p3CurrentArtist(source)
    title = artist ? artist.name : t('v2.artist')
    count = artist && artist.tracks ? artist.tracks.length + ' ' + t('p3.unitSong') : ''
  } else if (page === 'artistSongs') {
    var songsLayer = p3Collection.get().artistSongs
    title = songsLayer ? songsLayer.name : t('p3.allSongs')
    count = (Number(onlineStore.get().artistAllTotal) || 0) + ' ' + t('p3.unitSong')
  } else if (page === 'playlist') {
    var playlist = p3CurrentPlaylist(source)
    title = playlist ? playlist.name : t('v2.playlist')
    var playlistCount = playlist ? (playlist.trackPaths ? playlist.trackPaths.length : (playlist.ids || []).length) : 0
    count = playlist ? playlistCount + ' ' + t('p3.unitSong') : ''
  } else if (page === 'search') {
    title = route.query ? t('p3.searchTitle', { q: route.query }) : t('page.search')
    count = ''
    parent = t('page.search')
  }
  if (p3UsesLibraryIndex(route) && !(library.tracks || []).length) {
    if (library.phase === 'error') count = ''
    else if (library.phase === 'loading') count = libraryScanText(library) || t('v2.loading')
  }
  var snapshot = p3CollectionNavStore.get().snapshot
  if (snapshot && snapshot.stack.length > 0) {
    var top = snapshot.stack[snapshot.stack.length - 1]
    var previous = snapshot.stack.length > 1 ? snapshot.stack[snapshot.stack.length - 2] : null
    parent = previous
      ? (previous.name || p3PageLabel(previous.type))
      : snapshot.origin === 'search' ? t('page.search') : p3PageLabel(p3BrowseStore.get().tab)
  }
  return { parent: parent, title: title, count: count }
}

function p3CurrentAlbum(source) {
  if (source === 'local') {
    var route = p3RouteStore.get()
    return p3LocalEntity(p3LocalAlbums(libraryStore.get(), prefsStore.get()), route.param, libraryStore.get()) || null
  }
  var album = p3Collection.get().album
  var store = onlineStore.get()
  if (!album && !store.albumName) return null
  return {
    name: store.albumName || (album && album.album) || '',
    artist: store.albumArtist || (album && album.artist) || '',
    coverSrc: store.albumCover || (album && album.coverUrl) || '',
    tracks: p3OnlineTrackList(store.albumSongs),
  }
}

function p3CurrentArtist(source) {
  if (source === 'local') {
    var route = p3RouteStore.get()
    return p3LocalEntity(p3LocalArtists(libraryStore.get(), prefsStore.get()), route.param, libraryStore.get()) || null
  }
  var artist = p3Collection.get().artist
  var store = onlineStore.get()
  if (!artist && !store.artistName) return null
  return {
    name: store.artistName || (artist && artist.artist) || '',
    coverSrc: (artist && artist.coverUrl) || '',
    tracks: p3OnlineTrackList(store.artistSongs),
  }
}

function p3CurrentPlaylist(source) {
  if (source === 'local') return playlistById(p3RouteStore.get().param)
  var playlist = p3Collection.get().playlist
  var store = onlineStore.get()
  return {
    id: store.playlistId || (playlist && playlist.id) || '',
    name: store.playlistName || (playlist && playlist.name) || '',
    ids: (store.playlistSongs || []).map(function (item) { return 'online:' + store.provider + ':' + item.id }),
  }
}

function p3SearchTotal(route, library, online) {
  if (route.source !== 'local') return onlineStore.get().searchTotal || 0
  var query = route.query || ''
  var lower = query.toLowerCase()
  var tracks = filterTracks(p3LocalTracks(library), query).length
  var albums = p3LocalAlbums(library, prefsStore.get(), query).length
  var artists = p3LocalArtists(library, prefsStore.get(), query).length
  var playlists = (library.playlists || []).filter(function (playlist) {
    return String(playlist.name || '').toLowerCase().indexOf(lower) >= 0
  }).length
  return tracks + albums + artists + playlists
}

function P3PageHeadFor(props) {
  var meta = p3PageMeta(props.route, props.library, props.online, props.prefs)
  return h(P3PageHead, { title: meta.title, count: meta.count, actions: props.actions })
}

// 页面加载失败的统一呈现：
//   未登录 → 说明「需要登录」并给出登录按钮（不把平台的原始报错当正文，用户会以为是坏了）；
//   已登录 → 友好提示 + 重试，平台原文只放进 title 属性，需要排查时悬停仍能看到。
function p3LoginAction(source) {
  return function () {
    if ((source === 'navidrome' || source === 'fnmusic')) pushLayer('settings', { tab: 'online' })
    else pushLayer('login', { provider: source })
  }
}

function p3FailureEmpty(options) {
  var source = options.source
  if (source !== 'local' && p3SourceChecking(source)) {
    return h(P3Empty, {
      icon: 'user',
      title: t('p3.accountRestoring'),
      hint: t('p3.accountRestoringHint'),
    })
  }
  if (source !== 'local' && source !== 'lxmusic' && !p3SourceLoggedIn(source)) {
    return h(P3Empty, {
      icon: 'user',
      title: t('p3.loginRequired'),
      hint: t('p3.loginRequiredHint'),
      actions: h(Button, { variant: 'primary', onClick: p3LoginAction(source) }, t('p3.login')),
    })
  }
  return h(P3Empty, {
    icon: options.icon || 'warning',
    title: t('p3.loadFailed'),
    hint: t('p3.failureHint'),
    hintTitle: String(options.error || ''),
    actions: typeof options.retry === 'function'
      ? h(Button, { variant: 'ghost', onClick: options.retry }, t('p3.retry'))
      : null,
  })
}

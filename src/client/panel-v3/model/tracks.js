/**
 * 面板数据层的曲目投影：本地分组/专辑/歌手/文件夹统计、在线历史与当前列表。
 */

/* ============================================================
   data
   ============================================================ */

function groupTracks(list, keyOf) {
  var map = Object.create(null)
  var order = []
  ;(list || []).forEach(function (track) {
    var key = keyOf(track)
    if (!map[key]) {
      map[key] = { key: key, tracks: [] }
      order.push(key)
    }
    map[key].tracks.push(track)
  })
  return order.map(function (key) { return map[key] })
}

function p3FavoriteSet(favorites) {
  var set = {}
  ;(favorites || []).forEach(function (path) { set[path] = true })
  return set
}

function p3LocalTracks(library) {
  return (library && library.tracks) || []
}

var p3LocalCache = { albums: null, artists: null, folders: null, songs: null }

function p3LocalSortRow(track) {
  return { track: track, title: track.title, fileName: track.name || '', filePath: track.path, fileLastModified: track.mtime,
    trackNumber: track.trackNumber, discNumber: track.discNumber, group: { name: track.album || '', entityId: p3LocalAlbumKey(track) } }
}

function p3SortLocal(list, prefs) {
  if (['fileName','fileLastModified','albumTrack'].includes(prefs.sortBy)) {
    var compare = mpLibraryTools().compareLocalFolderSongs
    function albumOf(row) { return row.group }
    return list.map(p3LocalSortRow).sort(function (a,b) {
      return compare(a, b, prefs.sortBy, prefs.sortDir, albumOf)
    }).map(function (row) { return row.track })
  }
  return sortTracks(list, prefs.sortBy || 'title', prefs.sortDir === 'desc' ? 'desc' : 'asc')
}

function p3LocalAlbumKey(track) {
  if (track.albumEntityId) return track.albumEntityId
  if (track.albumGroup) return 'compilation:' + track.albumGroup
  if (track.albumEntity) return track.albumEntity
  return (track.artist || t('page.unknownArtist')) + '|' + (track.album || t('page.unknownAlbum'))
}

function p3LocalAlbums(library, prefs, query, matches) {
  var cacheKey = String(query || '') + '|' + String(prefs.sortBy || '') + '|' + String(prefs.sortDir || '')
  var cached = p3LocalCache.albums
  if (cached && cached.tracks === (library && library.tracks) && cached.key === cacheKey) return cached.value
  var tracks = matches || filterTracks(p3LocalTracks(library), query || '')
  var groups = groupTracks(tracks, p3LocalAlbumKey)
  var albums = groups.map(function (group) {
    var first = group.tracks[0] || {}
    var cover = null
    for (var i = 0; i < group.tracks.length; i += 1) {
      if (group.tracks[i].hasCover === true) { cover = group.tracks[i]; break }
    }
    return {
      key: group.key,
      name: first.album || t('page.unknownAlbum'),
      artist: group.tracks.some(function (item) { return item.artist !== first.artist }) ? t('library.compilation') : first.artist || t('page.unknownArtist'),
      year: first.year || 0,
      coverTrack: cover,
      tracks: group.tracks,
    }
  })
  albums.sort(function (a, b) {
    var key = prefs.sortBy === 'artist' ? 'artist' : 'name'
    return String(a[key] || '').localeCompare(String(b[key] || ''), 'zh') * (prefs.sortDir === 'desc' ? -1 : 1)
  })
  p3LocalCache.albums = { tracks: library && library.tracks, key: cacheKey, value: albums }
  return albums
}

function p3LocalArtists(library, prefs, query, matches) {
  var cacheKey = String(query || '') + '|' + String(prefs.sortBy || '') + '|' + String(prefs.sortDir || '')
  var cached = p3LocalCache.artists
  if (cached && cached.tracks === (library && library.tracks) && cached.key === cacheKey) return cached.value
  var tracks = matches || filterTracks(p3LocalTracks(library), query || '')
  var byArtist = new Map()
  tracks.forEach(function (track) {
    var names = trackArtistNames(track)
    if (!names.length) names.push(t('page.unknownArtist'))
    names.forEach(function (name, i) {
      var id = track.artistEntityIds?.[i] || name
      if (!byArtist.has(id)) byArtist.set(id, { key: name, id: id, tracks: [] })
      byArtist.get(id).tracks.push(track)
    })
  })
  var groups = Array.from(byArtist.values())
  var artists = groups.map(function (group) {
    var albumKeys = {}
    group.tracks.forEach(function (track) { albumKeys[p3LocalAlbumKey(track)] = true })
    var cover = null
    for (var i = 0; i < group.tracks.length; i += 1) {
      if (group.tracks[i].hasCover === true) { cover = group.tracks[i]; break }
    }
    return {
      id: group.id, name: group.key,
      coverTrack: cover,
      tracks: group.tracks,
      albumCount: Object.keys(albumKeys).length,
    }
  })
  artists.sort(function (a, b) {
    if (prefs.sortBy === 'count') return (a.tracks.length - b.tracks.length) * (prefs.sortDir === 'desc' ? -1 : 1)
    return String(a.name).localeCompare(String(b.name), 'zh') * (prefs.sortDir === 'desc' ? -1 : 1)
  })
  p3LocalCache.artists = { tracks: library && library.tracks, key: cacheKey, value: artists }
  return artists
}

function p3LocalEntity(items, param, library) {
  var id = Object.hasOwn(library.entityRedirects || {}, param) ? library.entityRedirects[param] : param
  return items.find(function (item) { return (item.id || item.key) === id }) || items.find(function (item) {
    if (item.id) return item.name === param
    var first = item.tracks[0]
    return first && (first.albumGroup ? 'compilation:' + first.albumGroup : first.albumEntity) === param
  })
}

function p3FolderContains(dir, file) {
  var base = p3FolderPath(dir) + '/'
  var path = p3FolderPath(file)
  return /^[A-Za-z]:|^\/\//.test(base) ? path.toLowerCase().startsWith(base.toLowerCase()) : path.startsWith(base)
}

function p3FolderPath(path) {
  return String(path || '').replace(/\\/g, '/').replace(/\/+$/, '')
}

function p3LocalFolders(library) {
  var cached = p3LocalCache.folders
  var config = library.config || {}
  if (cached && cached.tracks === library.tracks && cached.config === config && cached.roots === library.roots) return cached.value
  var roots = new Map()
  var nodes = new Map()
  var actual = new Map()
  var songs = []
  function add(root, path, ignored) {
    var base = p3FolderPath(root)
    var key = 'root:' + encodeURIComponent(base)
    if (!roots.has(base)) {
      var tree = { name: root, relativePath: key, children: [] }
      roots.set(base, { rootFolderName: key, tree: tree })
      nodes.set(key, tree)
      actual.set(key, root)
    }
    var dir = base
    var parent = nodes.get(key)
    p3FolderPath(path).slice(base.length).split('/').filter(Boolean).forEach(function (name) {
      dir += '/' + name
      key += '/' + name
      if (!nodes.has(key)) {
        var node = { name: name, relativePath: key, children: [] }
        nodes.set(key, node)
        actual.set(key, root.indexOf('\\') >= 0 ? dir.replace(/\//g, '\\') : dir)
        parent.children.push(node)
      }
      parent = nodes.get(key)
    })
    if (ignored) parent.ignored = true
    return key
  }
  ;(library.roots || []).forEach(function (root) {
    if (!(config.hiddenRoots || []).includes(root)) add(root, root)
  })
  p3LocalTracks(library).forEach(function (track) {
    var dir = trackDirOf(track)
    if (track.libraryRoot === '/' && track.path.lastIndexOf('/') === 0) dir = '/'
    var found = false
    roots.forEach(function (snapshot) {
      var root = snapshot.tree.name
      if (!p3FolderContains(root, track.path)) return
      songs.push({ folderName: add(root, dir) })
      found = true
    })
    if (!found && !(library.roots || []).length) songs.push({ folderName: add(track.libraryRoot || dir, dir) })
  })
  ;(config.ignoredFolders || []).forEach(function (path) {
    roots.forEach(function (snapshot, base) {
      if (p3FolderPath(path).startsWith(base + '/')) add(snapshot.tree.name, path, true)
    })
  })
  function restorePath(node) {
    node.path = actual.get(node.path)
    node.children.forEach(restorePath)
    return node
  }
  var value = mpLibraryTools().buildLocalLibraryDirectoryTrees(Array.from(roots.values()), songs).map(restorePath)
  p3LocalCache.folders = { tracks: library.tracks, config: config, roots: library.roots, value: value }
  return value
}

function p3PlaylistTracks(id) {
  var playlist = playlistById(id)
  return playlist ? playlistTracks(playlist) : []
}

function p3OnlineCover(item, source, kind) {
  if (!item) return ''
  return onlineCoverSrc({
    coverUrl: item.coverUrl || item.cover || '',
    // coverId/coverKind：封面实际属于哪个资源。推荐页的 FM、每日推荐卡片 id 固定，内容却会变，
    // 得由调用方给出真实资源身份，否则 Host 按固定 id 落盘后永远返回第一张图。
    id: item.coverId || item.id || item.albumId || item.artistId || '',
    coverArtId: item.coverArtId || '',
  }, source, item.coverKind || kind)
}

function p3OnlineTrackList(raw) {
  return (raw || []).map(onlineTrackOf).filter(function (track) { return track !== null })
}

function p3OnlineHistory(source) {
  var list = onlineHistoryOfProvider(source)
  return p3OnlineTrackList(list)
}

function p3OnlineAlbumsFromStore() {
  return onlineStore.get().albumSongs || []
}

function p3OnlinePlaylistSongs() {
  return onlineStore.get().playlistSongs || []
}

function p3OnlineArtistSongs() {
  return onlineStore.get().artistSongs || []
}

function p3SearchMatches(route, online) {
  return online.provider === route.source && online.searchProvider === route.source &&
    online.query === String(route.query || '').trim()
}

function p3LocalTracksFor(route, library, prefs) {
  var page = route.page
  var cacheKey = [
    page,
    route.param || '',
    route.query || '',
    route.filter && route.filter.kind ? route.filter.kind : '',
    route.filter && route.filter.value ? route.filter.value : '',
    route.filter?.entityId || '',
    prefs.sortBy || '',
    prefs.sortDir || '',
  ].join('|')
  var cached = p3LocalCache.songs
  if (
    cached &&
    cached.tracks === (library && library.tracks) &&
    cached.favorites === (library && library.favorites) &&
    cached.playlists === (library && library.playlists) &&
    (page !== 'playlist' || cached.providers === onlineStore.get().providers) &&
    cached.key === cacheKey
  ) {
    return cached.value
  }
  var value
  if (page === 'songs') {
    var songs = filterTracks(p3LocalTracks(library), route.query || '')
    if (route.filter && route.filter.kind === 'folder') {
      songs = songs.filter(function (track) { return p3FolderContains(route.filter.value, track.path) })
    }
    if (route.filter && route.filter.kind === 'artist') {
      songs = songs.filter(function (track) {
        var names = trackArtistNames(track)
        if (route.filter.entityId && track.artistEntityIds) return track.artistEntityIds.includes(route.filter.entityId)
        return names.length ? names.includes(route.filter.value) : route.filter.value === t('page.unknownArtist')
      })
    }
    value = p3SortLocal(songs, prefs)
  } else if (page === 'favorites') {
    var favorites = p3FavoriteSet(library.favorites)
    value = p3SortLocal(p3LocalTracks(library).filter(function (track) { return favorites[track.path] === true }), prefs)
  } else if (page === 'playlist') {
    value = p3PlaylistTracks(route.param)
  } else if (page === 'album') {
    var album = p3LocalEntity(p3LocalAlbums(library, prefs), route.param, library)
    value = album ? album.tracks.map(p3LocalSortRow).sort(mpLibraryTools().compareLocalAlbumSongs)
      .map(function (row) { return row.track }) : []
  } else if (page === 'artist' || page === 'artistSongs') {
    var artist = p3LocalEntity(p3LocalArtists(library, prefs), route.param, library)
    value = artist ? p3SortLocal(artist.tracks, prefs) : []
  } else if (page === 'search') {
    value = p3SortLocal(filterTracks(p3LocalTracks(library), route.query || ''), prefs)
  } else {
    value = []
  }
  p3LocalCache.songs = {
    tracks: library && library.tracks,
    favorites: library && library.favorites,
    playlists: library && library.playlists,
    providers: page === 'playlist' ? onlineStore.get().providers : null,
    key: cacheKey,
    value: value,
  }
  return value
}

function p3CurrentTracks(state, library, online, prefs) {
  var route = state || p3RouteStore.get()
  var page = route.page
  var source = route.source
  if (source === 'local') return p3LocalTracksFor(route, library, prefs)
  if (page === 'recent') return p3OnlineHistory(source)
  if (page === 'songs') return p3OnlineTrackList(online.songs || [])
  if (page === 'playlist') return p3OnlineTrackList(p3OnlinePlaylistSongs())
  if (page === 'album') return p3OnlineTrackList(p3OnlineAlbumsFromStore())
  if (page === 'artist') return p3OnlineTrackList(p3OnlineArtistSongs())
  if (page === 'artistSongs') return p3OnlineTrackList(online.artistAllSongs || [])
  if (page === 'search') return p3SearchMatches(route, online) ? p3OnlineTrackList(online.results || []) : []
  return []
}

function p3CurrentPaths(state, library, online, prefs) {
  var list = p3CurrentTracks(state, library, online, prefs)
  return list.map(function (track) { return track.path })
}

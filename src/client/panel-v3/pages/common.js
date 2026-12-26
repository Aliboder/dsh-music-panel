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

// 只计算完整集合的时长。部分曲目时长未知时，避免把小计当作总时长。
function p3TrackSummary(items, expected) {
  var count = p3CountText(items.length)
  if (!items.length || expected > items.length) return count
  var total = 0
  for (var i = 0; i < items.length; i += 1) {
    var seconds = Number(items[i].durationSec)
    if (!Number.isFinite(seconds) || seconds <= 0) return count
    total += seconds
  }
  return count + ' · ' + fmtTime(total)
}

function p3AlbumMeta(items, artist, year, expected) {
  var track = items[0]
  var label = String(artist || '').trim()
  if (!label && track?.artist && items.every(function (row) { return row.artist === track.artist })) label = track.artist
  var names = track && label === track.artist ? trackArtistNames(track) : []
  var canOpen = names.length && (!track.onlineProvider || p3SourceCaps(track.onlineProvider)?.artists !== false)
  var summary = [year, p3TrackSummary(items, expected)].filter(Boolean).join(' · ')
  return h('div', { className: 'mpv3-hero-meta-line' },
    canOpen ? h('div', { className: 'mpv3-album-artists' }, names.map(function (name, index) {
      return h('span', { key: name, 'data-mp-entry': 'artist:' + name },
        index > 0 ? h('span', { 'aria-hidden': 'true' }, ' / ') : null,
        h(Button, { variant: 'ghost', className: 'mpv3-album-artist', title: name,
          onClick: function () { p3OpenArtist(track, name, index) } }, name))
    })) : label ? h('span', null, label) : null,
    h('span', null, (label ? '· ' : '') + summary),
  )
}

function p3FirstTrackCover(items) {
  for (var i = 0; i < items.length; i += 1) {
    var src = trackCoverSrc(items[i], 320)
    if (src) return src
  }
  return ''
}

function P3ArtistPreview(props) {
  var items = props.items
  var local = props.local
  var preview = items.slice(0, ARTIST_TOP_SONG_SIZE)
  var [focus, setFocus] = useState(0)
  function move(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing || event.defaultPrevented) return
    var row = event.target.closest('.mpv3-row')
    if (!row) return
    var index = Number(row.dataset.index)
    if (event.key === 'Home') index = 0
    else if (event.key === 'End') index = preview.length - 1
    else if (event.key === 'ArrowUp') index = Math.max(0, index - 1)
    else if (event.key === 'ArrowDown') index = Math.min(preview.length - 1, index + 1)
    else return
    event.preventDefault()
    if (event.shiftKey && event.target === row) selectTrackIn(items, preview[index], false, true, row.dataset.path)
    p3FocusInView(event.currentTarget.children[index])
  }
  function enqueue() {
    mpLibraryTools().addArtistTopSongsToQueue({
      songs: preview.map(function (row) {
        return { id: local ? row.path : row.onlineId, providerId: row.onlineProvider, unavailable: row.unavailable, track: row }
      }),
      addAllToQueue: function (rows) { return player.enqueueMany(rows.map(function (row) { return row.track })) },
      setStatus: function (status) { showToast(status.text) },
      t: function (_, params) { return params ? t(local ? 'p3.previewAdded' : 'p3.hotAdded', { n: params.count }) : t('p3.hotNothing') },
    })
  }
  var canQueue = player.canAppendMusic() && preview.some(function (row) { return !row.unavailable })
  return h('div', { className: 'mpv3-artist-preview' },
    h('div', { className: 'mpv3-section-head' },
      h('strong', null, t(local ? 'v2.songs' : 'p3.hotSongs')),
      h(Button, { variant: 'ghost', icon: 'list', disabled: !canQueue, onClick: enqueue },
        local ? t('p3.queuePreview', { n: preview.length }) : t('p3.addHotQueue'))),
    h('div', { className: 'mpv3-plain-list', onKeyDown: move }, preview.map(function (track, index) {
      return h(P3Row, {
        key: track.path, track: track, index: index, list: items,
        coverSrc: local && !track.hasCover && !track.artworkId ? trackCoverSrc(props.covers.get(p3LocalAlbumKey(track)), 128) : '',
        currentPath: props.currentPath, playing: props.playing, favoriteSet: props.favoriteSet,
        selected: props.selectedSet?.[track.path] === true,
        tabIndex: index === Math.min(focus, preview.length - 1) ? 0 : -1,
        onFocus: function () { setFocus(index) },
      })
    })),
    props.children,
  )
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
      count = p3CountText(songs.length)
      var status = library.phase === 'error' ? '' : libraryScanText(library)
      if (status) count = songs.length ? count + ' · ' + status : status
    } else {
      title = t('v2.allSongs')
      count = p3CountText(onlineStore.get().songsTotal || 0)
    }
  } else if (page === 'favorites') {
    var favorites = p3CurrentTracks(route, library, online, prefs)
    count = p3CountText(favorites.length)
  } else if (page === 'albums') {
    count = source === 'local'
      ? p3CountText(p3LocalAlbums(library, prefs).length, 'p3.unitAlbum')
      : p3CountText(onlineStore.get().browseAlbumsTotal || 0, 'p3.unitAlbum')
  } else if (page === 'artists') {
    count = source === 'local'
      ? p3CountText(p3LocalArtists(library, prefs).length, 'p3.unitArtist')
      : p3CountText(onlineStore.get().browseArtistsTotal || 0, 'p3.unitArtist')
  } else if (page === 'folders') {
    count = p3CountText(p3LocalFolders(library).length, 'p3.unitFolder')
  } else if (page === 'playlists') {
    var lists = source === 'local' ? library.playlists : myPlaylistsFor(online, source)
    if (lists && (source === 'local' || online.playlistsPhase === 'ready')) count = p3CountText(lists.length, 'p3.unitPlaylist')
  } else if (page === 'stats') {
    count = ''
  } else if (page === 'recent') {
    var recent = p3OnlineHistory(source)
    count = p3CountText(recent.length)
  } else if (page === 'album') {
    var album = p3CurrentAlbum(source)
    title = album ? album.name : t('v2.album')
    count = album && album.tracks ? p3CountText(album.tracks.length) : ''
  } else if (page === 'artist') {
    var artist = p3CurrentArtist(source)
    title = artist ? artist.name : t('v2.artist')
    count = artist && artist.tracks ? p3CountText(artist.tracks.length) : ''
  } else if (page === 'artistSongs') {
    var songsLayer = p3Collection.get().artistSongs
    title = songsLayer ? songsLayer.name : t('p3.allSongs')
    count = p3CountText(source === 'local' ? p3LocalTracksFor(route, library, prefs).length : Number(onlineStore.get().artistAllTotal) || 0)
  } else if (page === 'playlist') {
    var playlist = p3CurrentPlaylist(source)
    title = playlist ? playlist.name : t('v2.playlist')
    var playlistCount = playlist ? (playlist.trackPaths ? playlist.trackPaths.length : (playlist.ids || []).length) : 0
    count = playlist ? p3CountText(playlistCount) : ''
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

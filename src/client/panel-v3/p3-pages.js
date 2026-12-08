/**
 * panel-v3 pages: local library, online browse/detail, search and statistics.
 */

function p3PlayAll(items) {
  if (!items || items.length === 0) return
  p3PlayList(items, 0)
}

function p3ShuffleAll(items) {
  if (!items || items.length === 0) return
  // 随机是播放模式：先切到随机，再把这批歌按随机顺序排（点的那首/随机一首固定第一位）。
  player.setPlayMode('random')
  p3PlayList(items, Math.floor(Math.random() * items.length))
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
    count = source === 'local'
      ? (library.playlists || []).length + ' ' + t('p3.unitPlaylist')
      : (onlineStore.get().playlists || []).length + ' ' + t('p3.unitPlaylist')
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
    return p3LocalAlbums(libraryStore.get(), prefsStore.get()).filter(function (item) { return item.key === route.param })[0] || null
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
    return p3LocalArtists(libraryStore.get(), prefsStore.get()).filter(function (item) { return item.name === route.param })[0] || null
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

function P3LocalList(props) {
  var selection = useStore(selectionStore)
  var selectedSet = useMemo(function () {
    var set = {}
    ;(selection.paths || []).forEach(function (path) { set[path] = true })
    return set
  }, [selection.paths])
  return h(P3List, {
    items: props.items,
    header: h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: selectedSet,
    resetKey: [props.route.source, props.route.page, props.route.param, props.route.query, props.prefs.sortBy, props.prefs.sortDir].join('|'),
    empty: props.empty || h(P3Empty, { icon: 'music', title: t('page.noResults') }),
  })
}

function P3GridPage(props) {
  return h('div', { className: 'mpv3-scroll' },
    h('div', { className: 'mpv3-scroll-inner is-static' },
      h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }),
      props.children,
    ),
  )
}

function P3LocalSongsPage(props) {
  var items = p3CurrentTracks(props.route, props.library, props.online, props.prefs)
  if (items.length === 0) {
    var emptyTitle = props.route.query || props.route.filter ? t('page.noResults') : t('v2.noTracks')
    var emptyHint = props.route.query || props.route.filter ? t('p3.noFilterMatch') : t('v2.noTracksHint')
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }),
      h(P3Empty, {
        icon: 'music',
        title: emptyTitle,
        hint: emptyHint,
        actions: props.route.query || props.route.filter ? null : h('div', null,
          h(Button, { variant: 'primary', onClick: function () { pushLayer('folderPicker') } }, t('v2.folderAdd')),
          h(Button, { variant: 'ghost', onClick: function () { void loadLibrary(true) } }, t('page.refresh')),
        ),
      }),
    ))
  }
  return h(P3LocalList, Object.assign({}, props, { items: items }))
}

function P3FavoritesPage(props) {
  var items = p3CurrentTracks(props.route, props.library, props.online, props.prefs)
  if (items.length === 0) {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }),
      h(P3Empty, {
        icon: 'heart',
        title: t('v2.noFavorites'),
        hint: t('v2.noFavoritesHint'),
        actions: h(Button, { variant: 'primary', onClick: function () { p3SelectBrowseTab('songs') } }, t('p3.goSongs')),
      }),
    ))
  }
  return h(P3LocalList, Object.assign({}, props, { items: items }))
}

/** 歌单内搜索：标题 / 歌手 / 专辑，大小写不敏感。 */
function p3TrackMatches(track, query) {
  var q = String(query || '').trim().toLowerCase()
  if (q === '') return true
  var fields = [track && track.title, track && track.artist, track && track.album, track && track.alias]
  for (var i = 0; i < fields.length; i += 1) {
    if (String(fields[i] || '').toLowerCase().indexOf(q) >= 0) return true
  }
  return false
}

function p3PlaylistSearchRow(props) {
  return h('div', { className: 'mpv3-list-search' },
    icon('search', 13),
    h('input', {
      type: 'search',
      value: props.value,
      placeholder: t('p3.playlistSearchPlaceholder'),
      'aria-label': t('p3.playlistSearchPlaceholder'),
      autoComplete: 'off',
      onChange: function (event) { props.onChange(event.target.value) },
    }),
    props.loading === true ? h('span', { className: 'mpv3-list-search-hint' }, t('p3.playlistSearchLoading')) : null,
    props.value !== '' && props.loading !== true
      ? h('span', { className: 'mpv3-list-search-count' }, props.matched + ' / ' + props.total)
      : null,
    props.value !== ''
      ? h('button', { type: 'button', className: 'mpv3-list-search-clear', title: t('p3.clearSearch'), onClick: function () { props.onChange('') } }, icon('close', 12))
      : null,
  )
}
function P3PlaylistPage(props) {
  var source = props.route.source
  if (source !== 'local') return h(P3OnlinePlaylistPage, props)
  var items = p3CurrentTracks(props.route, props.library, props.online, props.prefs)
  var searchPair = useState('')
  var searchQuery = searchPair[0]
  var setSearchQuery = searchPair[1]
  var locate = useStore(p3LocateStore)
  var playlist = p3CurrentPlaylist('local')
  // Locate must see the whole playlist, not the user's last search filter.
  useEffect(function () {
    var request = locate
    if (!request || !request.target || request.target.kind !== 'playlist') return
    if (request.target.source !== 'local' || !playlist) return
    if (!p3PlaylistParamMatches(request.target.id, playlist.id)
      && !p3PlaylistParamMatches(playlist.id, request.target.id)) return
    if (searchQuery !== '') setSearchQuery('')
  }, [locate.token, playlist ? playlist.id : ''])
  if (!playlist) {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      h(P3Empty, { icon: 'list', title: t('p3.playlistMissing'), actions: h(Button, { variant: 'ghost', onClick: function () { p3GoBack() } }, t('page.back')) }),
    ))
  }
  var cover = items[0]
  var shownItems = searchQuery.trim() === '' ? items : items.filter(function (track) { return p3TrackMatches(track, searchQuery) })
  var searching = searchQuery.trim() !== ''
  return h(P3List, {
    items: shownItems,
    header: h('div', null,
      h(P3Hero, {
        eyebrow: t('v2.playlist'),
        title: playlist.name,
        coverSrc: cover ? trackCoverSrc(cover) : '',
        meta: h('span', null, items.length + ' ' + t('p3.unitSong')),
        actions: h('div', { className: 'mpv3-hero-actions' },
          h(Button, { variant: 'primary', icon: 'play', onClick: function () { p3PlayAll(items) } }, t('page.playAll')),
          h(Button, { variant: 'ghost', icon: 'shuffle', onClick: function () { p3ShuffleAll(items) } }, t('p3.shuffle')),
          h(IconButton, { icon: 'more', title: t('page.more'), onClick: function () { openP3Playlist('manage', playlist) } }),
          h('div', { className: 'mpv3-hero-search' }, p3PlaylistSearchRow({ value: searchQuery, onChange: setSearchQuery, matched: shownItems.length, total: items.length })),
        ),
      }),
    ),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: {},
    resetKey: 'playlist:' + playlist.id,
    empty: searching
      ? h(P3Empty, { icon: 'search', title: t('p3.playlistSearchEmpty') })
      : h(P3Empty, { icon: 'list', title: t('p3.playlistEmpty'), hint: t('p3.playlistEmptyHint') }),
  })
}

function P3AlbumPage(props) {
  var source = props.route.source
  if (source !== 'local') return h(P3OnlineAlbumPage, props)
  var album = p3CurrentAlbum('local')
  if (!album) {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      h(P3Empty, { icon: 'disc', title: t('p3.albumMissing'), actions: h(Button, { variant: 'ghost', onClick: function () { p3GoBack() } }, t('page.back')) }),
    ))
  }
  var items = p3CurrentTracks(props.route, props.library, props.online, props.prefs)
  return h(P3List, {
    items: items,
    header: h(P3Hero, {
      eyebrow: t('v2.album'),
      title: album.name,
      coverSrc: album.coverTrack ? trackCoverSrc(album.coverTrack) : '',
      meta: h('div', { className: 'mpv3-hero-meta-line' },
        h('button', { type: 'button', className: 'mpv3-text-link', onClick: function () {
          var names = items[0] ? trackArtistNames(items[0]) : []
          p3PushCollection(p3LocalArtistDescriptor({ name: names.length > 0 ? names[0] : album.artist }))
        } }, album.artist),
        album.year ? h('span', null, '· ' + album.year) : null,
        h('span', null, '· ' + items.length + ' ' + t('p3.unitSong')),
      ),
      actions: h('div', { className: 'mpv3-hero-actions' },
        h(Button, { variant: 'primary', icon: 'play', onClick: function () { p3PlayAll(items) } }, t('page.playAll')),
        h(Button, { variant: 'ghost', icon: 'shuffle', onClick: function () { p3ShuffleAll(items) } }, t('p3.shuffle')),
      ),
    }),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: {},
    resetKey: 'album:' + album.key,
  })
}

function P3ArtistPage(props) {
  var source = props.route.source
  if (source !== 'local') return h(P3OnlineArtistPage, props)
  var artist = p3CurrentArtist('local')
  if (!artist) {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      h(P3Empty, { icon: 'user', title: t('p3.artistMissing'), actions: h(Button, { variant: 'ghost', onClick: function () { p3GoBack() } }, t('page.back')) }),
    ))
  }
  var items = p3CurrentTracks(props.route, props.library, props.online, props.prefs)
  var hot = items.slice(0, 8)
  var albums = p3LocalAlbums(props.library, props.prefs).filter(function (item) {
    return item.tracks.some(function (track) {
      var names = trackArtistNames(track)
      return (names.length > 0 ? names[0] : t('page.unknownArtist')) === artist.name
    })
  })
  return h('div', { className: 'mpv3-scroll' },
    h('div', { className: 'mpv3-scroll-inner is-static' },
      h(P3Hero, {
        eyebrow: t('v2.artist'),
        title: artist.name,
        coverSrc: artist.coverTrack ? trackCoverSrc(artist.coverTrack) : '',
        round: true,
        meta: h('span', null, albums.length + ' ' + t('p3.unitAlbum') + ' · ' + items.length + ' ' + t('p3.unitSong')),
        actions: h('div', { className: 'mpv3-hero-actions' },
          h(Button, { variant: 'primary', icon: 'play', onClick: function () { p3PlayAll(items) } }, t('page.playAll')),
          h(Button, { variant: 'ghost', icon: 'shuffle', onClick: function () { p3ShuffleAll(items) } }, t('p3.shuffle')),
        ),
      }),
      h('div', { className: 'mpv3-section' },
        h('div', { className: 'mpv3-section-head' },
          h('strong', null, t('p3.hotSongs')),
          h('button', { type: 'button', className: 'mpv3-text-link', onClick: function () { p3SelectBrowseTab('songs') } }, t('p3.allSongs')),
        ),
        h('div', { className: 'mpv3-plain-list' }, hot.map(function (track, index) {
          return h(P3Row, {
            key: track.path,
            track: track,
            index: index,
            list: items,
            currentPath: props.currentPath,
            playing: props.playing,
            favoriteSet: props.favoriteSet,
            selected: false,
            tabIndex: -1,
          })
        })),
      ),
      albums.length > 0 ? h('div', { className: 'mpv3-section' },
        h('div', { className: 'mpv3-section-head' }, h('strong', null, t('v2.albums'))),
        h(P3Grid, {
          items: albums.map(function (item) {
            return {
              key: item.key,
              name: item.name,
              subtitle: item.artist + (item.year ? ' · ' + item.year : ''),
              coverSrc: item.coverTrack ? trackCoverSrc(item.coverTrack) : '',
            }
          }),
          onOpen: function (item) { p3PushCollection(p3LocalAlbumDescriptor(item)) },
        }),
      ) : null,
    ),
  )
}

// 页面加载失败的统一呈现：
//   未登录 → 说明「需要登录」并给出登录按钮（不把平台的原始报错当正文，用户会以为是坏了）；
//   已登录 → 友好提示 + 重试，平台原文只放进 title 属性，需要排查时悬停仍能看到。
function p3LoginAction(source) {
  return function () {
    if (source === 'navidrome') pushLayer('settings', { tab: 'online' })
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
  if (source !== 'local' && !p3SourceLoggedIn(source)) {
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
function P3PlaylistsPage(props) {
  var source = props.route.source
  function playlistGlyph(playlist) {
    var name = String(playlist && playlist.name || '')
    if (String(playlist && playlist.id || '') === 'cloud' || /云盘|cloud/i.test(name)) return 'server'
    if (playlist && playlist.isLike === true || /^我喜欢/.test(name)) return 'heart'
    return 'list'
  }
  var local = (props.library.playlists || []).map(function (playlist) {
    var tracks = playlistTracks(playlist)
    return {
      id: playlist.id,
      name: playlist.name,
      subtitle: tracks.length + ' ' + t('p3.unitSong'),
      coverSrc: tracks[0] ? trackCoverSrc(tracks[0]) : '',
      glyph: playlistGlyph(playlist),
      playlist: playlist,
    }
  })
  var online = sortOnlinePlaylists(props.online.playlists || []).map(function (playlist) {
    return {
      id: playlist.id,
      name: playlist.name || '',
      subtitle: (playlist.trackCount || 0) + ' ' + t('p3.unitSong'),
      coverSrc: p3OnlineCover(playlist, source, 'playlist'),
      glyph: playlistGlyph(playlist),
      playlist: playlist,
    }
  })
  var items = source === 'local' ? local : online
  if (source !== 'local' && items.length === 0 && props.online.playlistsPhase === 'loading') {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }, h(P3Skeleton, { count: 6 }))
  }
  if (source !== 'local' && items.length === 0 && props.online.playlistsPhase === 'error' && p3SourceLoggedIn(source)) {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      p3FailureEmpty({ source: source, error: props.online.error, retry: function () { void loadMyPlaylists(source) } }),
    )
  }
  if (source !== 'local' && p3SourceChecking(source) && items.length === 0) {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      h(P3Skeleton, { count: 6 }),
    )
  }
  if (source !== 'local' && !p3SourceLoggedIn(source) && items.length === 0) {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      h(P3Empty, {
        icon: 'user',
        title: t('p3.loginForPlaylists'),
        hint: t('p3.loginForPlaylistsHint'),
        actions: h(Button, {
          variant: 'primary',
          onClick: function () {
            if (source === 'navidrome') pushLayer('settings', { tab: 'online' })
            else pushLayer('login', { provider: source })
          },
        }, t('p3.login')),
      }),
    )
  }
  return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
    items.length === 0
      ? h(P3Empty, {
          icon: 'list',
          title: t('v2.noPlaylists'),
          hint: t('page.playlistEmptyHint'),
          actions: source === 'local' ? h(Button, { variant: 'primary', onClick: function () { openP3Playlist('create') } }, t('v2.newPlaylist')) : null,
        })
      : h(P3Grid, {
          items: items,
          onOpen: function (item) { p3OpenPlaylist(item.playlist, source === 'local' ? '' : source) },
          onMenu: source === 'local' ? function (item) { openP3Playlist('manage', item.playlist) } : null,
        }),
  )
}

/** 收藏专辑：Folia 的 library@1.getUserAlbums（账号在平台上收藏的专辑，分页 50）。 */
function P3UserAlbumsPage(props) {
  var source = props.route.source
  var cached = p3PageCacheGet('userAlbums', source)
  var statePair = useState(cached
    ? { phase: 'ready', items: cached.items || [], total: cached.total || 0, hasMore: cached.hasMore === true, nextOffset: cached.nextOffset || 0, error: '', loadingMore: false }
    : { phase: 'loading', items: [], total: 0, hasMore: false, nextOffset: 0, error: '', loadingMore: false })
  var state = statePair[0]
  var setState = statePair[1]
  var reloadPair = useState(0)
  var reload = reloadPair[0]
  var setReload = reloadPair[1]
  var refreshVersion = useStore(p3PageRefreshStore).version

  useEffect(function () {
    if (reload === 0 && p3PageCacheGet('userAlbums', source)) return undefined
    var cancelled = false
    setState({ phase: 'loading', items: [], total: 0, hasMore: false, nextOffset: 0, error: '', loadingMore: false })
    getJson(API + 'online/user-albums?provider=' + encodeURIComponent(source) + '&limit=50&offset=0')
      .then(function (body) {
        if (cancelled) return
        var items = Array.isArray(body && body.items) ? body.items : []
        var next = {
          phase: 'ready',
          items: items,
          total: Number(body && body.total) || items.length,
          hasMore: body && body.hasMore === true,
          nextOffset: Number(body && body.nextOffset) || items.length,
          error: '',
          loadingMore: false,
        }
        p3PageCacheSet('userAlbums', source, { items: next.items, total: next.total, hasMore: next.hasMore, nextOffset: next.nextOffset })
        setState(next)
      })
      .catch(function (error) {
        if (cancelled) return
        setState({ phase: 'error', items: [], total: 0, hasMore: false, nextOffset: 0, error: errorText(error), loadingMore: false })
      })
    return function () { cancelled = true }
  }, [source, reload, refreshVersion])

  function loadMore() {
    if (state.loadingMore || state.hasMore !== true) return
    setState(function (current) { return Object.assign({}, current, { loadingMore: true }) })
    getJson(API + 'online/user-albums?provider=' + encodeURIComponent(source) + '&limit=50&offset=' + state.nextOffset)
      .then(function (body) {
        var incoming = Array.isArray(body && body.items) ? body.items : []
        setState(function (current) {
          var items = current.items.concat(incoming)
          return {
            phase: 'ready',
            items: items,
            total: Number(body && body.total) || current.total,
            hasMore: body && body.hasMore === true,
            nextOffset: Number(body && body.nextOffset) || items.length,
            error: '',
            loadingMore: false,
          }
        })
      })
      .catch(function (error) {
        setState(function (current) { return Object.assign({}, current, { loadingMore: false }) })
        showToast(errorText(error))
      })
  }

  if (state.phase === 'loading') {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      h(P3Skeleton, { count: 8 }),
    )
  }
  if (state.phase === 'error') {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      p3FailureEmpty({ source: source, error: state.error, retry: function () { setReload(function (value) { return value + 1 }) } }),
    )
  }
  if (state.items.length === 0) {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      h(P3Empty, { icon: 'disc', title: t('p3.noUserAlbums'), hint: t('p3.noUserAlbumsHint') }),
    )
  }
  return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
    h('div', null,
      h(P3Grid, {
        items: state.items.map(function (album) {
          return {
            key: String(album.id || album.name || ''),
            name: String(album.name || ''),
            subtitle: [String(album.artist || ''), Number(album.trackCount) > 0 ? album.trackCount + ' ' + t('p3.unitSong') : ''].filter(Boolean).join(' · '),
            coverSrc: p3OnlineCover({ coverUrl: String(album.cover || ''), id: String(album.id || '') }, source, 'album'),
            albumId: String(album.id || ''),
            cover: String(album.cover || ''),
          }
        }),
        onOpen: function (item) {
          p3PushCollection(p3OnlineAlbumDescriptor(source, {
            onlineProvider: source,
            albumId: String(item.albumId || ''),
            album: String(item.name || ''),
            coverUrl: String(item.cover || ''),
          }))
        },
      }),
      state.hasMore ? h('div', { className: 'mpv3-more' },
        h(Button, { variant: 'ghost', disabled: state.loadingMore, onClick: loadMore }, state.loadingMore ? t('p3.loadingMore') : t('p3.loadMore')),
      ) : null,
    ),
  )
}
function P3AlbumsPage(props) {
  if (props.route.source !== 'local') return h(P3OnlineAlbumsPage, props)
  var albums = p3LocalAlbums(props.library, props.prefs, props.route.query)
  return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
    albums.length === 0
      ? h(P3Empty, { icon: 'disc', title: t('p3.noAlbums'), hint: t('p3.noAlbumsHint') })
      : h(P3Grid, {
          items: albums.map(function (album) {
            return {
              key: album.key,
              name: album.name,
              subtitle: album.artist + (album.year ? ' · ' + album.year : ''),
              coverSrc: album.coverTrack ? trackCoverSrc(album.coverTrack) : '',
            }
          }),
          onOpen: function (item) { p3PushCollection(p3LocalAlbumDescriptor(item)) },
        }),
  )
}

function P3ArtistsPage(props) {
  if (props.route.source !== 'local') return h(P3OnlineArtistsPage, props)
  var artists = p3LocalArtists(props.library, props.prefs, props.route.query)
  return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
    artists.length === 0
      ? h(P3Empty, { icon: 'user', title: t('p3.noArtists'), hint: t('p3.noArtistsHint') })
      : h('div', { className: 'mpv3-plain-list' }, artists.map(function (artist) {
          return h('button', {
            key: artist.name,
            type: 'button',
            className: 'mpv3-entity-row',
            onClick: function () { p3PushCollection(p3LocalArtistDescriptor(artist)) },
          },
            h('span', { className: 'mpv3-entity-cover', style: artist.coverTrack ? undefined : { background: p3Gradient(artist.name) } },
              artist.coverTrack ? h(Cover, { src: trackCoverSrc(artist.coverTrack), iconSize: 14 }) : h('span', null, p3Initial(artist.name)),
            ),
            h('span', { className: 'mpv3-entity-main' },
              h('span', { className: 'mpv3-entity-title' }, artist.name),
              h('span', { className: 'mpv3-entity-sub' }, artist.albumCount + ' ' + t('p3.unitAlbum') + ' · ' + artist.tracks.length + ' ' + t('p3.unitSong')),
            ),
            icon('right', 16),
          )
        })),
  )
}

function P3FoldersPage(props) {
  var folders = p3LocalFolders(props.library)
  return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
    folders.length === 0
      ? h(P3Empty, { icon: 'folder', title: t('p3.noFolders'), hint: t('p3.noFoldersHint') })
      : h('div', { className: 'mpv3-plain-list' }, folders.map(function (folder) {
          return h('button', {
            key: folder.path,
            type: 'button',
            className: 'mpv3-entity-row',
            onClick: function () {
              p3SelectBrowseTab('songs', { filter: { kind: 'folder', value: folder.path } })
            },
          },
            h('span', { className: 'mpv3-entity-cover is-folder' }, icon('folder', 15)),
            h('span', { className: 'mpv3-entity-main' },
              h('span', { className: 'mpv3-entity-title' }, folder.path),
              h('span', { className: 'mpv3-entity-sub' }, folder.tracks.length + ' ' + t('p3.unitSong')),
            ),
            icon('right', 16),
          )
        })),
  )
}

function P3StatsPage(props) {
  var entries = p3LocalStats(props.library)
  var totalSeconds = entries.reduce(function (sum, item) { return sum + item.seconds }, 0)
  var totalPlays = entries.reduce(function (sum, item) { return sum + item.plays }, 0)
  return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
    h('div', { className: 'mpv3-stat-cards' },
      h('div', { className: 'mpv3-stat-card' }, h('span', null, t('p3.totalTime')), h('strong', null, p3Duration(totalSeconds))),
      h('div', { className: 'mpv3-stat-card' }, h('span', null, t('p3.totalPlays')), h('strong', null, String(totalPlays))),
      h('div', { className: 'mpv3-stat-card' }, h('span', null, t('p3.topArtist')), h('strong', null, entries[0] ? trackArtistOf(entries[0].track) : '—')),
    ),
    entries.length === 0
      ? h(P3Empty, { icon: 'chart', title: t('p3.noStats'), hint: t('p3.noStatsHint') })
      : h('div', { className: 'mpv3-rank-list' }, entries.slice(0, 30).map(function (entry, index) {
          var max = entries[0].seconds || 1
          return h('button', {
            key: entry.path,
            type: 'button',
            className: 'mpv3-rank-row',
            onClick: function () { p3PlayTrack(entries.map(function (item) { return item.track }), entry.track) },
          },
            h('span', { className: 'mpv3-rank-n' }, String(index + 1)),
            h('span', { className: 'mpv3-rank-cover', style: entry.track.hasCover ? undefined : { background: p3Gradient(entry.track.title) } },
              h(Cover, { src: trackCoverSrc(entry.track), iconSize: 12 }),
            ),
            h('span', { className: 'mpv3-rank-main' },
              h('span', { className: 'mpv3-entity-title' }, trackTitleOf(entry.track)),
              h('span', { className: 'mpv3-entity-sub' }, trackArtistOf(entry.track)),
            ),
            h('span', { className: 'mpv3-rank-bar' }, h('i', { style: { width: Math.round((entry.seconds / max) * 100) + '%' } })),
            h('span', { className: 'mpv3-rank-meta' }, entry.plays + ' · ' + p3Duration(entry.seconds)),
          )
        })),
  )
}

function p3Duration(seconds) {
  var value = Math.max(0, Math.round(Number(seconds) || 0))
  if (value >= 3600) return Math.floor(value / 3600) + ' ' + t('p3.hour') + ' ' + Math.floor((value % 3600) / 60) + ' ' + t('p3.minute')
  return Math.max(1, Math.round(value / 60)) + ' ' + t('p3.minute')
}

function P3RecentPage(props) {
  var items = p3OnlineHistory(props.route.source)

  function removeRecent(track) {
    if (!track || !track.onlineProvider || !track.onlineId) return
    removeHistory({ provider: track.onlineProvider, id: track.onlineId })
    showToast(t('online.removedFromHistory'))
  }

  return h(P3List, {
    items: items,
    header: h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: {},
    onRemove: removeRecent,
    resetKey: 'recent:' + props.route.source,
    empty: h(P3Empty, { icon: 'clock', title: t('p3.noRecent'), hint: t('p3.noRecentHint') }),
  })
}

var P3_ONLINE_SONG_PAGE = 100

/**
 * 推荐页（在线音源的「推荐」）：对齐 Folia 的推荐（电台）页——
 * 私人 FM、每日推荐、推荐歌单/猜你喜欢都摆成卡片，点卡进各自的页或直接起播。
 */
function p3RadioCardOfCollection(collection, source) {
  var type = collection && collection.type === 'album' ? 'album' : collection && collection.type === 'radio' ? 'radio' : 'playlist'
  return {
    key: 'collection:' + String((collection && collection.source) || source) + ':' + String((collection && collection.id) || ''),
    kind: collection && collection.personalFm ? 'radio' : type,
    name: String((collection && collection.name) || ''),
    sub: String((collection && (collection.description || collection.creator)) || (Number(collection && collection.trackCount) > 0 ? collection.trackCount + ' ' + t('p3.unitSong') : '')),
    cover: String((collection && collection.cover) || ''),
    collection: collection,
  }
}

function P3DiscoverPage(props) {
  var source = props.route.source
  // 上次抓到的推荐 feed：切窗口回来重新挂载时直接显示，不再自动重拉（刷新由用户点）。
  var cachedFeed = p3PageCacheGet('discover', source)
  var statePair = useState(cachedFeed
    ? {
        phase: 'ready',
        personalFm: Array.isArray(cachedFeed.personalFm) ? cachedFeed.personalFm : [],
        songs: Array.isArray(cachedFeed.songs) ? cachedFeed.songs : [],
        playlists: Array.isArray(cachedFeed.playlists) ? cachedFeed.playlists : [],
        partial: cachedFeed.partial === true,
        error: '',
      }
    : { phase: 'loading', personalFm: [], songs: [], playlists: [], partial: false, error: '' })
  var state = statePair[0]
  var setState = statePair[1]
  var reloadPair = useState(0)
  var reload = reloadPair[0]
  var setReload = reloadPair[1]
  var fmPair = useState(false)
  var fmBusy = fmPair[0]
  var setFmBusy = fmPair[1]
  // Folia 的 FM 模式目录（getPersonalFmCatalog）：有这一族的平台才显示模式菜单。
  var fmModesPair = useState([])
  var fmModes = fmModesPair[0]
  var setFmModes = fmModesPair[1]
  var fmMenuPair = useState(false)
  var fmMenuOpen = fmMenuPair[0]
  var setFmMenuOpen = fmMenuPair[1]
  // Folia 的 recommendations@1 推荐偏好（QQ 的「音乐偏好」）：读一项改一项，整份交回。
  var prefsPair = useState({ open: false, phase: 'idle', items: [], note: '', draft: {}, busy: false })
  var prefs = prefsPair[0]
  var setPrefs = prefsPair[1]
  // 顶栏「刷新」按钮的手动刷新信号（版本号变化 → 重读一次）。
  var refreshVersion = useStore(p3PageRefreshStore).version

  useEffect(function () {
    // 有缓存且不是用户点刷新（reload 仍为 0）：沿用上次内容。
    if (reload === 0 && p3PageCacheGet('discover', source)) return undefined
    var cancelled = false
    setState({ phase: 'loading', personalFm: [], songs: [], playlists: [], partial: false, error: '' })
    getJson(API + 'online/discover?provider=' + encodeURIComponent(source))
      .then(function (body) {
        if (cancelled) return
        var next = {
          phase: 'ready',
          personalFm: Array.isArray(body && body.personalFm) ? body.personalFm : [],
          songs: Array.isArray(body && body.songs) ? body.songs : [],
          playlists: Array.isArray(body && body.playlists) ? body.playlists : [],
          partial: body && body.partial === true,
          error: '',
        }
        p3PageCacheSet('discover', source, {
          personalFm: next.personalFm,
          songs: next.songs,
          playlists: next.playlists,
          partial: next.partial,
        })
        setState(next)
      })
      .catch(function (error) {
        if (cancelled) return
        setState({ phase: 'error', personalFm: [], songs: [], playlists: [], partial: false, error: errorText(error) })
      })
    return function () { cancelled = true }
  }, [source, reload, refreshVersion])

  function startFm(launch) {
    if (fmBusy) return
    setFmBusy(true)
    var query = ''
    if (launch && typeof launch === 'object') {
      if (launch.mode) query += '&mode=' + encodeURIComponent(String(launch.mode))
      if (launch.scene) query += '&scene=' + encodeURIComponent(String(launch.scene))
      if (launch.station) query += '&station=' + encodeURIComponent(String(launch.station))
    }
    getJson(API + 'online/personal-fm?provider=' + encodeURIComponent(source) + query)
      .then(function (body) {
        var tracks = p3OnlineTrackList(Array.isArray(body && body.songs) ? body.songs : [])
        if (tracks.length === 0) {
          showToast(t('p3.fmEmpty'))
          return
        }
        p3PlayAll(tracks)
      })
      .catch(function (error) { showToast(errorText(error)) })
      .finally(function () { setFmBusy(false) })
  }

  function toggleFmMenu() {
    var next = !fmMenuOpen
    setFmMenuOpen(next)
    if (!next || fmModes.length > 0) return
    getJson(API + 'online/fm-catalog?provider=' + encodeURIComponent(source))
      .then(function (body) { setFmModes(Array.isArray(body && body.modes) ? body.modes : []) })
      .catch(function (error) { showToast(errorText(error)) })
  }

  function closePrefs() {
    setPrefs({ open: false, phase: 'idle', items: [], note: '', draft: {}, busy: false })
  }

  function openPrefs() {
    setPrefs({ open: true, phase: 'loading', items: [], note: '', draft: {}, busy: false })
    getJson(API + 'online/preferences?provider=' + encodeURIComponent(source))
      .then(function (body) {
        var raw = body && body.preferences && typeof body.preferences === 'object' ? body.preferences : {}
        var items = Array.isArray(raw.items) ? raw.items : []
        var draft = {}
        items.forEach(function (item) { if (item && item.key) draft[String(item.key)] = item.value })
        setPrefs({ open: true, phase: 'ready', items: items, note: String(raw.note || ''), draft: draft, busy: false })
      })
      .catch(function (error) {
        closePrefs()
        showToast(errorText(error))
      })
  }

  function setPrefValue(key, value) {
    setPrefs(function (current) {
      var draft = Object.assign({}, current.draft)
      draft[key] = value
      return Object.assign({}, current, { draft: draft })
    })
  }

  function savePrefs() {
    if (prefs.busy === true) return
    setPrefs(Object.assign({}, prefs, { busy: true }))
    postJson(API + 'online/preferences', { provider: source, preferences: prefs.draft })
      .then(function (body) {
        closePrefs()
        showToast(body && body.saved === true ? t('p3.prefsSaved') : t('p3.prefsUnconfirmed'))
      })
      .catch(function (error) {
        setPrefs(Object.assign({}, prefs, { busy: false }))
        showToast(errorText(error))
      })
  }

  function openDaily() {
    var tracks = p3OnlineTrackList(state.songs)
    if (tracks.length === 0) return
    p3PushCollection({
      type: 'daily',
      source: 'online',
      provider: source,
      id: 'daily',
      name: t('p3.dailyRecommendations'),
      cover: String((state.songs[0] && state.songs[0].coverUrl) || ''),
      songs: tracks,
    })
  }

  function openCollection(collection) {
    if (!collection) return
    if (collection.personalFm) {
      startFm(collection.personalFm)
      return
    }
    if (collection.type === 'album') {
      p3PushCollection(p3OnlineAlbumDescriptor(source, {
        onlineProvider: source,
        albumId: String(collection.id || ''),
        album: String(collection.name || ''),
        coverUrl: String(collection.cover || ''),
      }))
      return
    }
    p3OpenPlaylist(collection, source)
  }

  var cards = []
  if (state.phase === 'ready') {
    // 私人 FM 卡：Folia 的 radio feed 里 FM 只取封面；没有 FM 歌时也保留入口（点开才知道空）。
    if (p3SourceCaps(source).recommendations === true) {
      cards.push({
        key: 'fm',
        kind: 'fm',
        name: t('p3.personalFm'),
        sub: t('p3.fmCardHint'),
        cover: String((state.personalFm[0] && state.personalFm[0].coverUrl) || ''),
      })
    }
    if (state.songs.length > 0) {
      cards.push({
        key: 'daily',
        kind: 'daily',
        name: t('p3.dailyRecommendations'),
        sub: state.songs.length + ' ' + t('p3.unitSong'),
        cover: String((state.songs[0] && state.songs[0].coverUrl) || ''),
      })
    }
    state.playlists.forEach(function (collection) { cards.push(p3RadioCardOfCollection(collection, source)) })
  }
  var grid = h('div', { className: 'mp-radio-grid' }, cards.map(function (card) {
    return h('button', {
      key: card.key,
      type: 'button',
      className: 'mp-radio-card',
      onClick: function () {
        if (card.kind === 'fm') { startFm(); return }
        if (card.kind === 'daily') { openDaily(); return }
        openCollection(card.collection)
      },
      title: card.name,
    },
      h('div', { className: 'mp-radio-cover' },
        card.cover ? h('img', { src: p3OnlineCover({ coverUrl: card.cover, id: card.key }, source, 'playlist'), alt: '', loading: 'lazy', decoding: 'async' }) : null,
        card.kind === 'fm' ? h('span', { className: 'mp-radio-badge' }, 'FM') : null,
        card.kind === 'daily' ? h('span', { className: 'mp-radio-badge' }, t('p3.dailyBadge')) : null,
      ),
      h('div', { className: 'mp-radio-title' }, card.name),
      card.sub ? h('div', { className: 'mp-radio-sub' }, card.sub) : null,
    )
  }))
  // Folia 的推荐页没有刷新入口（只有集合/歌手的重新加载命令），这里也不放。
  var head = h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs })
  if (state.phase === 'loading') {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      head,
      h(P3Skeleton, { count: 8 }),
    ))
  }
  if (state.phase === 'error') {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      p3FailureEmpty({ source: source, error: state.error, retry: function () { setReload(function (value) { return value + 1 }) } }),
    )
  }
  if (cards.length === 0) {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      h(P3Empty, { icon: 'music', title: t('p3.discoverEmpty'), hint: t('p3.discoverEmptyHint') }),
    )
  }
  return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner' },
    head,
    state.partial ? h('div', { className: 'mp-set-desc' }, t('p3.partialHint')) : null,
    grid,
  ))
}

/** 每日推荐页：卡片里点开，歌曲列表来自打开时带过来的那份 FM/日推数据。 */
function P3DailyPage(props) {
  var source = props.route.source
  var caps = p3SourceCaps(source)
  var collection = p3Collection.get().daily
  var songs = collection && Array.isArray(collection.songs) ? collection.songs : []
  var supportsStyle = caps.dailyStyleRecommendations === true
  var stylePair = useState({ open: false, groups: [], selection: null, busy: false })
  var style = stylePair[0]
  var setStyle = stylePair[1]

  function closeStyle() {
    setStyle({ open: false, groups: [], selection: null, busy: false })
  }

  function openStyle() {
    setStyle({ open: true, groups: [], selection: null, busy: true })
    getJson(API + 'online/daily-style?provider=' + encodeURIComponent(source))
      .then(function (body) {
        setStyle({
          open: true,
          groups: Array.isArray(body && body.groups) ? body.groups : [],
          selection: body && body.selection && typeof body.selection === 'object' ? body.selection : null,
          busy: false,
        })
      })
      .catch(function (error) {
        closeStyle()
        showToast(errorText(error))
      })
  }

  function toggleTag(group, tag) {
    var groupId = String(group && group.id || '')
    var tagId = String(tag && tag.id || '')
    if (groupId === '' || tagId === '') return
    var current = style.selection && typeof style.selection === 'object' ? style.selection : null
    var tagIds = current && String(current.groupId) === groupId && Array.isArray(current.tagIds) ? current.tagIds.slice() : []
    var at = tagIds.indexOf(tagId)
    if (at >= 0) tagIds.splice(at, 1)
    else tagIds.push(tagId)
    setStyle(Object.assign({}, style, {
      selection: tagIds.length > 0 ? { groupId: groupId, tagIds: tagIds } : null,
    }))
  }

  function saveStyle() {
    if (!style.selection || style.busy) return
    setStyle(Object.assign({}, style, { busy: true }))
    postJson(API + 'online/daily-style', { provider: source, selection: style.selection })
      .then(function () { return getJson(API + 'online/daily-style?provider=' + encodeURIComponent(source)) })
      .then(function (body) {
        var nextSongs = p3OnlineTrackList(Array.isArray(body && body.songs) ? body.songs : [])
        var current = p3Collection.get().daily
        if (current && nextSongs.length > 0) {
          p3Collection.set({ daily: Object.assign({}, current, { songs: nextSongs }) })
        }
        closeStyle()
        showToast(t('p3.dailyStyleSaved'))
      })
      .catch(function (error) {
        setStyle(Object.assign({}, style, { busy: false }))
        showToast(errorText(error))
      })
  }

  var toolbar = supportsStyle
    ? h('div', null,
        h('div', { className: 'mp-daily-bar' },
          h(Button, { variant: 'ghost', onClick: style.open ? closeStyle : openStyle }, style.open ? t('p3.dailyStyleClose') : t('p3.dailyStyle')),
        ),
        style.open
          ? h('div', { className: 'mp-style-panel' },
              style.busy && style.groups.length === 0 ? h('div', { className: 'mp-style-group-name' }, t('p3.loadingMore')) : null,
              !style.busy && style.groups.length === 0 ? h('div', { className: 'mp-style-group-name' }, t('p3.dailyStyleEmpty')) : null,
              style.groups.map(function (group, groupIndex) {
                var tags = Array.isArray(group && group.tags) ? group.tags : []
                var groupId = String(group && group.id || '')
                var name = String(group && (group.name || group.label) || '')
                return h('div', { key: groupId || String(groupIndex), className: 'mp-style-group' },
                  name !== '' ? h('div', { className: 'mp-style-group-name' }, name) : null,
                  h('div', { className: 'mp-style-tags' }, tags.map(function (tag) {
                    var tagId = String(tag && tag.id || '')
                    var on = style.selection !== null && String(style.selection.groupId) === groupId && Array.isArray(style.selection.tagIds) && style.selection.tagIds.indexOf(tagId) >= 0
                    return h('button', {
                      key: tagId,
                      type: 'button',
                      className: cx('mp-style-tag', on && 'is-on'),
                      onClick: function () { toggleTag(group, tag) },
                    }, String(tag && tag.name || tagId))
                  })),
                )
              }),
              h('div', { className: 'mp-style-actions' },
                h(Button, { variant: 'primary', disabled: !style.selection || style.busy === true, onClick: saveStyle }, t('p3.dailyStyleSave')),
              ),
            )
          : null,
      )
    : null

  return h(P3List, {
    items: songs,
    header: h('div', null,
      h(P3PageHead, { title: t('p3.dailyRecommendations'), count: songs.length + ' ' + t('p3.unitSong') }),
      toolbar,
    ),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: {},
    resetKey: 'daily:' + props.route.source + ':' + songs.length,
    empty: h(P3Empty, { icon: 'music', title: t('p3.dailyEmpty'), hint: t('p3.dailyEmptyHint') }),
  })
}

function P3CloudPage(props) {
  var source = props.route.source
  var [state, setState] = useState({ phase: 'loading', items: [], page: 1, loadingMore: false, error: '' })
  var [page, setPage] = useState(1)
  var [reload, setReload] = useState(0)

  useEffect(function () {
    var cancelled = false
    if (page === 1) setState({ phase: 'loading', items: [], page: 1, loadingMore: false, error: '' })
    else setState(function (current) { return Object.assign({}, current, { loadingMore: true, error: '' }) })
    getJson(API + 'online/cloud?provider=' + encodeURIComponent(source) + '&page=' + String(page))
      .then(function (body) {
        if (cancelled) return
        var incoming = p3OnlineTrackList(Array.isArray(body.songs) ? body.songs : [])
        setState(function (current) {
          var merged = page === 1 ? incoming : current.items.concat(incoming)
          return { phase: 'ready', items: merged, page: page, loadingMore: false, error: '', hasMore: body.hasMore === true }
        })
      })
      .catch(function (error) {
        if (cancelled) return
        if (page === 1) setState({ phase: 'error', items: [], page: 1, loadingMore: false, error: errorText(error) })
        else {
          setState(function (current) { return Object.assign({}, current, { loadingMore: false, error: errorText(error) }) })
          showToast(errorText(error))
        }
      })
    return function () { cancelled = true }
  }, [source, page, reload])

  useEffect(function () { setPage(1) }, [source])
  if (state.phase === 'loading') {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }),
      h(P3Skeleton, { count: 8 }),
    ))
  }
  if (state.phase === 'error') {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      p3FailureEmpty({ source: source, error: state.error, retry: function () { setPage(1); setReload(reload + 1) } }),
    )
  }
  if (state.items.length === 0) {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      h(P3Empty, { icon: 'download', title: t('p3.cloudEmpty'), hint: p3SourceLoggedIn(source) ? t('p3.cloudEmptyHintSignedIn') : t('p3.cloudEmptyHint') }),
    )
  }
  var more = state.hasMore === true
  return h(P3List, {
    items: state.items,
    header: h('div', null,
      h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }),
      more ? h('div', { className: 'mpv3-more' },
        h(Button, { variant: 'ghost', disabled: state.loadingMore === true, onClick: function () { if (!state.loadingMore) setPage(page + 1) } },
          state.loadingMore === true ? t('p3.loadingMore') : t('p3.loadMore')),
      ) : null,
    ),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: {},
    resetKey: 'online-cloud:' + source + ':' + reload,
  })
}

function P3OnlineSongsPage(props) {
  var [state, setState] = useState({ phase: 'loading', items: [], total: 0, loadingMore: false, error: '' })
  var [page, setPage] = useState(1)
  var [reload, setReload] = useState(0)
  useEffect(function () {
    var cancelled = false
    if (page === 1) setState({ phase: 'loading', items: [], total: 0, loadingMore: false, error: '' })
    else setState(function (current) { return Object.assign({}, current, { loadingMore: true, error: '' }) })
    var offset = (page - 1) * P3_ONLINE_SONG_PAGE
    getJson(API + 'online/songs?provider=' + encodeURIComponent(props.route.source) + '&size=' + String(P3_ONLINE_SONG_PAGE) + '&offset=' + String(offset) + '&sort=' + encodeURIComponent(props.prefs.sortBy || 'title') + '&order=' + (props.prefs.sortDir === 'desc' ? 'desc' : 'asc'))
      .then(function (body) {
        if (cancelled) return
        var rawIncoming = Array.isArray(body.songs) ? body.songs : []
        var total = Number(body.total) || rawIncoming.length
        var rawMerged = page === 1 ? rawIncoming : (onlineStore.get().songs || []).slice()
        if (page > 1) {
          var seen = {}
          rawMerged.forEach(function (item) { seen[String(item.id)] = true })
          rawIncoming.forEach(function (item) { if (seen[String(item.id)] !== true) rawMerged.push(item) })
        }
        onlineStore.set({ songsTotal: total, songs: rawMerged })
        setState({ phase: 'ready', items: p3OnlineTrackList(rawMerged), total: total, loadingMore: false, error: '' })
      })
      .catch(function (error) {
        if (cancelled) return
        if (page === 1) setState({ phase: 'error', items: [], total: 0, loadingMore: false, error: errorText(error) })
        else {
          setState(function (current) { return Object.assign({}, current, { loadingMore: false, error: errorText(error) }) })
          showToast(errorText(error))
        }
      })
    return function () { cancelled = true }
  }, [props.route.source, props.prefs.sortBy, props.prefs.sortDir, page, reload])
  useEffect(function () { setPage(1) }, [props.route.source, props.prefs.sortBy, props.prefs.sortDir])
  if (state.phase === 'loading') return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' }, h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }), h(P3Skeleton, { count: 8 })))
  if (state.phase === 'error') return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }, p3FailureEmpty({ source: props.route.source, error: state.error, retry: function () { setState({ phase: 'loading', items: [], total: 0, loadingMore: false, error: '' }); setPage(1); setReload(reload + 1) } }))
  if (state.items.length === 0) return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }, h(P3Empty, { icon: 'music', title: t('page.noResults') }))
  var more = state.items.length < state.total
  return h(P3List, {
    items: state.items,
    header: h('div', null,
      h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }),
      more ? h('div', { className: 'mpv3-more' },
        h(Button, { variant: 'ghost', disabled: state.loadingMore === true, onClick: function () { if (!state.loadingMore) setPage(page + 1) } },
          state.loadingMore === true ? t('p3.loadingMore') : t('p3.loadMore')),
      ) : null,
    ),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: {},
    resetKey: 'online-songs:' + props.route.source + ':' + props.prefs.sortBy + ':' + props.prefs.sortDir,
  })
}

function P3OnlineAlbumsPage(props) {
  var [state, setState] = useState({ phase: 'loading', items: [] })
  var [reload, setReload] = useState(0)
  useEffect(function () {
    var cancelled = false
    getJson(API + 'online/albums?provider=' + encodeURIComponent(props.route.source) + '&size=200')
      .then(function (body) {
        if (cancelled) return
        var items = Array.isArray(body.albums) ? body.albums : []
        onlineStore.set({ browseAlbumsTotal: items.length })
        setState({ phase: 'ready', items: items })
      })
      .catch(function (error) {
        if (cancelled) return
        setState({ phase: 'error', items: [], error: errorText(error) })
      })
    return function () { cancelled = true }
  }, [props.route.source, reload])
  if (state.phase === 'loading') return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }, h(P3Skeleton, { count: 6 }))
  if (state.phase === 'error') return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }, p3FailureEmpty({ source: props.route.source, error: state.error, retry: function () { setState({ phase: 'loading', items: [] }); setReload(reload + 1) } }))
  return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
    state.items.length === 0
      ? h(P3Empty, { icon: 'disc', title: t('p3.noAlbums') })
      : h(P3Grid, {
          items: state.items.map(function (album) {
            return { key: album.id, name: album.name, subtitle: album.artist || '', coverSrc: p3OnlineCover(album, props.route.source, 'album'), album: album }
          }),
          onOpen: function (item) { p3PushCollection(p3OnlineAlbumDescriptor(props.route.source, item.album)) },
        }),
  )
}

function P3OnlineArtistsPage(props) {
  var [state, setState] = useState({ phase: 'loading', items: [] })
  var [reload, setReload] = useState(0)
  useEffect(function () {
    var cancelled = false
    getJson(API + 'online/artists?provider=' + encodeURIComponent(props.route.source))
      .then(function (body) {
        if (cancelled) return
        var items = Array.isArray(body.artists) ? body.artists : []
        onlineStore.set({ browseArtistsTotal: items.length })
        setState({ phase: 'ready', items: items })
      })
      .catch(function (error) {
        if (cancelled) return
        setState({ phase: 'error', items: [], error: errorText(error) })
      })
    return function () { cancelled = true }
  }, [props.route.source, reload])
  if (state.phase === 'loading') return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }, h(P3Skeleton, { count: 6 }))
  if (state.phase === 'error') return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }, p3FailureEmpty({ source: props.route.source, error: state.error, retry: function () { setState({ phase: 'loading', items: [] }); setReload(reload + 1) } }))
  return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
    state.items.length === 0
      ? h(P3Empty, { icon: 'user', title: t('p3.noArtists') })
      : h('div', { className: 'mpv3-plain-list' }, state.items.map(function (artist) {
          return h('button', {
            key: artist.id || artist.name,
            type: 'button',
            className: 'mpv3-entity-row',
            onClick: function () { p3PushCollection(p3OnlineArtistDescriptor(props.route.source, artist)) },
          },
            h('span', { className: 'mpv3-entity-cover is-round', style: artist.cover ? undefined : { background: p3Gradient(artist.name) } },
              artist.cover ? h('img', { src: p3OnlineCover(artist, props.route.source, 'artist'), alt: '' }) : h('span', null, p3Initial(artist.name)),
            ),
            h('span', { className: 'mpv3-entity-main' },
              h('span', { className: 'mpv3-entity-title' }, artist.name),
              h('span', { className: 'mpv3-entity-sub' }, artist.albumCount ? artist.albumCount + ' ' + t('p3.unitAlbum') : ''),
            ),
            icon('right', 16),
          )
        })),
  )
}

function P3SubscribeButton(props) {
  var provider = props.provider
  var type = props.type
  var id = String(props.id || '')
  var enabled = id !== '' && p3SourceCaps(provider).playlistSubscription === true
  var [subscribed, setSubscribed] = useState(false)
  var [busy, setBusy] = useState(false)
  useEffect(function () {
    if (!enabled) return undefined
    var cancelled = false
    getJson(API + 'online/subscription?provider=' + encodeURIComponent(provider) + '&type=' + encodeURIComponent(type) + '&id=' + encodeURIComponent(id))
      .then(function (body) { if (!cancelled) setSubscribed(body.subscribed === true) })
      .catch(function () { /* a failed status leaves the star off */ })
    return function () { cancelled = true }
  }, [provider, type, id, enabled])
  if (!enabled) return null
  function toggle() {
    if (busy) return
    setBusy(true)
    postJson(API + 'online/subscription', { provider: provider, type: type, id: id, subscribed: !subscribed })
      .then(function (body) { setSubscribed(body.subscribed === true) })
      .catch(function (error) { showToast(errorText(error)) })
      .finally(function () { setBusy(false) })
  }
  return h(Button, { variant: 'ghost', icon: 'star', disabled: busy, onClick: toggle },
    subscribed ? t('p3.subscribed') : t('p3.subscribe'))
}

function P3OnlinePlaylistPage(props) {
  var locate = useStore(p3LocateStore)
  var playAllPair = useState(false)
  var playAllBusy = playAllPair[0]
  var setPlayAllBusy = playAllPair[1]
  var collection = p3Collection.get().playlist
  if (!collection && props.route.param) {
    var rawPlaylist = String(props.route.param)
    var playlistId = rawPlaylist.indexOf(':') >= 0 ? rawPlaylist.slice(rawPlaylist.indexOf(':') + 1) : rawPlaylist
    collection = { id: playlistId, name: '' }
  }
  var store = props.online
  useEffect(function () {
    if (!collection) return
    var targetProvider = String(props.route.source || '')
    var providerMismatch = targetProvider !== '' && String(store.provider) !== targetProvider
    if (providerMismatch || String(store.playlistId) !== String(collection.id) || store.playlistPhase === 'idle' || store.playlistPhase === 'error') {
      // Pass the route provider explicitly: this effect can run before p3-shell's
      // provider-sync effect, and the open request must not fetch the old provider.
      void openOnlinePlaylist(collection, false, targetProvider)
    }
  }, [props.route.param, props.route.source, props.online.provider, props.online.playlistId])
  var searchPair = useState('')
  var searchQuery = searchPair[0]
  var setSearchQuery = searchPair[1]
  var searchLoadPair = useState(false)
  var searchLoading = searchLoadPair[0]
  var setSearchLoading = searchLoadPair[1]
  // 大歌单的搜索要覆盖整张歌单：输入后把剩下的分页补完再过滤。
  useEffect(function () {
    var query = String(searchQuery || '').trim()
    if (query.length < 2) { setSearchLoading(false); return undefined }
    if (props.online.playlistHasMore !== true) { setSearchLoading(false); return undefined }
    var cancelled = false
    setSearchLoading(true)
    ;(async function () {
      var guard = 0
      while (!cancelled && guard < 30) {
        var state = onlineStore.get()
        if (state.playlistHasMore !== true) break
        if (collection && String(state.playlistId) !== String(collection.id)) break
        await loadMoreOnlinePlaylist()
        guard += 1
      }
      if (!cancelled) setSearchLoading(false)
    })()
    return function () { cancelled = true }
  }, [searchQuery, props.online.playlistHasMore])
  // A queue locate request owns this page: load pages until the requested row exists,
  // then let p3LocateRow scroll and highlight it. Without this a song beyond the first
  // 100-row page could never be found and locate fell back to a misleading toast.
  useEffect(function () {
    var request = locate
    if (!request || !request.path || !request.playlist) return undefined
    var context = request.playlist
    if (context.source !== 'online') return undefined
    var provider = String(context.provider || context.onlineProvider || props.route.source || '')
    if (provider !== String(props.route.source || '')) return undefined
    if (!collection) return undefined
    var wantedPlaylist = String(context.id || context.param || '')
    if (String(collection.id || '') !== wantedPlaylist
      && !p3PlaylistParamMatches(collection.id, wantedPlaylist)
      && !p3PlaylistParamMatches(wantedPlaylist, collection.id)) return undefined
    var cancelled = false
    var guard = 0
    function delay(ms) {
      return new Promise(function (resolve) { window.setTimeout(resolve, ms) })
    }
    function finish() {
      if (!cancelled) p3ClearLocate(request.token)
    }
    async function run() {
      while (!cancelled && guard < 80) {
        guard += 1
        var state = onlineStore.get()
        if (String(state.playlistId) !== String(collection.id) || String(state.provider) !== provider) {
          await delay(100)
          continue
        }
        if (state.playlistPhase === 'idle' || state.playlistPhase === 'loading' || state.playlistRefreshing === true || state.playlistLoadingMore === true) {
          await delay(120)
          continue
        }
        if (state.playlistPhase === 'error') break
        var tracks = p3OnlineTrackList(state.playlistSongs || [])
        var found = false
        for (var i = 0; i < tracks.length; i += 1) {
          if (tracks[i].path === request.path) { found = true; break }
        }
        if (found) return
        if (state.playlistHasMore !== true) break
        await loadMoreOnlinePlaylist()
      }
      if (!cancelled) {
        showToast(t('p3.locateNotInPlaylist'))
        finish()
      }
    }
    if (searchQuery !== '') setSearchQuery('')
    run()
    return function () { cancelled = true }
  }, [locate.token, props.route.source, props.route.param])
  var items = p3OnlineTrackList(props.online.playlistSongs)
  var searching = searchQuery.trim() !== ''
  var shownItems = searching ? items.filter(function (track) { return p3TrackMatches(track, searchQuery) }) : items
  var totalCount = Number(props.online.playlistTrackCount) || items.length
  var canRemove = collection && collection.isOwned === true && p3SourceCaps(props.route.source).playlistTrackMutations === true
  function removeTrack(track) {
    if (!canRemove || !collection) return
    postJson(API + 'online/playlist-remove', {
      provider: props.route.source,
      playlistId: collection.id,
      song: {
        id: track.onlineId,
        songid: track.onlineId,
        title: track.title,
        artist: track.artist,
        album: track.album,
        fileId: track.fileId,
      },
    })
      .then(function () {
        showToast(t('p3.removedFromPlaylist'))
        return openOnlinePlaylist(collection, true, props.route.source)
      })
      .catch(function (error) { showToast(errorText(error)) })
  }
  // 大歌单：列表按 100 条一页加载，但「播放全部/随机播放」要整张歌单。
  // Folia 的队列是「集合 + 懒加载页」；本插件播放器是固定数组，所以这里按 Folia 的页语义
  // 一次拿一大页（上游按自己的上限返回：网易云最多 1000、酷狗 100），按歌 id 去重，
  // 直到拿满歌单元数据里的总数或上游说没有了。不再依赖列表分页的 hasMore。
  function playWholePlaylist(shuffle, startTrack) {
    if (playAllBusy) return
    if (!collection || !collection.id) return
    var provider = props.route.source
    var total = Number(props.online.playlistTrackCount) || items.length
    var songs = []
    var seen = {}
    var offset = 0
    var rounds = 0
    setPlayAllBusy(true)
    function add(list) {
      var added = 0
      ;(list || []).forEach(function (song) {
        var key = onlineSongKey(song, provider)
        if (key !== '' && seen[key] === true) return
        if (key !== '') seen[key] = true
        songs.push(song)
        added += 1
      })
      return added
    }
    function finish() {
      setPlayAllBusy(false)
      if (songs.length === 0) songs = (props.online.playlistSongs || []).slice()
      var tracks = p3OnlineTrackList(songs)
      if (tracks.length === 0) return
      if (shuffle) {
        p3ShuffleAll(tracks)
        return
      }
      // 从点中的那首开始；没指定就从第一首。
      var at = 0
      if (startTrack) {
        var startKey = onlineSongKey(startTrack, props.route.source)
        for (var index = 0; index < tracks.length; index += 1) {
          if (onlineSongKey(tracks[index], props.route.source) === startKey) { at = index; break }
        }
      }
      p3PlayList(tracks, at)
    }
    function pull() {
      rounds += 1
      if (rounds > 20) { finish(); return }
      getJson(API + 'online/playlist-songs?provider=' + encodeURIComponent(provider) + '&id=' + encodeURIComponent(String(collection.id)) + '&limit=1000&offset=' + offset)
        .then(function (body) {
          var added = add(body && body.songs)
          var nextOffset = Number(body && body.nextOffset) || offset + added
          var more = (body && body.hasMore === true) || (songs.length < total && added > 0)
          if (more && added > 0 && nextOffset > offset) {
            offset = nextOffset
            pull()
            return
          }
          finish()
        })
        .catch(function (error) {
          showToast(errorText(error))
          finish()
        })
    }
    pull()
  }

  if (props.online.playlistPhase === 'loading') {
    // Same page head as the loaded/error states: a skeleton alone looked like a
    // broken page with no title and no way back.
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }, h(P3Skeleton, { count: 8 }))
  }
  if (props.online.playlistPhase === 'error') return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }, p3FailureEmpty({ source: props.route.source, error: props.online.error, retry: function () { void openOnlinePlaylist(collection, false, props.route.source) } }))
  return h(P3List, {
    items: shownItems,
    header: h('div', null,
      h(P3Hero, {
        eyebrow: t('v2.playlist'),
        title: props.online.playlistName || (collection && collection.name) || t('v2.playlist'),
        coverSrc: collection && (collection.cover || collection.coverUrl) ? p3OnlineCover(collection, props.route.source, 'playlist') : (items[0] ? trackCoverSrc(items[0]) : ''),
        meta: h('span', null, totalCount + ' ' + t('p3.unitSong')),
        actions: h('div', { className: 'mpv3-hero-actions' },
          h(Button, { variant: 'primary', icon: 'play', disabled: playAllBusy, onClick: function () { playWholePlaylist(false) } }, t('page.playAll')),
          h(Button, { variant: 'ghost', icon: 'shuffle', disabled: playAllBusy, onClick: function () { playWholePlaylist(true) } }, t('p3.shuffle')),
          h(Button, { variant: 'ghost', icon: 'refresh', onClick: function () { void openOnlinePlaylist(collection, true, props.route.source) } }, t('p3.reload')),
          collection && collection.isOwned !== true ? h(P3SubscribeButton, { provider: props.route.source, type: 'playlist', id: collection.id }) : null,
          h('div', { className: 'mpv3-hero-search' }, p3PlaylistSearchRow({ value: searchQuery, onChange: setSearchQuery, matched: shownItems.length, total: items.length, loading: searchLoading })),
        ),
      }),
    ),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: {},
    onRemove: canRemove ? removeTrack : undefined,
    // 点任意一行：取整张歌单后从这首起播（和 Folia 的集合队列一致）。
    playTrack: function (list, track) { playWholePlaylist(false, track) },
    hasMore: props.online.playlistHasMore === true,
    loadingMore: props.online.playlistLoadingMore === true,
    loadMoreError: props.online.playlistPageError || '',
    onLoadMore: function () { void loadMoreOnlinePlaylist() },
    resetKey: 'online-playlist:' + props.route.param,
    empty: searching
      ? h(P3Empty, { icon: 'search', title: t('p3.playlistSearchEmpty') })
      : h(P3Empty, { icon: 'list', title: t('p3.playlistEmpty') }),
  })
}

function P3OnlineAlbumPage(props) {
  var collection = p3Collection.get().album
  if (!collection && props.route.param) {
    var rawAlbum = String(props.route.param)
    var albumAt = rawAlbum.indexOf(':')
    collection = {
      onlineProvider: albumAt >= 0 ? rawAlbum.slice(0, albumAt) : props.route.source,
      albumId: albumAt >= 0 ? rawAlbum.slice(albumAt + 1) : rawAlbum,
      album: '',
      artist: '',
      coverUrl: '',
    }
  }
  useEffect(function () {
    if (!collection) return
    if (String(props.online.albumId) !== String(collection.albumId || collection.album || '') || props.online.albumPhase === 'idle' || props.online.albumPhase === 'error') void openOnlineAlbum(collection)
  }, [props.route.param, props.route.source])
  var items = p3OnlineTrackList(props.online.albumSongs)
  if (props.online.albumPhase === 'loading') return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' }, h(P3Skeleton, { count: 8 })))
  if (props.online.albumPhase === 'error') return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }, p3FailureEmpty({ source: props.route.source, error: props.online.albumError, retry: function () { void openOnlineAlbum(collection) } }))
  return h(P3List, {
    items: items,
    header: h(P3Hero, {
      eyebrow: t('v2.album'),
      title: props.online.albumName || (collection && collection.album) || t('v2.album'),
      coverSrc: p3OnlineCover({ coverUrl: props.online.albumCover || (collection && collection.coverUrl) || '', id: collection && collection.albumId, coverArtId: collection && collection.coverArtId }, props.route.source, 'album'),
      meta: h('span', null, (props.online.albumArtist || '') + (items.length ? ' · ' + items.length + ' ' + t('p3.unitSong') : '')),
      actions: h('div', { className: 'mpv3-hero-actions' },
        h(Button, { variant: 'primary', icon: 'play', onClick: function () { p3PlayAll(items) } }, t('page.playAll')),
        h(Button, { variant: 'ghost', icon: 'shuffle', onClick: function () { p3ShuffleAll(items) } }, t('p3.shuffle')),
        // Folia 的 grid-reload-online-collection：跳过缓存重新读整张专辑。
        h(Button, { variant: 'ghost', icon: 'refresh', onClick: function () {
          void openOnlineAlbum({
            onlineProvider: props.route.source,
            album: props.online.albumName || (collection && collection.album) || '',
            albumId: props.online.albumId || (collection && collection.albumId) || '',
            artist: props.online.albumArtist || (collection && collection.artist) || '',
            coverUrl: props.online.albumCover || (collection && collection.coverUrl) || '',
          })
        } }, t('p3.reload')),
        h(P3SubscribeButton, { provider: props.route.source, type: 'album', id: collection && collection.albumId ? collection.albumId : String(props.route.param || '').split(':').pop() }),
      ),
    }),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: {},
    resetKey: 'online-album:' + props.route.param,
    empty: h(P3Empty, { icon: 'disc', title: t('page.noResults') }),
  })
}

function P3OnlineArtistPage(props) {
  var collection = p3Collection.get().artist
  if (!collection && props.route.param) {
    var rawArtist = String(props.route.param)
    var artistAt = rawArtist.indexOf(':')
    collection = {
      onlineProvider: artistAt >= 0 ? rawArtist.slice(0, artistAt) : props.route.source,
      artist: artistAt >= 0 ? rawArtist.slice(artistAt + 1) : rawArtist,
      artistId: '',
      coverUrl: '',
    }
  }
  var [detail, setDetail] = useState(null)
  useEffect(function () {
    if (!collection) return
    if (String(props.online.artistName) !== String(collection.artist) || props.online.artistPhase === 'idle' || props.online.artistPhase === 'error') {
      void openOnlineArtist({
        onlineProvider: collection.onlineProvider,
        artist: collection.artist,
        artistsDetail: collection.artistId ? [{ name: collection.artist, id: collection.artistId }] : [],
      })
    }
    if (collection.artistId) {
      getJson(API + 'online/artist?provider=' + encodeURIComponent(collection.onlineProvider) + '&id=' + encodeURIComponent(collection.artistId))
        .then(function (body) { setDetail(body || null) })
        .catch(function () { setDetail(null) })
    }
  }, [props.route.param, props.route.source])
  var items = p3OnlineTrackList(props.online.artistSongs)
  var total = Number(props.online.artistTotal) || items.length
  var albums = detail && Array.isArray(detail.albums) ? detail.albums : []
  var artistName = props.online.artistName || (collection && collection.artist) || t('v2.artist')
  var artistProvider = (collection && collection.onlineProvider) || props.route.source
  var artistId = String((collection && collection.artistId) || props.online.artistId || '')
  // Folia's entry is the header「全部歌曲」pill, enabled when the artist has songs beyond
  // the ten hot ones. It pushes the artist_songs collection layer — a navigation level of
  // its own, with the same back path as album and playlist pages.
  // Folia's hasMoreSongs: the platform reports songs beyond the ten hot ones.
  var hasMoreSongs = props.online.artistHasMore === true || total > ARTIST_TOP_SONG_SIZE
  function openAllSongs() {
    if (!hasMoreSongs) return
    p3PushCollection({
      type: 'artistSongs',
      source: 'online',
      provider: artistProvider,
      id: artistId || artistName,
      param: artistProvider + ':' + (artistId || artistName),
      artist: artistName,
      artistId: artistId,
      name: t('p3.allSongs') + ' · ' + artistName,
      coverUrl: (collection && collection.coverUrl) || '',
      trackCount: total,
    })
  }
  var hero = h(P3Hero, {
    eyebrow: t('v2.artist'),
    title: artistName,
    coverSrc: p3OnlineCover(collection, props.route.source, 'artist'),
    round: true,
    meta: h('span', null, (albums.length ? albums.length + ' ' + t('p3.unitAlbum') + ' · ' : '') + total + ' ' + t('p3.unitSong')),
    actions: h('div', { className: 'mpv3-hero-actions' },
      h(Button, { variant: 'primary', icon: 'play', onClick: function () { p3PlayAll(items) } }, t('page.playAll')),
      h(Button, { variant: 'ghost', icon: 'shuffle', onClick: function () { p3ShuffleAll(items) } }, t('p3.shuffle')),
      // Folia 的 artist-reload：整页重新读一次（歌 + 专辑）。
      h(Button, { variant: 'ghost', icon: 'refresh', onClick: function () {
        void openOnlineArtist({ onlineProvider: artistProvider, artist: artistName, artistsDetail: artistId ? [{ name: artistName, id: artistId }] : [] })
        if (artistId) {
          getJson(API + 'online/artist?provider=' + encodeURIComponent(artistProvider) + '&id=' + encodeURIComponent(artistId))
            .then(function (body) { setDetail(body || null) })
            .catch(function () { setDetail(null) })
        }
      } }, t('p3.reload')),
      hasMoreSongs
        ? h(Button, { variant: 'ghost', icon: 'list', onClick: openAllSongs }, t('p3.allSongs'))
        : null,
    ),
  })
  return h('div', { className: 'mpv3-scroll' },
    h('div', { className: 'mpv3-scroll-inner is-static' },
      hero,
      props.online.artistPhase === 'loading' ? h(P3Skeleton, { count: 6 }) : null,
      props.online.artistPhase === 'error' ? p3FailureEmpty({ source: props.route.source, error: props.online.artistError, retry: function () {
        void openOnlineArtist({ onlineProvider: collection && collection.onlineProvider || props.route.source, artist: collection && collection.artist || '', artistsDetail: collection && collection.artistId ? [{ name: collection.artist, id: collection.artistId }] : [] })
      } }) : null,
      items.length > 0 ? h('div', { className: 'mpv3-section' },
        h('div', { className: 'mpv3-section-head' }, h('strong', null, t('p3.hotSongs'))),
        h('div', { className: 'mpv3-plain-list' }, items.slice(0, ARTIST_TOP_SONG_SIZE).map(function (track, index) {
          return h(P3Row, { key: track.path, track: track, index: index, list: items, currentPath: props.currentPath, playing: props.playing, favoriteSet: props.favoriteSet, selected: false, tabIndex: -1 })
        })),
        // 热门只有十首：底部再给一次入口，不然很容易以为这位歌手就这几首歌
        // （Folia 只在页头有 pill，这里是按产品要求补的可发现性）。
        hasMoreSongs
          ? h('div', { className: 'mpv3-more' },
              h(Button, { variant: 'ghost', icon: 'list', onClick: openAllSongs },
                t('p3.allSongs') + (total > 0 ? ' · ' + total + ' ' + t('p3.unitSong') : '')))
          : null,
      ) : null,
      albums.length > 0 ? h('div', { className: 'mpv3-section' },
        h('div', { className: 'mpv3-section-head' }, h('strong', null, t('v2.albums'))),
        h(P3Grid, {
          items: albums.map(function (album) {
            return { key: album.id, name: album.name, subtitle: album.artist || '', coverSrc: p3OnlineCover(album, props.route.source, 'album'), album: album }
          }),
          onOpen: function (item) { p3PushCollection(p3OnlineAlbumDescriptor(props.route.source, item.album)) },
        }),
      ) : null,
    ),
  )
}

/** The route param of an artist_songs layer: "provider:artistId". */
function p3ArtistSongsRouteTarget(route) {
  var raw = String((route && route.param) || '')
  var at = raw.indexOf(':')
  return {
    provider: at >= 0 ? raw.slice(0, at) : (route && route.source) || '',
    artistId: at >= 0 ? raw.slice(at + 1) : raw,
    artist: '',
    name: '',
  }
}

function P3OnlineArtistSongsPage(props) {
  var collection = p3Collection.get().artistSongs
  var target = collection
    ? {
        provider: collection.provider || props.route.source,
        artistId: String(collection.artistId || ''),
        artist: String(collection.artist || ''),
        name: String(collection.name || ''),
      }
    : p3ArtistSongsRouteTarget(props.route)
  // The descriptor is written on push; a page restored by a build that did not know this
  // collection type only carries provider + artist id, which the Host can resolve on its own.
  useEffect(function () {
    var store = props.online
    if (target.artist !== '') {
      var sameArtist = String(store.artistAllArtistId || '') === target.artistId &&
        String(store.artistAllArtist || '') === target.artist
      if (!sameArtist || store.artistAllPhase === 'idle' || store.artistAllPhase === 'error') {
        void openArtistSongsList(target.provider, target.artistId, target.artist)
      }
      return
    }
    if (target.artistId !== '') void openArtistSongsLayerByArtistId(target.provider, target.artistId)
  }, [props.route.param, props.route.source])
  function reload() {
    if (target.artist !== '') void openArtistSongsList(target.provider, target.artistId, target.artist)
    else if (target.artistId !== '') void openArtistSongsLayerByArtistId(target.provider, target.artistId)
  }
  var items = p3OnlineTrackList(props.online.artistAllSongs)
  var total = Number(props.online.artistAllTotal) || items.length
  var phase = props.online.artistAllPhase
  var title = target.name || (target.artist ? t('p3.allSongs') + ' · ' + target.artist : t('p3.allSongs'))
  if (phase === 'idle' && items.length === 0 && target.artist === '' && target.artistId === '') {
    // Nothing identifies the artist: never sit on a skeleton that can never finish.
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      h(P3Empty, { icon: 'music', title: t('p3.allSongs'), hint: t('p3.loadFailed'), actions: h(Button, { variant: 'ghost', onClick: function () { p3GoBack() } }, t('page.back')) }))
  }
  if (phase === 'loading' || (phase === 'idle' && items.length === 0)) {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' }, h(P3Skeleton, { count: 8 })))
  }
  if (phase === 'error') {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      p3FailureEmpty({ source: props.route.source, error: props.online.artistAllError, retry: reload }))
  }
  return h(P3List, {
    items: items,
    header: h(P3Hero, {
      eyebrow: t('p3.allSongs'),
      title: title,
      coverSrc: p3OnlineCover(collection, target.provider, 'artist'),
      round: true,
      meta: h('span', null, total + ' ' + t('p3.unitSong')),
      actions: h('div', { className: 'mpv3-hero-actions' },
        h(Button, { variant: 'primary', icon: 'play', onClick: function () { p3PlayAll(items) } }, t('page.playAll')),
        h(Button, { variant: 'ghost', icon: 'shuffle', onClick: function () { p3ShuffleAll(items) } }, t('p3.shuffle')),
      ),
    }),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: {},
    hasMore: props.online.artistAllHasMore === true,
    loadingMore: props.online.artistAllLoading === true,
    loadMoreError: props.online.artistAllError || '',
    onLoadMore: function () { void loadMoreArtistSongs() },
    resetKey: 'online-artist-songs:' + props.route.param,
    empty: h(P3Empty, { icon: 'music', title: t('page.noResults'), hint: target.provider + (target.artistId ? ' · ' + target.artistId : '') }),
  })
}

function p3OnlineSearchGroups(tracks, source) {
  var albumMap = {}
  var albumOrder = []
  var artistMap = {}
  var artistOrder = []
  ;(tracks || []).forEach(function (track) {
    var albumKey = track.albumId ? 'id:' + track.albumId : 'name:' + (track.album || '')
    if (track.album && !albumMap[albumKey]) {
      albumMap[albumKey] = {
        key: albumKey,
        name: track.album,
        artist: track.artist || '',
        albumId: track.albumId || '',
        coverUrl: track.coverUrl || '',
        coverArtId: track.coverArtId || '',
      }
      albumOrder.push(albumKey)
    }
    var names = trackArtistNames(track)
    var artistName = names.length > 0 ? names[0] : (track.artist || '')
    var artistKey = artistName
    if (artistName !== '' && !artistMap[artistKey]) {
      var detail = Array.isArray(track.artistsDetail) ? track.artistsDetail : []
      var artistId = ''
      detail.forEach(function (item) { if (item && item.name === artistName && item.id) artistId = String(item.id) })
      artistMap[artistKey] = {
        name: artistName,
        artistId: artistId,
        coverUrl: track.coverUrl || '',
        coverArtId: track.coverArtId || '',
        tracks: [],
      }
      artistOrder.push(artistKey)
    }
    if (artistName !== '' && artistMap[artistName]) artistMap[artistName].tracks.push(track)
  })
  return {
    albums: albumOrder.map(function (key) { return albumMap[key] }),
    artists: artistOrder.map(function (key) { return artistMap[key] }),
  }
}

function p3SearchNameScore(name, query) {
  var q = String(query || '').trim().toLowerCase()
  var n = String(name || '').trim().toLowerCase()
  if (q === '' || n === '') return 0
  if (n === q) return 1000
  if (n.indexOf(q) === 0) return 800
  if (n.indexOf(q) >= 0) return 600
  return 0
}

/** The one artist that best matches the query: exact, prefix, substring, then track count. */
function p3BestSearchArtist(artists, query) {
  var best = null
  var bestScore = -1
  var bestCount = -1
  ;(artists || []).forEach(function (artist) {
    var score = p3SearchNameScore(artist && artist.name, query)
    var count = artist && Array.isArray(artist.tracks) ? artist.tracks.length : 0
    if (score > bestScore || (score === bestScore && count > bestCount)) {
      best = artist
      bestScore = score
      bestCount = count
    }
  })
  return bestScore > 0 ? best : null
}

function P3SearchPage(props) {
  var route = props.route
  var query = String(route.query || '').trim()
  var source = route.source
  var local = source === 'local'
  var canAlbums = local || p3SearchKinds(source).indexOf('album') >= 0
  var [albumState, setAlbumState] = useState({ phase: canAlbums ? 'idle' : 'disabled', items: [], total: 0, page: 1 })

  useEffect(function () {
    if (local) return undefined
    if (query === '') {
      onlineStore.set({ phase: 'idle', results: [], searchTotal: 0 })
      return undefined
    }
    var timer = setTimeout(function () { void searchOnline(query) }, 250)
    return function () { clearTimeout(timer) }
  }, [query, source, local])

  useEffect(function () {
    if (!canAlbums) {
      setAlbumState({ phase: 'disabled', items: [], total: 0 })
      return undefined
    }
    if (local) {
      setAlbumState({ phase: 'ready', items: [], total: 0 })
      return undefined
    }
    if (query === '') {
      setAlbumState({ phase: 'idle', items: [], total: 0 })
      return undefined
    }
    var cancelled = false
    setAlbumState({ phase: 'loading', items: [], total: 0 })
    var timer = setTimeout(function () {
      getJson(API + 'online/search?provider=' + encodeURIComponent(source) + '&kind=album&q=' + encodeURIComponent(query) + '&page=1')
        .then(function (body) {
          if (cancelled) return
          var items = Array.isArray(body.collections) ? body.collections : []
          setAlbumState({ phase: 'ready', items: items, total: Number(body.total) || items.length, page: 1 })
        })
        .catch(function () {
          if (cancelled) return
          // A failed album strip must not hide the song results; the section disappears.
          setAlbumState({ phase: 'error', items: [], total: 0 })
        })
    }, 250)
    return function () {
      cancelled = true
      clearTimeout(timer)
    }
  }, [canAlbums, local, query, source])

  var tracks = local
    ? p3SortLocal(filterTracks(p3LocalTracks(props.library), query), props.prefs)
    : p3OnlineSearchResults()
  var onlineGroups = local ? null : p3OnlineSearchGroups(tracks, source)
  var artistList = local ? p3LocalArtists(props.library, props.prefs, query) : (onlineGroups ? onlineGroups.artists : [])
  var bestArtist = p3BestSearchArtist(artistList, query)
  var albums = local ? p3LocalAlbums(props.library, props.prefs, query) : albumState.items
  var songTotal = local ? tracks.length : (props.online.searchTotal || tracks.length)
  var resultCount = songTotal + albums.length + (bestArtist ? 1 : 0)
  var artistCover = bestArtist
    ? (local ? (bestArtist.coverTrack ? trackCoverSrc(bestArtist.coverTrack) : '') : p3OnlineCover(bestArtist, source, 'artist'))
    : ''
  var artistCount = bestArtist && Array.isArray(bestArtist.tracks) ? bestArtist.tracks.length : 0

  var pageHead = h(P3PageHead, {
    title: query ? t('p3.searchTitle', { q: query }) : t('page.search'),
    count: query ? resultCount + ' ' + t('p3.unitResult') : '',
  })

  function goBackFromSearch() {
    if (p3CanGoBack()) {
      p3GoBack()
      return
    }
    p3SelectBrowseTab(p3DefaultPage(source))
  }

  var backAction = h(Button, { variant: 'primary', icon: 'back', onClick: goBackFromSearch }, t('page.back'))

  if (query === '') {
    return h(P3GridPage, { route: route, library: props.library, online: props.online, prefs: props.prefs },
      h(P3Empty, { icon: 'search', title: t('p3.searchEmpty'), hint: t('p3.searchEmptyHint'), actions: backAction }))
  }

  if (!local && (props.online.phase === 'searching' || props.online.phase === 'idle')) {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      pageHead,
      h(P3Skeleton, { count: 8 }),
    ))
  }
  if (!local && props.online.phase === 'error') {
    return h(P3GridPage, { route: route, library: props.library, online: props.online, prefs: props.prefs },
      p3FailureEmpty({ source: source, error: props.online.error, retry: function () { void searchOnline(query) } }))
  }
  if (resultCount === 0) {
    return h(P3GridPage, { route: route, library: props.library, online: props.online, prefs: props.prefs },
      h(P3Empty, { icon: 'search', title: t('p3.searchNoResult'), hint: t('p3.searchNoResultHint'), actions: backAction }))
  }

  var artistRow = bestArtist ? h('div', { className: 'mpv3-search-artist' },
    h('button', {
      type: 'button',
      className: 'mpv3-search-artist-main',
      onClick: function () {
        if (local) p3PushCollection(p3LocalArtistDescriptor(bestArtist))
        else p3PushCollection(p3OnlineArtistDescriptor(source, bestArtist))
      },
    },
      h('span', { className: 'mpv3-search-artist-cover' },
        artistCover
          ? h('img', { src: artistCover, alt: '' })
          : h('span', null, p3Initial(bestArtist.name)),
      ),
      h('span', { className: 'mpv3-search-artist-meta' },
        h('span', { className: 'mpv3-search-artist-name' }, bestArtist.name),
        h('span', { className: 'mpv3-search-artist-sub' }, t('v2.artist') + ' · ' + artistCount + ' ' + t('p3.unitSong')),
      ),
      icon('right', 16),
    ),
  ) : null

  function albumFace(album) {
    return {
      key: local ? String(album.key || '') : String(album.id || album.name || ''),
      name: String(album.name || ''),
      subtitle: String(local ? album.artist : (album.artist || album.creator || '')),
      coverSrc: local ? (album.coverTrack ? trackCoverSrc(album.coverTrack) : '') : p3OnlineCover(album, source, 'album'),
      album: album,
    }
  }

  function openAlbum(album) {
    if (local) p3PushCollection(p3LocalAlbumDescriptor(album))
    else p3PushCollection(p3OnlineAlbumDescriptor(source, album))
  }

  // 「查看全部」：作为导航栈的一层推进去（和专辑/歌手页同一套返回逻辑）。
  function openAllAlbums() {
    if (!canAlbums || local) return
    p3PushCollection({
      type: 'searchAlbums',
      source: 'online',
      provider: source,
      id: 'searchAlbums:' + query,
      param: 'searchAlbums:' + query,
      query: query,
      name: query,
    })
  }


  var albumRow = canAlbums && albums.length > 0 ? h('div', { className: 'mpv3-hrow' },
    albums.map(function (album) {
      var face = albumFace(album)
      return h('button', {
        key: face.key,
        type: 'button',
        className: 'mpv3-card mpv3-hcard',
        onClick: function () { openAlbum(album) },
      },
        h('span', { className: 'mpv3-card-cover' },
          face.coverSrc ? h('img', { src: face.coverSrc, alt: '' }) : h('span', { className: 'mpv3-hcard-fallback' }, icon('disc', 22)),
        ),
        h('span', { className: 'mpv3-card-title' }, face.name),
        h('span', { className: 'mpv3-card-sub' }, face.subtitle),
      )
    }),
    canAlbums && !local ? h('button', {
      key: 'view-all-albums',
      type: 'button',
      className: 'mpv3-card mpv3-hcard mpv3-hcard-all',
      onClick: function () { openAllAlbums() },
    },
      h('span', { className: 'mpv3-card-cover mpv3-cover-all' }, icon('right', 22)),
      h('span', { className: 'mpv3-card-title' }, t('p3.viewAllAlbums')),
      h('span', { className: 'mpv3-card-sub' }, (Number(albumState.total) || albums.length) + ' ' + t('p3.unitAlbum')),
    ) : null,
  ) : null

  var songRows = tracks.map(function (track, index) {
    return h(P3Row, { key: track.path, track: track, index: index, list: tracks, currentPath: props.currentPath, playing: props.playing, favoriteSet: props.favoriteSet, selected: false, tabIndex: -1 })
  })


  return h('div', { className: 'mpv3-scroll' },
    h('div', { className: 'mpv3-scroll-inner is-static' },
      pageHead,
      bestArtist ? h('div', { className: 'mpv3-section' },
        h('div', { className: 'mpv3-section-head' }, h('strong', null, t('v2.artist')), h('span', null, '1')),
        artistRow,
      ) : null,
      albumRow ? h('div', { className: 'mpv3-section' },
        h('div', { className: 'mpv3-section-head' },
          h('strong', null, t('v2.albums')),
          h('span', null, String(Number(albumState.total) || albums.length)),
          canAlbums && !local ? h('span', { style: { marginLeft: 'auto' } },
            h(Button, { variant: 'ghost', size: 'sm', onClick: function () { openAllAlbums() } }, t('p3.viewAllAlbums')),
          ) : null,
        ),
        albumRow,
      ) : null,
      tracks.length > 0 ? h('div', { className: 'mpv3-section' },
        h('div', { className: 'mpv3-section-head' }, h('strong', null, t('v2.songs')), h('span', null, tracks.length)),
        h('div', { className: 'mpv3-plain-list' }, songRows),
      ) : null,
      !local && props.online.searchHasMore === true ? h('div', { className: 'mpv3-more' },
        h(Button, {
          variant: 'ghost',
          disabled: props.online.searchLoadingMore === true,
          onClick: function () { void searchOnline(query, (props.online.searchPage || 1) + 1, true) },
        }, props.online.searchLoadingMore === true ? t('p3.loadingMore') : t('p3.loadMore')),
      ) : null,
    ),
  )
}

/**
 * 搜索专辑网格：导航栈里的一层（从搜索结果「查看全部」推进来）。
 * 返回只走统一的一套（外壳左上角 → p3GoBack），不再有页内第二套返回按钮。
 */
function P3SearchAlbumsPage(props) {
  var provider = props.route.source
  var query = String(props.route.query || '').trim()
  var statePair = useState({ phase: 'loading', items: [], total: 0, page: 1, error: '', loadingMore: false })
  var state = statePair[0]
  var setState = statePair[1]
  var reloadPair = useState(0)
  var reload = reloadPair[0]
  var setReload = reloadPair[1]

  useEffect(function () {
    if (query === '') {
      setState({ phase: 'ready', items: [], total: 0, page: 1, error: '', loadingMore: false })
      return undefined
    }
    var cancelled = false
    setState({ phase: 'loading', items: [], total: 0, page: 1, error: '', loadingMore: false })
    getJson(API + 'online/search?provider=' + encodeURIComponent(provider) + '&kind=album&q=' + encodeURIComponent(query) + '&page=1')
      .then(function (body) {
        if (cancelled) return
        var items = Array.isArray(body.collections) ? body.collections : []
        setState({ phase: 'ready', items: items, total: Number(body.total) || items.length, page: 1, error: '', loadingMore: false })
      })
      .catch(function (error) {
        if (cancelled) return
        setState({ phase: 'error', items: [], total: 0, page: 1, error: errorText(error), loadingMore: false })
      })
    return function () { cancelled = true }
  }, [provider, query, reload])

  function loadMore() {
    if (state.loadingMore || state.phase !== 'ready') return
    if (state.items.length >= state.total) return
    var nextPage = (Number(state.page) || 1) + 1
    setState(function (current) { return Object.assign({}, current, { loadingMore: true }) })
    getJson(API + 'online/search?provider=' + encodeURIComponent(provider) + '&kind=album&q=' + encodeURIComponent(query) + '&page=' + nextPage)
      .then(function (body) {
        var incoming = Array.isArray(body.collections) ? body.collections : []
        setState(function (current) {
          var seen = {}
          var merged = current.items.slice()
          merged.forEach(function (item) { var key = String(item.id || ''); if (key !== '') seen[key] = true })
          incoming.forEach(function (item) {
            var key = String(item.id || '')
            if (key !== '' && seen[key] === true) return
            if (key !== '') seen[key] = true
            merged.push(item)
          })
          return {
            phase: 'ready',
            items: merged,
            total: Math.max(Number(body.total) || current.total, merged.length),
            page: nextPage,
            error: '',
            loadingMore: false,
          }
        })
      })
      .catch(function (error) {
        setState(function (current) { return Object.assign({}, current, { loadingMore: false }) })
        showToast(errorText(error))
      })
  }

  var head = h(P3PageHead, {
    title: t('p3.searchAlbumsTitle', { q: query }),
    count: (Number(state.total) || state.items.length) + ' ' + t('p3.unitAlbum'),
  })

  if (state.phase === 'loading') {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      head,
      h(P3Skeleton, { count: 10 }),
    ))
  }
  if (state.phase === 'error') {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      head,
      p3FailureEmpty({ source: provider, error: state.error, retry: function () { setReload(function (value) { return value + 1 }) } }),
    ))
  }
  if (state.items.length === 0) {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      head,
      h(P3Empty, { icon: 'disc', title: t('p3.searchNoResult'), hint: t('p3.searchNoResultHint') }),
    ))
  }
  return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
    head,
    h(P3Grid, {
      items: state.items.map(function (album) {
        return {
          key: String(album.id || album.name || ''),
          name: String(album.name || ''),
          subtitle: String(album.artist || album.creator || ''),
          coverSrc: p3OnlineCover(album, provider, 'album'),
          album: album,
        }
      }),
      onOpen: function (item) { p3PushCollection(p3OnlineAlbumDescriptor(provider, item.album)) },
    }),
    state.items.length < state.total ? h('div', { className: 'mpv3-more' },
      h(Button, { variant: 'ghost', disabled: state.loadingMore === true, onClick: loadMore },
        state.loadingMore === true ? t('p3.loadingMore') : t('p3.loadMore')),
    ) : null,
  ))
}
function P3PageSwitch(props) {
  var route = props.route
  if (route.page === 'songs') {
    if (route.source === 'local') return h(P3LocalSongsPage, props)
    return h(P3OnlineSongsPage, props)
  }
  if (route.page === 'favorites') return h(P3FavoritesPage, props)
  if (route.page === 'albums') return h(P3AlbumsPage, props)
  if (route.page === 'artists') return h(P3ArtistsPage, props)
  if (route.page === 'folders') return h(P3FoldersPage, props)
  if (route.page === 'playlists') return h(P3PlaylistsPage, props)
  if (route.page === 'stats') return h(P3StatsPage, props)
  if (route.page === 'recent') return h(P3RecentPage, props)
    if (route.page === 'discover') return h(P3DiscoverPage, props)
    if (route.page === 'explore') return h(P3ExplorePage, props)
    if (route.page === 'daily') return h(P3DailyPage, props)
    if (route.page === 'userAlbums') return h(P3UserAlbumsPage, props)
  if (route.page === 'cloud') return h(P3CloudPage, props)
  if (route.page === 'podcasts') return h(P3PodcastPage, props)
  if (route.page === 'album') return h(P3AlbumPage, props)
  if (route.page === 'artist') return h(P3ArtistPage, props)
  if (route.page === 'artistSongs') return h(P3OnlineArtistSongsPage, props)
  if (route.page === 'playlist') return h(P3PlaylistPage, props)
  if (route.page === 'search') return h(P3SearchPage, props)
  if (route.page === 'searchAlbums') return h(P3SearchAlbumsPage, props)
  return h(P3GridPage, { route: route, library: props.library, online: props.online, prefs: props.prefs }, h(P3Empty, { icon: 'search', title: t('p3.pageMissing') }))
}

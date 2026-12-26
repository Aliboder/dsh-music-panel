/**
 * 在线搜索页：分组、名称评分、最佳歌手与搜索专辑页。
 */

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

function P3LxSearchPage(props) {
  var kind = useStore(p3SearchKindStore)
  var platform = p3SourceInfo('lxmusic').platform
  if (!props.route.query || p3SearchKinds('lxmusic').indexOf('playlist') < 0) return h(P3SearchPage, props)
  var playlists = kind === 'playlist'
  return h(React.Fragment, null,
    h('div', { className: 'mpv3-viewbar' }, h(KitSegmentedTabs, {
      items: [{ value: 'song', label: t('v2.songs') }, { value: 'playlist', label: t('v2.playlists') }],
      label: t('p3.searchKinds'), size: 'sm', value: playlists ? 'playlist' : 'song', onChange: p3SetSearchKind,
    })),
    playlists ? h(P3SearchAlbumsPage, Object.assign({}, props, {
      playlists: true, key: platform + '|' + props.route.query,
    })) : h(P3SearchPage, props),
  )
}

function P3CollectionSearch(props) {
  var source = props.route.source
  var query = String(props.route.query || '').trim()
  var active = useStore(p3SearchKindStore)
  var supported = p3SearchKinds(source)
  var ownLists = source === 'local' || source === 'navidrome' || source === 'fnmusic'
  var kinds = ['song', 'album', 'playlist'].filter(function (kind) {
    return supported.includes(kind) || (ownLists && kind === 'playlist')
  })
  var kind = kinds.includes(active) ? active : 'song'
  useEffect(function () {
    if (query && kind === 'playlist' && ownLists && source !== 'local' &&
        props.online.playlistsProvider !== source) void loadMyPlaylists(source)
  }, [source, kind, query])
  if (!query || kinds.length < 2) return h(P3SearchPage, props)
  var labels = { song: 'v2.songs', album: 'v2.albums', playlist: 'v2.playlists' }
  var results
  if (kind === 'song') results = h(P3SearchPage, props)
  else if (kind === 'album' && source === 'local') results = h(P3AlbumsPage, props)
  else if (kind === 'playlist' && ownLists) {
    var online = props.online.playlistsProvider === source ? props.online : Object.assign({}, props.online, { playlists: [] })
    results = h(P3PlaylistsPage, Object.assign({}, props, { online: online, filterName: query }))
  } else results = h(P3SearchAlbumsPage, Object.assign({}, props, { playlists: kind === 'playlist', key: kind + '|' + query }))
  return h(React.Fragment, null,
    h('div', { className: 'mpv3-viewbar' }, h(KitSegmentedTabs, {
      items: kinds.map(function (key) { return { value: key, label: t(labels[key]) } }),
      label: t('p3.searchKinds'), size: 'sm', value: kind, onChange: p3SetSearchKind,
    })), results)
}

function p3SearchSources(active, providers, hasLocal) {
  var declarations = Object.keys(providers).filter(function (id) {
    var info = providers[id]
    return id !== 'local' && info && info.capabilities && info.capabilities.search &&
      (!Array.isArray(info.searchKinds) || info.searchKinds.indexOf('song') >= 0)
  }).map(function (id) {
    return { sourceId: id, checksAvailability: true,
      access: providers[id].requiresAccount === false ? 'anonymous' : 'account' }
  })
  var ready = mpLibraryTools().resolveParticipants(declarations, function (item) {
    var info = providers[item.sourceId]
    return { enabled: info.enabled !== false && !info.matchingOnly && info.hydration !== 'loading',
      matchingOnly: !!info.matchingOnly, signedIn: info.loggedIn === true,
      availability: { configured: info.configured !== false && (!info.availability || info.availability.configured !== false) } }
  }, 'search').ready
  if (hasLocal || active === 'local') ready.unshift('local')
  if (ready.indexOf(active) < 0) ready.unshift(active)
  return ready
}

function P3SearchSourceTabs(props) {
  var ids = p3SearchSources(props.source, props.providers, props.hasLocal)
  if (ids.length < 2) return null
  return h('div', { className: 'mpv3-viewbar', style: { overflowX: 'auto', flexShrink: 0 } },
    h(KitSegmentedTabs, { label: t('online.searchSource'), size: 'sm', value: props.source,
      items: ids.map(function (id) { return { value: id, label: p3SourceLabel(id) } }),
      onChange: props.onChange }))
}

function P3SearchPage(props) {
  var route = props.route
  var query = String(route.query || '').trim()
  var source = route.source
  var local = source === 'local'
  var lxPlatform = source === 'lxmusic' ? p3SourceInfo(source).platform : ''
  var canAlbums = local || p3SearchKinds(source).indexOf('album') >= 0
  var [preview, setPreview] = useState({ query: query, count: 12 })
  var albumLimit = preview.query === query ? preview.count : 12
  var [albumState, setAlbumState] = useState({ phase: canAlbums ? 'idle' : 'disabled', items: [], total: 0, page: 1 })

  useEffect(function () {
    if (local) return undefined
    if (query === '') {
      onlineStore.set({ phase: 'idle', results: [], searchTotal: 0 })
      return undefined
    }
    var timer = setTimeout(function () { void searchOnline(query) }, 250)
    return function () { clearTimeout(timer) }
  }, [query, source, local, lxPlatform])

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
  }, [canAlbums, local, query, source, lxPlatform])

  var matches = useMemo(function () {
    return local && query ? filterTracks(p3LocalTracks(props.library), query) : []
  }, [local, query, props.library.tracks])
  var sorted = useMemo(function () { return p3SortLocal(matches, props.prefs) },
    [matches, props.prefs.sortBy, props.prefs.sortDir])
  var tracks = local ? sorted : p3OnlineSearchResults()
  var onlineGroups = local ? null : p3OnlineSearchGroups(tracks, source)
  var artistList = local ? (query ? p3LocalArtists(props.library, props.prefs, query, matches) : []) : (onlineGroups ? onlineGroups.artists : [])
  var bestArtist = source === 'lxmusic' ? null : p3BestSearchArtist(artistList, query)
  var albums = local ? (query ? p3LocalAlbums(props.library, props.prefs, query, matches) : []) : albumState.items
  var songTotal = local ? tracks.length : (props.online.searchTotal || tracks.length)
  var resultCount = songTotal + albums.length + (bestArtist ? 1 : 0)
  var artistCover = bestArtist
    ? (local ? (bestArtist.coverTrack ? trackCoverSrc(bestArtist.coverTrack, 320) : '') : p3OnlineCover(bestArtist, source, 'artist'))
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
      coverSrc: local ? p3CollectionImage('album', album.key, trackCoverSrc(album.coverTrack, 320)) : p3OnlineCover(album, source, 'album'),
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


  var albumRow = canAlbums && albums.length > 0 ? h('div', {
    className: 'mpv3-hrow', key: query,
    onScroll: function (event) {
      var row = event.currentTarget
      if (local && albumLimit < albums.length && row.scrollLeft + row.clientWidth >= row.scrollWidth - 360) {
        setPreview({ query: query, count: albumLimit + 12 })
      }
    },
  },
    (local ? albums.slice(0, albumLimit) : albums).map(function (album) {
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
    local && albumLimit < albums.length ? h(Button, {
      variant: 'ghost', onClick: function () { setPreview({ query: query, count: albumLimit + 12 }) },
    }, t('p3.loadMore')) : null,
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

  var header = h('div', null,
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
      ) : null,
  )
  if (!tracks.length) return h('div', { className: 'mpv3-scroll' },
    h('div', { className: 'mpv3-scroll-inner is-static' }, header))
  return h(P3List, {
    key: source + '|' + lxPlatform + '|' + query,
    header: header, items: tracks, currentPath: props.currentPath, playing: props.playing,
    favoriteSet: props.favoriteSet,
    hasMore: !local && props.online.searchHasMore === true,
    loadingMore: !local && props.online.searchLoadingMore === true,
    onLoadMore: function () { void searchOnline(query, (props.online.searchPage || 1) + 1, true) },
  })
}

/**
 * 专辑搜索的「查看全部」和洛雪歌单搜索共用分页网格。
 * 返回只走统一的一套（外壳左上角 → p3GoBack），不再有页内第二套返回按钮。
 */
function P3SearchAlbumsPage(props) {
  var provider = props.route.source
  var playlists = props.playlists === true
  var kind = playlists ? 'playlist' : 'album'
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
    getJson(API + 'online/search?provider=' + encodeURIComponent(provider) + '&kind=' + kind + '&q=' + encodeURIComponent(query) + '&page=1')
      .then(function (body) {
        if (cancelled) return
        var items = Array.isArray(body.collections) ? body.collections : []
        setState({ phase: 'ready', items: items, total: Number(body.total) || items.length, hasMore: body.hasMore, page: 1, error: '', loadingMore: false })
      })
      .catch(function (error) {
        if (cancelled) return
        setState({ phase: 'error', items: [], total: 0, page: 1, error: errorText(error), loadingMore: false })
      })
    return function () { cancelled = true }
  }, [provider, query, kind, reload])

  // 洛雪只有 hasMore，没有全量条数。不能用当前页的条数判断是否还可翻页。
  var hasMore = provider === 'lxmusic' ? state.hasMore === true : state.items.length < state.total
  function loadMore() {
    if (state.loadingMore || state.phase !== 'ready' || !hasMore) return
    var nextPage = (Number(state.page) || 1) + 1
    setState(function (current) { return Object.assign({}, current, { loadingMore: true }) })
    getJson(API + 'online/search?provider=' + encodeURIComponent(provider) + '&kind=' + kind + '&q=' + encodeURIComponent(query) + '&page=' + nextPage)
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
            hasMore: body.hasMore === true && merged.length > current.items.length,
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
    title: playlists ? t('p3.searchTitle', { q: query }) : t('p3.searchAlbumsTitle', { q: query }),
    count: (Number(state.total) || state.items.length) + ' ' + (playlists ? t('p3.unitPlaylist') : t('p3.unitAlbum')),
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
          coverSrc: p3OnlineCover(album, provider, kind),
          album: album,
        }
      }),
      onOpen: function (item) {
        if (playlists) p3OpenPlaylist(item.album, provider)
        else p3PushCollection(p3OnlineAlbumDescriptor(provider, item.album))
      },
    }),
    hasMore ? h('div', { className: 'mpv3-more' },
      h(Button, { variant: 'ghost', disabled: state.loadingMore === true, onClick: loadMore },
        state.loadingMore === true ? t('p3.loadingMore') : t('p3.loadMore')),
    ) : null,
  ))
}

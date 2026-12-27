/**
 * 在线搜索页：分组、名称评分、最佳歌手与搜索专辑页。
 */

function p3OnlineSearchArtists(tracks) {
  // 合作歌曲中的每位歌手都可命中；只显示匹配的歌手，不用第一位代替。
  var artists = new Map()
  tracks.forEach(function (track) {
    var names = trackArtistNames(track)
    var detail = (Array.isArray(track.artistsDetail) ? track.artistsDetail : []).filter(function (artist) { return artist && artist.name })
    if (detail.length > 1) names = detail.map(function (artist) { return artist.name })
    new Set(names.length ? names : [track.artist]).forEach(function (name) {
      if (!name) return
      var item = detail.find(function (artist) { return artist.name === name })
      if (!artists.has(name)) artists.set(name, {
        name: name, artistId: '', coverUrl: track.coverUrl || '', coverArtId: track.coverArtId || '', tracks: [],
      })
      var entry = artists.get(name)
      if (!entry.artistId && item && item.ref !== false && item.id) entry.artistId = String(item.id)
      entry.tracks.push(track)
    })
  })
  return Array.from(artists.values())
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
  if (kind !== 'playlist' || !props.route.query || !p3SearchOptions('lxmusic').includes('playlist')) return h(P3SearchPage, props)
  return h(P3SearchAlbumsPage, Object.assign({}, props, { playlists: true, key: platform + '|' + props.route.query }))
}

function P3CollectionSearch(props) {
  var source = props.route.source
  var query = String(props.route.query || '').trim()
  var active = useStore(p3SearchKindStore)
  var ownLists = source === 'local' || source === 'navidrome' || source === 'fnmusic'
  var kinds = p3SearchOptions(source)
  var kind = kinds.includes(active) ? active : 'song'
  useEffect(function () {
    if (query && kind === 'playlist' && ownLists && source !== 'local' &&
        props.online.playlistsProvider !== source) void loadMyPlaylists(source)
  }, [source, kind, query])
  if (!query || kinds.length < 2) return h(P3SearchPage, props)
  if (kind === 'song') return h(P3SearchPage, props)
  if (kind === 'album' && source === 'local') return h(P3AlbumsPage, props)
  if (kind === 'playlist' && ownLists) return h(P3PlaylistsPage, Object.assign({}, props, { filterName: query }))
  return h(P3SearchAlbumsPage, Object.assign({}, props, { playlists: kind === 'playlist', key: kind + '|' + query }))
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
  var active = useStore(p3SearchKindStore)
  var kinds = p3SearchOptions(props.source)
  var labels = { song: 'v2.songs', album: 'v2.albums', playlist: 'v2.playlists' }
  if (ids.length < 2 && kinds.length < 2) return null
  return h('div', { className: 'mpv3-viewbar mpv3-search-filters' },
    ids.length > 1 ? h(P3TabStrip, { className: 'mpv3-sources', label: t('online.searchSource'), size: 'sm', value: props.source,
      items: ids.map(function (id) { return { value: id, label: p3SourceLabel(id) } }),
      onChange: props.onChange }) : null,
    kinds.length > 1 ? h(P3TabStrip, {
      className: 'mpv3-kinds', label: t('p3.searchKinds'), size: 'sm',
      items: kinds.map(function (key) { return { value: key, label: t(labels[key]) } }),
      value: kinds.includes(active) ? active : 'song', onChange: p3SetSearchKind,
    }) : null)
}

function P3SearchMatch(props) {
  return h(Button, { variant: 'ghost', className: cx('mpv3-match', props.className),
    tabIndex: props.tabIndex, title: [props.name, props.subtitle].filter(Boolean).join(' · '), onClick: props.onClick },
    h('span', { className: 'mpv3-match-line', 'data-mp-album': props.albumKey },
      h('span', { className: cx('mpv3-match-art', props.round && 'is-round') },
        h(P3Artwork, { src: props.cover, initial: props.round ? p3Initial(props.name) : undefined, size: 20 })),
      h('span', { className: 'mpv3-match-text' },
        h('span', { className: 'mpv3-match-name' }, props.name),
        props.subtitle ? h('span', { className: 'mpv3-match-desc' }, props.subtitle) : null),
      icon('right', 14)))
}

function p3SearchGridHead(query, count, unit) {
  return h(P3PageHead, { title: t('p3.searchTitle', { q: query }), count: p3CountText(count, unit) })
}

function p3SearchNoMatch(glyph) {
  return h(P3Empty, { icon: glyph, title: t('p3.searchNoResult'), hint: t('p3.searchNoResultHint') })
}

// Folia ExploreSections.Shelf 的两端检测与滚动。DSH 在同一行中分页追加本地专辑，
// 用一整页卡片作步长，滚动时只更新这个分区，避免重建歌曲列表。
function P3SearchAlbums(props) {
  var row = useRef(null)
  var saved = props.restore?.shelf
  var [limit, setLimit] = useState(Math.max(12, saved?.count || 0))
  var [index, setIndex] = useState(0)
  var [hidden, setHidden] = useState({ before: false, after: false })
  var albums = props.albums
  var measure = useCallback(function () {
    var element = row.current
    var before = Boolean(element) && element.scrollLeft > 1
    var after = Boolean(element) && element.scrollLeft + element.clientWidth < element.scrollWidth - 1
    setHidden(function (current) {
      return current.before === before && current.after === after ? current : { before: before, after: after }
    })
  }, [])
  // 沿用 Folia ExploreParts.useRow 在布局阶段复位的时机。按专辑标识找回原卡片，
  // 窗口变窄时把偏移限制在能看清整张卡片的范围内，避免平滑滚动从头扫过。
  var restored = useRef(false)
  useLayoutEffect(function () {
    var element = row.current
    if (!element || !saved || restored.current) return
    restored.current = true
    var match = saved.key && Array.from(element.querySelectorAll('[data-mp-album]')).find(function (node) {
      return node.dataset.mpAlbum === saved.key
    })
    var card = match ? match.closest('.mpv3-hcard') : null
    var left = saved.left
    if (card) {
      var offset = Math.max(0, Math.min(saved.offset, element.clientWidth - card.offsetWidth))
      left = element.scrollLeft + card.getBoundingClientRect().left - element.getBoundingClientRect().left - offset
      setIndex(Array.prototype.indexOf.call(element.children, card))
    }
    element.scrollTo({ left: left, behavior: 'instant' })
    if (props.restore.focus && p3CanRestoreFocus()) {
      if (saved.all) element.parentNode.querySelector('.mpv3-album-all')?.focus({ preventScroll: true })
      else if (saved.focused && card) card.focus({ preventScroll: true })
    }
  }, [saved, props.restore])
  useLayoutEffect(function () {
    measure()
    if (!row.current || typeof ResizeObserver === 'undefined') return
    var observer = new ResizeObserver(measure)
    observer.observe(row.current)
    return function () { observer.disconnect() }
  }, [measure, limit, albums.length])
  function scrollRow(direction) {
    var element = row.current
    if (!element) return
    var gap = parseFloat(getComputedStyle(element).columnGap) || 0
    element.scrollBy({ left: direction * (element.clientWidth + gap) })
  }
  function onScroll(event) {
    var el = event.currentTarget
    measure()
    if (!el.contains(document.activeElement)) {
      var width = (el.firstElementChild?.offsetWidth || 0) + (parseFloat(getComputedStyle(el).columnGap) || 0)
      if (width > 0) setIndex(Math.min(limit - 1, Math.round(el.scrollLeft / width)))
    }
    if (limit < albums.length && el.scrollLeft + el.clientWidth >= el.scrollWidth - 360) setLimit(limit + 12)
  }
  function moveFocus(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'Home') return
    var active = event.target.closest('.mpv3-hcard')
    if (!active) return
    var next = event.key === 'Home' ? row.current.firstElementChild
      : event.key === 'ArrowRight' ? active.nextElementSibling : active.previousElementSibling
    if (!next) return
    event.preventDefault()
    next.focus({ preventScroll: true })
    var el = row.current
    var item = next.getBoundingClientRect()
    var bounds = el.getBoundingClientRect()
    var delta = item.left < bounds.left ? item.left - bounds.left : Math.max(0, item.right - bounds.right)
    if (delta) el.scrollBy({ left: delta, behavior: 'instant' })
  }
  return h('div', { className: 'mpv3-search-albums' },
    h('div', { className: 'mpv3-section-head' },
      h('strong', null, t('v2.albums')), h('span', { className: 'mpv3-album-count' }, props.count),
      props.count > 1 || props.hasMore ? h(Button, {
        variant: 'ghost', className: 'mpv3-album-all', onClick: props.onOpenAll,
      }, t('p3.viewAllAlbums')) : null,
      hidden.before || hidden.after ? h('div', { className: 'mpv3-album-controls' },
        h(IconButton, { icon: 'chevronLeft', title: t('p3.scrollLeft'), disabled: !hidden.before, onClick: function () { scrollRow(-1) } }),
        h(IconButton, { icon: 'chevronRight', title: t('p3.scrollRight'), disabled: !hidden.after, onClick: function () { scrollRow(1) } })) : null),
    h('div', { className: 'mpv3-hrow', ref: row, onScroll: onScroll, onKeyDown: moveFocus,
      onFocus: function (event) {
        if (event.target.matches('.mpv3-hcard')) setIndex(Array.prototype.indexOf.call(event.currentTarget.children, event.target))
      } },
      albums.slice(0, limit).map(function (album, slot) {
        var face = props.face(album)
        return h(P3SearchMatch, {
          key: face.key, albumKey: face.key, tabIndex: Math.min(index, albums.length - 1) === slot ? 0 : -1,
          className: 'mpv3-hcard', name: face.name, cover: face.coverSrc, subtitle: face.subtitle,
          onClick: function () { props.onOpen(album) },
        })
      }),
      limit < albums.length ? h(Button, {
        variant: 'ghost', onClick: function () { setLimit(limit + 12) },
      }, t('p3.loadMore')) : null))
}

function P3SearchPage(props) {
  var route = props.route
  var query = String(route.query || '').trim()
  var source = route.source
  var local = source === 'local'
  var lxPlatform = source === 'lxmusic' ? p3SourceInfo(source).platform : ''
  var canAlbums = local || p3SearchKinds(source).indexOf('album') >= 0
  var [albumReload, setAlbumReload] = useState(0)
  var [albumResult, setAlbumResult] = useState(null)
  var account = local ? '' : onlineLikeUser(props.online.providers?.[source])
  var albumKey = JSON.stringify([source, lxPlatform, account, query, albumReload])
  var albumState = !local && canAlbums && albumResult?.key === albumKey
    ? albumResult : { phase: 'idle', items: [], total: 0 }
  function retryAlbums() { setAlbumReload(function (n) { return n + 1 }) }

  useEffect(function () {
    // 顶栏已在回车时提交。切换来源时等外壳同步 provider，避免向上一平台提交关键词。
    if (!local && query && props.online.provider === source) void searchOnline(query)
  }, [query, source, local, lxPlatform, account, props.online.provider])

  useEffect(function () {
    if (!canAlbums || local || !query) return undefined
    var cancelled = false
    getJson(API + 'online/search?provider=' + encodeURIComponent(source) + '&kind=album&q=' + encodeURIComponent(query) + '&page=1')
      .then(function (body) {
        if (cancelled) return
        var items = Array.isArray(body.collections) ? body.collections : []
        setAlbumResult({ key: albumKey, phase: 'ready', items: items, total: Number(body.total) || items.length, hasMore: body.hasMore === true })
      })
      .catch(function () {
        if (cancelled) return
        setAlbumResult({ key: albumKey, phase: 'error', items: [], total: 0 })
      })
    return function () { cancelled = true }
  }, [canAlbums, local, query, source, albumKey])

  var matches = useMemo(function () {
    return local && query ? filterTracks(p3LocalTracks(props.library), query) : []
  }, [local, query, props.library.tracks])
  var sorted = useMemo(function () { return p3SortLocal(matches, props.prefs) },
    [matches, props.prefs.sortBy, props.prefs.sortDir])
  var current = local || p3SearchMatches(route, props.online)
  var tracks = useMemo(function () {
    return local ? sorted : current ? p3OnlineTrackList(props.online.results || []) : []
  }, [local, sorted, current, source, account, props.online.results])
  var bestArtist = useMemo(function () {
    if (!query || source === 'lxmusic') return null
    var artists = local ? p3LocalArtists(props.library, props.prefs, query, matches) : p3OnlineSearchArtists(tracks)
    return p3BestSearchArtist(artists, query)
  }, [query, source, local, matches, tracks])
  var albums = local ? (query ? p3LocalAlbums(props.library, props.prefs, query, matches) : []) : albumState.items
  var songTotal = local || !current ? tracks.length : (props.online.searchTotal || tracks.length)
  var resultCount = songTotal + (Number(albumState.total) || albums.length) + (bestArtist ? 1 : 0)
  var artistCover = bestArtist
    ? (local ? (bestArtist.coverTrack ? trackCoverSrc(bestArtist.coverTrack, 320) : '') : p3OnlineCover(bestArtist, source, 'artist'))
    : ''
  var artistCount = bestArtist && Array.isArray(bestArtist.tracks) ? bestArtist.tracks.length : 0

  var waiting = !local && (!current || props.online.phase === 'searching' || props.online.phase === 'idle' ||
    (props.online.phase === 'ready' && !tracks.length && canAlbums && (albumState.phase === 'loading' || albumState.phase === 'idle')))
  var pageHead = h(P3PageHead, {
    title: query ? t('p3.searchTitle', { q: query }) : t('page.search'),
    count: query && !waiting ? p3CountText(resultCount, 'p3.unitResult') : '',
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

  if (waiting) {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      pageHead,
      h(P3Skeleton, { count: 8 }),
    ))
  }
  if (!local && props.online.phase === 'error') {
    return h(P3GridPage, { route: route, library: props.library, online: props.online, prefs: props.prefs },
      p3FailureEmpty({ source: source, error: props.online.error, retry: function () { void searchOnline(query) } }))
  }
  if (!tracks.length && albumState.phase === 'error') {
    return h(P3GridPage, { route: route, library: props.library, online: props.online, prefs: props.prefs },
      h(P3Empty, { icon: 'warning', title: t('p3.albumsFailed'), hint: t('p3.failureHint'),
        actions: h(Button, { icon: 'refresh', onClick: retryAlbums }, t('p3.retry')) }))
  }
  if (resultCount === 0) {
    return h(P3GridPage, { route: route, library: props.library, online: props.online, prefs: props.prefs },
      h(P3Empty, { icon: 'search', title: t('p3.searchNoResult'), hint: t('p3.searchNoResultHint'), actions: backAction }))
  }

  var artistRow = bestArtist ? h('div', { className: 'mpv3-search-artist', 'data-mp-entry': 'artist:' + (bestArtist.id || bestArtist.name) },
    h('div', { className: 'mpv3-section-head' }, h('strong', null, t('v2.artist'))),
    h(P3SearchMatch, {
      name: bestArtist.name, round: true, cover: artistCover,
      subtitle: p3CountText(artistCount),
      onClick: function () {
        if (local) p3PushCollection(p3LocalArtistDescriptor(bestArtist))
        else if (!bestArtist.artistId && bestArtist.tracks?.length) {
          p3OpenArtist(bestArtist.tracks[0], bestArtist.name)
        } else p3PushCollection(p3OnlineArtistDescriptor(source, bestArtist))
      },
    }),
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
    p3PushCollection({
      type: 'searchAlbums',
      source: local ? 'local' : 'online',
      provider: source,
      id: 'searchAlbums:' + query,
      param: 'searchAlbums:' + query,
      query: query,
      name: query,
    })
  }


  var albumCount = Number(albumState.total) || albums.length
  var albumRow = canAlbums && albums.length ? h(P3SearchAlbums, {
    key: albumKey, restore: route.restore, albums: albums, count: albumCount, hasMore: albumState.hasMore,
    face: albumFace, onOpen: openAlbum, onOpenAll: openAllAlbums,
  }) : null

  var header = h('div', { className: 'mpv3-search-summary' },
    pageHead,
    artistRow || albumRow ? h('div', { className: 'mpv3-matches' }, artistRow, albumRow) : null,
    albumState.phase === 'error' ? h('div', { className: 'mpv3-album-failed', role: 'status' },
      t('p3.albumsFailed'), h(Button, { variant: 'ghost', icon: 'refresh', onClick: retryAlbums }, t('p3.retry'))) : null,
    tracks.length ? h('div', { className: 'mpv3-section-head mpv3-song-head' },
      h('strong', null, t('v2.songs')), h('span', null, songTotal),
      tracks.length > 1 && (local || !props.online.searchHasMore)
        ? h(Button, { variant: 'ghost', icon: 'play', onClick: function () { p3PlayAll(tracks) } }, t('page.playAll')) : null,
    ) : null,
  )
  if (!tracks.length) return h('div', { className: 'mpv3-scroll' },
    h('div', { className: 'mpv3-scroll-inner is-static' }, header))
  return h(P3List, {
    key: source + '|' + lxPlatform + '|' + query,
    header: header, items: tracks, currentPath: props.currentPath, playing: props.playing,
    favoriteSet: props.favoriteSet, selectedSet: props.selectedSet,
    hasMore: !local && props.online.searchHasMore === true,
    loadingMore: !local && props.online.searchLoadingMore === true,
    loadMoreError: !local && props.online.error,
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

  // Host 统一处理只有总数或只有 hasMore 的音源。
  var hasMore = state.hasMore === true && state.items.length > 0
  function loadMore() {
    if (state.loadingMore || state.phase !== 'ready' || !hasMore) return
    var nextPage = (Number(state.page) || 1) + 1
    setState(function (current) { return Object.assign({}, current, { loadingMore: true, error: '' }) })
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
            hasMore: body.hasMore === true && merged.length > current.items.length && (Number(body.page) || nextPage) > current.page,
            total: Math.max(Number(body.total) || current.total, merged.length),
            page: Number(body.page) || nextPage,
            error: '',
            loadingMore: false,
          }
        })
      })
      .catch(function (error) {
        setState(function (current) { return Object.assign({}, current, { loadingMore: false, error: errorText(error) }) })
      })
  }

  var head = h(P3PageHead, {
    title: playlists ? t('p3.searchTitle', { q: query }) : t('p3.searchAlbumsTitle', { q: query }),
    count: state.phase !== 'ready' ? '' : p3CountText(Number(state.total) || state.items.length, playlists ? 'p3.unitPlaylist' : 'p3.unitAlbum'),
  })

  if (state.phase === 'loading') {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      head,
      h(P3Skeleton, { grid: true, count: 10 }),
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
      h(Button, { variant: 'ghost', disabled: state.loadingMore === true, title: state.error, onClick: loadMore },
        state.loadingMore === true ? t('p3.loadingMore') : state.error ? t('p3.retry') : t('p3.loadMore')),
    ) : null,
  ))
}

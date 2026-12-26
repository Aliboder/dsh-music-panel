/**
 * 本地集合页：列表/网格基座、歌单/专辑/歌手详情。
 */

function P3LocalList(props) {
  var selection = useStore(selectionStore)
  var selectedSet = useMemo(function () {
    var set = {}
    ;(selection.paths || []).forEach(function (path) { set[path] = true })
    return set
  }, [selection.paths])
  return h(P3List, {
    items: props.items,
    header: h(P3PageHeadFor, { actions: props.actions, route: props.route, library: props.library, online: props.online, prefs: props.prefs }),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: selectedSet,
    resetKey: [props.route.source, props.route.page, props.route.param, props.route.query, props.prefs.sortBy, props.prefs.sortDir].join('|'),
    empty: props.empty || h(P3Empty, { icon: 'music', title: t('page.noResults') }),
  })
}

function P3GridPage(props) {
  return h('div', { className: cx('mpv3-scroll', props.className) },
    h('div', { className: 'mpv3-scroll-inner is-static' },
      h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs, actions: props.actions }),
      props.children,
    ),
  )
}

function P3LocalSongsPage(props) {
  var [organize, setOrganize] = useState(false)
  var items = p3CurrentTracks(props.route, props.library, props.online, props.prefs)
  if (organize) return h(P3LibraryOrganizer, { library: props.library, items: items, close: function () { setOrganize(false) } })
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
  return h(P3LocalList, Object.assign({}, props, { items: items,
    actions: h(Button, { variant: 'ghost', onClick: function () { setOrganize(true) } }, t('library.organize')),
  }))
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
        coverSrc: cover ? trackCoverSrc(cover, 320) : '',
        meta: h('span', null, items.length + ' ' + t('p3.unitSong')),
        actions: h('div', { className: 'mpv3-hero-actions' },
          h(Button, { variant: 'primary', icon: 'play', onClick: function () { p3PlayAll(items) } }, t('page.playAll')),
          h(Button, { variant: 'ghost', icon: 'shuffle', onClick: function () { p3ShuffleAll(items) } }, t('p3.shuffle')),
          h(Button, { variant: 'ghost', onClick: function () { mpExportPortable(playlist.name, items, playlist.trackPaths.length) } }, t('transfer.export')),
          h(Button, { variant: 'ghost', onClick: function () { p3ExportPlaylist(playlist, items) } }, t('library.export')),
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
      coverSrc: album.coverTrack ? trackCoverSrc(album.coverTrack, 320) : '',
      meta: h('div', { className: 'mpv3-hero-meta-line' },
        album.artist === t('library.compilation') ? h('span', null, album.artist) : h('button', { type: 'button', className: 'mpv3-text-link', onClick: function () {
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
  var previewLimit = 10
  var hot = items.slice(0, previewLimit)
  var albums = p3LocalAlbums(props.library, props.prefs).filter(function (item) {
    return item.tracks.some(function (track) {
      var names = trackArtistNames(track)
      return names.length ? names.includes(artist.name) : artist.name === t('page.unknownArtist')
    })
  })
  return h('div', { className: 'mpv3-scroll' },
    h('div', { className: 'mpv3-scroll-inner is-static' },
      h(P3Hero, {
        eyebrow: t('v2.artist'),
        title: artist.name,
        coverSrc: artist.coverTrack ? trackCoverSrc(artist.coverTrack, 320) : '',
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
          h('button', { type: 'button', className: 'mpv3-text-link', onClick: function () { p3SelectBrowseTab('songs', { filter: { kind: 'artist', value: artist.name } }) } }, t('p3.allSongs')),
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
              coverSrc: item.coverTrack ? trackCoverSrc(item.coverTrack, 320) : '',
            }
          }),
          onOpen: function (item) { p3PushCollection(p3LocalAlbumDescriptor(item)) },
        }),
      ) : null,
    ),
  )
}

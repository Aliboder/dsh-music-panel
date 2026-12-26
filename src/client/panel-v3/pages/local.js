/**
 * 本地集合页：列表/网格基座、歌单/专辑/歌手详情。
 */

function P3LocalList(props) {
  return h(P3List, {
    items: props.items,
    header: h(P3PageHeadFor, { actions: props.actions, route: props.route, library: props.library, online: props.online, prefs: props.prefs }),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: props.selectedSet,
    resetKey: [props.route.source, props.route.page, props.route.param, props.route.query, props.prefs.sortBy, props.prefs.sortDir].join('|'),
    empty: props.empty || h(P3Empty, { icon: 'music', title: t('page.noResults') }),
  })
}

function P3GridPage(props) {
  return h('div', { className: cx('mpv3-scroll', props.className), ref: props.scrollRef },
    h('div', { className: 'mpv3-scroll-inner is-static' },
      props.header || h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs, actions: props.actions }),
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
  function update(value) {
    if (value.trim() !== props.value.trim() && (selectionStore.get().paths.length || isRangePicking())) clearSelection()
    props.onChange(value)
  }
  return h('div', { className: 'mpv3-list-search' },
    h(KitInput, {
      value: props.value, icon: 'search', placeholder: t('p3.playlistSearchPlaceholder'),
      inputProps: { autoComplete: 'off', role: 'searchbox' }, onChange: update,
      onKeyDown: function (event) {
        if (event.key !== 'Escape' || !props.value || event.isComposing || event.nativeEvent?.isComposing || event.keyCode === 229) return
        event.preventDefault()
        event.stopPropagation()
        update('')
      },
    }),
    props.loading ? h('span', { role: 'status', title: t('p3.playlistSearchLoading'), 'aria-label': t('p3.playlistSearchLoading') }, h(Spinner)) :
      props.value.trim() ? h('span', { className: 'mpv3-list-search-count', role: 'status' }, props.matched + ' / ' + props.total) : null,
    props.value ? h(IconButton, { icon: 'x', title: t('p3.clearSearch'), onClick: function (event) {
      event.currentTarget.closest('.mpv3-list-search').querySelector('input').focus({ preventScroll: true })
      update('')
    } }) : null)
}
function P3PlaylistEditor(props) {
  var playlist = props.playlist
  var items = props.items
  var [path, setPath] = useState((items.find(function (row) { return row.unavailableReason === 'local-missing' }) || items[0]).path)
  var [query, setQuery] = useState('')
  var [candidate, setCandidate] = useState('')
  var [position, setPosition] = useState('')
  var [busy, setBusy] = useState(false)
  var active = items.find(function (item) { return item.path === path })
  var missing = active && ['local-missing','local-offline'].includes(active.unavailableReason)
  var binding = active?.unavailableReason === 'account' && !active.libraryScope && onlineStore.get().providers[active.onlineProvider]
  var [pick, setPick] = useState('')
  var available = useMemo(function () {
    if (!missing) return []
    var known = new Set(playlist.trackPaths)
    return props.tracks.filter(function (track) { return !track.unavailable && !known.has(track.path) })
  }, [missing, props.tracks, playlist])
  var suggested = useMemo(function () {
    if (!missing) return ''
    var hint = mpLocalMatchHint(active)
    var tools = mpLibraryTools()
    var match = tools.matchFoliaLocalSong({ path: hint.filePath, fileName: hint.fileName },
      tools.buildFoliaLocalMatchIndex(available.map(mpLocalMatchHint)))
    return match ? match.id : ''
  }, [path, available])
  var options = query ? filterTracks(available, query).slice(0, 50) : available.filter(function (row) { return row.path === suggested })
  var target = candidate || (!query && suggested)
  var at = Number(position) - 1
  var moving = Number.isInteger(at) && at >= 0 && at < items.length && playlist.trackPaths[at] !== path
  function choose(next) {
    setPath(next)
    setCandidate('')
    setQuery('')
    setPosition('')
  }
  async function save() {
    if (busy || !active) return
    var paths = playlist.trackPaths.slice()
    var patch = { expectedUpdatedAt: playlist.updatedAt }
    if (missing && target) {
      paths[paths.indexOf(path)] = target
      patch.replacePaths = paths
      patch.relink = { from: path, to: target }
    } else if (moving) {
      paths.splice(paths.indexOf(path), 1)
      paths.splice(at, 0, path)
      patch.orderedPaths = paths
      patch.expectedPaths = playlist.trackPaths
    } else return
    setBusy(true)
    if (await patchPlaylist(playlist.id, patch)) props.onClose()
    setBusy(false)
  }
  return h(KitModal, { title: t('library.editList'), onClose: props.onClose,
    footer: h(Button, { variant: 'primary', disabled: busy || !active || !(moving || (missing && target)), onClick: save }, t('page.save')) },
    h(KitInput, { label: t('p3.playlistSearchPlaceholder'), value: pick, onChange: setPick }),
    h(KitSelect, { label: t('v2.songs'), value: path, onChange: choose,
      options: items.map(function (row,i) { return { value: row.path, label: (i+1) + ' · ' + row.title + ' · ' + (row.artist || '') } })
        .filter(function (opt) { return opt.value === path || opt.label.toLowerCase().includes(pick.toLowerCase()) }) }),
    active ? h('p', { className: 'mp-kit-text' }, active.path) : null,
    binding?.loggedIn && binding.libraryScope ? h(Button, { disabled: busy, onClick: function () {
      pushLayer('confirm', { title: t('library.bind'), text: t('library.confirmBind', { name: active.title, server: binding.server || binding.nickname || active.onlineProvider }),
        onConfirm: async function () {
          if (onlineStore.get().providers[active.onlineProvider]?.libraryScope !== binding.libraryScope) return showToast(t('batch.accountChanged'))
          var refs = playlist.onlineEntries.map(function (row) {
            return 'online:' + row.provider + ':' + row.id === path ? Object.assign({}, row, { libraryScope: binding.libraryScope }) : row
          })
          if (await patchPlaylist(playlist.id, { onlineEntries: refs, expectedUpdatedAt: playlist.updatedAt })) props.onClose()
        } })
    } }, t('library.bind')) : null,
    missing ? h('div', { className: 'mpv3-dialog-field' },
      h(KitInput, { label: t('library.relink'), value: query, onChange: function (value) { setQuery(value); setCandidate('') } }),
      options.length ? h(KitSelect, { label: t('library.replaceWith'), value: target || '', onChange: setCandidate,
        options: options.map(function (row) { return { value: row.path, label: row.title + ' · ' + row.path } }) }) : null,
      target ? h('p', { className: 'mp-kit-text' }, target) : null) : null,
    h(KitInput, { disabled: !!target, label: t('library.moveTo', { n: items.length }), value: position, onChange: setPosition }))
}

function P3PlaylistPage(props) {
  var source = props.route.source
  if (source !== 'local') return h(P3OnlinePlaylistPage, props)
  var items = p3CurrentTracks(props.route, props.library, props.online, props.prefs)
  var searchPair = useState(props.route.restore?.query || '')
  var searchQuery = searchPair[0]
  var setSearchQuery = searchPair[1]
  var locate = useStore(p3LocateStore)
  var playlist = p3CurrentPlaylist('local')
  var [editing, setEditing] = useState(false)
  useStore(selectionStore)
  var selected = selectedPathSet()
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
  var shownItems = searchQuery.trim() === '' ? items : items.filter(function (track) { return p3TrackMatches(track, searchQuery) })
  var searching = searchQuery.trim() !== ''
  var batch = shownItems.filter(function (row) { return selected[row.path] })
  var missing = items.filter(function (row) { return row.unavailableReason === 'local-missing' })
  async function removeRows(rows, verify) {
    if (verify === true) {
      try {
        var check = await sendJson('PATCH', API + 'playlists/' + encodeURIComponent(playlist.id), {
          onlyMissing: 'preview', remove: rows.map(function (row) { return row.path }), expectedUpdatedAt: playlist.updatedAt,
        })
        var confirmed = new Set(check.remove)
        rows = rows.filter(function (row) { return confirmed.has(row.path) })
        if (!rows.length) return showToast(t('library.noMissing'))
      } catch (error) { return showToast(errorText(error)) }
    }
    pushLayer('confirm', { title: t('p3.removeFromPlaylist'), text: t('library.removeOnly', { n: rows.length, name: playlist.name }),
      onConfirm: function () { return patchPlaylist(playlist.id, {
        onlyMissing: verify === true, remove: rows.map(function (row) { return row.path }), expectedUpdatedAt: playlist.updatedAt,
      }) } })
  }
  // Folia GridView 把管理、修复和导出放在菜单里，常用播放操作保持可见。
  var actions = [
    { key: 'manage', label: t('p3.playlistManage'), icon: 'edit', run: function () { openP3Playlist('manage', playlist) } },
    { key: 'cover', label: t('page.replaceCover'), icon: 'disc', run: function () { p3EditCollectionCover('playlist', playlist.id, items, playlist.name) } },
  ]
  if (items.length) actions.push(
    { key: 'order', label: t('library.editList'), icon: 'sort', run: function () { setEditing(true) } },
    { key: 'exports', separator: true },
    { key: 'folia', label: t('transfer.export'), icon: 'download', run: function () { mpExportPortable(playlist.name, items, playlist.trackPaths.length, playlist.origin) } },
    { key: 'm3u', label: t('library.export'), icon: 'download', run: function () { p3ExportPlaylist(playlist, items) } })
  var duration = items.reduce(function (sum, row) { return row.durationSec > 0 ? sum + Number(row.durationSec) : NaN }, 0)
  function removeOne(row) { removeRows([row]) }
  removeOne.batch = removeRows
  removeOne.label = t('p3.removeFromPlaylist')
  return h(P3List, {
    items: shownItems,
    header: h('div', null,
      editing && items.length ? h(P3PlaylistEditor, { playlist: playlist, items: items, tracks: props.library.tracks,
        onClose: function () { setEditing(false) } }) : null,
      h(P3Hero, {
        eyebrow: t('v2.playlist'),
        title: playlist.name,
        coverSrc: p3PlaylistThumb(playlist, 320),
        meta: h('span', null, p3CountText(items.length), duration > 0 ? ' · ' + fmtTime(duration) : null),
        actions: h('div', { className: 'mpv3-hero-actions' },
          h(Button, { variant: 'primary', icon: 'play', disabled: !items.length, onClick: function () { p3PlayAll(items) } }, t('page.playAll')),
          h(Button, { variant: 'ghost', icon: 'shuffle', disabled: !items.length, onClick: function () { p3ShuffleAll(items) } }, t('p3.shuffle')),
          h(P3ActionMenu, { label: t('p3.playlistMore'), items: actions }),
          playlist.origin ? h(P3TransferAction, { provider: playlist.origin.provider, id: playlist.origin.id,
            name: playlist.name, playlist: playlist, items: items }) : null,
          batch.length ? h(Button, { variant: 'ghost', onClick: function () { removeRows(batch) } }, t('p3.removeFromPlaylist') + ' · ' + batch.length) : null,
          missing.length ? h(Button, { variant: 'ghost', disabled: props.library.scanning || props.library.phase !== 'ready',
            onClick: function () { removeRows(missing, true) } }, t('library.removeMissing', { n: missing.length })) : null,
          h('div', { className: 'mpv3-hero-search' }, p3PlaylistSearchRow({ value: searchQuery, onChange: setSearchQuery, matched: shownItems.length, total: items.length })),
        ),
      }),
    ),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: selected,
    onRemove: removeOne,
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
      coverSrc: p3CollectionImage('album', album.key, trackCoverSrc(album.coverTrack, 320)),
      meta: h('div', { className: 'mpv3-hero-meta-line' },
        album.artist === t('library.compilation') ? h('span', null, album.artist) : h('button', { type: 'button', className: 'mpv3-text-link', onClick: function () {
          var names = items[0] ? trackArtistNames(items[0]) : []
          p3PushCollection(p3LocalArtistDescriptor({ id: items[0]?.artistEntityIds?.[0], name: names.length > 0 ? names[0] : album.artist }))
        } }, album.artist),
        album.year ? h('span', null, '· ' + album.year) : null,
        h('span', null, '· ' + p3CountText(items.length)),
      ),
      actions: h('div', { className: 'mpv3-hero-actions' },
        h(Button, { variant: 'primary', icon: 'play', onClick: function () { p3PlayAll(items) } }, t('page.playAll')),
        h(Button, { variant: 'ghost', icon: 'shuffle', onClick: function () { p3ShuffleAll(items) } }, t('p3.shuffle')),
        h(Button, { variant: 'ghost', onClick: function () { p3EditCollectionCover('album', album.key, album.tracks, album.name) } }, t('page.replaceCover')),
      ),
    }),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: props.selectedSet,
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
      if (track.artistEntityIds && artist.id) return track.artistEntityIds.includes(artist.id)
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
        meta: h('span', null, p3CountText(albums.length, 'p3.unitAlbum') + ' · ' + p3CountText(items.length)),
        actions: h('div', { className: 'mpv3-hero-actions' },
          h(Button, { variant: 'primary', icon: 'play', onClick: function () { p3PlayAll(items) } }, t('page.playAll')),
          h(Button, { variant: 'ghost', icon: 'shuffle', onClick: function () { p3ShuffleAll(items) } }, t('p3.shuffle')),
        ),
      }),
      h('div', { className: 'mpv3-section' },
        h('div', { className: 'mpv3-section-head' },
          h('strong', null, t('p3.hotSongs')),
          h('button', { type: 'button', className: 'mpv3-text-link', onClick: function () { p3SelectBrowseTab('songs', { filter: { kind: 'artist', value: artist.name, entityId: artist.id } }) } }, t('p3.allSongs')),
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
            selected: props.selectedSet?.[track.path] === true,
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
              coverSrc: p3CollectionImage('album', item.key, trackCoverSrc(item.coverTrack, 320)),
            }
          }),
          onOpen: function (item) { p3PushCollection(p3LocalAlbumDescriptor(item)) },
        }),
      ) : null,
    ),
  )
}

/**
 * 本地曲库页：歌单、用户专辑、专辑、歌手、文件夹、统计与最近播放。
 */
// 歌单网格与添加弹窗共用。命中自定义封面或首张可用封面后就停止读取曲目。
function p3PlaylistThumb(playlist, size) {
  var saved = p3CollectionImage('playlist', playlist.id)
  if (saved) return saved
  var online
  for (var path of playlist.trackPaths || []) {
    var track
    if (path.startsWith('online:')) {
      if (!online) online = new Map((playlist.onlineEntries || []).map(function (row) { return ['online:' + row.provider + ':' + row.id, row] }))
      var entry = online.get(path)
      if (!entry || (entry.libraryScope && entry.libraryScope !== onlineStore.get().providers[entry.provider]?.libraryScope)) continue
      track = onlineTrackOf(entry)
    } else {
      track = trackByPath(path)
      if (!track?.hasCover) continue
    }
    var src = trackCoverSrc(track, size || 160)
    if (src) return src
  }
  return ''
}

function P3PlaylistsPage(props) {
  var source = props.route.source
  function playlistGlyph(playlist) {
    var name = String(playlist && playlist.name || '')
    if (String(playlist && playlist.id || '') === 'cloud' || /云盘|cloud/i.test(name)) return 'server'
    if (playlist && playlist.isLike === true) return 'heart'
    return 'list'
  }
  var local = source === 'local'
  var checking = !local && p3SourceChecking(source)
  if (!local && !checking && !p3SourceLoggedIn(source)) {
    return h(P3GridPage, props,
      h(P3Empty, {
        icon: 'user',
        title: t('p3.loginForPlaylists'),
        hint: t('p3.loginForPlaylistsHint'),
        actions: h(Button, {
          variant: 'primary',
          onClick: function () {
            if ((source === 'navidrome' || source === 'fnmusic')) pushLayer('settings', { tab: 'online' })
            else pushLayer('login', { provider: source })
          },
        }, t('p3.login')),
      }),
    )
  }
  var lists = local ? props.library.playlists || [] : myPlaylistsFor(props.online, source)
  var phase = local ? 'ready' : props.online.playlistsPhase
  if (checking || !lists || phase === 'loading' || phase === 'idle') {
    return h(P3GridPage, props, h(P3Skeleton, { grid: true, count: 6 }))
  }
  if (phase === 'error') {
    return h(P3GridPage, props,
      p3FailureEmpty({ source: source, error: props.online.error, retry: function () { void loadMyPlaylists(source) } }),
    )
  }
  var items = local ? lists.map(function (playlist) {
    return {
      id: playlist.id,
      name: playlist.name,
      subtitle: p3CountText(playlist.trackPaths?.length || 0),
      coverSrc: p3PlaylistThumb(playlist),
      playable: !!playlist.trackPaths?.length,
      glyph: playlistGlyph(playlist),
      playlist: playlist,
    }
  }) : sortOnlinePlaylists(lists).map(function (playlist) {
    return {
      id: playlist.id,
      name: playlist.name || '',
      subtitle: playlist.listeningRank && playlist.trackCount == null ? playlist.creator : p3CountText(playlist.trackCount || 0),
      coverSrc: playlist.listeningRank ? (playlist.cover ? API + 'online/cover?url=' + encodeURIComponent(playlist.cover) : '') : p3OnlineCover(playlist, source, 'playlist'),
      glyph: playlistGlyph(playlist),
      playlist: playlist,
    }
  })
  if (props.filterName) items = items.filter(function (row) {
    return String(row.name || '').toLowerCase().includes(props.filterName.toLowerCase())
  })
  return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs,
    header: props.filterName ? p3SearchGridHead(props.filterName, items.length, 'p3.unitPlaylist') : null,
    actions: source === 'local' && !props.filterName ? h(P3ImportPlaylist, { tracks: props.library.tracks || [] }) : null },
    props.filterName && !items.length ? p3SearchNoMatch('list') : items.length === 0
      ? h(P3Empty, {
          icon: 'list',
          title: t('v2.noPlaylists'),
          hint: t('page.playlistEmptyHint'),
          actions: source === 'local' ? h(Button, { variant: 'primary', onClick: function () { openP3Playlist('create') } }, t('v2.newPlaylist')) : null,
        })
      : h(P3Grid, {
          items: items,
          onOpen: function (item) { p3OpenPlaylist(item.playlist, source === 'local' ? '' : source) },
          onPlay: local ? function (item) {
            p3PlayList(playlistTracks(item.playlist), 0, true, p3PlaylistDescriptor(item.playlist, ''))
          } : null,
          menuLabel: t('p3.playlistManage'),
          onMenu: source === 'local' ? function (item) { openP3Playlist('manage', item.playlist) } : null,
        }),
  )
}

/** 收藏专辑：Folia 的 library@1.getUserAlbums（账号在平台上收藏的专辑，分页 50）。 */
function P3UserAlbumsPage(props) {
  var source = props.route.source
  var albumOwner = onlineAccountSession(source)
  var albumVersion = albumOwner.albumVersion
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
        if (cancelled || albumVersion !== albumOwner.albumVersion || !onlineSessionCurrent(albumOwner)) return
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
        p3PageCacheSet('userAlbums', source, { items: next.items, total: next.total, hasMore: next.hasMore, nextOffset: next.nextOffset }, albumOwner)
        setState(next)
      })
      .catch(function (error) {
        if (cancelled) return
        setState({ phase: 'error', items: [], total: 0, hasMore: false, nextOffset: 0, error: errorText(error), loadingMore: false })
      })
    return function () { cancelled = true }
  }, [source, reload, refreshVersion, albumVersion])

  function loadMore() {
    if (state.loadingMore || state.hasMore !== true) return
    setState(function (current) { return Object.assign({}, current, { loadingMore: true }) })
    getJson(API + 'online/user-albums?provider=' + encodeURIComponent(source) + '&limit=50&offset=' + state.nextOffset)
      .then(function (body) {
        if (!onlineSessionCurrent(albumOwner) || albumVersion !== albumOwner.albumVersion) return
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
      h(P3Skeleton, { grid: true, count: 8 }),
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
            subtitle: [String(album.artist || ''), Number(album.trackCount) > 0 ? p3CountText(album.trackCount) : ''].filter(Boolean).join(' · '),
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
function p3LocalAlbumCard(album) {
  return {
    key: album.key, name: album.name, artist: album.artist, year: album.year,
    subtitle: [album.artist, album.year].filter(Boolean).join(' · '),
    coverSrc: p3CollectionImage('album', album.key, trackCoverSrc(album.coverTrack, 320)),
    tracks: album.tracks, coverTrack: album.coverTrack,
  }
}

function p3PlayAlbumCard(item) {
  // 搜索结果中的 tracks 可能只是匹配的几首。沿用专辑详情页的完整曲目和碟号、曲序。
  p3PlayAll(p3LocalTracksFor({ page: 'album', param: item.key }, libraryStore.get(), prefsStore.get()))
}

function P3AlbumsPage(props) {
  if (props.route.source !== 'local') return h(P3OnlineAlbumsPage, props)
  var albums = p3LocalAlbums(props.library, props.prefs, props.route.query)
  var search = props.route.page === 'search' || props.route.page === 'searchAlbums'
  return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs,
    header: search ? p3SearchGridHead(props.route.query, albums.length, 'p3.unitAlbum') : null },
    search && !albums.length ? p3SearchNoMatch('disc') : albums.length === 0
      ? h(P3Empty, { icon: 'disc', title: t('p3.noAlbums'), hint: t('p3.noAlbumsHint') })
      : h(P3Grid, {
          items: albums.map(p3LocalAlbumCard),
          onOpen: function (item) { p3PushCollection(p3LocalAlbumDescriptor(item)) },
          onPlay: p3PlayAlbumCard,
          menuLabel: t('page.replaceCover'),
          onMenu: function (item) { p3EditCollectionCover('album', item.key, item.tracks, item.name) },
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
            key: artist.id || artist.name,
            type: 'button',
            className: 'mpv3-entity-row', title: artist.name, 'data-mp-entry': artist.id || artist.name,
            onClick: function () { p3PushCollection(p3LocalArtistDescriptor(artist)) },
          },
            h('span', { className: 'mpv3-entity-cover is-round', style: { background: p3Gradient(artist.name) } },
              h(P3Artwork, { src: artist.coverTrack ? trackCoverSrc(artist.coverTrack, 128) : '', initial: p3Initial(artist.name) }),
            ),
            h('span', { className: 'mpv3-entity-main' },
              h('span', { className: 'mpv3-entity-title' }, artist.name),
              h('span', { className: 'mpv3-entity-sub' }, p3CountText(artist.albumCount, 'p3.unitAlbum') + ' · ' + p3CountText(artist.tracks.length)),
            ),
            icon('right', 16),
          )
        })),
  )
}

function P3FoldersPage(props) {
  var folders = p3LocalFolders(props.library)
  var [collapsed, setCollapsed] = useState({})
  var [busy, setBusy] = useState(false)
  async function toggle(folder) {
    setBusy(true)
    try {
      var current = (libraryStore.get().config || {}).ignoredFolders || []
      await saveConfig({ ignoredFolders: folder.ignored
        ? current.filter(function (path) { return p3FolderPath(path) !== p3FolderPath(folder.path) })
        : current.concat(folder.path) })
    } finally { setBusy(false) }
  }
  function row(folder) {
    var shut = collapsed[folder.id]
    var image = p3CollectionImage('folder', folder.path)
    function editArtwork() {
      p3EditCollectionCover('folder', folder.path, props.library.tracks.filter(function (song) {
        return p3FolderContains(folder.path, song.path)
      }), folder.name)
    }
    var disabled = busy || props.library.scanning
    return h('div', { key: folder.id },
      h('div', { className: 'mpv3-entity-row mpv3-folder-row', style: { '--mp-folder-indent': Math.min(12, folder.depth) * 16 + 'px' } },
        folder.children.length ? h(IconButton, { title: folder.name, expanded: !shut, icon: shut ? 'right' : 'down', size: 15,
          onClick: function () { setCollapsed(Object.assign({}, collapsed, { [folder.id]: !shut })) },
        }) : icon('folder', 15),
        image ? h('span', { className: 'mpv3-folder-image' }, h(P3Artwork, { src: image, glyph: 'folder', size: 16 })) : null,
        h(Button, { variant: 'ghost', className: 'mpv3-entity-main', title: folder.path, disabled: !folder.totalTrackCount,
          onClick: function () { p3SelectBrowseTab('songs', { filter: { kind: 'folder', value: folder.path } }) },
        }, h('span', { className: 'mpv3-folder-name' }, folder.name), h('span', { className: 'mpv3-folder-count' }, p3CountText(folder.totalTrackCount))),
        !folder.ignored ? h(Button, { variant: 'ghost', disabled: disabled, onClick: editArtwork, icon: 'disc', title: t('page.replaceCover'), 'aria-label': t('page.replaceCover') }, h('span', { className: 'mpv3-folder-action' }, t('page.replaceCover'))) : null,
        folder.depth ? h(Button, { variant: 'ghost', disabled: disabled, onClick: function () { void toggle(folder) } },
          t(folder.ignored ? 'library.restoreFolder' : 'library.ignoreFolder'))
        : h(Button, { variant: 'ghost', disabled: disabled,
          onClick: function () { void loadLibrary(true, 'background', folder.path) } }, t('library.refreshRoot'))),
      shut ? null : folder.children.map(row))
  }
  return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
    folders.length === 0
      ? h(P3Empty, { icon: 'folder', title: t('p3.noFolders'), hint: t('p3.noFoldersHint') })
      : h('div', { className: 'mpv3-plain-list' }, folders.map(row)))
}

function P3RecentPage(props) {
  var items = p3OnlineHistory(props.route.source)

  var owner = mpPlaysAccountOf(props.route.source)
  removeRecent.label = t('online.removeFromHistory')
  function removeRecent(track) {
    if (!track || !track.onlineProvider || !track.onlineId) return
    if (removeHistory(track, owner)) showToast(t('online.removedFromHistory'))
  }

  return h(P3List, {
    items: items,
    header: h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: props.selectedSet,
    onRemove: removeRecent,
    resetKey: 'recent:' + props.route.source,
    empty: h(P3Empty, { icon: 'clock', title: t('p3.noRecent'), hint: t('p3.noRecentHint') }),
  })
}

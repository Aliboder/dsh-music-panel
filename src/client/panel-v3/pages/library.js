/**
 * 本地曲库页：歌单、用户专辑、专辑、歌手、文件夹、统计与最近播放。
 */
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

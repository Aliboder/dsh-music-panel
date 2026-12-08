/**
 * 在线详情页：歌单、专辑、歌手与歌手全部歌曲。
 */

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

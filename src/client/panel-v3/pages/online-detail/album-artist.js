/**
 * 在线专辑与歌手详情：专辑曲目、歌手热门与「全部歌曲」。
 *
 * 歌手页带一个路由助手
 * （p3ArtistSongsRouteTarget），把「全部歌曲」的入口参数翻译成路由参数。
 */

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
  var sameAlbum = collection && props.online.albumProvider === props.route.source &&
    (collection.albumId ? String(props.online.albumId) === String(collection.albumId)
      : !props.online.albumId && props.online.albumLookup === JSON.stringify([collection.album || '', collection.artist || '']))
  useEffect(function () {
    if (collection && (!sameAlbum || props.online.albumPhase === 'idle' || props.online.albumPhase === 'error')) void openOnlineAlbum(collection)
  }, [props.route.param, props.route.source, collection && collection.album, collection && collection.artist])
  if (collection && !sameAlbum) return h(P3Skeleton, { count: 8 })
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
    selectedSet: props.selectedSet,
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
  var resource = useRef(null)
  var sameArtist = collection && props.online.artistProvider === props.route.source &&
    String(props.online.artistName) === String(collection.artist) &&
    (!collection.artistId || String(props.online.artistId || '') === String(collection.artistId))
  useEffect(function () {
    if (!collection) return
    var provider = collection.onlineProvider || props.route.source
    var id = collection.artistId
    var descriptor = { source: 'online', providerId: provider, id: id }
    var force = false
    var service = mpLibraryTools().createArtistResource(props.route.param, descriptor, {
      // DSH 把首屏歌曲放在共享 store，歌手卡片随专辑第一页返回。
      getArtistDetail: function () { return null },
      getArtistSongs: async function () {
        await openOnlineArtist({ onlineProvider: provider, artist: collection.artist,
          artistsDetail: id ? [{ name: collection.artist, id: id }] : [] }, undefined, force)
        var state = onlineStore.get()
        return { items: state.artistSongs || [], hasMore: state.artistHasMore }
      },
      getArtistAlbums: async function (_, page) {
        if (!id) return { items: [] }
        var body = await getJson(API + 'online/artist?provider=' + encodeURIComponent(provider) +
          '&id=' + encodeURIComponent(id) + '&limit=' + page.limit + '&offset=' + page.offset)
        return { items: body.albums || [], hasMore: body.hasMore === true }
      },
      wait: function (ms) { return new Promise(function (resolve) { setTimeout(resolve, ms) }) },
      reportError: function (message, error) { console.warn('[Music:Artist]', message, errorText(error)) },
    })
    resource.current = service
    var off = service.subscribe(function () { setDetail(service.getSnapshot()) })
    service.ensure(descriptor)
    force = true
    return function () { off(); service.dispose(); resource.current = null }
  }, [props.route.param, props.route.source, collection && collection.artistId])
  if (collection && !sameArtist) return h(P3Skeleton, { count: 8 })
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
        if (resource.current) resource.current.reload()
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
        if (resource.current) resource.current.reload()
      } }) : null,
      items.length > 0 ? h('div', { className: 'mpv3-section' },
        h('div', { className: 'mpv3-section-head' }, h('strong', null, t('p3.hotSongs')),
          h(Button, { variant: 'ghost', icon: 'list', disabled: !player.canAppendMusic(), onClick: function () {
            mpLibraryTools().addArtistTopSongsToQueue({
              songs: items.slice(0, ARTIST_TOP_SONG_SIZE).map(function (row) {
                return { id: row.onlineId, providerId: row.onlineProvider, unavailable: row.unavailable, track: row }
              }),
              addAllToQueue: function (rows) { return player.enqueueMany(rows.map(function (row) { return row.track })) },
              setStatus: function (status) { showToast(status.text) },
              t: function (_, params) { return params ? t('p3.hotAdded', { n: params.count }) : t('p3.hotNothing') },
            })
          } }, t('p3.addHotQueue'))),
        h('div', { className: 'mpv3-plain-list' }, items.slice(0, ARTIST_TOP_SONG_SIZE).map(function (track, index) {
          return h(P3Row, { key: track.path, track: track, index: index, list: items, currentPath: props.currentPath, playing: props.playing, favoriteSet: props.favoriteSet, selected: props.selectedSet?.[track.path] === true, tabIndex: -1 })
        })),
        // 热门只有十首：底部再给一次入口，不然很容易以为这位歌手就这几首歌
        // （Folia 只在页头有 pill，这里是按产品要求补的可发现性）。
        hasMoreSongs
          ? h('div', { className: 'mpv3-more' },
              h(Button, { variant: 'ghost', icon: 'list', onClick: openAllSongs },
                t('p3.allSongs') + (total > 0 ? ' · ' + total + ' ' + t('p3.unitSong') : '')))
          : null,
      ) : null,
      detail && detail.albumSync && detail.albumSync.state === 'interrupted'
        ? h(Button, { variant: 'ghost', onClick: function () { if (resource.current) resource.current.retryAlbums() } },
          t('library.retryAlbums', { n: albums.length })) : null,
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
      var sameArtist = store.artistAllProvider === target.provider && String(store.artistAllArtistId || '') === target.artistId &&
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
  if (props.online.artistAllProvider && (props.online.artistAllProvider !== target.provider ||
      String(props.online.artistAllArtistId || '') !== target.artistId || (target.artist && props.online.artistAllArtist !== target.artist))) {
    return h(P3Skeleton, { count: 8 })
  }
  var items = p3OnlineTrackList(props.online.artistAllSongs)
  var total = Number(props.online.artistAllTotal) || items.length
  var phase = props.online.artistAllPhase
  var artistName = target.artist || props.online.artistAllArtist
  var title = target.name || (artistName ? t('p3.allSongs') + ' · ' + artistName : t('p3.allSongs'))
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
      eyebrow: t('v2.artist'),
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
    selectedSet: props.selectedSet,
    hasMore: props.online.artistAllHasMore === true,
    loadingMore: props.online.artistAllLoading === true,
    loadMoreError: props.online.artistAllError || '',
    onLoadMore: function () { void loadMoreArtistSongs() },
    resetKey: 'online-artist-songs:' + props.route.param,
    empty: h(P3Empty, { icon: 'music', title: t('page.noResults'), hint: target.provider + (target.artistId ? ' · ' + target.artistId : '') }),
  })
}

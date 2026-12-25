/**
 * 在线歌曲/专辑/歌手列表与订阅按钮。
 */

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
  var session = onlineAccountSession(provider)
  if (!session.user || !id || p3SourceCaps(provider).playlistSubscription !== true) return null
  if (!session.saves) session.saves = createLibraryTools()
  var key = session.saves.collectionSaveKey({ providerId: provider, type: type, id: id })
  return h(P3CollectionStar, { key: session.serial + ':' + key, session: session, saveKey: key, type: type, id: id })
}

function P3CollectionStar(props) {
  var session = props.session
  var provider = session.provider
  var type = props.type
  var id = props.id
  var key = props.saveKey
  var saves = session.saves
  var [subscribed, setSubscribed] = useState(function () { return saves.collectionSaveUnderWay(key) || false })
  var [error, setError] = useState('')
  var refresh = useStore(p3PageRefreshStore).version
  useEffect(function () {
    var cancelled = false
    var mark = saves.collectionSaveMark(key)
    var stop = saves.watchCollectionSaves(function (changed, on) {
      if (changed === key && onlineSessionCurrent(session)) setSubscribed(on)
    })
    function current() {
      return !cancelled && onlineSessionCurrent(session) && saves.collectionSaveReadIsCurrent(key, mark)
    }
    getJson(API + 'online/subscription?provider=' + encodeURIComponent(provider) + '&type=' + type + '&id=' + encodeURIComponent(id))
      .then(function (body) { if (current()) { setError(''); setSubscribed(body.subscribed === true) } })
      .catch(function (e) { if (current()) setError(errorText(e)) })
    return function () { cancelled = true; stop() }
  }, [session, key, refresh])
  function toggle() {
    if (!onlineSessionCurrent(session)) return
    var wanted = !(saves.collectionSaveUnderWay(key) ?? subscribed)
    var failure = ''
    setError('')
    setSubscribed(wanted)
    void saves.askCollectionSaved(key, wanted, {
      send: async function (on) {
        if (!onlineSessionCurrent(session)) throw new Error(t('sheet.loginToLike'))
        try {
          await MPOnlineLikes.answeredWithin(postJson(API + 'online/subscription',
            { provider: provider, type: type, id: id, subscribed: on }), 20000)
        } catch (e) { failure = errorText(e); throw e }
      },
      onChanged: function () {
        if (!onlineSessionCurrent(session)) return
        if (type === 'album') p3AlbumsChanged(provider)
        if (onlineStore.get().provider === provider && p3SourceCaps(provider).userPlaylists) void loadMyPlaylists(provider)
      },
    }).then(function (result) {
      if (result.failed && onlineSessionCurrent(session)) showToast(failure || t('p3.requestTimeout'))
    })
  }
  return h(Button, { variant: 'ghost', icon: 'star', title: error || undefined, onClick: toggle },
    subscribed ? t('p3.subscribed') : t('p3.subscribe'))
}

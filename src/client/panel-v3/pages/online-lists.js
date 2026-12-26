/**
 * 在线歌曲/专辑/歌手列表与订阅按钮。
 */

function P3OnlineSongsPage(props) {
  var [view, setView] = useState('library')
  var [batch, setBatch] = useState(0)
  if (props.route.source !== 'navidrome') return h(P3PagedSongs, props)
  var actions = h('div', { className: 'mpv3-hero-actions' },
    h(KitSelect, { label: t('library.ndSongView'), value: view, onChange: setView, options: [
      { value: 'library', label: t('library.ndLibrary') }, { value: 'starred', label: t('library.ndStarred') },
      { value: 'random', label: t('library.ndRandom') },
    ] }),
    view === 'random' ? h(Button, { variant: 'ghost', onClick: function () { setBatch(batch + 1) } }, t('library.ndAnother')) : null)
  return h(P3PagedSongs, Object.assign({}, props, { key: view + batch, view: view, actions: actions }))
}

function P3OnlineAlbumsPage(props) {
  var [state, setState] = useState({ phase: 'loading', items: [] })
  var [reload, setReload] = useState(0)
  var [type, setType] = useState('alphabeticalByName')
  var source = props.route.source
  var pages = useRef(null)
  var choices = source === 'navidrome' ? h(KitSelect, {
    label: t('library.ndAlbumView'), value: type, onChange: setType, options: [
      { value: 'alphabeticalByName', label: t('library.ndAll') }, { value: 'newest', label: t('library.ndAdded') },
      { value: 'recent', label: t('library.ndPlayed') },
    ],
  }) : null
  var owner = onlineAccountSession(source)
  useEffect(function () {
    var controller = new AbortController()
    function current() { return !controller.signal.aborted && onlineSessionCurrent(owner) }
    // Folia 按 500 张递增读取，断线重试时复用本次会话已成功的页。
    if (pages.current?.owner !== owner || pages.current.type !== type) pages.current = { owner: owner, type: type, ready: new Map() }
    var ready = pages.current.ready
    async function read(config, type, size, offset) {
      if (ready.has(offset)) return ready.get(offset)
      var body = await getJson(API + 'online/albums?provider=' + encodeURIComponent(source) + '&size=' + size +
        '&type=' + type + '&offset=' + (offset || 0), { signal: controller.signal })
      if (body.error) throw Error(body.error)
      var rows = Array.isArray(body.albums) ? body.albums : []
      if (current()) ready.set(offset, rows)
      return rows
    }
    setState({ phase: 'loading', items: [] })
    var load = source === 'navidrome' && type !== 'alphabeticalByName'
      ? read({}, type, mpLibraryTools().NAVIDROME_RECENT_ALBUM_LIMIT, 0)
      : source === 'navidrome'
      ? mpLibraryTools().loadAllNavidromeAlbums({ getAlbumList2: read }, {}, current)
      : read({}, 'alphabeticalByName', 200, 0)
    load.then(function (items) {
      if (!current()) return
      ready.clear()
      items = Array.from(new Map(items.map(function (album) { return [String(album.id), album] })).values())
      onlineStore.set({ browseAlbumsTotal: items.length })
      setState({ phase: 'ready', items: items })
    }).catch(function (error) {
      if (current()) setState({ phase: 'error', items: [], error: errorText(error) })
    })
    return function () { controller.abort() }
  }, [source, owner, reload, type])
  if (state.phase === 'loading') return h(P3GridPage, { actions: choices, route: props.route, library: props.library, online: props.online, prefs: props.prefs }, h(P3Skeleton, { count: 6 }))
  if (state.phase === 'error') return h(P3GridPage, { actions: choices, route: props.route, library: props.library, online: props.online, prefs: props.prefs }, p3FailureEmpty({ source: props.route.source, error: state.error, retry: function () { setState({ phase: 'loading', items: [] }); setReload(reload + 1) } }))
  return h(P3GridPage, { actions: choices, route: props.route, library: props.library, online: props.online, prefs: props.prefs },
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
  var owner = onlineAccountSession(props.route.source)
  var [state, setState] = useState({ phase: 'loading', items: [] })
  var [reload, setReload] = useState(0)
  useEffect(function () {
    var cancelled = false
    getJson(API + 'online/artists?provider=' + encodeURIComponent(props.route.source))
      .then(function (body) {
        if (cancelled || !onlineSessionCurrent(owner)) return
        var items = Array.isArray(body.artists) ? body.artists : []
        onlineStore.set({ browseArtistsTotal: items.length })
        setState({ phase: 'ready', items: items })
      })
      .catch(function (error) {
        if (cancelled || !onlineSessionCurrent(owner)) return
        setState({ phase: 'error', items: [], error: errorText(error) })
      })
    return function () { cancelled = true }
  }, [props.route.source, owner, reload])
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

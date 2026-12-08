/**
 * 在线发现页与电台卡片。
 */

var P3_ONLINE_SONG_PAGE = 100

/**
 * 推荐页（在线音源的「推荐」）：对齐 Folia 的推荐（电台）页——
 * 私人 FM、每日推荐、推荐歌单/猜你喜欢都摆成卡片，点卡进各自的页或直接起播。
 */
function p3RadioCardOfCollection(collection, source) {
  var type = collection && collection.type === 'album' ? 'album' : collection && collection.type === 'radio' ? 'radio' : 'playlist'
  return {
    key: 'collection:' + String((collection && collection.source) || source) + ':' + String((collection && collection.id) || ''),
    kind: collection && collection.personalFm ? 'radio' : type,
    name: String((collection && collection.name) || ''),
    sub: String((collection && (collection.description || collection.creator)) || (Number(collection && collection.trackCount) > 0 ? collection.trackCount + ' ' + t('p3.unitSong') : '')),
    cover: String((collection && collection.cover) || ''),
    collection: collection,
  }
}

function P3DiscoverPage(props) {
  var source = props.route.source
  // 上次抓到的推荐 feed：切窗口回来重新挂载时直接显示，不再自动重拉（刷新由用户点）。
  var cachedFeed = p3PageCacheGet('discover', source)
  var statePair = useState(cachedFeed
    ? {
        phase: 'ready',
        personalFm: Array.isArray(cachedFeed.personalFm) ? cachedFeed.personalFm : [],
        songs: Array.isArray(cachedFeed.songs) ? cachedFeed.songs : [],
        playlists: Array.isArray(cachedFeed.playlists) ? cachedFeed.playlists : [],
        partial: cachedFeed.partial === true,
        error: '',
      }
    : { phase: 'loading', personalFm: [], songs: [], playlists: [], partial: false, error: '' })
  var state = statePair[0]
  var setState = statePair[1]
  var reloadPair = useState(0)
  var reload = reloadPair[0]
  var setReload = reloadPair[1]
  var fmPair = useState(false)
  var fmBusy = fmPair[0]
  var setFmBusy = fmPair[1]
  // Folia 的 FM 模式目录（getPersonalFmCatalog）：有这一族的平台才显示模式菜单。
  var fmModesPair = useState([])
  var fmModes = fmModesPair[0]
  var setFmModes = fmModesPair[1]
  var fmMenuPair = useState(false)
  var fmMenuOpen = fmMenuPair[0]
  var setFmMenuOpen = fmMenuPair[1]
  // Folia 的 recommendations@1 推荐偏好（QQ 的「音乐偏好」）：读一项改一项，整份交回。
  var prefsPair = useState({ open: false, phase: 'idle', items: [], note: '', draft: {}, busy: false })
  var prefs = prefsPair[0]
  var setPrefs = prefsPair[1]
  // 顶栏「刷新」按钮的手动刷新信号（版本号变化 → 重读一次）。
  var refreshVersion = useStore(p3PageRefreshStore).version

  useEffect(function () {
    // 有缓存且不是用户点刷新（reload 仍为 0）：沿用上次内容。
    if (reload === 0 && p3PageCacheGet('discover', source)) return undefined
    var cancelled = false
    setState({ phase: 'loading', personalFm: [], songs: [], playlists: [], partial: false, error: '' })
    getJson(API + 'online/discover?provider=' + encodeURIComponent(source))
      .then(function (body) {
        if (cancelled) return
        var next = {
          phase: 'ready',
          personalFm: Array.isArray(body && body.personalFm) ? body.personalFm : [],
          songs: Array.isArray(body && body.songs) ? body.songs : [],
          playlists: Array.isArray(body && body.playlists) ? body.playlists : [],
          partial: body && body.partial === true,
          error: '',
        }
        p3PageCacheSet('discover', source, {
          personalFm: next.personalFm,
          songs: next.songs,
          playlists: next.playlists,
          partial: next.partial,
        })
        setState(next)
      })
      .catch(function (error) {
        if (cancelled) return
        setState({ phase: 'error', personalFm: [], songs: [], playlists: [], partial: false, error: errorText(error) })
      })
    return function () { cancelled = true }
  }, [source, reload, refreshVersion])

  function startFm(launch) {
    if (fmBusy) return
    setFmBusy(true)
    var query = ''
    if (launch && typeof launch === 'object') {
      if (launch.mode) query += '&mode=' + encodeURIComponent(String(launch.mode))
      if (launch.scene) query += '&scene=' + encodeURIComponent(String(launch.scene))
      if (launch.station) query += '&station=' + encodeURIComponent(String(launch.station))
    }
    getJson(API + 'online/personal-fm?provider=' + encodeURIComponent(source) + query)
      .then(function (body) {
        var tracks = p3OnlineTrackList(Array.isArray(body && body.songs) ? body.songs : [])
        if (tracks.length === 0) {
          showToast(t('p3.fmEmpty'))
          return
        }
        p3PlayAll(tracks)
      })
      .catch(function (error) { showToast(errorText(error)) })
      .finally(function () { setFmBusy(false) })
  }

  function toggleFmMenu() {
    var next = !fmMenuOpen
    setFmMenuOpen(next)
    if (!next || fmModes.length > 0) return
    getJson(API + 'online/fm-catalog?provider=' + encodeURIComponent(source))
      .then(function (body) { setFmModes(Array.isArray(body && body.modes) ? body.modes : []) })
      .catch(function (error) { showToast(errorText(error)) })
  }

  function closePrefs() {
    setPrefs({ open: false, phase: 'idle', items: [], note: '', draft: {}, busy: false })
  }

  function openPrefs() {
    setPrefs({ open: true, phase: 'loading', items: [], note: '', draft: {}, busy: false })
    getJson(API + 'online/preferences?provider=' + encodeURIComponent(source))
      .then(function (body) {
        var raw = body && body.preferences && typeof body.preferences === 'object' ? body.preferences : {}
        var items = Array.isArray(raw.items) ? raw.items : []
        var draft = {}
        items.forEach(function (item) { if (item && item.key) draft[String(item.key)] = item.value })
        setPrefs({ open: true, phase: 'ready', items: items, note: String(raw.note || ''), draft: draft, busy: false })
      })
      .catch(function (error) {
        closePrefs()
        showToast(errorText(error))
      })
  }

  function setPrefValue(key, value) {
    setPrefs(function (current) {
      var draft = Object.assign({}, current.draft)
      draft[key] = value
      return Object.assign({}, current, { draft: draft })
    })
  }

  function savePrefs() {
    if (prefs.busy === true) return
    setPrefs(Object.assign({}, prefs, { busy: true }))
    postJson(API + 'online/preferences', { provider: source, preferences: prefs.draft })
      .then(function (body) {
        closePrefs()
        showToast(body && body.saved === true ? t('p3.prefsSaved') : t('p3.prefsUnconfirmed'))
      })
      .catch(function (error) {
        setPrefs(Object.assign({}, prefs, { busy: false }))
        showToast(errorText(error))
      })
  }

  function openDaily() {
    var tracks = p3OnlineTrackList(state.songs)
    if (tracks.length === 0) return
    p3PushCollection({
      type: 'daily',
      source: 'online',
      provider: source,
      id: 'daily',
      name: t('p3.dailyRecommendations'),
      cover: String((state.songs[0] && state.songs[0].coverUrl) || ''),
      songs: tracks,
    })
  }

  function openCollection(collection) {
    if (!collection) return
    if (collection.personalFm) {
      startFm(collection.personalFm)
      return
    }
    if (collection.type === 'album') {
      p3PushCollection(p3OnlineAlbumDescriptor(source, {
        onlineProvider: source,
        albumId: String(collection.id || ''),
        album: String(collection.name || ''),
        coverUrl: String(collection.cover || ''),
      }))
      return
    }
    p3OpenPlaylist(collection, source)
  }

  var cards = []
  if (state.phase === 'ready') {
    // 私人 FM 卡：Folia 的 radio feed 里 FM 只取封面；没有 FM 歌时也保留入口（点开才知道空）。
    if (p3SourceCaps(source).recommendations === true) {
      cards.push({
        key: 'fm',
        kind: 'fm',
        name: t('p3.personalFm'),
        sub: t('p3.fmCardHint'),
        cover: String((state.personalFm[0] && state.personalFm[0].coverUrl) || ''),
      })
    }
    if (state.songs.length > 0) {
      cards.push({
        key: 'daily',
        kind: 'daily',
        name: t('p3.dailyRecommendations'),
        sub: state.songs.length + ' ' + t('p3.unitSong'),
        cover: String((state.songs[0] && state.songs[0].coverUrl) || ''),
      })
    }
    state.playlists.forEach(function (collection) { cards.push(p3RadioCardOfCollection(collection, source)) })
  }
  var grid = h('div', { className: 'mp-radio-grid' }, cards.map(function (card) {
    return h('button', {
      key: card.key,
      type: 'button',
      className: 'mp-radio-card',
      onClick: function () {
        if (card.kind === 'fm') { startFm(); return }
        if (card.kind === 'daily') { openDaily(); return }
        openCollection(card.collection)
      },
      title: card.name,
    },
      h('div', { className: 'mp-radio-cover' },
        card.cover ? h('img', { src: p3OnlineCover({ coverUrl: card.cover, id: card.key }, source, 'playlist'), alt: '', loading: 'lazy', decoding: 'async' }) : null,
        card.kind === 'fm' ? h('span', { className: 'mp-radio-badge' }, 'FM') : null,
        card.kind === 'daily' ? h('span', { className: 'mp-radio-badge' }, t('p3.dailyBadge')) : null,
      ),
      h('div', { className: 'mp-radio-title' }, card.name),
      card.sub ? h('div', { className: 'mp-radio-sub' }, card.sub) : null,
    )
  }))
  // Folia 的推荐页没有刷新入口（只有集合/歌手的重新加载命令），这里也不放。
  var head = h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs })
  if (state.phase === 'loading') {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      head,
      h(P3Skeleton, { count: 8 }),
    ))
  }
  if (state.phase === 'error') {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      p3FailureEmpty({ source: source, error: state.error, retry: function () { setReload(function (value) { return value + 1 }) } }),
    )
  }
  if (cards.length === 0) {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      h(P3Empty, { icon: 'music', title: t('p3.discoverEmpty'), hint: t('p3.discoverEmptyHint') }),
    )
  }
  return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner' },
    head,
    state.partial ? h('div', { className: 'mp-set-desc' }, t('p3.partialHint')) : null,
    grid,
  ))
}

/** 每日推荐页：卡片里点开，歌曲列表来自打开时带过来的那份 FM/日推数据。 */

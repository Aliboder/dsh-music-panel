/**
 * 在线发现页与电台卡片。
 */

var P3_ONLINE_SONG_PAGE = 100

/**
 * 动态卡片封面按「远端地址内容」生成的稳定键：同一张远端图复用同一份缓存，
 * 平台换了推荐图 → 地址变 → 键变 → 不会命中上一张旧图。
 */
function p3CoverUrlContentId(url) {
  var text = String(url || '')
  if (text === '') return ''
  var hash = 2166136261
  for (var i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return 'u' + (hash >>> 0).toString(36)
}

/**
 * 推荐页动态封面优先使用专辑和歌曲 ID，缺少 ID 时按地址区分。
 */
function p3DiscoverCardCover(track, fallbackId) {
  var albumId = String((track && track.albumDetail && track.albumDetail.id) || (track && track.albumId) || '')
  if (albumId !== '') return { id: albumId, kind: 'album' }
  var songId = String((track && (track.onlineId || track.id)) || '')
  if (songId !== '') return { id: songId, kind: 'song' }
  if (track && track.coverUrl) return { id: p3CoverUrlContentId(track.coverUrl), kind: 'radio' }
  return { id: String(fallbackId || ''), kind: 'playlist' }
}

/**
 * 推荐页（在线音源的「推荐」）：对齐 Folia 的推荐（电台）页——
 * 私人 FM、每日推荐、推荐歌单/猜你喜欢都摆成卡片，点卡进各自的页或直接起播。
 */
function p3RadioCardOfCollection(collection, source) {
  var type = collection && collection.type === 'album' ? 'album' : collection && collection.type === 'radio' ? 'radio' : 'playlist'
  var key = 'collection:' + String((collection && collection.source) || source) + ':' + String((collection && collection.id) || '')
  var cover = String((collection && collection.cover) || '')
  // 电台卡（猜你喜欢）的封面是动态推荐的首图：按 URL 内容身份缓存，换推荐即换图；
  // 普通歌单/专辑卡按自身资源键缓存，维持与原先一致的键。
  var radio = Boolean(collection && collection.personalFm)
  return {
    key: key,
    kind: radio ? 'radio' : type,
    name: String((collection && collection.name) || ''),
    sub: String((collection && (collection.description || collection.creator)) || (Number(collection && collection.trackCount) > 0 ? collection.trackCount + ' ' + t('p3.unitSong') : '')),
    cover: cover,
    coverId: radio ? p3CoverUrlContentId(cover) : key,
    coverKind: radio ? 'radio' : 'playlist',
    collection: collection,
  }
}

/** The recommendation page and queue share the same in-flight request. */
function P3RadioStrip(props) {
  var radioState = props.radioState
  return h('div', { className: props.compact ? 'mpv3-queue-radio' : 'mp-radio-now' },
    h(KitStateDot, { state: radioState.loading ? 'ongoing' : radioState.exhausted ? 'idle' : 'done' }),
    h('div', { className: 'mp-radio-now-main' },
      h('span', { className: 'mp-radio-now-title' }, t('p3.radioTitle', { name: radioState.name || t('p3.personalFm') })),
      h('span', { role: 'status' }, radioState.exhausted ? t('p3.radioNoMore') : t('p3.radioQueued', { n: radioState.queued })),
    ),
    h(Button, {
      variant: 'outline',
      disabled: radioState.loading,
      onClick: function () { void p3RadioMore() },
    }, radioState.loading ? t('p3.radioLoading') : t('p3.radioMore')),
  )
}

function P3DiscoverPage(props) {
  var source = props.route.source
  var radioState = useStore(p3RadioStore)
  var playerSnap = usePlayerSnapshot()
  // 上次抓到的推荐 feed：切窗口回来重新挂载时直接显示，不再自动重拉（刷新由用户点）。
  var feedOwner = onlineAccountSession(source)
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
  var fmRequest = useRef(null)
  useEffect(function () {
    setFmBusy(false)
    return function () { fmRequest.current = null }
  }, [source])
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
        }, feedOwner)
        setState(next)
      })
      .catch(function (error) {
        if (cancelled) return
        setState({ phase: 'error', personalFm: [], songs: [], playlists: [], partial: false, error: errorText(error) })
      })
    return function () { cancelled = true }
  }, [source, reload, refreshVersion])

  function startFm(launch, meta) {
    if (fmRequest.current) return
    var before = player.getSnapshot()
    var request = { source: source, launch: launch }
    fmRequest.current = request
    setFmBusy(true)
    p3RadioFetchBatch(request)
      .then(function (tracks) {
        // Do not take playback back from a later user selection.
        var now = player.getSnapshot()
        if (fmRequest.current !== request || now.index !== before.index || !sameQueue(now.queue, before.queue)) return
        if (tracks.length === 0) {
          showToast(t('p3.fmEmpty'))
          return
        }
        var info = meta && typeof meta === 'object' ? meta : {}
        p3RadioStartSession({
          key: String(info.key || 'fm'),
          name: String(info.name || t('p3.personalFm')),
          source: source,
          launch: launch && typeof launch === 'object' ? launch : {},
          tracks: tracks,
        })
      })
      .catch(function (error) { if (fmRequest.current === request) showToast(errorText(error)) })
      .finally(function () {
        if (fmRequest.current !== request) return
        fmRequest.current = null
        setFmBusy(false)
      })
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
      var radioCard = p3RadioCardOfCollection(collection, source)
      startFm(collection.personalFm, { key: radioCard.key, name: radioCard.name })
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
      var fmCover = p3DiscoverCardCover(state.personalFm[0], 'fm')
      cards.push({
        key: 'fm',
        kind: 'fm',
        name: t('p3.personalFm'),
        sub: t('p3.fmCardHint'),
        cover: String((state.personalFm[0] && state.personalFm[0].coverUrl) || ''),
        coverId: fmCover.id,
        coverKind: fmCover.kind,
      })
    }
    if (state.songs.length > 0) {
      var dailyCover = p3DiscoverCardCover(state.songs[0], 'daily')
      cards.push({
        key: 'daily',
        kind: 'daily',
        name: t('p3.dailyRecommendations'),
        sub: state.songs.length + ' ' + t('p3.unitSong'),
        cover: String((state.songs[0] && state.songs[0].coverUrl) || ''),
        coverId: dailyCover.id,
        coverKind: dailyCover.kind,
      })
    }
    state.playlists.forEach(function (collection) { cards.push(p3RadioCardOfCollection(collection, source)) })
  }
  var currentTrack = playerSnap.queue && playerSnap.index >= 0 ? playerSnap.queue[playerSnap.index] || null : null
  var grid = h('div', { className: 'mp-radio-grid' }, cards.map(function (card) {
    var radioPlaying = radioState.active === true && radioState.source === source && radioState.key === card.key
    var coverItem = { coverUrl: card.cover, coverId: card.coverId, coverKind: card.coverKind }
    // 电台正在播时卡片封面直接跟当前播放曲目走（可能是后续批次里的歌）。
    if (radioPlaying && currentTrack !== null && String(currentTrack.coverUrl || '') !== '') {
      var liveCover = p3DiscoverCardCover(currentTrack, card.key)
      coverItem = { coverUrl: String(currentTrack.coverUrl || ''), coverId: liveCover.id, coverKind: liveCover.kind }
    }
    return h('button', {
      key: card.key,
      type: 'button',
      className: 'mp-radio-card',
      disabled: fmBusy && (card.kind === 'fm' || Boolean(card.collection && card.collection.personalFm)),
      onClick: function () {
        if (card.kind === 'fm') { startFm(null, { key: card.key, name: card.name }); return }
        if (card.kind === 'daily') { openDaily(); return }
        openCollection(card.collection)
      },
      title: card.name,
    },
      h('div', { className: 'mp-radio-cover' },
        coverItem.coverUrl ? h('img', { src: p3OnlineCover(coverItem, source, 'playlist'), alt: '', loading: 'lazy', decoding: 'async' }) : null,
        card.kind === 'fm' ? h('span', { className: 'mp-radio-badge' }, 'FM') : null,
        card.kind === 'daily' ? h('span', { className: 'mp-radio-badge' }, t('p3.dailyBadge')) : null,
        radioPlaying ? h('span', { className: 'mp-radio-badge is-playing' }, playerSnap.playing ? t('p3.radioNowPlaying') : t('v2.paused')) : null,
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
  var radioStrip = radioState.active && radioState.source === source
    ? h(P3RadioStrip, { radioState: radioState })
    : null
  return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner' },
    head,
    state.partial ? h('div', { className: 'mp-set-desc' }, t('p3.partialHint')) : null,
    radioStrip,
    grid,
  ))
}

/** 每日推荐页：卡片里点开，歌曲列表来自打开时带过来的那份 FM/日推数据。 */

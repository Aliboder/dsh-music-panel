/**
 * 在线首页与集合页：发现、每日推荐、云盘、在线歌曲/专辑/歌手与订阅按钮。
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
function P3DailyPage(props) {
  var source = props.route.source
  var caps = p3SourceCaps(source)
  var collection = p3Collection.get().daily
  var songs = collection && Array.isArray(collection.songs) ? collection.songs : []
  var supportsStyle = caps.dailyStyleRecommendations === true
  var stylePair = useState({ open: false, groups: [], selection: null, busy: false })
  var style = stylePair[0]
  var setStyle = stylePair[1]

  function closeStyle() {
    setStyle({ open: false, groups: [], selection: null, busy: false })
  }

  function openStyle() {
    setStyle({ open: true, groups: [], selection: null, busy: true })
    getJson(API + 'online/daily-style?provider=' + encodeURIComponent(source))
      .then(function (body) {
        setStyle({
          open: true,
          groups: Array.isArray(body && body.groups) ? body.groups : [],
          selection: body && body.selection && typeof body.selection === 'object' ? body.selection : null,
          busy: false,
        })
      })
      .catch(function (error) {
        closeStyle()
        showToast(errorText(error))
      })
  }

  function toggleTag(group, tag) {
    var groupId = String(group && group.id || '')
    var tagId = String(tag && tag.id || '')
    if (groupId === '' || tagId === '') return
    var current = style.selection && typeof style.selection === 'object' ? style.selection : null
    var tagIds = current && String(current.groupId) === groupId && Array.isArray(current.tagIds) ? current.tagIds.slice() : []
    var at = tagIds.indexOf(tagId)
    if (at >= 0) tagIds.splice(at, 1)
    else tagIds.push(tagId)
    setStyle(Object.assign({}, style, {
      selection: tagIds.length > 0 ? { groupId: groupId, tagIds: tagIds } : null,
    }))
  }

  function saveStyle() {
    if (!style.selection || style.busy) return
    setStyle(Object.assign({}, style, { busy: true }))
    postJson(API + 'online/daily-style', { provider: source, selection: style.selection })
      .then(function () { return getJson(API + 'online/daily-style?provider=' + encodeURIComponent(source)) })
      .then(function (body) {
        var nextSongs = p3OnlineTrackList(Array.isArray(body && body.songs) ? body.songs : [])
        var current = p3Collection.get().daily
        if (current && nextSongs.length > 0) {
          p3Collection.set({ daily: Object.assign({}, current, { songs: nextSongs }) })
        }
        closeStyle()
        showToast(t('p3.dailyStyleSaved'))
      })
      .catch(function (error) {
        setStyle(Object.assign({}, style, { busy: false }))
        showToast(errorText(error))
      })
  }

  var toolbar = supportsStyle
    ? h('div', null,
        h('div', { className: 'mp-daily-bar' },
          h(Button, { variant: 'ghost', onClick: style.open ? closeStyle : openStyle }, style.open ? t('p3.dailyStyleClose') : t('p3.dailyStyle')),
        ),
        style.open
          ? h('div', { className: 'mp-style-panel' },
              style.busy && style.groups.length === 0 ? h('div', { className: 'mp-style-group-name' }, t('p3.loadingMore')) : null,
              !style.busy && style.groups.length === 0 ? h('div', { className: 'mp-style-group-name' }, t('p3.dailyStyleEmpty')) : null,
              style.groups.map(function (group, groupIndex) {
                var tags = Array.isArray(group && group.tags) ? group.tags : []
                var groupId = String(group && group.id || '')
                var name = String(group && (group.name || group.label) || '')
                return h('div', { key: groupId || String(groupIndex), className: 'mp-style-group' },
                  name !== '' ? h('div', { className: 'mp-style-group-name' }, name) : null,
                  h('div', { className: 'mp-style-tags' }, tags.map(function (tag) {
                    var tagId = String(tag && tag.id || '')
                    var on = style.selection !== null && String(style.selection.groupId) === groupId && Array.isArray(style.selection.tagIds) && style.selection.tagIds.indexOf(tagId) >= 0
                    return h('button', {
                      key: tagId,
                      type: 'button',
                      className: cx('mp-style-tag', on && 'is-on'),
                      onClick: function () { toggleTag(group, tag) },
                    }, String(tag && tag.name || tagId))
                  })),
                )
              }),
              h('div', { className: 'mp-style-actions' },
                h(Button, { variant: 'primary', disabled: !style.selection || style.busy === true, onClick: saveStyle }, t('p3.dailyStyleSave')),
              ),
            )
          : null,
      )
    : null

  return h(P3List, {
    items: songs,
    header: h('div', null,
      h(P3PageHead, { title: t('p3.dailyRecommendations'), count: songs.length + ' ' + t('p3.unitSong') }),
      toolbar,
    ),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: {},
    resetKey: 'daily:' + props.route.source + ':' + songs.length,
    empty: h(P3Empty, { icon: 'music', title: t('p3.dailyEmpty'), hint: t('p3.dailyEmptyHint') }),
  })
}

function P3CloudPage(props) {
  var source = props.route.source
  var [state, setState] = useState({ phase: 'loading', items: [], page: 1, loadingMore: false, error: '' })
  var [page, setPage] = useState(1)
  var [reload, setReload] = useState(0)

  useEffect(function () {
    var cancelled = false
    if (page === 1) setState({ phase: 'loading', items: [], page: 1, loadingMore: false, error: '' })
    else setState(function (current) { return Object.assign({}, current, { loadingMore: true, error: '' }) })
    getJson(API + 'online/cloud?provider=' + encodeURIComponent(source) + '&page=' + String(page))
      .then(function (body) {
        if (cancelled) return
        var incoming = p3OnlineTrackList(Array.isArray(body.songs) ? body.songs : [])
        setState(function (current) {
          var merged = page === 1 ? incoming : current.items.concat(incoming)
          return { phase: 'ready', items: merged, page: page, loadingMore: false, error: '', hasMore: body.hasMore === true }
        })
      })
      .catch(function (error) {
        if (cancelled) return
        if (page === 1) setState({ phase: 'error', items: [], page: 1, loadingMore: false, error: errorText(error) })
        else {
          setState(function (current) { return Object.assign({}, current, { loadingMore: false, error: errorText(error) }) })
          showToast(errorText(error))
        }
      })
    return function () { cancelled = true }
  }, [source, page, reload])

  useEffect(function () { setPage(1) }, [source])
  if (state.phase === 'loading') {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }),
      h(P3Skeleton, { count: 8 }),
    ))
  }
  if (state.phase === 'error') {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      p3FailureEmpty({ source: source, error: state.error, retry: function () { setPage(1); setReload(reload + 1) } }),
    )
  }
  if (state.items.length === 0) {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      h(P3Empty, { icon: 'download', title: t('p3.cloudEmpty'), hint: p3SourceLoggedIn(source) ? t('p3.cloudEmptyHintSignedIn') : t('p3.cloudEmptyHint') }),
    )
  }
  var more = state.hasMore === true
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
    resetKey: 'online-cloud:' + source + ':' + reload,
  })
}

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
  var enabled = id !== '' && p3SourceCaps(provider).playlistSubscription === true
  var [subscribed, setSubscribed] = useState(false)
  var [busy, setBusy] = useState(false)
  useEffect(function () {
    if (!enabled) return undefined
    var cancelled = false
    getJson(API + 'online/subscription?provider=' + encodeURIComponent(provider) + '&type=' + encodeURIComponent(type) + '&id=' + encodeURIComponent(id))
      .then(function (body) { if (!cancelled) setSubscribed(body.subscribed === true) })
      .catch(function () { /* a failed status leaves the star off */ })
    return function () { cancelled = true }
  }, [provider, type, id, enabled])
  if (!enabled) return null
  function toggle() {
    if (busy) return
    setBusy(true)
    postJson(API + 'online/subscription', { provider: provider, type: type, id: id, subscribed: !subscribed })
      .then(function (body) { setSubscribed(body.subscribed === true) })
      .catch(function (error) { showToast(errorText(error)) })
      .finally(function () { setBusy(false) })
  }
  return h(Button, { variant: 'ghost', icon: 'star', disabled: busy, onClick: toggle },
    subscribed ? t('p3.subscribed') : t('p3.subscribe'))
}

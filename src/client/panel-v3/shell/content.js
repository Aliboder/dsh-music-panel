/**
 * 内容区：按页签渲染当前页面。
 */

function P3Content(props) {
  var route = useStore(p3RouteStore)
  var collection = useStore(p3CollectionNavStore)
  var selection = useStore(selectionStore)
  var snap = usePlayerSnapshot()
  var statsPage = route.source === 'local' && route.page === 'stats'
  useEffect(function () {
    if (!statsPage) return undefined
    void loadStats(props.library.statsRange || 'all')
    function refresh() {
      var library = libraryStore.get()
      void loadStats(library.statsRange, library.statsActivity.offset, true)
    }
    window.addEventListener('dsh-music:stats', refresh)
    return function () { window.removeEventListener('dsh-music:stats', refresh) }
  }, [statsPage])
  // Folia warms the covers for the rows below the fold while the page is idle.
  useEffect(function () {
    if (typeof mpWhenIdle !== 'function') return undefined
    return mpWhenIdle(function () {
      try {
        p3CurrentTracks(route, props.library, props.online, props.prefs).slice(0, 10).forEach(function (track) {
          var src = typeof trackCoverSrc === 'function' ? trackCoverSrc(track) : ''
          if (!src || typeof Image !== 'function') return
          var image = new Image()
          image.decoding = 'async'
          image.src = src
        })
      } catch (error) {}
    }, 400)
  }, [route.source, route.page, route.param, route.query, route.filter, props.library.tracks, props.online.albums, props.online.playlists])

  var favorites = useMemo(function () { return p3FavoriteSet(props.library.favorites) }, [props.library.favorites])
  var current = snap.queue[snap.index] || null
  var selectedSet = useMemo(function () {
    var set = {}
    ;(selection.paths || []).forEach(function (path) { set[path] = true })
    return set
  }, [selection.paths])
  var filter = route.filter
  var localLoading = route.source === 'local' && (props.library.phase === 'idle' || props.library.phase === 'loading') && (props.library.tracks || []).length === 0
  if (localLoading && !statsPage) {
    return h('main', { className: 'mpv3-content' },
      h(P3GridPage, { route: route, library: props.library, online: props.online, prefs: props.prefs }, h(P3Skeleton, { count: 8 })),
    )
  }
  return h('main', { className: 'mpv3-content' },
    filter ? h('div', { className: 'mpv3-filterbar' },
      h('button', { type: 'button', className: 'mpv3-chip', onClick: function () { p3SetBrowseFilter(null) } },
        icon('folder', 12),
        h('span', null, filter.value),
        icon('close', 12),
      ),
    ) : null,
    h(P3PageSwitch, {
      route: route,
      collection: collection.snapshot && collection.snapshot.stack.length > 0 ? collection.snapshot.stack[collection.snapshot.stack.length - 1] : null,
      library: props.library,
      online: props.online,
      prefs: props.prefs,
      currentPath: current ? current.path : '',
      playing: snap.playing,
      favoriteSet: favorites,
      selectedSet: selectedSet,
    }),
  )
}


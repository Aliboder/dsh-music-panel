/**
 * 内容区：按页签渲染当前页面。
 */

function P3Content(props) {
  var route = useStore(p3RouteStore)
  var main = useRef(null)
  useLayoutEffect(function () { return p3RestoreStaticPosition(main.current, route.restore) }, [route])
  var collection = useStore(p3CollectionNavStore)
  var selection = useStore(selectionStore)
  var snap = usePlayerSnapshot()
  // 歌单和统计可单独读取。曲库索引失败不应盖住这些页面，或清空已有的列表。
  var usesLibrary = p3UsesLibraryIndex(route)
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
    var set = Object.create(null)
    ;(selection.paths || []).forEach(function (path) { set[path] = true })
    return set
  }, [selection.paths])
  var filter = route.filter
  var failed = usesLibrary && props.library.phase === 'error'
  var pending = usesLibrary && (props.library.phase === 'idle' || props.library.phase === 'loading')
  function retryLibrary() { void loadLibrary(false, 'background') }
  if ((pending || failed) && !(props.library.tracks || []).length) {
    return h('main', { className: 'mpv3-content', ref: main },
      h(P3GridPage, { route: route, library: props.library, online: props.online, prefs: props.prefs },
        failed ? h(P3Empty, {
          icon: 'warning', title: t('p3.libraryLoadFailed'),
          hint: t('p3.libraryLoadHint'), hintTitle: props.library.error,
          actions: h(Button, { variant: 'primary', onClick: retryLibrary }, t('p3.retry')),
        }) : h(P3Skeleton, { grid: route.page === 'albums' || route.page === 'artists', count: 8 }),
      ),
    )
  }
  return h('main', { className: 'mpv3-content', ref: main },
    failed ? h('div', { className: 'mpv3-library-status', role: 'status' },
      icon('warning', 16),
      h('span', { title: props.library.error }, t('p3.libraryStale')),
      h(Button, { variant: 'ghost', size: 'sm', onClick: retryLibrary }, t('p3.retry')),
    ) : null,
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


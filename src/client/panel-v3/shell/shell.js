/**
 * 面板外壳：组合顶栏、视图栏、内容区、播放条与队列。
 */
function P3Shell() {
  var route = useStore(p3RouteStore)
  var browse = useStore(p3BrowseStore)
  var search = useStore(p3SearchStore)
  var collection = useStore(p3CollectionNavStore)
  var library = useStore(libraryStore)
  var online = useStore(onlineStore)
  var prefs = usePrefs()
  var snap = usePlayerSnapshot()
  useEffect(function () {
    checkPlayingLikes(snap.queue, snap.index)
  }, [snap.queue, snap.index])
  useEffect(function () {
    function returned() {
      if (document.visibilityState !== 'hidden') checkLikeMoment('window-returned')
    }
    window.addEventListener('focus', returned)
    document.addEventListener('visibilitychange', returned)
    return function () {
      window.removeEventListener('focus', returned)
      document.removeEventListener('visibilitychange', returned)
    }
  }, [])
  useEffect(function () {
    if (route.source !== 'local' && route.page === p3DefaultPage(route.source)) checkLikeMoment('home-entered')
  }, [route.page, route.source])
  var queueOpen = useStore(p3QueueStore).open
  function setQueueOpen(open) {
    p3SetQueueOpen(open)
  }
  var [npOpen, setNpOpen] = useState(false)
  // The player page covers the panel, so its queue is a popover anchored to the
  // control that opened it (rendered by NowPlaying), not the workspace queue.
  var [npQueueOpen, setNpQueueOpen] = useState(false)
  // 选择属于某一个列表：切 Tab / 打开歌单/专辑/歌手 / 搜索 / 换源 / 返回主页时清掉，
  // 否则新页面的顶栏会显示上一页那首歌的编辑栏（issue：选歌后回主页）。
  var selectionViewRef = useRef(null)
  useEffect(function () {
    var key = [
      route.source, route.page, String(route.param || ''),
      route.filter ? String(route.filter.key || route.filter.value || '') : '',
      search.open === true ? '1' : '0', String(search.query || ''),
    ].join('\u0000')
    var previous = selectionViewRef.current
    if (previous === null) {
      selectionViewRef.current = { key: key, snapshot: collection.snapshot }
      return
    }
    if (previous.key === key && previous.snapshot === collection.snapshot) return
    selectionViewRef.current = { key: key, snapshot: collection.snapshot }
    clearSelection()
    cancelRangePick()
  }, [route.source, route.page, route.param, route.filter, search.open, search.query, collection.snapshot])

  var [guideOpen, setGuideOpen] = useState(startupGuideOpen)
  var [onlineNoticeOpen, setOnlineNoticeOpen] = useState(function () {
    return onlineRelaunchNoticeOpen(prefs)
  })
  // Leaving the panel drops its queue: reopening it must not resurrect a stale one.
  useEffect(function () {
    return function () {
      p3SetQueueOpen(false)
    }
  }, [])

  useEffect(function () {
    void loadLibrary(false, 'background')
    void loadFavorites()
    void loadPlaylists()
    void loadConfig()
    void loadProviders()
  }, [])

  // 新版本检查：面板打开后空闲时问一次 Host。Host 有自己的间隔与磁盘缓存，
  // 所以这里不放定时器，也不在每次切页时请求。
  useEffect(function () {
    var timer = window.setTimeout(function () {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
      void checkForUpdate()
    }, 2500)
    return function () { window.clearTimeout(timer) }
  }, [])

  var watchingLibrary = !!(library.config && library.config.watchFolders)
  useEffect(function () {
    if (!library.scanning && !watchingLibrary) return undefined
    var timer = setInterval(pollLibraryIndex, library.scanning ? 550 : 4000)
    return function () { clearInterval(timer) }
  }, [library.scanning, watchingLibrary])

  useEffect(function () {
    return player.subscribeError(function (info) {
      var reason = info && typeof info.reason === 'string' ? info.reason.trim() : ''
      // 失败提示要停到跳下一首之前：停留时长与「失败后延迟跳曲」用同一个常量。
      showToast(
        reason ? t('page.playbackFailed', { reason: reason }) : t('page.playbackFailedNoReason'),
        PlayerOnlineFailure.SKIP_DELAY_MS,
      )
    })
  }, [])

  useEffect(function () {
    if (route.source !== 'local') {
      var previous = onlineStore.get()
      if (previous.playlistsProvider && previous.playlistsProvider !== route.source) clearMyPlaylists()
      if (previous.provider !== route.source) closeOnlinePlaylist()
      onlineStore.set({ provider: route.source })
      void loadProviders()
      // Do not ask for playlists before the provider is hydrated: at app start the
      // request used to race the session restore and leave a permanent error page.
    }
  }, [route.source])

  // Folia: only read an account's collections once the account is known, and re-read
  // when the kept account finishes hydrating. This replaces the old parallel request
  // fired on app start.
  useEffect(function () {
    if (route.source === 'local') return
    var info = p3ProviderMap()[route.source]
    if (!info || info.loggedIn !== true) return
    if (info.status === 'unknown' || info.hydration === 'loading') return
    var state = onlineStore.get()
    if (state.playlistsProvider === route.source
      && (state.playlistsPhase === 'loading' || state.playlistsPhase === 'ready')) return
    void loadMyPlaylists(route.source)
  }, [online.providers, online.providersPhase, route.source])

  useEffect(function () {
    var providers = onlineStore.get().providers || {}
    if (Object.keys(providers).length === 0) return
    if (browse.source !== 'local' && !providers[browse.source]) {
      p3SwitchSource('local')
      return
    }
    var tabs = p3Tabs(browse.source)
    if (tabs.indexOf(browse.tab) < 0) {
      p3SelectBrowseTab(p3DefaultPage(browse.source))
    }
  }, [online.providers, browse.source, browse.tab])


  useEffect(function () {
    function onKey(event) {
      if (event.defaultPrevented || event.isComposing || event.target?.isContentEditable || MP_MODAL_STACK.length) return
      var tag = event.target && event.target.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        if (event.key === 'Escape' && event.target.blur) event.target.blur()
        return
      }
      if (event.key === 'Escape') {
        var hostModal = typeof document !== 'undefined' ? document.querySelector('[role="dialog"][aria-modal="true"]') : null
        if (hostModal !== null && hostModal.closest('.mpv3-root') === null) return
        if (isRangePicking()) { clearSelection(); return }
        if (popLayer()) return
        if (selectionStore.get().active === true) { setSelectionMode(false); return }
        if (queueOpen) { setQueueOpen(false); return }
        if (npQueueOpen) { setNpQueueOpen(false); return }
        if (npOpen) { setNpOpen(false); return }
        if (p3CanGoBack()) { p3GoBack(); return }
        return
      }
      if (event.code === 'Space') {
        if (event.target.closest('button,a,[role=button],[role=slider]')) return
        event.preventDefault()
        player.toggle()
        return
      }
      if ((event.ctrlKey || event.metaKey) && event.key === 'ArrowRight') { event.preventDefault(); player.next(); return }
      if ((event.ctrlKey || event.metaKey) && event.key === 'ArrowLeft') { event.preventDefault(); player.prev(); return }
      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !document.querySelector('[role="dialog"][aria-modal="true"]')) {
        event.preventDefault()
        var input = document.getElementById('p3-search')
        if (input) input.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return function () { window.removeEventListener('keydown', onKey) }
  }, [queueOpen, npOpen, npQueueOpen])

  var current = snap.queue[snap.index] || null

  return h('div', { className: 'mpv3-root' },
    h(P3TopBar, { library: library, online: online }),
    h('div', { className: 'mpv3-workspace' },
      h('div', { className: 'mpv3-main' },
        !search.open && !collection.snapshot ? h(P3ViewBar, { library: library, online: online }) : null,
        route.page === 'search' && route.query ? h(P3SearchSourceTabs, {
          source: route.source, providers: online.providers || {}, hasLocal: !!(library.tracks && library.tracks.length),
          onChange: p3SelectSearchSource,
        }) : null,
        h(P3Content, { library: library, online: online, prefs: prefs }),
      ),
      h(QueuePanel, { open: queueOpen, hasPlayerBar: true, onClose: function () { setQueueOpen(false) }, onLocate: function () { p3LocateCurrent(snap); setQueueOpen(false) } }),
    ),
    h(P3PlayerBar, {
      favoriteSet: p3FavoriteSet(library.favorites),
      queueOpen: queueOpen,
      onToggleQueue: function () { setQueueOpen(!queueOpen) },
      onOpenPlayer: function () { setNpOpen(true); setQueueOpen(false) },
      onLocate: function () { p3LocateCurrent(snap) },
    }),
    h(NowPlaying, {
      open: npOpen,
      favoriteSet: p3FavoriteSet(library.favorites),
      onClose: function () { setNpOpen(false); setNpQueueOpen(false) },
      queueOpen: npQueueOpen,
      onToggleQueue: function () { setNpQueueOpen(!npQueueOpen) },
      onToggleFavorite: function (track) { likeStateOf(track, p3FavoriteSet(library.favorites)).onLike() },
      // Locating from inside the full-screen player must reveal the panel first;
      // otherwise the row scrolls behind the still-open player page.
      onLocate: function () {
        setNpOpen(false)
        setNpQueueOpen(false)
        p3LocateCurrent(snap)
      },
    }),
    h(OverlayRoot),
    h(P3PlaylistDialogHost),
    h(Toast),
    h(StartupGuide, { open: guideOpen, onClose: function (disable) { dismissStartupGuide(disable === true); setGuideOpen(false) } }),
    // Rendered last so the update notice stacks above the first-run guide if both are open.
    h(OnlineRelaunchNotice, {
      open: onlineNoticeOpen,
      onDone: function (dontShow) {
        if (dontShow === true) setPrefs({ onlineRelaunchNoticeAck: ONLINE_RELAUNCH_NOTICE_ID })
        setOnlineNoticeOpen(false)
      },
    }),
  )
}

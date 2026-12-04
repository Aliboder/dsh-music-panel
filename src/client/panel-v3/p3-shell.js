/**
 * panel-v3 shell: top bar, view bar, content, player bar, queue and runtime.
 */

/**
 * One queue panel. Its open state lives here so every entry point asks for the same
 * surface: in-panel buttons toggle it, and from the chat the panel is brought up first
 * because `.mpv3-root` is unmounted while the host keeps the panel hidden.
 */
var p3QueueStore = createStore({ open: false })
/** Last watcher revision seen; 0 until the first poll establishes the baseline. */
var p3LastLibraryRevision = 0

function p3SetQueueOpen(open) {
  p3QueueStore.set({ open: open === true })
}

/** Bring the plugin panel up when the host has it unmounted or hidden (e.g. from chat). */
function p3OpenPanel() {
  if (typeof document === 'undefined') return
  var root = document.querySelector('.mpv3-root')
  // A mounted but hidden panel has no client rects (inactive host tab); click the
  // sidebar row to activate it instead of assuming it is already visible.
  if (root !== null && root.getClientRects().length > 0) return
  var marker = document.querySelector('.mp-side-icon')
  if (marker !== null && typeof marker.click === 'function') {
    // The host row handles the click on an ancestor; a click on the slot bubbles there.
    marker.click()
    return
  }
  var row = document.querySelector('[data-music-panel-row]')
  if (row !== null && typeof row.click === 'function') row.click()
}

/** Open the queue from anywhere, bringing the panel up when it is not mounted. */
function p3OpenQueue() {
  p3SetQueueOpen(true)
  p3OpenPanel()
}

function p3AccountPictureSrc(url) {
  var text = String(url || '')
  if (text === '') return ''
  if (typeof window !== 'undefined' && window.location && window.location.protocol === 'https:') {
    return text.replace(/^http:\/\//i, 'https://')
  }
  return text
}

/** DSH client context, captured in apply(); used to open the plugin's own panel. */
var p3ClientContext = null

/**
 * 让更新角标优先跳到 DSH 的插件面板（dsh-context 的做法：pluginNavigation.openBundle）。
 * 服务不存在或抛错时返回 false，调用方保留原来的外链行为。
 */
function p3OpenPluginPanel() {
  try {
    if (p3ClientContext === null || typeof p3ClientContext.get !== 'function') return false
    var navigation = p3ClientContext.get('pluginNavigation')
    if (navigation === null || navigation === undefined || typeof navigation.openBundle !== 'function') return false
    navigation.openBundle('dsh-music-panel')
    return true
  } catch (error) {
    return false
  }
}

/** 新版本角标：Host 确认有更新时出现；点击优先打开插件面板，打不开再回到 release 页。 */
function P3UpdatePill() {
  var update = useStore(updateStore)
  if (update.updateAvailable !== true || update.latest === '') return null
  var tip = t('update.pillTip', { version: 'v' + update.latest })
  return h('a', {
    className: 'mpv3-update-pill',
    href: 'https://github.com/Aliboder/dsh-music-panel/releases/latest',
    target: '_blank',
    rel: 'noreferrer noopener',
    title: tip,
    'aria-label': tip,
    onClick: function (event) {
      // Same as dsh-context: open the plugin's page in DSH when the navigation service
      // exists; the href stays as the fallback for builds without it.
      if (p3OpenPluginPanel() && event && typeof event.preventDefault === 'function') event.preventDefault()
    },
  },
    icon('download', 12),
    h('span', null, t('update.label')),
    h('strong', null, 'v' + update.latest),
  )
}

function P3TopBar(props) {
  var route = useStore(p3RouteStore)
  var search = useStore(p3SearchStore)
  var collection = useStore(p3CollectionNavStore)
  var online = useStore(onlineStore)
  var prefs = usePrefs()
  var sourceRef = useRef(null)
  var searchRef = useRef(null)
  var [sourceOpen, setSourceOpen] = useState(false)
  var [draft, setDraft] = useState('')
  var [historyOpen, setHistoryOpen] = useState(false)
  var [contactOpen, setContactOpen] = useState(false)
  var source = route.source
  var info = p3SourceInfo(source)
  var meta = p3PageMeta(route, props.library, online, prefs)
  var loggedIn = p3SourceLoggedIn(source)
  var checking = p3SourceChecking(source)
  var avatarUrl = p3AccountPictureSrc(info.avatarUrl)
  var history = Array.isArray(prefs.searchHistory) ? prefs.searchHistory : []
  var sourceItems = p3SourceList().map(function (item) {
    return {
      key: item.id,
      label: item.name,
      logo: item.id === 'local' || item.pending === true ? null : item.id,
      icon: item.id === 'local' ? 'hardDrive' : item.pending === true ? 'server' : null,
      status: item.pending === true ? t('p3.statusLoading') : p3SourceStatus(item.id),
      disabled: item.pending === true,
      active: item.id === source,
    }
  })
  sourceItems.push({ separator: true, key: 'source-sep' })
  sourceItems.push({ key: 'manage', label: t('p3.manageSources'), icon: 'settings' })
  var accountItems = loggedIn
    ? [
        { key: 'relogin', label: t('p3.relogin'), icon: 'refresh' },
        { key: 'logout', label: t('p3.logout'), icon: 'logout', danger: true },
        { key: 'accountSettings', label: t('p3.sourceSettings'), icon: 'settings' },
      ]
    : checking
      ? [
          { key: 'accountSettings', label: t('p3.sourceSettings'), icon: 'settings' },
        ]
      : [
          { key: 'login', label: t('p3.login'), icon: 'user' },
          { key: 'accountSettings', label: t('p3.sourceSettings'), icon: 'settings' },
        ]
  var menuItems = source !== 'local'
    ? accountItems.concat([{ separator: true, key: 'account-sep' }], sourceItems)
    : sourceItems

  // Keep the editable draft separate from the submitted query: typing must not
  // navigate or hit the search APIs; Enter commits, Escape backs out.
  useEffect(function () {
    setDraft(search.open ? String(search.query || '') : '')
    setHistoryOpen(false)
  }, [search.open, search.query])
  useEffect(function () {
    if (!historyOpen || typeof document === 'undefined') return undefined
    function onPointerDown(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) setHistoryOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    return function () {
      document.removeEventListener('pointerdown', onPointerDown, true)
    }
  }, [historyOpen])

  function searchValue() {
    return draft
  }

  function rememberSearch(text) {
    var value = String(text || '').trim()
    if (value === '') return
    var next = [value].concat(
      (Array.isArray(prefs.searchHistory) ? prefs.searchHistory : []).filter(function (item) {
        return item !== value
      }),
    ).slice(0, 8)
    setPrefs({ searchHistory: next })
  }

  function submitSearch(value) {
    var text = String(value || '').trim()
    if (text === '') return
    setDraft(text)
    setHistoryOpen(false)
    rememberSearch(text)
    // Folia commits library/search view changes as a transition so a large result
    // list cannot hold up the input frame.
    if (typeof startTransition === 'function') startTransition(function () { p3SetSearchQuery(text) })
    else p3SetSearchQuery(text)
  }

  function onFocusSearch() {
    if (!search.open && draft.trim() === '' && history.length > 0) setHistoryOpen(true)
  }

  function onChangeSearch(event) {
    var value = event.target.value
    setDraft(value)
    var empty = value.trim() === ''
    setHistoryOpen(!search.open && empty && history.length > 0)
    // Erasing the whole field exits an open result page immediately; everything
    // else waits for Enter instead of firing a request per keystroke.
    if (empty && search.open) p3SetSearchQuery('')
  }

  function onSearchKey(event) {
    // Chinese IME commits with Enter too; never submit the composition.
    if (event.isComposing || event.keyCode === 229) return
    if (event.key === 'Enter') {
      event.preventDefault()
      submitSearch(draft)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      if (historyOpen) {
        setHistoryOpen(false)
        return
      }
      if (p3CanGoBack()) p3GoBack()
      else setDraft('')
    }
  }

  function pickHistory(text) {
    submitSearch(text)
  }

  function removeHistory(text) {
    var next = (Array.isArray(prefs.searchHistory) ? prefs.searchHistory : []).filter(function (item) {
      return item !== text
    })
    setPrefs({ searchHistory: next })
    if (next.length === 0) setHistoryOpen(false)
  }

  function clearHistory() {
    setPrefs({ searchHistory: [] })
    setHistoryOpen(false)
  }

  function clearSearch() {
    setDraft('')
    setHistoryOpen(false)
    if (search.open) p3CloseSearch()
  }

  function pickMenuItem(item) {
    setSourceOpen(false)
    if (!item) return
    if (item.key === 'manage') {
      pushLayer('settings', { tab: 'online' })
      return
    }
    if (item.key === 'login' || item.key === 'relogin') {
      if (source === 'navidrome') pushLayer('settings', { tab: 'online' })
      else pushLayer('login', { provider: source })
      return
    }
    if (item.key === 'logout') {
      postJson(API + 'online/logout', { provider: source }).then(function () {
        void loadProviders()
        showToast(t('p3.loggedOut'))
      }).catch(function (error) { showToast(errorText(error)) })
      return
    }
    if (item.key === 'accountSettings') {
      pushLayer('settings', { tab: 'online' })
      return
    }
    p3SwitchSource(item.key)
  }

  function refresh() {
    if (source === 'local') {
      void loadLibrary(true)
      showToast(t('p3.refreshLocal'))
    } else {
      void loadProviders()
      void loadMyPlaylists(source)
      // 手动刷新才清缓存并让推荐/探索/收藏专辑重读；页签切换与窗口切换都不再自动刷新。
      p3PageRefreshAll(source)
      showToast(t('p3.refreshOnline'))
    }
  }

  return h(
    'header',
    { className: 'mpv3-topbar' },
    h('a', {
      className: 'mpv3-brand',
      href: 'https://github.com/Aliboder/dsh-music-panel',
      target: '_blank',
      rel: 'noreferrer noopener',
      title: t('p3.openGithub'),
      'aria-label': t('p3.openGithub'),
    }, h('img', { src: P3_BRAND_ICON, alt: '', draggable: false })),
    h(P3UpdatePill, null),
    // 返回用宿主的主按钮（DSH 官方 Button / primary），不用自定义样式。
    p3CanGoBack() ? h(Button, {
      variant: 'primary',
      size: 'sm',
      icon: 'back',
      className: 'mpv3-back-btn',
      title: t('page.back'),
      onClick: function () { p3GoBack() },
    }, t('page.back')) : null,
    h('div', { className: 'mpv3-source-wrap' },
      h('button', {
        type: 'button',
        ref: sourceRef,
        className: 'mpv3-source-btn',
        'aria-haspopup': 'menu',
        'aria-expanded': sourceOpen ? 'true' : 'false',
        'aria-label': t('p3.switchSource') + ' · ' + t('p3.account'),
        onClick: function () { setSourceOpen(!sourceOpen) },
        title: t('p3.switchSource'),
      },
        h('span', { className: cx('mpv3-source-avatar', source === 'local' && 'is-local') },
          avatarUrl
            ? h('img', { src: avatarUrl, alt: '' })
            : loggedIn && info.nickname
              ? h('span', { className: 'mpv3-source-initial' }, p3Initial(info.nickname || info.name))
              : source === 'local'
                ? icon('hardDrive', 14)
                : h('span', { className: 'mpv3-source-logo' }, providerLogo(source, 24)),
          source !== 'local' && (avatarUrl || (loggedIn && info.nickname))
            ? h('span', { className: 'mpv3-source-badge' }, providerLogo(source, 14))
            : null,
        ),
        h('span', { className: 'mpv3-source-name' }, p3SourceLabel(source)),
        loggedIn && info.vip === true ? h('span', { className: 'mpv3-source-vip', title: info.vipExpiresAt ? t('p3.vipUntil', { date: info.vipExpiresAt }) : t('p3.vip') }, 'VIP') : null,
        !loggedIn ? h('i', { className: 'mpv3-source-dot' }) : null,
        icon('chevronDown', 12),
      ),
      h(P3Menu, { open: sourceOpen, anchor: sourceRef.current, items: menuItems, align: 'left', onSelect: pickMenuItem, onClose: function () { setSourceOpen(false) } }),
    ),
    h('div', { className: 'mpv3-grow' }),
    // 交流群入口放在顶栏右侧：用宿主 Button 的主按钮样式，比之前的纯文字按钮显眼。
    h(Button, {
      variant: 'primary',
      size: 'sm',
      icon: 'user',
      className: 'mpv3-contact-btn',
      title: t('contact.title'),
      onClick: function () { setContactOpen(true) },
    }, t('contact.join')),
    h('div', {
      ref: searchRef,
      className: 'mpv3-search',
      onBlur: function (event) {
        var next = event.relatedTarget
        if (next === null || next === undefined || !event.currentTarget.contains(next)) setHistoryOpen(false)
      },
    },
      icon('search', 14),
      h('input', {
        id: 'p3-search',
        type: 'search',
        value: searchValue(),
        placeholder: t('p3.searchPlaceholder'),
        autoComplete: 'off',
        onFocus: onFocusSearch,
        onChange: onChangeSearch,
        onKeyDown: onSearchKey,
        'aria-label': t('page.search'),
      }),
      !collection.snapshot && searchValue() !== ''
        ? h('button', { type: 'button', className: 'mpv3-search-clear', title: t('p3.clearSearch'), onClick: clearSearch }, icon('close', 13))
        : null,
      historyOpen && !search.open && searchValue().trim() === '' && history.length > 0
        ? h(
            'div',
            {
              className: 'mpv3-search-history',
            },
            h(
              'div',
              { className: 'mpv3-search-history-head' },
              h('span', { className: 'mpv3-search-history-title' }, t('p3.searchHistory')),
              h(
                'button',
                {
                  type: 'button',
                  className: 'mpv3-search-history-clear',
                  onMouseDown: function (event) { event.preventDefault() },
                  onClick: clearHistory,
                },
                t('p3.clearSearchHistory'),
              ),
            ),
            h(
              'div',
              { className: 'mpv3-search-history-chips' },
              history.map(function (text) {
                return h(
                  'span',
                  { key: text, className: 'mpv3-search-history-chip' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'mpv3-search-history-chip-text',
                      title: text,
                      onMouseDown: function (event) { event.preventDefault() },
                      onClick: function () { pickHistory(text) },
                    },
                    text,
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'mpv3-search-history-chip-remove',
                      title: t('p3.removeSearchHistory'),
                      'aria-label': t('p3.removeSearchHistory'),
                      onMouseDown: function (event) { event.preventDefault() },
                      onClick: function (event) {
                        event.stopPropagation()
                        removeHistory(text)
                      },
                    },
                    icon('close', 11),
                  ),
                )
              }),
            ),
          )
        : null,
    ),
    h(IconButton, { icon: 'settings', size: 16, title: t('page.settings'), onClick: function () { pushLayer('settings') } }),
    contactOpen ? h(P3ContactDialog, { onClose: function () { setContactOpen(false) } }) : null,
  )
}

function P3ViewBar(props) {
  var route = useStore(p3RouteStore)
  var selection = useStore(selectionStore)
  var prefs = usePrefs()
  var sortRef = useRef(null)
  var selectRef = useRef(null)
  var [sortOpen, setSortOpen] = useState(false)
  var [selectOpen, setSelectOpen] = useState(false)
  var source = route.source
  var tabs = p3Tabs(source)
  var active = route.page
  var tracks = p3CurrentTracks(route, props.library, props.online, prefs)
  var selected = (selection.paths || []).map(function (path) {
    return tracks.filter(function (track) { return track.path === path })[0]
  }).filter(Boolean)
  // Selection is for songs of THIS list: if none of the stored paths is on the page
  // (a stale selection from another view), show the normal bar instead of a 0-song editor.
  var selecting = selected.length > 0
  var sortItems
  if (route.source !== 'local' && route.page === 'playlists') {
    sortItems = [
      { key: 'source', label: t('v2.sortSource'), icon: 'list', active: prefs.onlinePlaylistSort !== 'name' && prefs.onlinePlaylistSort !== 'count' },
      { key: 'name', label: t('v2.sortName'), icon: 'sort', active: prefs.onlinePlaylistSort === 'name' },
      { key: 'count', label: t('v2.sortCount'), icon: 'chart', active: prefs.onlinePlaylistSort === 'count' },
    ]
  } else {
    sortItems = [
      { key: 'title', label: t('v2.sortTitle'), icon: 'list', active: prefs.sortBy === 'title' },
      { key: 'artist', label: t('v2.sortArtist'), icon: 'user', active: prefs.sortBy === 'artist' },
      { key: 'duration', label: t('v2.sortDuration'), icon: 'clock', active: prefs.sortBy === 'duration' },
      { key: 'added', label: t('v2.sortAdded'), icon: 'clock', active: prefs.sortBy === 'added' },
      { separator: true, key: 'sep' },
      { key: 'asc', label: t('p3.asc'), icon: 'up', active: prefs.sortDir !== 'desc' },
      { key: 'desc', label: t('p3.desc'), icon: 'down', active: prefs.sortDir === 'desc' },
    ]
  }
  var selectItems = [
    { key: 'all', label: t('v2.selAll'), icon: 'checkCircle' },
    { key: 'none', label: t('v2.selNone'), icon: 'xCircle' },
    { key: 'range', label: t('v2.selRange'), icon: 'target' },
    { key: 'invert', label: t('v2.selInvert'), icon: 'refresh' },
  ]

  function pickSort(item) {
    setSortOpen(false)
    if (!item) return
    if (item.key === 'asc') setPrefs({ sortDir: 'asc' })
    else if (item.key === 'desc') setPrefs({ sortDir: 'desc' })
    else if (item.key === 'source' || item.key === 'name' || item.key === 'count') setPrefs({ onlinePlaylistSort: item.key })
    else setPrefs({ sortBy: item.key === 'duration' ? 'duration' : item.key })
  }

  function pickSelect(item) {
    setSelectOpen(false)
    if (!item) return
    if (item.key === 'all') selectAllIn(tracks)
    else if (item.key === 'none') setSelectionMode(false)
    else if (item.key === 'range') beginRangePick()
    else if (item.key === 'invert') invertSelectionIn(tracks)
  }

  function selectionAction(key) {
    if (key === 'done') { setSelectionMode(false); return }
    if (key === 'play') { if (selected.length > 0) p3PlayList(selected, 0); return }
    if (key === 'like') {
      selected.forEach(function (track) { likeStateOf(track, props.favoriteSet).onLike() })
      return
    }
    if (key === 'add') {
      if (source === 'local' && selected.length > 0) pushLayer('addTo', { paths: selected.map(function (track) { return track.path }) })
      else showToast(t('p3.onlineWriteUnsupported'))
      return
    }
    if (key === 'batch') {
      if (source === 'local' && selected.length > 0) pushLayer('batchEdit', { paths: selected.map(function (track) { return track.path }) })
      else showToast(t('p3.onlineWriteUnsupported'))
      return
    }
    if (key === 'delete') {
      if (source === 'local' && selected.length > 0) {
        pushLayer('confirm', {
          title: t('page.delete'),
          text: t('p3.removeConfirm', { n: selected.length }),
          onConfirm: function () { void removeTracks(selected.map(function (track) { return track.path })) },
        })
      }
      return
    }
  }

  var tabItems = tabs.map(function (tab) { return { value: tab, label: p3PageLabel(tab) } })
  // Tabs stay on their row while songs are selected: the selection actions take the place of
  // the usual right-hand cluster, never the whole bar (the bar used to hide the tabs).
  var tabRow = route.page !== 'search' && tabs.length > 0
    ? h('div', { className: 'mpv3-tabs' }, h(KitSegmentedTabs, {
        items: tabItems,
        value: active,
        size: 'sm',
        label: t('p3.sections'),
        onChange: function (next) { p3SelectBrowseTab(next) },
      }))
    : null
  if (selecting) {
    return h('div', { className: 'mpv3-viewbar' },
      tabRow,
      h('div', { className: 'mpv3-grow' }),
      h('div', { className: 'mpv3-selection-bar' },
        h('strong', { className: 'mpv3-selection-count' }, t('p3.selectedCount', { n: selected.length })),
        h('span', { className: 'mpv3-selection-hint' }, t('p3.selectionMultiHint')),
        h('button', { type: 'button', className: 'mpv3-sel-btn', onClick: function () { selectionAction('play') } }, icon('play', 14), t('page.play')),
        h('button', { type: 'button', className: 'mpv3-sel-btn', onClick: function () { selectionAction('like') } }, icon('heart', 14), t('page.favorite')),
        h('button', { type: 'button', className: 'mpv3-sel-btn', onClick: function () { selectionAction('add') } }, icon('plus', 14), t('p3.addToPlaylist')),
        source === 'local' ? h('button', { type: 'button', className: 'mpv3-sel-btn', onClick: function () { selectionAction('batch') } }, icon('edit', 14), t('page.batchEdit')) : null,
        source === 'local' ? h('button', { type: 'button', className: 'mpv3-sel-btn is-danger', onClick: function () { selectionAction('delete') } }, icon('trash', 14), t('page.delete')) : null,
        h('button', { type: 'button', className: 'mpv3-sel-btn is-primary', onClick: function () { selectionAction('done') } }, t('page.done')),
      ),
    )
  }

  return h('div', { className: 'mpv3-viewbar' },
    tabRow,
    h('div', { className: 'mpv3-grow' }),
    tracks.length > 0 ? h(IconButton, { icon: 'play', size: 16, title: t('page.playAll'), onClick: function () { p3PlayAll(tracks) } }) : null,
    h('div', { className: 'mpv3-menu-anchor', ref: sortRef },
      h(IconButton, { icon: 'sort', size: 16, title: t('page.sort'), onClick: function () { setSortOpen(!sortOpen) } }),
      h(P3Menu, { open: sortOpen, anchor: sortRef.current, items: sortItems, align: 'right', onSelect: pickSort, onClose: function () { setSortOpen(false) } }),
    ),
    tracks.length > 0 ? h('div', { className: 'mpv3-menu-anchor', ref: selectRef },
      h(IconButton, { icon: 'checkCircle', size: 16, title: t('page.select'), onClick: function () { setSelectOpen(!selectOpen) } }),
      h(P3Menu, { open: selectOpen, anchor: selectRef.current, items: selectItems, align: 'right', onSelect: pickSelect, onClose: function () { setSelectOpen(false) } }),
    ) : null,
    route.source === 'local' && route.page === 'playlists' ? h(IconButton, { icon: 'plus', size: 16, title: t('v2.newPlaylist'), onClick: function () { openP3Playlist('create') } }) : null,
  )
}

function P3Content(props) {
  var route = useStore(p3RouteStore)
  var collection = useStore(p3CollectionNavStore)
  var selection = useStore(selectionStore)
  var snap = usePlayerSnapshot()
  var statsPage = route.source === 'local' && route.page === 'stats'
  useEffect(function () {
    if (statsPage) void loadStats(props.library.statsRange || 'all')
  }, [statsPage, props.library.statsRange])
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
  if (localLoading) {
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

function P3SleepChip(props) {
  var remaining = useCountdown(props.deadline)
  if (remaining <= 0) return null
  return h('button', {
    type: 'button',
    className: 'mpv3-chip',
    title: t('v2.sleepCancel'),
    onClick: function () { setPrefs({ sleepTimerMinutes: 0, sleepDeadline: 0 }) },
  }, icon('clock', 12), fmtClock(remaining / 1000))
}

function P3PlayerBar(props) {
  var snap = usePlayerSnapshot()
  var prefs = usePrefs()
  var time = usePlayerTime()
  var [preview, setPreview] = useState(null)
  var current = snap.queue[snap.index] || null
  var duration = effectivePlayerDuration(time.duration, current ? current.durationSec : 0, time.preview === true)
  if (!current) {
    return h('footer', { className: 'mpv3-player is-empty' },
      h('div', { className: 'mpv3-player-track' },
        h('div', { className: 'mpv3-player-cover' }, icon('music', 16)),
        h('div', { className: 'mpv3-player-meta' }, h('div', { className: 'mpv3-player-title' }, t('page.noTrack')), h('div', { className: 'mpv3-player-artist' }, t('p3.pickTrack'))),
      ),
      h('div', { className: 'mpv3-player-center' },
        h(IconButton, { icon: 'prev', size: 17, title: t('page.prev'), disabled: true }),
        h('button', { type: 'button', className: 'mpv3-player-play', disabled: true }, icon('play', 15)),
        h(IconButton, { icon: 'next', size: 17, title: t('page.next'), disabled: true }),
      ),
      h('div', { className: 'mpv3-player-right' }, h(P3SleepChip, { deadline: prefs.sleepDeadline })),
    )
  }
  var like = likeStateOf(current, props.favoriteSet)
  return h('footer', {
    className: 'mpv3-player',
    onClick: function (event) {
      if (event.target.closest('button,input,[role="slider"],.mpv3-queue')) return
      props.onOpenPlayer()
    },
  },
    h('div', { className: 'mpv3-player-seek' }, h(SeekBar, { fallbackDuration: current.durationSec || 0, onPreview: setPreview })),
    h('div', { className: 'mpv3-player-track' },
      h('button', { type: 'button', className: 'mpv3-player-cover', onClick: props.onOpenPlayer, title: t('page.openPlayer') },
        h(Cover, { src: trackCoverSrc(current), iconSize: 16 }),
        snap.playing ? h('span', { className: 'mpv3-player-eq' }, h('i'), h('i'), h('i')) : null,
      ),
      h('div', { className: 'mpv3-player-meta' },
        h('div', { className: 'mpv3-player-title', title: trackTitleOf(current) }, trackTitleOf(current)),
        h('div', { className: 'mpv3-player-artist', title: trackArtistOf(current) }, trackArtistOf(current)),
      ),
      h(IconButton, {
        icon: like.isLiked ? 'heartFill' : 'heart',
        size: 15,
        active: like.isLiked,
        disabled: like.disabled === true,
        title: like.disabled === true ? like.reason : like.isLiked ? t('page.unfavorite') : t('page.favorite'),
        onClick: like.onLike,
      }),
    ),
    h('div', { className: 'mpv3-player-center' },
      // 顺序 → 随机 → 单曲，一个按钮轮转（顺序播放是本机默认态，不亮）。
      h(IconButton, {
        icon: playModeIcon(playModeOf(snap)),
        size: 16,
        active: playModeOf(snap) !== 'sequence',
        title: playModeLabel(playModeOf(snap)),
        onClick: function () { cyclePlayMode(snap) },
      }),
      h(IconButton, { icon: 'prev', size: 17, title: t('page.prev'), onClick: function () { player.prev() } }),
      h('button', { type: 'button', className: 'mpv3-player-play', title: snap.playing ? t('page.pause') : t('page.play'), onClick: function () { player.toggle() } }, icon(snap.playing ? 'pause' : 'play', 15)),
      h(IconButton, { icon: 'next', size: 17, title: t('page.next'), onClick: function () { player.next() } }),
    ),
    h('div', { className: 'mpv3-player-right' },
      h('span', { className: 'mpv3-player-time' }, fmtClock(preview !== null ? preview : time.currentTime) + ' / ' + fmtClock(duration)),
      h(P3SleepChip, { deadline: prefs.sleepDeadline }),
      h(IconButton, { icon: 'target', size: 16, className: 'mpv3-player-locate', title: t('page.locateCurrent'), onClick: props.onLocate }),
      h(VolumeControl, {
        className: 'mpv3-player-vol',
        value: snap.volume,
        muted: snap.muted,
        onChange: function (next) { player.setVolume(next) },
        onMutedChange: function (next) { player.setMuted(next) },
      }),
      h(IconButton, { icon: 'playlist', size: 16, active: props.queueOpen, className: 'mpv3-queue-btn', title: t('page.queue'), onClick: props.onToggleQueue }),
      h(IconButton, { icon: 'chevronDown', size: 16, className: 'mpv3-player-expand', title: t('page.openPlayer'), onClick: props.onOpenPlayer }),
    ),
  )
}

var P3_QUEUE_BANDS = [0, 3, 8, 20, 48]

/**
 * The playing row's index turns into live bars, so the queue says which row is sounding
 * even when the row is scrolled away from the transport. Bars fall back to a quiet static
 * shape while paused; the animation only runs for the visible row.
 */
function P3QueueWave(props) {
  var pair = useState([0.18, 0.3, 0.22, 0.14])
  var levels = pair[0]
  var setLevels = pair[1]
  useEffect(function () {
    if (props.playing !== true) {
      setLevels([0.18, 0.3, 0.22, 0.14])
      return undefined
    }
    var frame = 0
    var last = 0
    function tick(now) {
      frame = requestAnimationFrame(tick)
      if (now - last < 70) return
      last = now
      var data = player.getWave()
      if (data === null || data.length === 0) return
      var next = []
      for (var band = 0; band < P3_QUEUE_BANDS.length - 1; band += 1) {
        var start = P3_QUEUE_BANDS[band]
        var end = Math.min(P3_QUEUE_BANDS[band + 1], data.length)
        var sum = 0
        for (var i = start; i < end; i += 1) sum += data[i]
        var avg = end > start ? sum / (end - start) : 0
        next.push(0.08 + Math.pow(Math.max(0, Math.min(1, (avg - 4) / 240)), 1.3) * 0.92)
      }
      setLevels(next)
    }
    frame = requestAnimationFrame(tick)
    return function () {
      cancelAnimationFrame(frame)
    }
  }, [props.playing])
  return h(
    'span',
    { className: 'mpv3-queue-wave', 'aria-hidden': 'true' },
    levels.map(function (level, index) {
      return h('i', { key: index, style: { height: Math.round(3 + level * 9) + 'px' } })
    }),
  )
}

function P3QueueSeek(props) {
  var time = usePlayerTime()
  var duration = effectivePlayerDuration(time.duration, props.fallbackDuration, time.preview === true)
  var position = duration > 0 ? Math.max(0, Math.min(Number(time.currentTime) || 0, duration)) : 0
  return h('div', { className: 'mpv3-queue-seek' },
    h('span', { className: 'mpv3-queue-time' }, fmtClock(position)),
    h(SeekBar, { fallbackDuration: props.fallbackDuration }),
    h('span', { className: 'mpv3-queue-time' }, fmtClock(duration)),
  )
}

function P3Queue(props) {
  var snap = usePlayerSnapshot()
  var dragFrom = useRef(null)
  var listRef = useRef(null)
  var currentRowRef = useRef(null)
  var clearPair = useState(false)
  var clearArmed = clearPair[0]
  var setClearArmed = clearPair[1]
  var current = snap.queue[snap.index] || null

  // 关闭队列时收起二次确认，下次打开从干净状态开始。
  useEffect(function () {
    if (!props.open) setClearArmed(false)
  }, [props.open])

  // Opening the queue brings the playing row into view (the row before it goes to the top,
  // Folia's alignment). It runs on open only: a row the reader just clicked is already on
  // screen, and re-positioning the list under that click made it jump.
  useEffect(function () {
    if (!props.open) return undefined
    var cancelled = false
    var attempts = 0
    var frame = 0
    var schedule =
      typeof requestAnimationFrame === 'function'
        ? function (fn) { return requestAnimationFrame(fn) }
        : function (fn) { return setTimeout(fn, 16) }
    var unschedule =
      typeof cancelAnimationFrame === 'function'
        ? function (id) { cancelAnimationFrame(id) }
        : function (id) { clearTimeout(id) }
    function place() {
      if (cancelled) return
      var list = listRef.current
      var rowEl = currentRowRef.current
      if (list === null || rowEl === null) return
      // A popover stays display:none until showPopover() runs, so the first measurement can
      // be zero-sized; try the next frames instead of scrolling to nowhere.
      if (list.clientHeight === 0 || rowEl.getBoundingClientRect().height === 0) {
        attempts += 1
        if (attempts < 6) frame = schedule(place)
        return
      }
      var listRect = list.getBoundingClientRect()
      var rowRect = rowEl.getBoundingClientRect()
      if (rowRect.top >= listRect.top && rowRect.bottom <= listRect.bottom) return
      var offset = rowRect.top - listRect.top + list.scrollTop
      var previous = rowEl.previousElementSibling
      var lead = previous !== null && previous.classList && previous.classList.contains('mpv3-queue-row')
        ? previous.getBoundingClientRect().height
        : 0
      list.scrollTop = Math.max(0, Math.round(offset - lead))
    }
    frame = schedule(place)
    return function () {
      cancelled = true
      unschedule(frame)
    }
  }, [props.open])

  useEffect(function () {
    if (!props.open) return undefined
    function onDown(event) {
      var target = event.target
      if (!target || typeof target.closest !== 'function') return
      // Every queue control is ignored here, so clicking the same button again toggles
      // instead of closing on pointerdown and reopening on click.
      if (
        target.closest('.mpv3-queue') ||
        target.closest('.mpv3-queue-btn') ||
        target.closest('.mp-pb-queue-wrap') ||
        target.closest('.mp-composer-cluster')
      ) return
      // A confirmation/dialog opened from the queue should not dismiss it behind the dialog.
      if (target.closest('[role="dialog"]') || target.closest('.mp-overlay')) return
      props.onClose()
    }
    document.addEventListener('pointerdown', onDown, true)
    return function () { document.removeEventListener('pointerdown', onDown, true) }
  }, [props.open, props.onClose])

  if (!props.open) return null

  // Folia's queue shows the queue in its own order: a shuffled queue IS the play order.
  var order = snap.queue.map(function (_, index) { return index })

  function selectQueue(index) {
    if (dragFrom.current !== null) return
    player.select(snap.queue, index)
  }

  function removeAt(index) {
    player.removeQueueAt(index)
  }

  function dropAt(position) {
    var from = dragFrom.current
    dragFrom.current = null
    if (from === null || from === position) return
    var indices = order.slice()
    var moved = indices.splice(from, 1)[0]
    indices.splice(position, 0, moved)
    player.reorderQueue(indices)
  }

  function row(track, index, position, isCurrent) {
    return h('div', {
      key: track.path + ':' + index,
      ref: isCurrent ? currentRowRef : undefined,
      role: 'button',
      tabIndex: 0,
      draggable: true,
      className: cx('mpv3-queue-row', isCurrent && 'is-cur'),
      'aria-current': isCurrent ? 'true' : undefined,
      onClick: function () { selectQueue(index) },
      onKeyDown: function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          selectQueue(index)
        }
      },
      onDragStart: function (event) {
        dragFrom.current = position
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = 'move'
          event.dataTransfer.setData('text/plain', String(position))
        }
      },
      onDragOver: function (event) {
        if (dragFrom.current === null) return
        event.preventDefault()
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'move'
      },
      onDrop: function (event) {
        event.preventDefault()
        dropAt(position)
      },
      onDragEnd: function () { dragFrom.current = null },
    },
      h('span', { className: 'mpv3-queue-idx' }, isCurrent ? h(P3QueueWave, { playing: snap.playing }) : String(position + 1)),
      h('span', { className: 'mpv3-queue-cover' }, h(Cover, { src: trackCoverSrc(track), iconSize: 12 })),
      h('span', { className: 'mpv3-queue-main' }, h('span', { className: 'mpv3-queue-name' }, trackTitleOf(track)), h('span', { className: 'mpv3-queue-artist' }, trackArtistOf(track))),
      h('span', { className: 'mpv3-queue-time' }, fmtClock(track.durationSec || 0)),
      h(IconButton, {
        icon: 'x',
        size: 13,
        title: t('p3.removeFromQueue'),
        className: 'mpv3-queue-remove',
        onClick: function (event) {
          event.stopPropagation()
          removeAt(index)
        },
      }),
    )
  }

  return h('aside', {
    className: cx('mpv3-queue', props.floating === true && 'is-floating', props.className),
    style: props.style,
    role: 'dialog',
    'aria-label': t('page.queue'),
  },
    h('div', { className: 'mpv3-queue-head' },
      h('strong', null, t('page.queue')),
      h('span', null, snap.queue.length + ' ' + t('p3.unitSong') + ' · ' + playModeLabel(playModeOf(snap))),
      h('span', { className: 'mpv3-grow' }),
      snap.queue.length > 0 ? h(IconButton, {
        icon: 'trash',
        size: 15,
        className: 'mpv3-queue-clear',
        title: t('p3.clearQueue'),
        onClick: function () { setClearArmed(true) },
      }) : null,
      h(IconButton, {
        icon: playModeIcon(playModeOf(snap)),
        size: 15,
        className: 'mpv3-queue-mode',
        active: playModeOf(snap) !== 'sequence',
        title: t('p3.playMode') + ': ' + playModeLabel(playModeOf(snap)),
        onClick: function () { cyclePlayMode(snap) },
      }),
      h(IconButton, { icon: 'target', size: 15, title: t('page.locateCurrent'), onClick: function () { props.onLocate() } }),
      h(IconButton, { icon: 'x', size: 15, title: t('page.close'), onClick: props.onClose }),
    ),
    clearArmed
      ? h('div', { className: 'mpv3-queue-confirm', role: 'alertdialog', 'aria-label': t('p3.clearQueue') },
          h('p', { className: 'mpv3-queue-confirm-text' }, t('p3.clearQueueConfirm')),
          h('div', { className: 'mpv3-queue-confirm-actions' },
            h(Button, { variant: 'ghost', onClick: function () { setClearArmed(false) } }, t('page.cancel')),
            h(Button, { variant: 'primary', onClick: function () {
              setClearArmed(false)
              player.clearQueue()
              props.onClose()
            } }, t('page.done')),
          ),
        )
      : null,
    h('div', { className: 'mpv3-queue-list', ref: listRef },
      // The whole queue, in play order, the playing row marked where it stands — the list
      // used to drop everything before the current track, so nothing already played was left.
      order.map(function (index, position) {
        var track = snap.queue[index]
        if (!track) return null
        return row(track, index, position, index === snap.index)
      }),
      snap.queue.length === 0 ? h('div', { className: 'mpv3-queue-empty' }, icon('playlist', 24), h('span', null, t('p3.queueEmpty'))) : null,
    ),
    h('div', { className: 'mpv3-queue-foot' },
      h('div', { className: 'mpv3-queue-transport' },
        h(IconButton, {
          icon: 'prev',
          size: 16,
          title: t('page.prev'),
          disabled: snap.queue.length === 0,
          onClick: function () { player.prev() },
        }),
        h(IconButton, {
          icon: snap.playing ? 'pause' : 'play',
          size: 16,
          title: snap.playing ? t('page.pause') : t('page.play'),
          className: 'mpv3-queue-play',
          onClick: function () { player.toggle() },
        }),
        h(IconButton, {
          icon: 'next',
          size: 16,
          title: t('page.next'),
          disabled: snap.queue.length === 0,
          onClick: function () { player.next() },
        }),
      ),
      h(P3QueueSeek, { fallbackDuration: current && current.durationSec ? current.durationSec : 0 }),
      h(VolumeControl, {
        value: snap.volume,
        muted: snap.muted,
        showValue: true,
        onChange: function (next) { player.setVolume(next) },
        onMutedChange: function (next) { player.setMuted(next) },
      }),
    ),
  )
}

function p3LocateRow(path, attempt, onDone) {
  var rows = Array.prototype.slice.call(document.querySelectorAll('.mpv3-row'))
  var row = null
  for (var i = 0; i < rows.length; i += 1) {
    if (rows[i].dataset && rows[i].dataset.path === path) { row = rows[i]; break }
  }
  if (row !== null) {
    // scrollIntoView also scrolls every ancestor, including the host page; that
    // lifted the whole interface by a few pixels after locate. Scroll only the
    // list viewport and leave the outer page untouched.
    var scroller = typeof row.closest === 'function' ? row.closest('.mpv3-scroll') : null
    if (scroller === null) {
      row.scrollIntoView({ block: 'center' })
    } else {
      var box = scroller.getBoundingClientRect()
      var rect = row.getBoundingClientRect()
      var max = Math.max(0, scroller.scrollHeight - scroller.clientHeight)
      var target = scroller.scrollTop + (rect.top - box.top) - Math.max(0, (box.height - rect.height) / 2)
      scroller.scrollTop = Math.min(max, Math.max(0, target))
    }
    row.classList.add('is-located')
    window.setTimeout(function () { row.classList.remove('is-located') }, 1400)
    if (typeof onDone === 'function') onDone(true)
    return
  }
  // 在线歌单加载需要请求，等页面把行渲染出来再定位；最多等约 4 秒。
  if (attempt < 40) {
    window.setTimeout(function () { p3LocateRow(path, attempt + 1, onDone) }, 100)
    return
  }
  showToast(t('p3.locateNotInPlaylist'))
  if (typeof onDone === 'function') onDone(false)
}

function p3ArmLocateTimeout(token, path, timeoutMs) {
  window.setTimeout(function () {
    var request = p3LocateStore.get()
    if (Number(request.token) !== Number(token) || request.path !== path) return
    p3ClearLocate(token)
    showToast(t('p3.locateNotInPlaylist'))
  }, Number(timeoutMs) > 0 ? Number(timeoutMs) : 15000)
}

function p3LocateCurrent(snap) {
  var current = snap.queue[snap.index] || null
  if (!current) { showToast(t('page.noTrack')); return }
  // The queue item carries its source playlist whenever it was started or queued
  // from a playlist. Fall back to the open playlist / local playlist membership for
  // queue rows created before provenance was stamped.
  var context = p3SourcePlaylistOf(current)
  if (context !== null) {
    var provider = context.source === 'local' ? '' : String(context.provider || '')
    var targetSource = provider || 'local'
    var route = p3RouteStore.get()
    var same = route.page === 'playlist' &&
      (p3PlaylistParamMatches(route.param, context.param || context.id)
        || p3PlaylistParamMatches(context.param || context.id, route.param)) &&
      String(route.source || '') === targetSource
    var token = p3RequestLocate(current.path, context, {
      kind: 'playlist',
      id: String(context.id || context.param || ''),
      source: context.source === 'local' ? 'local' : 'online',
      provider: context.source === 'local' ? '' : String(context.provider || ''),
    })
    if (!same) p3OpenPlaylist(context, provider)
    // The destination page and its virtual list consume the request, load missing
    // pages, scroll the target into the render window, then center and highlight it.
    p3ArmLocateTimeout(token, current.path, 30000)
    return
  }
  // 没有来源歌单（例如从最近播放、搜索或手动队列开始）：回退到最近播放/歌曲页，
  // 但仍然要求虚拟列表先把目标行滚进渲染窗口，不能在 DOM 里空等。
  var source = current.onlineProvider || 'local'
  var token = p3RequestLocate(current.path, null, {
    kind: 'browse',
    source: source,
    page: current.onlineProvider ? 'recent' : 'songs',
  })
  if (source !== p3BrowseStore.get().source) p3SwitchSource(source)
  p3SelectBrowseTab(current.onlineProvider ? 'recent' : 'songs')
  p3ArmLocateTimeout(token, current.path, 8000)
}

function P3Shell() {
  var route = useStore(p3RouteStore)
  var browse = useStore(p3BrowseStore)
  var search = useStore(p3SearchStore)
  var collection = useStore(p3CollectionNavStore)
  var library = useStore(libraryStore)
  var online = useStore(onlineStore)
  var prefs = usePrefs()
  var snap = usePlayerSnapshot()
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
    void loadLibrary(false)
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

  // 自动扫描已导入文件夹: the host watcher bumps a revision after its debounced rescan; the
  // panel polls that number (a few bytes) and re-reads the library when it moves.
  useEffect(function () {
    var timer = setInterval(function () {
      var config = libraryStore.get().config
      if (!config || config.watchFolders !== true) return
      getJson(API + 'library/revision')
        .then(function (body) {
          var revision = Number(body && body.revision) || 0
          if (revision === 0) return
          if (p3LastLibraryRevision === 0) {
            p3LastLibraryRevision = revision
            return
          }
          if (revision !== p3LastLibraryRevision) {
            p3LastLibraryRevision = revision
            void loadLibrary(false)
          }
        })
        .catch(function () {})
    }, 4000)
    return function () {
      clearInterval(timer)
    }
  }, [])

  useEffect(function () {
    return player.subscribeError(function (info) {
      var reason = info && typeof info.reason === 'string' ? info.reason.trim() : ''
      showToast(reason ? t('page.playbackFailed', { reason: reason }) : t('page.playbackFailedNoReason'))
    })
  }, [])

  useEffect(function () {
    if (route.source !== 'local') {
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
      var tag = event.target && event.target.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        if (event.key === 'Escape' && event.target.blur) event.target.blur()
        return
      }
      if (event.key === 'Escape') {
        var hostModal = typeof document !== 'undefined' ? document.querySelector('[role="dialog"][aria-modal="true"]') : null
        if (hostModal !== null && hostModal.closest('.mpv3-root') === null) return
        if (isRangePicking()) { cancelRangePick(); return }
        if (popLayer()) return
        if (selectionStore.get().active === true) { setSelectionMode(false); return }
        if (queueOpen) { setQueueOpen(false); return }
        if (npQueueOpen) { setNpQueueOpen(false); return }
        if (npOpen) { setNpOpen(false); return }
        if (p3CanGoBack()) { p3GoBack(); return }
        return
      }
      if (event.code === 'Space') {
        if (event.target.closest('button')) return
        event.preventDefault()
        player.toggle()
        return
      }
      if ((event.ctrlKey || event.metaKey) && event.key === 'ArrowRight') { event.preventDefault(); player.next(); return }
      if ((event.ctrlKey || event.metaKey) && event.key === 'ArrowLeft') { event.preventDefault(); player.prev(); return }
      if (event.key === '/') {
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
        h(P3Content, { library: library, online: online, prefs: prefs }),
      ),
      h(P3Queue, { open: queueOpen, onClose: function () { setQueueOpen(false) }, onLocate: function () { p3LocateCurrent(snap); setQueueOpen(false) } }),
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

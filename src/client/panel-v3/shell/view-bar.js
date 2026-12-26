/**
 * 视图栏：页签/来源切换与筛选。
 */
// 只滚动标签自身。scrollIntoView 会把外层 DSH 工作区一起带走。
function P3TabStrip(props) {
  var strip = useRef(null)
  var track = useRef(null)
  var [overflow, setOverflow] = useState(false)
  var [edge, setEdge] = useState('left')
  function updateEdge() {
    var el = track.current
    if (el) setEdge(el.scrollLeft < 1 ? 'left' : el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 ? 'right' : '')
  }
  useLayoutEffect(function () {
    var el = track.current
    var wrap = strip.current
    if (!el || !wrap || !el.firstElementChild) return
    function reveal() {
      var wide = el.firstElementChild.scrollWidth > wrap.clientWidth + 1
      setOverflow(wide)
      var active = el.querySelector('[aria-selected="true"]')
      if (wide && active) {
        var bounds = el.getBoundingClientRect()
        var tab = active.getBoundingClientRect()
        if (tab.left < bounds.left) el.scrollLeft += tab.left - bounds.left - 4
        else if (tab.right > bounds.right) el.scrollLeft += tab.right - bounds.right + 4
      }
      updateEdge()
    }
    reveal()
    if (typeof ResizeObserver !== 'function') return
    var observer = new ResizeObserver(reveal)
    observer.observe(wrap)
    observer.observe(el.firstElementChild)
    return function () { observer.disconnect() }
  }, [props.value, props.items.length, overflow])
  function scroll(direction) {
    var el = track.current
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.82 })
  }
  return h('div', { className: cx('mpv3-tab-strip', props.className), 'data-scroll': overflow ? edge || 'middle' : undefined, ref: strip },
    overflow ? h(IconButton, { icon: 'chevronLeft', title: t('p3.scrollLeft'), disabled: edge === 'left', onClick: function () { scroll(-1) } }) : null,
    h('div', { ref: track, className: 'mpv3-tab-track', onScroll: updateEdge },
      h(KitSegmentedTabs, { items: props.items, value: props.value, size: 'sm', label: props.label, onChange: props.onChange })),
    overflow ? h(IconButton, { icon: 'chevronRight', title: t('p3.scrollRight'), disabled: edge === 'right', onClick: function () { scroll(1) } }) : null,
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
  var [savingLikes, setSavingLikes] = useState(false)
  var source = route.source
  var tabs = p3Tabs(source)
  var active = route.page
  var tracks = p3CurrentTracks(route, props.library, props.online, prefs)
  var selected = []
  if (selection.paths && selection.paths.length) {
    var byPath = new Map()
    tracks.forEach(function (track) { byPath.set(track.path, track) })
    selected = selection.paths.map(function (path) { return byPath.get(path) }).filter(Boolean)
  }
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
      ...(source === 'local' && ['songs', 'favorites', 'artist', 'search'].includes(active) ? [
        { key: 'fileName', label: t('library.sortFileName'), icon: 'folder', active: prefs.sortBy === 'fileName' },
        { key: 'fileLastModified', label: t('library.sortModified'), icon: 'clock', active: prefs.sortBy === 'fileLastModified' },
        { key: 'albumTrack', label: t('library.sortPosition'), icon: 'disc', active: prefs.sortBy === 'albumTrack' },
      ] : []),
      { separator: true, key: 'sep' },
      { key: 'asc', label: t('p3.asc'), icon: 'up', active: prefs.sortDir !== 'desc' },
      { key: 'desc', label: t('p3.desc'), icon: 'down', active: prefs.sortDir === 'desc' },
    ]
  }
  var selectItems = [
    { key: 'all', label: t('v2.selAll'), icon: 'checkCircle' },
    { key: 'none', label: t('v2.selNone'), icon: 'x' },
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

  async function likeSelection(targets) {
    if (savingLikes || !targets.length) return
    setSavingLikes(true)
    try {
      var local = targets.filter(function (song) { return !song.onlineProvider })
      var cloud = targets.filter(function (song) { return song.onlineProvider }).map(function (song) {
        return { song: song, session: onlineAccountSession(song.onlineProvider) }
      })
      if (local.length) await setLocalFavorites(local.map(function (song) { return song.path }), true)
      for (var item of cloud) {
        if (!onlineSessionCurrent(item.session)) { showToast(t('batch.accountChanged')); break }
        var result = await toggleLikeTrack(item.song, true)
        if (result?.ok === false) break
      }
    } finally {
      setSavingLikes(false)
    }
  }

  function actionButton(key, label, glyph, run, disabled) {
    return h(Button, { key: key, icon: glyph, title: label, 'aria-label': label, disabled: disabled,
      variant: 'ghost', onClick: run }, h('span', { className: 'mpv3-selection-label' }, label))
  }

  function selectionAction(key) {
    if (key === 'done') { setSelectionMode(false); return }
    if (key === 'play') { if (selected.length > 0) p3PlayList(selected, 0, true); return }
    if (key === 'add') {
      if (source === 'local' && selected.length > 0) pushLayer('addTo', { tracks: selected })
      else if (canAddOnlineSelection(source, selected)) {
        pushLayer('onlineAddTo', { provider: source, songs: selected })
      } else showToast(t('p3.onlineWriteUnsupported'))
      return
    }
    if (key === 'batch') {
      if (source === 'local' && selected.length > 0) pushLayer('batchEdit', { paths: selected.map(function (track) { return track.path }) })
      else showToast(t('p3.onlineWriteUnsupported'))
      return
    }
    if (key === 'remove' && source === 'local') {
      openTrackRemoval(selected.map(function (track) { return track.path }))
    }
  }

  var tabItems = tabs.map(function (tab) { return { value: tab, label: p3PageLabel(tab) } })
  // Tabs stay on their row while songs are selected: the selection actions take the place of
  // the usual right-hand cluster, never the whole bar (the bar used to hide the tabs).
  var tabRow = route.page !== 'search' && tabs.length > 0
    ? h(P3TabStrip, {
        className: 'mpv3-tabs',
        items: tabItems,
        value: active,
        label: t('p3.sections'),
        onChange: function (next) { p3SelectBrowseTab(next) },
      })
    : null
  if (selecting) {
    var favorites = p3FavoriteSet(props.library.favorites)
    var eligible = selected.filter(function (row) { return !row.unavailable && !likeStateOf(row, favorites).disabled })
    var targets = eligible.filter(function (row) { return !likeStateOf(row, favorites).isLiked })
    var alreadyLiked = eligible.length > 0 && !targets.length
    var more = [
      { key: 'all', label: t('v2.selAll'), icon: 'checkCircle', run: function () { selectAllIn(tracks) } },
      { key: 'invert', label: t('v2.selInvert'), icon: 'refresh', run: function () { invertSelectionIn(tracks) } },
    ]
    if (source === 'local' && selected.every(function (row) { return !row.onlineProvider && !row.unavailable })) {
      more.push({ key: 'batch', label: t('page.batchEdit'), icon: 'edit', run: function () { selectionAction('batch') } })
      if (active !== 'playlist') more.push({ key: 'remove', label: t('p3.removeOptions'), icon: 'trash', run: function () { selectionAction('remove') } })
    }
    return h('div', { className: 'mpv3-viewbar' },
      tabRow,
      h('div', { className: 'mpv3-selection-bar' },
        h('strong', { className: 'mpv3-selection-count', role: 'status' }, t('p3.selectedCount', { n: selected.length })),
        h('span', { className: 'mpv3-selection-hint' }, t('p3.rangeHint')),
        actionButton('play', t('page.play'), 'play', function () { selectionAction('play') }),
        eligible.length ? actionButton('like', savingLikes ? t('sheet.saving') : alreadyLiked ? t('p3.alreadyLiked') : t('page.favorite'),
          alreadyLiked ? 'heartFill' : 'heart', function () { void likeSelection(targets) }, savingLikes || alreadyLiked) : null,
        source === 'local' || canAddOnlineSelection(source, selected)
          ? actionButton('add', t('p3.addToPlaylist'), 'plus', function () { selectionAction('add') }) : null,
        h(P3ActionMenu, { label: t('p3.selectionMore'), items: more }),
        h(Button, { variant: 'primary', onClick: function () { selectionAction('done') } }, t('page.done')),
      ),
    )
  }

  return h('div', { className: 'mpv3-viewbar' },
    tabRow,
    h('div', { className: 'mpv3-grow' }),
    source === 'local' && route.page === 'songs' ? h(Button, {
      variant: 'toolbar', icon: 'trash', className: 'mpv3-trash-btn', title: t('v2.trash'), 'aria-label': t('v2.trash'),
      onClick: function () { pushLayer('trash', {}) },
    }, h('span', { className: 'mpv3-tool-label' }, t('v2.trash'))) : null,
    tracks.length > 0 ? h(IconButton, { icon: 'play', size: 16, title: t('page.playAll'), onClick: function () { p3PlayAll(tracks) } }) : null,
    h('div', { className: 'mpv3-menu-anchor', ref: sortRef },
      h(IconButton, { icon: 'sort', size: 16, title: t('page.sort'), haspopup: 'menu', expanded: sortOpen, onClick: function () { setSortOpen(!sortOpen) } }),
      h(P3ActionList, { open: sortOpen, anchorRef: sortRef, items: sortItems, onSelect: pickSort, onClose: function () { setSortOpen(false) } }),
    ),
    tracks.length > 0 ? h('div', { className: 'mpv3-menu-anchor', ref: selectRef },
      h(IconButton, { icon: 'checkCircle', size: 16, title: t('page.select'), haspopup: 'menu', expanded: selectOpen, onClick: function () { setSelectOpen(!selectOpen) } }),
      h(P3ActionList, { open: selectOpen, anchorRef: selectRef, items: selectItems, onSelect: pickSelect, onClose: function () { setSelectOpen(false) } }),
    ) : null,
    route.source === 'local' && route.page === 'playlists' ? h(IconButton, { icon: 'plus', size: 16, title: t('v2.newPlaylist'), onClick: function () { openP3Playlist('create') } }) : null,
  )
}

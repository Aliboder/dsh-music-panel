/**
 * 面板的行/列表/网格组件。
 */

function P3Row(props) {
  var track = props.track
  // 在线歌单这类「整张集合」的页面可以把起播换成自己的取数逻辑（点哪首从哪首起，队列仍是整张）。
  var playListNow = typeof props.playTrack === 'function' ? props.playTrack : p3PlayTrack
  var current = props.currentPath === track.path
  var selected = props.selected === true
  var like = likeStateOf(track, props.favoriteSet)
  var artistNames = trackArtistNames(track)
  var album = track.album || ''
  var title = trackTitleOf(track)
  // Tab 只进入当前行的控件，避免穿过虚拟窗口中还看不到的几十个按钮。
  var actionTab = props.onFocus && props.tabIndex !== 0 ? -1 : undefined
  return h(
    'div',
    {
      className: cx('mpv3-row', current && 'is-cur', selected && 'is-selected'),
      role: 'row',
      'aria-current': current ? 'true' : undefined,
      'aria-selected': selected ? 'true' : 'false',
      'data-path': track.path,
      'data-index': props.index,
      tabIndex: props.tabIndex === 0 ? 0 : -1,
      onFocus: props.onFocus,
      onClick: function (event) {
        if (event.detail > 1) return
        p3SelectTrack(props.list, track, event.metaKey || event.ctrlKey, event.shiftKey)
      },
      onDoubleClick: function (event) {
        if (event.target.closest('button') || track.unavailable) return
        if (current) {
          if (!props.playing) player.toggle()
          return
        }
        playListNow(props.list, track, props.index)
      },
      onContextMenu: function (event) {
        event.preventDefault()
        p3OpenTrackMenu(track, event, props.list, props.onRemove)
      },
      onKeyDown: function (event) {
        // 子按钮的 Enter 应留给浏览器触发该按钮的 click。
        if (event.target !== event.currentTarget || event.defaultPrevented || event.isComposing) return
        if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
          event.preventDefault()
          p3OpenTrackMenu(track, event, props.list, props.onRemove)
          return
        }
        if ((event.ctrlKey || event.metaKey) && event.code === 'Space') {
          event.preventDefault()
          p3SelectTrack(props.list, track, true)
          return
        }
        if (event.key === 'Enter' && !track.unavailable) {
          event.preventDefault()
          playListNow(props.list, track, props.index)
        }
      },
    },
    h('div', { className: 'mpv3-row-cover-wrap' },
      h('div', { className: 'mpv3-row-cover', style: track.hasCover === true || track.onlineProvider ? undefined : { background: p3Gradient(track.title) } },
        h(Cover, { src: props.coverSrc || trackCoverSrc(track, 128), iconSize: 21 }),
      ),
      h('button', {
        type: 'button',
        className: 'mpv3-row-play', tabIndex: actionTab,
        disabled: track.unavailable === true && !current,
        title: current && props.playing ? t('page.pause') : t('page.play'),
        onClick: function (event) {
          event.stopPropagation()
          if (current) player.toggle()
          else playListNow(props.list, track, props.index)
        },
      }, icon(current && props.playing ? 'pause' : 'play', 20)),
      selected ? h('span', { className: 'mpv3-row-check' }, icon('check', 13)) : null,
    ),
    h('div', { className: 'mpv3-row-main' },
      h('div', { className: 'mpv3-row-title' },
        h('span', { className: 'mpv3-row-title-text', title: title }, title),
        Number.isFinite(track.listenCount) ? h(KitTag, null, t('online.rankPlays', { count: track.listenCount })) : null,
        track.unavailable ? h(KitTag, null, p3UnavailableText(track, true)) : null,
        track.qualityHint === 'VIP' ? h('span', { className: 'mpv3-vip' }, 'VIP') : null,
        current && props.playing ? h('span', { className: 'mpv3-eq', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')) : null,
      ),
      h('div', { className: 'mpv3-row-sub' },
        artistNames.length > 0
          ? artistNames.map(function (name, index) {
              return [
                index > 0 ? h('span', { key: 'sep-' + index, className: 'mpv3-artist-sep' }, ' / ') : null,
                h('button', {
                  key: 'artist-' + index, title: name,
                  type: 'button',
                  className: 'mpv3-text-link mpv3-artist-link', tabIndex: actionTab,
                  onClick: function (event) { event.stopPropagation(); p3OpenArtist(track, name, index) },
                }, name),
              ]
            })
          : h('span', null, trackArtistOf(track)),
      ),
    ),
    h('button', {
      type: 'button',
      className: 'mpv3-row-album mpv3-text-link',
      title: album, tabIndex: album ? actionTab : -1, disabled: !album,
      onClick: function (event) { event.stopPropagation(); p3OpenAlbum(track) },
    }, album),
    h('span', { className: 'mpv3-row-time' }, fmtTime(Number(track.durationSec))),
    h('div', { className: 'mpv3-row-acts' },
      h(IconButton, {
        icon: like.isLiked ? 'heartFill' : 'heart',
        size: 20, tabIndex: actionTab,
        active: like.isLiked,
        disabled: like.disabled === true,
        title: like.disabled === true ? like.reason : like.isLiked ? t('page.unfavorite') : t('page.favorite'),
        onClick: function (event) { event.stopPropagation(); like.onLike() },
      }),
      props.onRemove ? h(IconButton, {
        icon: 'trash',
        size: 20, tabIndex: actionTab,
        title: props.onRemove.label || t('p3.removeFromPlaylist'),
        disabled: props.onRemove.pending && props.onRemove.pending(track),
        onClick: function (event) { event.stopPropagation(); props.onRemove(track) },
      }) : null,
      h(IconButton, {
        icon: 'more',
        size: 20, tabIndex: actionTab,
        title: t('page.more'), haspopup: 'menu',
        onClick: function (event) { event.stopPropagation(); p3OpenTrackMenu(track, event, props.list, props.onRemove) },
      }),
    ),
  )
}

// 刷新页面或给行附加来源歌单后，队列与列表可能不再共用对象。
// 在原顺序里数同一首歌出现了几次，只标记列表中对应的那一行。
function p3PlayingListIndex(items, path, snap) {
  if (!path) return -1
  var active = snap.queue[snap.index]
  var first = items.findIndex(function (row) { return row.path === path })
  if (first < 0 || !active || active.path !== path || items[first] === active) return first
  var base = snap.playMode === 'random' ? snap.baseQueue : snap.queue
  var occurrence = 0
  for (var i = 0; i < base.length && base[i] !== active; i++) {
    if (base[i].path === path) occurrence++
  }
  var matched = -1
  for (var j = first; j < items.length; j++) {
    if (items[j] === active) return j
    if (items[j].path === path && occurrence-- === 0) matched = j
  }
  return matched >= 0 ? matched : first
}

function P3List(props) {
  var items = props.items || []
  var locate = useStore(p3LocateStore)
  var route = useStore(p3RouteStore)
  var selection = useStore(selectionStore)
  var selectedSet = useMemo(function () {
    if (props.selectedSet) return props.selectedSet
    var set = Object.create(null)
    ;(selection.paths || []).forEach(function (path) { set[path] = true })
    return set
  }, [props.selectedSet, selection.paths])
  var scrollRef = useRef(null)
  var [scrollTop, setScrollTop] = useState(0)
  var [viewport, setViewport] = useState(600)
  var [headerHeight, setHeaderHeight] = useState(0)
  var [focusRow, setFocusRow] = useState({ path: props.focusPath || items[0]?.path, index: 0 })
  var snap = player.getSnapshot()
  var playingIndex = useMemo(function () {
    return p3PlayingListIndex(items, props.currentPath, snap)
  }, [items, props.currentPath, snap.queue, snap.baseQueue, snap.index])
  var rowHeight = 76

  useLayoutEffect(function () {
    var el = scrollRef.current
    if (!el) return undefined
    function measure() { setViewport(el.clientHeight || 600) }
    measure()
    var observer = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null
    if (observer) observer.observe(el)
    window.addEventListener('resize', measure)
    return function () {
      if (observer) observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  useLayoutEffect(function () {
    var header = scrollRef.current ? scrollRef.current.querySelector('.mpv3-list-header') : null
    if (!header) { setHeaderHeight(0); return }
    var update = function () { setHeaderHeight(header.offsetHeight || 0) }
    update()
    var observer = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null
    if (observer) observer.observe(header)
    return function () { if (observer) observer.disconnect() }
  }, [])

  // Virtual rows live only near the viewport. A locate request first moves the list
  // scroll position to the target index, so the row mounts and p3LocateRow can find it.
  useEffect(function () {
    var path = locate.path
    if (!path) return
    var target = locate.target
    if (target) {
      if (target.kind === 'playlist') {
        var targetSource = target.source === 'local' ? 'local' : String(target.provider || '')
        if (route.page !== 'playlist' || String(route.source) !== targetSource) return
        if (!p3PlaylistParamMatches(route.param, target.id) && !p3PlaylistParamMatches(target.id, route.param)) return
      } else if (target.kind === 'browse') {
        if (route.page !== target.page || String(route.source) !== String(target.source)) return
      }
    }
    var index = path === props.currentPath ? playingIndex : items.findIndex(function (row) { return row.path === path })
    var el = scrollRef.current
    if (index < 0 || !el) return
    var top = headerHeight + index * rowHeight - Math.max(0, (el.clientHeight - rowHeight) / 2)
    var max = Math.max(0, total - el.clientHeight)
    el.scrollTop = Math.min(max, Math.max(0, top))
    setScrollTop(el.scrollTop)
    // The row mounts on the next paint; p3LocateRow then centers and highlights it.
    var attempts = 0
    function highlight() {
      var request = p3LocateStore.get()
      if (request.token !== locate.token || request.path !== path) return
      if (!p3LocateRow(el, index, request)) {
        if (attempts++ < 40) {
          timer = window.setTimeout(highlight, 100)
          return
        }
        showToast(t('p3.locateNotInPlaylist'))
      }
      p3ClearLocate(request.token)
    }
    var timer = window.setTimeout(highlight, 0)
    return function () { window.clearTimeout(timer) }
  }, [locate.token, locate.path, items, props.currentPath, playingIndex, headerHeight, viewport, route.page, route.source, route.param])
  var pendingFocus = useRef(null)
  var restored = useRef(null)
  useLayoutEffect(function () {
    pendingFocus.current = null
    if (scrollRef.current) scrollRef.current.scrollTop = 0
    setScrollTop(0)
  }, [props.resetKey, route])
  useLayoutEffect(function () {
    var position = route.restore
    var el = scrollRef.current
    if (!el || !position || restored.current === position || !items.length || locate.path) return
    // 标题高度参与虚拟行坐标，等实际高度写入后定位一次，分页追加时保留用户的滚动。
    if (el.querySelector('.mpv3-list-header').offsetHeight !== headerHeight) return
    var index = position.path ? mpLibraryTools().resolveGridRestoreIndex({
      target: { entryKey: position.path, fallbackIndex: position.index },
      itemCount: items.length, matchIndexes: null,
      findEntryIndex: function (path) {
        if (items[position.index]?.path === path) return position.index
        return items.findIndex(function (row) { return row.path === path })
      },
    }) : -1
    restored.current = position
    el.scrollTop = index >= 0 ? headerHeight + index * rowHeight - p3VisibleOffset(el, position.offset, rowHeight) : position.top
    setScrollTop(el.scrollTop)
    if (index >= 0) {
      setFocusRow({ path: items[index].path, index: index })
      if (position.focus) pendingFocus.current = { index: index, position: position }
    }
  }, [route, items, headerHeight, locate.path])
  useLayoutEffect(function () {
    var pending = pendingFocus.current
    if (!pending || !scrollRef.current) return
    var row = scrollRef.current.querySelector('.mpv3-vrow[data-index="' + pending.index + '"] .mpv3-row')
    if (!row) return
    pendingFocus.current = null
    if (pending.position) p3RestoreEntryFocus(row, pending.position)
    else row.focus({ preventScroll: true })
  })
  function focusIndex(event) {
    // 以真实焦点为准，不在每次方向键事件中扫描整张歌单。
    var row = event.target.closest('.mpv3-row')
    if (event.target !== event.currentTarget && !row) return false
    var view = scrollRef.current
    var first = Math.max(0, Math.ceil((view.scrollTop - headerHeight) / rowHeight))
    var index = row ? Number(row.dataset.index) : Math.min(first, items.length - 1)
    var step = Math.max(1, Math.floor(view.clientHeight / rowHeight) - 1)
    if (event.key === 'ArrowDown') index = Math.min(items.length - 1, index + (row ? 1 : 0))
    else if (event.key === 'ArrowUp') index = Math.max(0, index - (row ? 1 : 0))
    else if (event.key === 'PageDown') index = Math.min(items.length - 1, index + step)
    else if (event.key === 'PageUp') index = Math.max(0, index - step)
    else if (event.key === 'Home') index = 0
    else if (event.key === 'End') index = items.length - 1
    else return false
    var next = items[index]
    if (!next) return false
    if (event.shiftKey && row && event.target === row) {
      selectTrackIn(items, next, event.ctrlKey || event.metaKey, true, row.dataset.path)
    }
    var mounted = scrollRef.current.querySelector('.mpv3-vrow[data-index="' + index + '"] .mpv3-row')
    pendingFocus.current = mounted ? null : { index: index }
    if (mounted) mounted.focus({ preventScroll: true })
    setFocusRow({ path: next.path, index: index })
    // Home/End 的目标可能还没有挂载，先让虚拟窗口包含目标行。
    var el = scrollRef.current
    if (el) {
      var y = headerHeight + index * rowHeight
      if (y < el.scrollTop) el.scrollTop = y
      else if (y + rowHeight > el.scrollTop + el.clientHeight) el.scrollTop = y + rowHeight - el.clientHeight
      setScrollTop(el.scrollTop)
    }
    return true
  }

  var start = Math.max(0, Math.floor((scrollTop - headerHeight) / rowHeight) - 4)
  var end = Math.min(items.length, Math.ceil((scrollTop + viewport - headerHeight) / rowHeight) + 4)
  var visible = items.slice(start, end)
  var entryIndex = focusRow.index
  if (entryIndex < start || entryIndex >= end || items[entryIndex]?.path !== focusRow.path) {
    var offset = visible.findIndex(function (item) { return item.path === focusRow.path })
    entryIndex = offset >= 0 ? start + offset : Math.max(start, Math.min(end - 1, Math.ceil((scrollTop - headerHeight) / rowHeight)))
  }
  var footerHeight = props.hasMore === true ? 56 : 0
  var total = headerHeight + items.length * rowHeight + footerHeight
  if (items.length === 0) total = headerHeight + 240

  function requestMore() {
    if (props.hasMore !== true || props.loadingMore === true || typeof props.onLoadMore !== 'function') return
    // 各数据源同步拦截重入。只读数据源的忙碌状态，避免快速失败时本地状态卡住。
    props.onLoadMore()
  }

  useEffect(function () {
    if (!props.loadMoreError && props.hasMore === true && items.length > 0 && total <= viewport + 400) requestMore()
  }, [items.length, total, viewport, props.hasMore, props.loadingMore, props.loadMoreError])

  return h(
    'div',
    {
      className: 'mpv3-scroll',
      ref: scrollRef,
      tabIndex: 0,
      onScroll: function (event) {
        var top = event.currentTarget.scrollTop
        // 浏览器负责逐像素滚动。跨过一行才更新虚拟窗口，保留四行预渲染余量。
        setScrollTop(Math.floor(top / rowHeight) * rowHeight)
        if (!props.loadMoreError && top + viewport >= total - 400) requestMore()
      },
      onKeyDown: function (event) {
        if (event.defaultPrevented || event.isComposing || event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a' &&
            (event.target === event.currentTarget || event.target.classList.contains('mpv3-row'))) {
          event.preventDefault()
          cancelRangePick()
          selectAllIn(items)
          return
        }
        if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(event.key)) {
          if (focusIndex(event)) event.preventDefault()
        }
      },
    },
    h('div', { className: 'mpv3-scroll-inner', style: { height: total + 'px' } },
      h('div', { className: 'mpv3-list-header' }, props.header),
      items.length === 0
        ? h('div', { className: 'mpv3-list-empty' }, props.empty)
        : visible.map(function (item, offset) {
            var index = start + offset
            return h('div', {
              key: index + ':' + item.path,
              className: 'mpv3-vrow',
              'data-index': index,
              style: { top: (headerHeight + index * rowHeight) + 'px', height: rowHeight + 'px' },
            }, h(P3Row, {
              track: item,
              index: index,
              list: items,
              currentPath: index === playingIndex ? props.currentPath : null,
              playing: props.playing,
              favoriteSet: props.favoriteSet,
              selected: selectedSet[item.path] === true,
              tabIndex: index === entryIndex ? 0 : -1,
              onFocus: function () { setFocusRow({ path: item.path, index: index }) },
              onRemove: props.onRemove,
              playTrack: props.playTrack,
            }))
          }),
      footerHeight > 0
        ? h('div', { className: 'mpv3-list-footer', style: { top: (headerHeight + items.length * rowHeight) + 'px', height: footerHeight + 'px' } },
            h('div', { className: 'mpv3-more' },
              h(Button, {
                variant: 'ghost',
                disabled: props.loadingMore === true,
                title: props.loadMoreError || '',
                onClick: requestMore,
              }, props.loadingMore === true ? t('p3.loadingMore') : props.loadMoreError ? t('p3.retry') : t('p3.loadMore')),
            ),
          )
        : null,
    ),
  )
}

// 网格由容器决定列数。焦点只移动当前面板，避免宿主外层跟着滚动。
function p3GridKeyDown(event) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  var tile = event.target.closest('.mpv3-grid-item')
  var grid = event.currentTarget
  if (!tile || tile.parentNode !== grid) return
  var index = Number(tile.dataset.index)
  var last = grid.children.length - 1
  var next
  if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = last
  else if (event.key === 'ArrowLeft') next = index - 1
  else if (event.key === 'ArrowRight') next = index + 1
  else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
    var columns = getComputedStyle(grid).gridTemplateColumns.split(' ').length
    next = event.key === 'ArrowUp' ? index - columns : index + columns
    if (next > last && Math.floor(index / columns) < Math.floor(last / columns)) next = last
  } else return
  event.preventDefault()
  event.stopPropagation()
  if (next < 0 || next > last) return
  var card = grid.children[next].querySelector('.mpv3-card')
  p3FocusInView(card)
}

function p3FocusInView(card) {
  card.focus({ preventScroll: true })
  var view = card.closest('.mpv3-scroll')
  if (!view) return
  var rect = card.getBoundingClientRect()
  var bounds = view.getBoundingClientRect()
  if (rect.top < bounds.top + 6) view.scrollTop += rect.top - bounds.top - 6
  else if (rect.bottom > bounds.bottom - 6) view.scrollTop += rect.bottom - bounds.bottom + 6
}

function P3Grid(props) {
  var items = props.items || []
  // 一个网格只保留一个 Tab 入口。移动时只改前后两张，避免重绘整页封面。
  var cursor = useRef(0)
  var current = Math.min(cursor.current, Math.max(0, items.length - 1))
  useLayoutEffect(function () { cursor.current = current }, [current])
  function onFocus(event) {
    var tile = event.target.closest('.mpv3-grid-item')
    if (!tile || tile.parentNode !== event.currentTarget) return
    var index = Number(tile.dataset.index)
    if (cursor.current === index) return
    var previous = event.currentTarget.children[cursor.current]
    if (previous) previous.querySelectorAll('button').forEach(function (button) { button.tabIndex = -1 })
    tile.querySelectorAll('button').forEach(function (button) { button.tabIndex = 0 })
    cursor.current = index
  }
  return h('div', { className: 'mpv3-grid', onKeyDown: p3GridKeyDown, onFocus: onFocus }, items.map(function (item, index) {
    var name = item.name || item.title || ''
    var key = item.key || item.id || name
    var tabIndex = current === index ? 0 : -1
    var play = props.onPlay && item.playable !== false ? t('p3.playNamed', { name: name }) : ''
    var more = props.onMenu && props.menuLabel ? props.menuLabel + ' · ' + name : ''
    return h('div', { key: key, className: cx('mpv3-grid-item', more && 'has-action'), 'data-index': index },
      h('button', {
        type: 'button', tabIndex: tabIndex,
        'data-mp-entry': key,
        className: 'mpv3-card', title: [name, item.subtitle || item.artist].filter(Boolean).join(' · '),
        onClick: function () { props.onOpen(item) },
        onContextMenu: props.onMenu ? function (event) { event.preventDefault(); props.onMenu(item, event) } : undefined,
      },
        h('div', { className: 'mpv3-card-cover', style: { background: p3Gradient(name) } },
          h(P3Artwork, { src: item.coverSrc, glyph: item.glyph, size: 44 }),
        ),
        h('div', { className: 'mpv3-card-title' }, name),
        h('div', { className: 'mpv3-card-sub' }, item.subtitle || item.artist || ''),
      ),
      play ? h('div', { className: 'mpv3-card-overlay' },
        h(Button, { variant: 'primary', size: 'md', className: 'mpv3-card-play', tabIndex: tabIndex, title: play, 'aria-label': play,
          onClick: function () { props.onPlay(item) } }, icon('playSolid', 19)),
      ) : null,
      more ? h(Button, { variant: 'ghost', className: 'mpv3-card-more', tabIndex: tabIndex, icon: 'more', title: more, 'aria-label': more,
        onClick: function (event) { props.onMenu(item, event) } }) : null,
    )
  }))
}


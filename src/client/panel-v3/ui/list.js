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
      onClick: function (event) {
        if (event.detail > 1) return
        p3SelectTrack(props.list, track, event.metaKey || event.ctrlKey, event.shiftKey)
      },
      onDoubleClick: function (event) {
        if (event.target.closest('button') || track.unavailable) return
        playListNow(props.list, track)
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
          playListNow(props.list, track)
        }
      },
    },
    h('div', { className: 'mpv3-row-cover-wrap' },
      h('div', { className: 'mpv3-row-cover', style: track.hasCover === true || track.onlineProvider ? undefined : { background: p3Gradient(track.title) } },
        h(Cover, { src: trackCoverSrc(track, 128), iconSize: 21 }),
      ),
      h('button', {
        type: 'button',
        className: 'mpv3-row-play',
        disabled: track.unavailable === true && !current,
        title: current && props.playing ? t('page.pause') : t('page.play'),
        onClick: function (event) {
          event.stopPropagation()
          if (current) player.toggle()
          else playListNow(props.list, track)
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
                  className: 'mpv3-text-link mpv3-artist-link',
                  onClick: function (event) { event.stopPropagation(); p3OpenArtist(track, name) },
                }, name),
              ]
            })
          : h('span', null, trackArtistOf(track)),
      ),
    ),
    h('button', {
      type: 'button',
      className: 'mpv3-row-album mpv3-text-link',
      title: album,
      onClick: function (event) { event.stopPropagation(); p3OpenAlbum(track) },
    }, album),
    h('span', { className: 'mpv3-row-time' }, fmtClock(track.durationSec || 0)),
    h('div', { className: 'mpv3-row-acts' },
      h(IconButton, {
        icon: like.isLiked ? 'heartFill' : 'heart',
        size: 20,
        active: like.isLiked,
        disabled: like.disabled === true,
        title: like.disabled === true ? like.reason : like.isLiked ? t('page.unfavorite') : t('page.favorite'),
        onClick: function (event) { event.stopPropagation(); like.onLike() },
      }),
      props.onRemove ? h(IconButton, {
        icon: 'trash',
        size: 20,
        title: props.onRemove.label || t('p3.removeFromPlaylist'),
        disabled: props.onRemove.pending && props.onRemove.pending(track),
        onClick: function (event) { event.stopPropagation(); props.onRemove(track) },
      }) : null,
      h(IconButton, {
        icon: 'more',
        size: 20,
        title: t('page.more'), haspopup: 'menu',
        onClick: function (event) { event.stopPropagation(); p3OpenTrackMenu(track, event, props.list, props.onRemove) },
      }),
    ),
  )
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
  var [focusPath, setFocusPath] = useState(props.focusPath || (items[0] ? items[0].path : ''))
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
    var index = -1
    for (var i = 0; i < items.length; i += 1) {
      if (items[i] && items[i].path === path) { index = i; break }
    }
    var el = scrollRef.current
    if (index < 0 || !el) return
    var top = headerHeight + index * rowHeight - Math.max(0, (el.clientHeight - rowHeight) / 2)
    var max = Math.max(0, total - el.clientHeight)
    el.scrollTop = Math.min(max, Math.max(0, top))
    setScrollTop(el.scrollTop)
    // The row mounts on the next paint; p3LocateRow then centers and highlights it.
    var timer = window.setTimeout(function () {
      var request = p3LocateStore.get()
      if (request.token !== locate.token || request.path !== path) return
      p3LocateRow(path, 0, function () { p3ClearLocate(request.token) })
    }, 0)
    return function () { window.clearTimeout(timer) }
  }, [locate.token, items, headerHeight, viewport, route.page, route.source, route.param])
  useLayoutEffect(function () {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
    setScrollTop(0)
  }, [props.resetKey])

  useEffect(function () {
    if (!focusPath && items[0]) setFocusPath(items[0].path)
  }, [items.length])

  var pendingFocus = useRef(null)
  useLayoutEffect(function () {
    var index = pendingFocus.current
    if (index === null || !scrollRef.current) return
    var row = scrollRef.current.querySelector('.mpv3-vrow[data-index="' + index + '"] .mpv3-row')
    if (!row) return
    pendingFocus.current = null
    row.focus({ preventScroll: true })
    row.scrollIntoView({ block: 'nearest' })
  })
  function focusIndex(event) {
    // 以真实焦点为准，不在每次方向键事件中扫描整张歌单。
    var row = event.target.closest('.mpv3-row')
    if (event.target !== event.currentTarget && !row) return false
    var index = row ? Number(row.dataset.index) : Math.max(0, Math.floor((scrollRef.current.scrollTop - headerHeight) / rowHeight))
    index = Math.min(index, items.length - 1)
    if (event.key === 'ArrowDown') index = Math.min(items.length - 1, index + 1)
    else if (event.key === 'ArrowUp') index = Math.max(0, index - 1)
    else if (event.key === 'Home') index = 0
    else if (event.key === 'End') index = items.length - 1
    else return false
    var next = items[index]
    if (!next) return false
    if (event.shiftKey && row && event.target === row) {
      selectTrackIn(items, next, event.ctrlKey || event.metaKey, true, row.dataset.path)
    }
    var mounted = scrollRef.current.querySelector('.mpv3-vrow[data-index="' + index + '"] .mpv3-row')
    pendingFocus.current = mounted ? null : index
    if (mounted) mounted.focus({ preventScroll: true })
    setFocusPath(next.path)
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
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Home' || event.key === 'End') {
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
              key: item.path || index,
              className: 'mpv3-vrow',
              'data-index': index,
              style: { top: (headerHeight + index * rowHeight) + 'px', height: rowHeight + 'px' },
            }, h(P3Row, {
              track: item,
              index: index,
              list: items,
              currentPath: props.currentPath,
              playing: props.playing,
              favoriteSet: props.favoriteSet,
              selected: selectedSet[item.path] === true,
              tabIndex: item.path === focusPath ? 0 : -1,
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

function P3Grid(props) {
  var items = props.items || []
  return h('div', { className: 'mpv3-grid' }, items.map(function (item) {
    return h('button', {
      key: item.key || item.id || item.name,
      type: 'button',
      className: 'mpv3-card', title: [item.name || item.title, item.subtitle || item.artist].filter(Boolean).join(' · '),
      onClick: function () { props.onOpen(item) },
      onContextMenu: props.onMenu ? function (event) { event.preventDefault(); props.onMenu(item, event) } : undefined,
    },
      h('div', { className: 'mpv3-card-cover', style: { background: p3Gradient(item.name || item.title) } },
        h(P3Artwork, { src: item.coverSrc, glyph: item.glyph, size: 44 }),
      ),
      h('div', { className: 'mpv3-card-title' }, item.name || item.title || ''),
      h('div', { className: 'mpv3-card-sub' }, item.subtitle || item.artist || ''),
    )
  }))
}


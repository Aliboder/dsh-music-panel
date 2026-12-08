/**
 * 面板数据层共用的 UI 原语：菜单、页头、空态、骨架、行/列表/网格/大卡。
 */

/* ============================================================
   menus
   ============================================================ */

function P3Menu(props) {
  var open = props.open === true
  var ref = useRef(null)
  var anchorRect = props.anchor && props.anchor.getBoundingClientRect ? props.anchor.getBoundingClientRect() : null
  var [position, setPosition] = useState(null)
  var focusedRef = useRef(false)
  useEffect(function () {
    if (!open || !anchorRect) return undefined
    var menu = ref.current
    if (!menu) return undefined
    var rect = menu.getBoundingClientRect()
    var left = props.align === 'right' ? anchorRect.right - rect.width : anchorRect.left
    var top = anchorRect.bottom + 6
    left = clamp(left, 8, window.innerWidth - rect.width - 8)
    if (top + rect.height > window.innerHeight - 8) top = anchorRect.top - rect.height - 6
    top = clamp(top, 8, window.innerHeight - rect.height - 8)
    setPosition({ left: left, top: top })
    return undefined
  }, [open, props.anchor, props.items])
  function focusAnchor() {
    if (props.anchor && typeof props.anchor.focus === 'function') props.anchor.focus()
  }
  useEffect(function () {
    if (!open) return undefined
    function close(event) {
      if (ref.current && event.target && ref.current.contains(event.target)) return
      if (typeof props.onClose === 'function') props.onClose()
    }
    function key(event) {
      if (event.key === 'Escape' && typeof props.onClose === 'function') {
        props.onClose()
        focusAnchor()
      }
    }
    document.addEventListener('pointerdown', close, true)
    window.addEventListener('keydown', key)
    return function () {
      document.removeEventListener('pointerdown', close, true)
      window.removeEventListener('keydown', key)
    }
  }, [open, props.onClose])
  useEffect(function () {
    if (!open) { focusedRef.current = false; return }
    if (focusedRef.current) return
    var menu = ref.current
    if (!menu) return
    var chosen = menu.querySelector('.mpv3-menu-item.is-on') || menu.querySelector('.mpv3-menu-item:not(:disabled)')
    if (chosen && typeof chosen.focus === 'function') {
      chosen.focus()
      focusedRef.current = true
    }
  }, [open])
  function onMenuKey(event) {
    var entries = Array.prototype.slice.call(event.currentTarget.querySelectorAll('.mpv3-menu-item:not(:disabled)'))
    if (entries.length === 0) return
    var at = entries.indexOf(document.activeElement)
    var last = entries.length - 1
    if (event.key === 'Tab') {
      event.preventDefault()
      if (typeof props.onClose === 'function') props.onClose()
      focusAnchor()
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      entries[at < last ? at + 1 : 0].focus()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      entries[at > 0 ? at - 1 : last].focus()
    } else if (event.key === 'Home') {
      event.preventDefault()
      entries[0].focus()
    } else if (event.key === 'End') {
      event.preventDefault()
      entries[last].focus()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      if (typeof props.onClose === 'function') props.onClose()
      focusAnchor()
    }
  }
  if (!open) return null
  var items = Array.isArray(props.items) ? props.items : []
  return h(
    'div',
    { className: cx('mpv3-menu', props.className), ref: ref, role: 'menu', tabIndex: -1, onKeyDown: onMenuKey, style: position || { left: 8, top: 60, visibility: 'hidden' } },
    items.map(function (item) {
      if (item.separator === true) return h('div', { key: item.key, className: 'mpv3-menu-sep' })
      return h(
        'button',
        {
          key: item.key,
          type: 'button',
          role: 'menuitem',
          className: cx('mpv3-menu-item', item.danger === true && 'is-danger', item.active === true && 'is-on'),
          disabled: item.disabled === true,
          onClick: function () {
            if (typeof props.onSelect === 'function') props.onSelect(item)
          },
        },
        item.logo ? h('span', { className: 'mpv3-menu-logo' }, providerLogo(item.logo, 18)) : item.icon ? icon(item.icon, 15) : null,
        h('span', { className: 'mpv3-menu-label' }, item.label),
        item.active === true ? icon('check', 14) : item.status ? h('span', { className: 'mpv3-menu-status' }, item.status) : null,
      )
    }),
  )
}

/* ============================================================
   shared view parts
   ============================================================ */

function P3PageHead(props) {
  var count = props.count || ''
  return h(
    'div',
    { className: 'mpv3-page-head' },
    h(
      'div',
      { className: 'mpv3-page-head-main' },
      h('h1', { className: 'mpv3-page-title' }, props.title),
      count !== '' ? h('span', { className: 'mpv3-page-count' }, count) : null,
    ),
    props.actions ? h('div', { className: 'mpv3-page-actions' }, props.actions) : null,
  )
}

function P3Empty(props) {
  return h(
    'div',
    { className: 'mpv3-empty-wrap' },
    h(
      'div',
      { className: 'mpv3-empty' },
      icon(props.icon || 'music', 28),
      h('strong', null, props.title || ''),
      props.hint
        ? h('span', { title: props.hintTitle ? String(props.hintTitle) : undefined }, props.hint)
        : null,
      props.actions ? h('div', { className: 'mpv3-empty-actions' }, props.actions) : null,
    ),
  )
}

function P3Skeleton(props) {
  var count = props.count || 8
  var rows = []
  for (var i = 0; i < count; i += 1) {
    rows.push(h('div', { key: i, className: 'mpv3-skeleton-row' },
      h('span', { className: 'mpv3-skeleton mpv3-skeleton-cover' }),
      h('span', { className: 'mpv3-skeleton-main' },
        h('span', { className: 'mpv3-skeleton mpv3-skeleton-line', style: { width: (34 + (i % 3) * 9) + '%' } }),
        h('span', { className: 'mpv3-skeleton mpv3-skeleton-line', style: { width: (18 + (i % 2) * 7) + '%' } }),
      ),
      h('span', { className: 'mpv3-skeleton mpv3-skeleton-time' }),
    ))
  }
  return h('div', { className: 'mpv3-skeleton-list' }, rows)
}

function p3Gradient(text) {
  var hash = 0
  var value = String(text || '')
  for (var i = 0; i < value.length; i += 1) hash = (hash * 31 + value.charCodeAt(i)) | 0
  var index = Math.abs(hash) % 6
  var colors = [
    'linear-gradient(135deg,#4b6bff,#8b5cf6)',
    'linear-gradient(135deg,#ff6b6b,#ffa14a)',
    'linear-gradient(135deg,#0f9b8e,#43e0b0)',
    'linear-gradient(135deg,#f7b733,#fc4a1a)',
    'linear-gradient(135deg,#8e2de2,#4a00e0)',
    'linear-gradient(135deg,#2b5876,#4e4376)',
  ]
  return colors[index]
}

function p3Initial(value) {
  var text = String(value || '').trim()
  if (text === '') return '·'
  return Array.from(text)[0] || '·'
}

function P3Row(props) {
  var track = props.track
  // 在线歌单这类「整张集合」的页面可以把起播换成自己的取数逻辑（点哪首从哪首起，队列仍是整张）。
  var playListNow = typeof props.playTrack === 'function' ? props.playTrack : p3PlayTrack
  var current = props.currentPath === track.path
  var selection = useStore(selectionStore)
  var selected = props.selected === true || (selection.paths || []).indexOf(track.path) >= 0
  var like = likeStateOf(track, props.favoriteSet)
  var artistNames = trackArtistNames(track)
  var album = track.album || ''
  return h(
    'div',
    {
      className: cx('mpv3-row', current && 'is-cur', selected && 'is-selected'),
      role: 'row',
      'aria-selected': selected ? 'true' : 'false',
      'data-path': track.path,
      'data-index': props.index,
      tabIndex: props.tabIndex === 0 ? 0 : -1,
      onClick: function (event) {
        if (event.detail > 1) return
        p3SelectTrack(props.list, track, event.metaKey || event.ctrlKey)
      },
      onDoubleClick: function (event) {
        if (event.target.closest('button')) return
        playListNow(props.list, track)
      },
      onContextMenu: function (event) {
        event.preventDefault()
        p3OpenTrackMenu(track, event, props.list, props.onRemove)
      },
      onKeyDown: function (event) {
        if (event.key === 'Enter') {
          event.preventDefault()
          p3PlayTrack(props.list, track)
        }
      },
    },
    h('div', { className: 'mpv3-row-cover-wrap' },
      h('div', { className: 'mpv3-row-cover', style: track.hasCover === true || track.onlineProvider ? undefined : { background: p3Gradient(track.title) } },
        h(Cover, { src: trackCoverSrc(track), iconSize: 21 }),
      ),
      h('button', {
        type: 'button',
        className: 'mpv3-row-play',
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
        h('span', { className: 'mpv3-row-title-text' }, trackTitleOf(track)),
        track.qualityHint === 'VIP' ? h('span', { className: 'mpv3-vip' }, 'VIP') : null,
        current && props.playing ? h('span', { className: 'mpv3-eq', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')) : null,
      ),
      h('div', { className: 'mpv3-row-sub' },
        artistNames.length > 0
          ? artistNames.map(function (name, index) {
              return [
                index > 0 ? h('span', { key: 'sep-' + index, className: 'mpv3-artist-sep' }, ' / ') : null,
                h('button', {
                  key: 'artist-' + index,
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
        title: t('p3.removeFromPlaylist'),
        onClick: function (event) { event.stopPropagation(); props.onRemove(track) },
      }) : null,
      h(IconButton, {
        icon: 'more',
        size: 20,
        title: t('page.more'),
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
    var set = {}
    ;(selection.paths || []).forEach(function (path) { set[path] = true })
    return set
  }, [selection.paths])
  var scrollRef = useRef(null)
  var [scrollTop, setScrollTop] = useState(0)
  var [viewport, setViewport] = useState(600)
  var [headerHeight, setHeaderHeight] = useState(0)
  var [focusPath, setFocusPath] = useState(props.focusPath || (items[0] ? items[0].path : ''))
  var rowHeight = 76
  var [moreBusy, setMoreBusy] = useState(false)

  useEffect(function () {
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

  useEffect(function () {
    var header = scrollRef.current ? scrollRef.current.querySelector('.mpv3-list-header') : null
    if (!header) { setHeaderHeight(0); return }
    var update = function () { setHeaderHeight(header.offsetHeight || 0) }
    update()
    var observer = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null
    if (observer) observer.observe(header)
    return function () { if (observer) observer.disconnect() }
  }, [props.header, items.length])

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
  useEffect(function () {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
    setScrollTop(0)
  }, [props.resetKey])

  useEffect(function () {
    if (!focusPath && items[0]) setFocusPath(items[0].path)
  }, [items.length])

  function focusIndex(event) {
    var index = 0
    items.forEach(function (item, at) { if (item.path === focusPath) index = at })
    if (event.key === 'ArrowDown') index = Math.min(items.length - 1, index + 1)
    else if (event.key === 'ArrowUp') index = Math.max(0, index - 1)
    else if (event.key === 'Home') index = 0
    else if (event.key === 'End') index = items.length - 1
    else return false
    var next = items[index]
    if (!next) return false
    setFocusPath(next.path)
    requestAnimationFrame(function () {
      var row = scrollRef.current ? scrollRef.current.querySelector('.mpv3-vrow[data-index="' + index + '"] .mpv3-row') : null
      if (row) {
        row.focus({ preventScroll: false })
        row.scrollIntoView({ block: 'nearest' })
      }
    })
    return true
  }

  var start = Math.max(0, Math.floor((scrollTop - headerHeight) / rowHeight) - 4)
  var end = Math.min(items.length, Math.ceil((scrollTop + viewport - headerHeight) / rowHeight) + 4)
  var visible = items.slice(start, end)
  var footerHeight = props.hasMore === true ? 56 : 0
  var total = headerHeight + items.length * rowHeight + footerHeight
  if (items.length === 0) total = headerHeight + 240

  function requestMore() {
    if (props.hasMore !== true || props.loadingMore === true || moreBusy || typeof props.onLoadMore !== 'function') return
    setMoreBusy(true)
    props.onLoadMore()
  }

  useEffect(function () {
    if (props.loadingMore !== true) setMoreBusy(false)
  }, [props.loadingMore, items.length])

  useEffect(function () {
    if (props.hasMore === true && items.length > 0 && total <= viewport + 400) requestMore()
  }, [items.length, total, viewport, props.hasMore, props.loadingMore])

  return h(
    'div',
    {
      className: 'mpv3-scroll',
      ref: scrollRef,
      tabIndex: 0,
      onScroll: function (event) {
        var top = event.currentTarget.scrollTop
        setScrollTop(top)
        if (top + viewport >= total - 400) requestMore()
      },
      onKeyDown: function (event) {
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
                disabled: props.loadingMore === true || moreBusy,
                title: props.loadMoreError || '',
                onClick: requestMore,
              }, props.loadingMore === true || moreBusy ? t('p3.loadingMore') : t('p3.loadMore')),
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
      className: 'mpv3-card',
      onClick: function () { props.onOpen(item) },
      onContextMenu: props.onMenu ? function (event) { event.preventDefault(); props.onMenu(item, event) } : undefined,
    },
      h('div', { className: 'mpv3-card-cover', style: item.coverSrc ? undefined : { background: p3Gradient(item.name || item.title) } },
        item.coverSrc ? h('img', { src: item.coverSrc, alt: '', loading: 'lazy', decoding: 'async' }) : h('span', { className: 'mpv3-card-fallback' }, icon(item.glyph || 'disc', 56)),
      ),
      h('div', { className: 'mpv3-card-title' }, item.name || item.title || ''),
      h('div', { className: 'mpv3-card-sub' }, item.subtitle || item.artist || ''),
    )
  }))
}

function P3Hero(props) {
  return h('div', { className: 'mpv3-hero' },
    h('div', { className: cx('mpv3-hero-cover', props.round && 'is-round'), style: props.coverSrc ? undefined : { background: p3Gradient(props.title) } },
      props.coverSrc ? h('img', { src: props.coverSrc, alt: '', loading: 'lazy', decoding: 'async' }) : h('span', null, p3Initial(props.title)),
    ),
    h('div', { className: 'mpv3-hero-info' },
      h('div', { className: 'mpv3-hero-eyebrow' }, props.eyebrow || ''),
      h('h1', { className: 'mpv3-hero-title' }, props.title),
      h('div', { className: 'mpv3-hero-meta' }, props.meta || null),
      h('div', { className: 'mpv3-hero-actions' }, props.actions || null),
    ),
  )
}


/**
 * DSH 一体化播放卡。封面、正文与页签共享 Folia 的测量和高度过渡。
 * 收起只折叠面板，胶囊与进度条在整个播放页生命周期内保持挂载。
 */
function PlayerSheet(props) {
  var [reduced, setReduced] = useState(MPPanelKit.useKitReducedMotion())
  // 插件的 Folia 动效适配读取系统偏好。即使暂停播放也要响应偏好变化。
  useEffect(function () {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    var query = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!query.addEventListener) return undefined
    function onChange() { setReduced(query.matches) }
    onChange()
    query.addEventListener('change', onChange)
    return function () { query.removeEventListener('change', onChange) }
  }, [])
  var innerProps = Object.assign({}, props, { reduced: reduced })
  // Integrated mode owns the bottom bar and the panel in one persistent surface; it must
  // stay mounted while collapsed so the bar is not swapped for a second control.
  if (props.integrated === true) return h(PlayerSheetInner, innerProps)
  var framer = motion !== null && AnimatePresence !== null
  if (!framer) return props.open === true ? h(PlayerSheetInner, innerProps) : null
  return h(
    AnimatePresence,
    null,
    props.open === true
      ? h(
          PlayerSheetInner,
          Object.assign({}, innerProps, {
            key: 'mp-card-sheet',
            framer: {
              surface: motion.div,
              enter: { opacity: 0, scale: 0.92 },
              shown: { opacity: 1, scale: 1 },
              leave: { opacity: 0, scale: 0.92 },
              transition: MPPanelKit.kitTransition('unfold', reduced),
              leaveTransition: MPPanelKit.kitTransition('move', reduced),
            },
          }),
        )
      : null,
  )
}

/**
 * Folia FloatingPlayerControls.tsx / bottomDock.css 的 compact-capsule-open、close。
 * DSH 的控制条高度跟主题和缩放有关，用实际高度替代 56px。先排好整张卡片，
 * 只移动裁切上沿。用 Web Animations 接续中途反向的点击，收完再释放正文。
 */
function usePlayerDockReveal(open, reduced, surfaceRef) {
  var [retained, setRetained] = useState(open)
  var mounted = open || (retained && !reduced)
  var lastOpen = useRef(open)
  var interrupted = useRef(null)
  useLayoutEffect(function () {
    var changed = lastOpen.current !== open
    lastOpen.current = open
    var from = interrupted.current
    interrupted.current = null
    var surface = surfaceRef.current
    if (!changed || reduced || !surface || typeof surface.animate !== 'function') {
      setRetained(open)
      return undefined
    }

    if (open) setRetained(true)
    // 直接动画 clip-path 时 Chromium 可能仍按首帧拦截点击。动画数值由样式层
    // 计算裁切，露出的页签与点击范围同时更新，内容本身无需逐帧重新布局。
    surface.setAttribute('data-revealing', '')
    var reveal = surface.animate([
      { '--mp-console-fold': from === null ? (open ? '1' : '0') : from },
      { '--mp-console-fold': open ? '0' : '1' },
    ], {
      duration: open ? 420 : 280,
      easing: open ? 'cubic-bezier(0.32, 0.72, 0, 1)' : 'cubic-bezier(0.45, 0, 0.2, 1)',
      fill: 'both',
    })
    function clearReveal() {
      surface.removeAttribute('data-revealing')
      reveal.cancel()
    }
    reveal.onfinish = function () {
      if (open) clearReveal()
      else setRetained(false)
    }
    return function () {
      reveal.onfinish = null
      if (reveal.playState === 'running' || reveal.playState === 'paused') {
        interrupted.current = getComputedStyle(surface).getPropertyValue('--mp-console-fold')
      }
      clearReveal()
    }
  }, [open, mounted, reduced])
  return mounted
}

function PlayerSheetInner(props) {
  var onClose = props.onClose
  var track = props.track || null
  var favoriteSet = props.favoriteSet || {}
  var prefs = usePrefs()
  var ui = useStore(uiStore)
  var online = useStore(onlineStore)
  var snap = usePlayerSnapshot()
  var framer = props.framer || null
  var reduced = props.reduced
  // Folia PanelShell 首帧先测量，封面和正文不会从占位尺寸开始动画。
  var [still, setStill] = useState(true)
  useEffect(function () {
    var frame = requestAnimationFrame(function () { setStill(false) })
    return function () { cancelAnimationFrame(frame) }
  }, [])
  var motionTokens = MPPanelKit.kitMotionTokens(reduced || still)
  // The locally generated theme for this song (null until the page has made one).
  var localThemeState = useMpLocalTheme(typeof props.lyricsPath === 'string' ? props.lyricsPath : '')

  var indexPair = useState(0)
  var index = indexPair[0]
  var setIndex = indexPair[1]
  // Which appearance picker is open under its row (Folia opens one at a time).
  var lookPickerPair = useState('')
  var lookPicker = lookPickerPair[0]
  var setLookPicker = lookPickerPair[1]
  // Collapsible cards on the sheet pages (style parameters start folded).
  var sheetFoldPair = useState({})
  var sheetFolds = sheetFoldPair[0]
  var setSheetFolds = sheetFoldPair[1]

  var machiViewScenePair = useState('auto')
  var machiViewScene = machiViewScenePair[0]
  var setMachiViewScene = machiViewScenePair[1]

  var cardBottom = props.bar ? 32 : props.anchor && props.anchor.bottom >= 0 ? props.anchor.bottom : MP_BOTTOM_GAP
  var rootRef = useRef(null)
  var surfaceRef = useRef(null)
  var barRef = useRef(null)
  var dockRef = useRef(null)
  var contentRef = useRef(null)
  var scrollRef = useRef(null)
  var padRef = useRef(null)
  var queueListRef = useRef(null)
  var underRef = useRef(null)
  var viewport = MPPanelKit.useMeasuredSize(rootRef)
  var barSize = MPPanelKit.useMeasuredSize(barRef)
  var dockSize = MPPanelKit.useMeasuredSize(dockRef)
  var showPage = usePlayerDockReveal(props.open === true, reduced, surfaceRef)
  var content = MPPanelKit.useMeasuredSize(contentRef, showPage ? index : -1)
  var underH = MPPanelKit.useMeasuredSize(underRef).height

  useLayoutEffect(function () {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
    if (padRef.current) padRef.current.scrollTop = 0
  }, [index, showPage])

  var isOnlineTrack = track !== null && Boolean(track.onlineProvider)
  var isNavidromeTrack = isOnlineTrack && track.onlineProvider === 'navidrome'
  // 页签顺序和页面编号独立，歌曲页为 0。
  var TABS = ['sheet.queue', 'sheet.song', 'sheet.lyrics', 'sheet.audio', 'sheet.look']
  var TAB_PAGES = [2, 0, 1, 3, 4]
  var isCover = index === 0

  useEffect(
    function () {
      if (props.open !== true) return undefined
      function onKey(event) {
        if (event.key === 'Escape') {
          event.stopPropagation()
          onClose()
        }
      }
      window.addEventListener('keydown', onKey)
      return function () {
        window.removeEventListener('keydown', onKey)
      }
    },
    [props.open, onClose],
  )

  // The page computes the cover (local file cover or the provider's URL); the card
  // must not read `track.cover`, which the player object never carries.
  var cover = typeof props.cover === 'string' && props.cover !== '' ? props.cover : ''
  // 在线收藏由本组件的 onlineStore 订阅刷新，不依赖播放进度刷新父级。
  var likeInfo = props.like || (props.integrated ? likeStateOf(track, favoriteSet) : null)
  var favorite = likeInfo !== null ? likeInfo.isLiked === true : track !== null && favoriteSet[track.path] === true
  var title = track ? track.title || '' : ''
  var artist = track ? track.artist || '' : ''
  var album = track && track.album ? track.album : ''

  /** DSH icon button: host Tooltip + `.mp-iconbtn` fallback (主题规范 §3.1). */
  function iconButton(key, label, glyph, active) {
    return h(IconButton, {
      key: key,
      icon: glyph,
      size: 17,
      title: label,
      active: active === true,
      disabled: key === 'favorite' && likeInfo !== null && likeInfo.disabled === true,
      onClick: function (event) {
        event.stopPropagation()
        if (typeof props.onAction === 'function') props.onAction(key)
      },
    })
  }

  function metaBlock(compact) {
    return h(
      'div',
      {
        className: 'mp-card-meta',
        style: {
          minWidth: '0',
          flex: '1 1 auto',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: compact ? '0' : '2px',
        },
      },
      h(
        'div',
        {
          style: {
            fontSize: compact ? '14px' : String(Math.round(18 * coverScale)) + 'px',
            fontWeight: '600',
            lineHeight: compact ? '20px' : String(Math.round(26 * coverScale)) + 'px',
            display: '-webkit-box',
            WebkitLineClamp: compact ? '1' : '2',
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            wordBreak: 'break-word',
          },
        },
        title,
      ),
      h(
        'div',
        {
          style: {
            marginTop: compact ? '0' : '2px',
            fontSize: compact ? '12px' : String(Math.round(13 * coverScale)) + 'px',
            lineHeight: compact ? '18px' : String(Math.round(20 * coverScale)) + 'px',
            opacity: '.72',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          },
        },
        artist,
      ),
      !compact && album !== ''
        ? h(
            'div',
            {
              style: {
                fontSize: String(Math.round(12 * coverScale)) + 'px',
                lineHeight: String(Math.round(18 * coverScale)) + 'px',
                opacity: '.5',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              },
            },
            album,
          )
        : null,
    )
  }

  function actionsRow() {
    return h(
      'div',
      {
        className: 'mp-card-actions',
        style: { display: 'flex', alignItems: 'center', gap: '6px', marginTop: '14px', flex: '0 0 auto' },
      },
      // DSH IconButton for the like state (active is the accent), 收藏 and the device.
      iconButton(
        'favorite',
        likeInfo && likeInfo.disabled ? likeInfo.reason : favorite ? t('page.unfavorite') : t('page.favorite'),
        favorite ? 'heartFill' : 'heart',
        favorite,
      ),
      iconButton('addToPlaylist', t('page.addToPlaylist'), 'star', false),
      // The collection the queue came from, like Folia's "playing from" pill.
      props.canLocate === false
        ? null
        : h(
            Button,
            {
              key: 'locate',
              variant: 'ghost',
              icon: 'target',
              title: t('page.locateCurrent'),
              onClick: function (event) {
                event.stopPropagation()
                if (typeof props.onAction === 'function') props.onAction('locate')
              },
            },
            t('page.locateCurrent'),
          ),
      h('div', { style: { flex: '1 1 auto' } }),
      // The output device, not another play control: it opens 设置 · 播放控制, where the
      // sound card row lives (the Folia device list is the same list).
      iconButton('outputDevice', t('sheet.outputDevice'), 'speaker', false),
    )
  }

  // SongHeader sizing and the two transition vocabularies it uses (Folia's
  // `st-t-unfold` for the cover/height morph, `st-t-move`/`st-t-fast` for the fades).
  // The under block is bottom-anchored inside the header, so a fixed reserve slides it up
  // over the cover as soon as the title wraps. Its measured height is the reserve instead;
  // 114px is the one-line case, used for the frame before the measurement lands.
  var underHForLayout = underH > 0 ? underH : 114
  // The card never grows past the viewport: viewport - top margin - real bottom anchor.
  // The cover is capped by the room left after padding, dock, gap and the title block,
  // otherwise a tall cover pushes the dock under the clipped edge on short windows.
  var viewportForLayout = viewport.height || (typeof window !== 'undefined' && window.innerHeight) || 800
  var viewportForWidth = viewport.width || (typeof window !== 'undefined' && window.innerWidth) || 1400
  var panelWidthForLayout = barSize.width || Math.min(448, viewportForWidth - (viewportForWidth <= 560 ? 32 : viewportForWidth <= 760 ? 220 : 260))
  var panelContentWidth = Math.max(220, panelWidthForLayout - MP_PADDING * 2)
  // The panel-wide type scale: every page uses the same width-derived multiplier, not
  // only the song header. Clamped so a narrow popover does not collapse the copy.
  var panelScale = Math.max(1, Math.min(1.35, panelWidthForLayout / 360))
  var layout = playerCardLayout(viewportForLayout, cardBottom, barSize.height, dockSize.height || MP_DOCK_HEIGHT + MP_DOCK_GAP)
  var coverRoom = layout.headerRoom - MP_COVER_GAP - underHForLayout
  var coverSizePx = Math.max(MP_MIN_COVER, Math.min(panelContentWidth, Math.round(viewportForLayout * 0.52), Math.round(coverRoom)))
  var coverBig = String(coverSizePx) + 'px'
  var coverScale = Math.max(1, Math.min(1.45, coverSizePx / 336))
  var headerH = (isCover ? coverSizePx + MP_COVER_GAP + underHForLayout : MP_FOLDED) + 'px'
  var tMorph = 'width var(--st-dur-unfold) var(--st-ease-out), height var(--st-dur-unfold) var(--st-ease-out), border-radius var(--st-dur-unfold) var(--st-ease-out)'
  var tFadeMove = 'opacity var(--st-dur-move) var(--st-ease-out), transform var(--st-dur-move) var(--st-ease-out), visibility var(--st-dur-move)'
  var tFadeFast = 'opacity var(--st-dur-fast) var(--st-ease-standard), transform var(--st-dur-fast) var(--st-ease-standard), visibility var(--st-dur-fast)'

  var header = h(
    'header',
    {
      className: 'mp-card-header',
      style: {
        position: 'relative',
        flex: '0 0 auto',
        height: headerH,
        overflow: 'hidden',
        transition: 'height var(--st-dur-unfold) var(--st-ease-out)',
      },
    },
    // 让封面和歌曲信息保持正常文档流。过渡中信息始终紧跟封面下沿。
    h(
      'div',
      {
        className: 'mp-card-art',
        onClick: isCover
          ? undefined
          : function () {
              selectTab(0)
            },
        style: {
          position: 'relative',
          width: isCover ? coverBig : String(MP_FOLDED) + 'px',
          height: isCover ? coverBig : String(MP_FOLDED) + 'px',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
          borderRadius: isCover ? '10px' : '8px',
          background: 'var(--dsw-alias-bg-layer-2)',
          cursor: isCover ? 'default' : 'pointer',
          zIndex: 1,
          transition: tMorph,
        },
      },
      cover !== ''
        ? h('img', {
            src: cover,
            alt: '',
            draggable: false,
            style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
          })
        : h(
            'div',
            { style: { width: '100%', height: '100%', display: 'grid', placeItems: 'center', opacity: '.5' } },
            icon('music', isCover ? 40 : 20),
          ),
    ),
    // Folded line: title + artist beside the 48px cover.
    h(
      'button',
      {
        type: 'button',
        className: 'mp-card-folded-line',
        inert: isCover || undefined,
        onClick: function () {
          selectTab(0)
        },
        style: {
          position: 'absolute',
          left: '60px',
          right: '44px',
          top: '5px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          border: '0',
          background: 'transparent',
          color: 'inherit',
          font: 'inherit',
          textAlign: 'left',
          padding: '0',
          cursor: 'pointer',
          opacity: isCover ? '0' : '1',
          transform: isCover ? 'translateY(-4px)' : 'translateY(0)',
          visibility: isCover ? 'hidden' : 'visible',
          transition: tFadeMove,
          pointerEvents: isCover ? 'none' : 'auto',
        },
      },
      h(
        'span',
        {
          style: {
            fontSize: '14px',
            fontWeight: '600',
            lineHeight: '20px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            maxWidth: '100%',
          },
        },
        title,
      ),
      h(
        'span',
        {
          style: {
            fontSize: '12px',
            lineHeight: '18px',
            opacity: '.72',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            maxWidth: '100%',
          },
        },
        artist,
      ),
    ),
    // Like: folded form only, at the right end.
    h(
      'button',
      {
        type: 'button',
        className: 'mp-card-like',
        inert: isCover || undefined,
        title: likeInfo && likeInfo.disabled ? likeInfo.reason : favorite ? t('page.unfavorite') : t('page.favorite'),
        disabled: likeInfo !== null && likeInfo.disabled === true,
        onClick: function (event) {
          event.stopPropagation()
          if (typeof props.onAction === 'function') props.onAction('favorite')
        },
        style: {
          position: 'absolute',
          right: '0',
          top: '8px',
          width: '28px',
          height: '28px',
          display: 'grid',
          placeItems: 'center',
          border: '0',
          borderRadius: '999px',
          background: 'transparent',
          color: 'inherit',
          opacity: isCover ? '0' : favorite === true ? '1' : '.6',
          transform: isCover ? 'translateY(-4px)' : 'translateY(0)',
          visibility: isCover ? 'hidden' : 'visible',
          cursor: 'pointer',
          transition: tFadeMove,
          pointerEvents: isCover ? 'none' : 'auto',
        },
      },
      icon(favorite ? 'heartFill' : 'heart', 16),
    ),
    // Big form's own block: meta under the cover, then the action row.
    h(
      'div',
      {
        className: 'mp-card-under',
        inert: !isCover || undefined,
        ref: underRef,
        style: {
          marginInline: '4px',
          marginTop: MP_COVER_GAP + 'px',
          display: 'flex',
          flexDirection: 'column',
          opacity: isCover ? '1' : '0',
          transform: isCover ? 'translateY(0)' : 'translateY(8px)',
          visibility: isCover ? 'visible' : 'hidden',
          transition: isCover ? tFadeMove : tFadeFast,
          pointerEvents: isCover ? 'auto' : 'none',
        },
      },
      metaBlock(false),
      actionsRow(),
    ),
  )
  // 仅构建选中的页。上一页直接复用已提交的元素，淡出期间不再测量或响应输入。
  var pageContent = useMemo(function () {
    if (!showPage || index === 0) return null
    return renderSheetPage({
      index: index, props: props, prefs: prefs, onClose: onClose, integrated: props.integrated,
      track: track, snap: snap, ui: ui, online: online, localThemeState: localThemeState,
      isOnlineTrack: isOnlineTrack, isNavidromeTrack: isNavidromeTrack,
      title: title, cover: cover, album: album, queueListRef: queueListRef,
      sheetFolds: sheetFolds, setSheetFolds: setSheetFolds,
      machiViewScene: machiViewScene, setMachiViewScene: setMachiViewScene,
      lookPicker: lookPicker, setLookPicker: setLookPicker,
    })
  }, [index, showPage, props, prefs, snap, ui, online, localThemeState, sheetFolds, machiViewScene, lookPicker])

  var [leaving, setLeaving] = useState(null)
  function selectTab(next) {
    if (next === index || TAB_PAGES.indexOf(next) < 0) return
    setLeaving(isCover || still || reduced ? null : {
      index: index, content: pageContent, scrollTop: scrollRef.current ? scrollRef.current.scrollTop : 0,
    })
    setIndex(next)
  }

  // CSS 负责从中断时的透明度反向过渡。已移出视口或没有触发 transitionend 时也要释放。
  useEffect(function () {
    if (!leaving) return undefined
    if (reduced || !props.open) { setLeaving(null); return undefined }
    var timer = setTimeout(function () { setLeaving(null) }, MPPanelKit.KIT_MOTION.fast * 1000 + 50)
    return function () { clearTimeout(timer) }
  }, [leaving, reduced, props.open])

  function pageNode(at, children, exiting) {
    var style = {}
    if (at === 2) style['--mp-queue-height'] = playerQueueHeight(snap.queue.length, layout.tabRoom) + 'px'
    if (exiting) {
      style.top = (MP_BODY_UNDER - exiting.scrollTop) + 'px'
      style.insetInline = MP_PADDING + 'px'
    }
    return h('div', {
      key: 'page-' + at,
      ref: exiting ? null : contentRef,
      id: exiting ? undefined : 'mp-card-panel-' + at,
      role: exiting ? undefined : 'tabpanel',
      'aria-labelledby': exiting ? undefined : 'mp-card-tab-' + at,
      'aria-hidden': exiting ? 'true' : undefined,
      inert: exiting ? true : undefined,
      className: cx('mp-card-page', at === 2 && 'mp-card-page-queue', exiting && 'is-leaving'),
      style: style,
      onTransitionEnd: exiting ? function (event) {
        if (event.target === event.currentTarget && event.propertyName === 'opacity') setLeaving(null)
      } : undefined,
    }, children)
  }

  var bodyHeight = isCover ? 0 : layout.bodyTop + Math.min(content.height, layout.tabRoom)

  var body = h(
    'div',
    {
      className: 'mp-card-body-wrap' + (index === 2 ? ' is-queue' : ''),
      style: {
        display: 'flex',
        flexDirection: 'column',
        minHeight: '0',
        overflow: 'hidden',
        height: String(bodyHeight) + 'px',
        marginInline: String(-MP_PADDING) + 'px',
        transition: 'height var(--st-dur-unfold) var(--st-ease-out)',
      },
    },
    h('div', {
      style: {
        height: '.5px',
        flex: '0 0 auto',
        marginTop: String(MP_BODY_GAP) + 'px',
        marginInline: String(MP_PADDING) + 'px',
        background: 'var(--dsw-alias-border-l1)',
      },
    }),
    h(
      'div',
      {
        className: 'mp-card-scroll',
        ref: scrollRef,
        style: {
          minHeight: '0',
          flex: '1 1 auto',
          overflowY: 'auto',
          overflowX: 'hidden',
          overscrollBehavior: 'contain',
          paddingTop: String(MP_BODY_UNDER) + 'px',
          paddingInline: String(MP_PADDING) + 'px',
        },
      },
      leaving ? pageNode(leaving.index, leaving.content, leaving) : null,
      showPage ? pageNode(index, pageContent, null) : null,
    ),
  )

  // The card's pages are the official SegmentedTabs (sm): one control, one visual language.
  // The old custom dock drew its own background and a floating mark; both now come from the
  // host primitive (or its `.mp-segment` fallback).
  var dock = h(
    'div',
    { className: 'mp-card-tabs', style: { marginTop: String(MP_DOCK_GAP) + 'px', flex: '0 0 auto' } },
    h(KitSegmentedTabs, {
      items: TABS.map(function (key, position) {
        var page = TAB_PAGES[position]
        return {
          value: String(page),
          label: t(key),
          id: 'mp-card-tab-' + String(page),
          panelId: 'mp-card-panel-' + String(page),
        }
      }),
      value: String(index),
      size: 'sm',
      label: t('sheet.pages'),
      onChange: function (next) {
        selectTab(Number(next))
      },
    }),
  )

  if (props.integrated === true) {
    return h(
      'div',
      { className: 'mp-console-root', ref: rootRef, style: motionTokens },
      h('div', {
        className: 'mp-console-catcher' + (props.open === true ? ' is-on' : ''),
        onClick: onClose,
      }),
      h(
        'div',
        {
          ref: surfaceRef,
          className: 'mp-console' + (props.open === true ? ' is-open' : ''),
          style: {
            bottom: '32px',
            '--mp-panel-scale': String(panelScale),
            '--mp-transport-height': barSize.height + 'px',
            maxHeight: 'max(240px, calc(90% - ' + String(Math.round((MP_TOP_MARGIN + cardBottom) * 0.9 * 10) / 10) + 'px))',
          },
        },
        h(
          'div',
          {
            className: cx('mp-console-panel', showPage && 'is-mounted'),
            inert: props.open ? undefined : true,
            'aria-hidden': props.open ? undefined : 'true',
          },
          h('div', { className: 'mp-console-panel-inner' },
            h('div', {
              className: 'mp-console-panel-pad',
              ref: padRef,
              style: { maxHeight: (layout.headerRoom + MP_PADDING * 2) + 'px' },
            }, header, body),
            h('div', { className: 'mp-console-dock', ref: dockRef }, dock),
          ),
        ),
        h('div', { className: 'mp-console-transport', ref: barRef }, props.bar || null),
      ),
    )
  }

  return h(FoliaPanelShell, {
    rootRef: rootRef,
    motionTokens: motionTokens,
    framer: framer,
    right: props.anchor && props.anchor.right >= 0 ? String(props.anchor.right) + 'px' : '22px',
    bottom: String(cardBottom) + 'px',
    // The card root is `position:fixed;inset:0` inside the player page, and the fullscreen
    // button (`.mp-np-fs`, top 22 + 36 tall) lives in that same box: 100% is that box's height.
    // Expressing the bound as a percentage keeps the two in one coordinate space, so the card
    // cannot reach the button no matter where the page sits in the window (title bar, scale).
    // 90% of the free height in the card's own coordinate space (see the note above):
    // 0.9 * (100% - top margin - bottom offset) = 90% - 0.9 * (top margin + bottom offset).
    maxHeight: 'max(240px, calc(90% - ' + String(Math.round((MP_TOP_MARGIN + cardBottom) * 0.9 * 10) / 10) + 'px))',
    onClose: onClose,
    header: header,
    body: body,
    dock: dock,
    bar: props.bar || null,
  })
}

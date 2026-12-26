/**
 * DSH 一体化播放卡。封面、正文与页签共享 Folia 的测量和高度过渡。
 * 收起只折叠面板，胶囊与进度条在整个播放页生命周期内保持挂载。
 */
function PlayerSheet(props) {
  // Integrated mode owns the bottom bar and the panel in one persistent surface; it must
  // stay mounted while collapsed so the bar is not swapped for a second control.
  if (props.integrated === true) return h(PlayerSheetInner, props)
  var framer = motion !== null && AnimatePresence !== null
  if (!framer) return props.open === true ? h(PlayerSheetInner, props) : null
  return h(
    AnimatePresence,
    null,
    props.open === true
      ? h(
          PlayerSheetInner,
          Object.assign({}, props, {
            key: 'mp-card-sheet',
            framer: {
              surface: motion.div,
                enter: { opacity: 0, scale: 0.92 },
              shown: { opacity: 1, scale: 1 },
              leave: { opacity: 0, scale: 0.92 },
              transition: { duration: MP_DUR_UNFOLD, ease: MP_EASE_OUT },
              leaveTransition: { duration: MP_DUR_MOVE, ease: MP_EASE_OUT },
              },
          }),
        )
      : null,
  )
}

function PlayerSheetInner(props) {
  var onClose = props.onClose
  var track = props.track || null
  var favoriteSet = props.favoriteSet || {}
  var prefs = usePrefs()
  var ui = useStore(uiStore)
  var library = useStore(libraryStore)
  var online = useStore(onlineStore)
  var snap = usePlayerSnapshot()
  var framer = props.framer || null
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
  var barRef = useRef(null)
  var dockRef = useRef(null)
  var contentRef = useRef(null)
  var scrollRef = useRef(null)
  var queueListRef = useRef(null)
  var underRef = useRef(null)
  var viewport = MPPanelKit.useMeasuredSize(rootRef)
  var barSize = MPPanelKit.useMeasuredSize(barRef)
  var dockSize = MPPanelKit.useMeasuredSize(dockRef)
  var content = MPPanelKit.useMeasuredSize(contentRef, index)
  var underH = MPPanelKit.useMeasuredSize(underRef).height

  useLayoutEffect(function () {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [index])

  // Four pages, one subject each: the song, the lyrics, the sound, the look. The source
  // tab used to follow the song (本地 / 歌词 / server name); it is the lyrics page now, and
  // a server name is a hint inside its source row instead of a tab label.
  var isOnlineTrack = track !== null && Boolean(track.onlineProvider)
  var isNavidromeTrack = isOnlineTrack && track.onlineProvider === 'navidrome'
  // Dock order: queue first, then the song/cover page. The page index stays tied to
  // `bodies` (0 song/cover, 1 lyrics, 2 queue, 3 audio, 4 look), so the tab order and
  // the page number must be mapped separately.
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
  var likeInfo = props.like || null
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
  var coverSizePx = Math.max(140, Math.min(panelContentWidth, Math.round(viewportForLayout * 0.52), Math.round(coverRoom)))
  var coverBig = String(coverSizePx) + 'px'
  var coverScale = Math.max(1, Math.min(1.45, coverSizePx / 336))
  var headerH = (isCover ? coverSizePx + MP_COVER_GAP + underHForLayout : MP_FOLDED) + 'px'
  var tMorph =
    'width ' + MP_DUR_UNFOLD + 's cubic-bezier(.22,1,.36,1), height ' + MP_DUR_UNFOLD +
    's cubic-bezier(.22,1,.36,1), border-radius ' + MP_DUR_UNFOLD + 's cubic-bezier(.22,1,.36,1)'
  var tFadeMove =
    'opacity ' + MP_DUR_MOVE + 's cubic-bezier(.22,1,.36,1), transform ' + MP_DUR_MOVE +
    's cubic-bezier(.22,1,.36,1), visibility ' + MP_DUR_MOVE + 's'
  var tFadeFast =
    'opacity ' + MP_DUR_FAST + 's cubic-bezier(.4,0,.2,1), transform ' + MP_DUR_FAST +
    's cubic-bezier(.4,0,.2,1), visibility ' + MP_DUR_FAST + 's'

  var header = h(
    'header',
    {
      className: 'mp-card-header',
      style: {
        position: 'relative',
        flex: '0 0 auto',
        height: headerH,
        overflow: 'hidden',
        transition: 'height ' + MP_DUR_UNFOLD + 's cubic-bezier(.22,1,.36,1)',
      },
    },
    // Cover: the same element at two sizes.
    h(
      'div',
      {
        className: 'mp-card-art',
        onClick: isCover
          ? undefined
          : function () {
              setIndex(0)
            },
        style: {
          position: 'absolute',
          left: '0',
          top: '0',
          width: isCover ? coverBig : String(MP_FOLDED) + 'px',
          height: isCover ? coverBig : String(MP_FOLDED) + 'px',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
          borderRadius: isCover ? '10px' : '8px',
          background: 'var(--dsw-alias-bg-layer-2)',
          cursor: isCover ? 'default' : 'pointer',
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
        onClick: function () {
          setIndex(0)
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
        ref: underRef,
        style: {
          position: 'absolute',
          left: '4px',
          right: '4px',
          bottom: '0',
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
  // ── panes ────────────────────────────────────────────────────────────────
  // Content mirrors Folia's panelTab/*: the playing song's files (local), the
  // sound/appearance/theme groups (controls), the queue, and the streaming account.

  // PanelRow (the panel's own 44px row) and FactList (a name/value grid) from Folia.
  /** Folia's `‹ glyph name / value ›` row: the whole line opens the picker. */
  var sheetTuning = createSheetTuning({ prefs: prefs, onClose: onClose, integrated: props.integrated, sheetFolds: sheetFolds, setSheetFolds: setSheetFolds, machiViewScene: machiViewScene, setMachiViewScene: setMachiViewScene })
  var mpNavRow = sheetTuning.mpNavRow
  var mpPanelRow = sheetTuning.mpPanelRow
  var cardButton = sheetTuning.cardButton
  var mpCard = sheetTuning.mpCard
  var mpSection = sheetTuning.mpSection
  var STYLE_TUNING_PREF = sheetTuning.STYLE_TUNING_PREF
  var resetStyleParams = sheetTuning.resetStyleParams
  var segmented = sheetTuning.segmented
  var mpScaleStepper = sheetTuning.mpScaleStepper
  var classicTuningBlock = sheetTuning.classicTuningBlock
  var tiltTuningBlock = sheetTuning.tiltTuningBlock
  var partitaTuningBlock = sheetTuning.partitaTuningBlock
  var fumeTuningBlock = sheetTuning.fumeTuningBlock
  var claddaghTuningBlock = sheetTuning.claddaghTuningBlock
  var hanabiTuningBlock = sheetTuning.hanabiTuningBlock
  var cadenzaTuningBlock = sheetTuning.cadenzaTuningBlock
  var sonnetTuningBlock = sheetTuning.sonnetTuningBlock
  var monetTuningBlock = sheetTuning.monetTuningBlock
  var machiTuningBlock = sheetTuning.machiTuningBlock
  var lumiereTuningBlock = sheetTuning.lumiereTuningBlock
  var pendoloTuningBlock = sheetTuning.pendoloTuningBlock
  var dioramaTuningBlock = sheetTuning.dioramaTuningBlock
  var temperaTuningBlock = sheetTuning.temperaTuningBlock
  var tuneTuningBlock = sheetTuning.tuneTuningBlock
  var metaphorTuningBlock = sheetTuning.metaphorTuningBlock
  var nebbiaTuningBlock = sheetTuning.nebbiaTuningBlock

  /** Folia's per-style render override: scale/antialias follows the global setting or this style. */
  var sheetPanes = createSheetPanes({ props: props, onClose: onClose, track: track, prefs: prefs, ui: ui, online: online, snap: snap, localThemeState: localThemeState, index: index, lookPicker: lookPicker, setLookPicker: setLookPicker, queueListRef: queueListRef, isOnlineTrack: isOnlineTrack, isNavidromeTrack: isNavidromeTrack, cover: cover, title: title, artist: artist, album: album, mpNavRow: mpNavRow, mpPanelRow: mpPanelRow, cardButton: cardButton, mpCard: mpCard, mpSection: mpSection, STYLE_TUNING_PREF: STYLE_TUNING_PREF, resetStyleParams: resetStyleParams, segmented: segmented, mpScaleStepper: mpScaleStepper, classicTuningBlock: classicTuningBlock, tiltTuningBlock: tiltTuningBlock, partitaTuningBlock: partitaTuningBlock, fumeTuningBlock: fumeTuningBlock, claddaghTuningBlock: claddaghTuningBlock, hanabiTuningBlock: hanabiTuningBlock, cadenzaTuningBlock: cadenzaTuningBlock, sonnetTuningBlock: sonnetTuningBlock, monetTuningBlock: monetTuningBlock, machiTuningBlock: machiTuningBlock, lumiereTuningBlock: lumiereTuningBlock, pendoloTuningBlock: pendoloTuningBlock, dioramaTuningBlock: dioramaTuningBlock, temperaTuningBlock: temperaTuningBlock, tuneTuningBlock: tuneTuningBlock, metaphorTuningBlock: metaphorTuningBlock, nebbiaTuningBlock: nebbiaTuningBlock })
  var styleRenderQualityBlock = sheetPanes.styleRenderQualityBlock
  var randomStyleBlock = sheetPanes.randomStyleBlock
  var cardLookPane = sheetPanes.cardLookPane
  var lyricSourceControl = sheetPanes.lyricSourceControl
  var gainHint = sheetPanes.gainHint
  var cardLyricsPane = sheetPanes.cardLyricsPane
  var cappellaTuningBlock = sheetPanes.cappellaTuningBlock
  var lyricTuningBlocks = sheetPanes.lyricTuningBlocks
  var gainBlock = sheetPanes.gainBlock
  var lyricSegRow = sheetPanes.lyricSegRow
  var lyricStyleBlock = sheetPanes.lyricStyleBlock
  var lyricDisplayBlock = sheetPanes.lyricDisplayBlock
  var cardQueuePane = sheetPanes.cardQueuePane
  var volumeBlock = sheetPanes.volumeBlock
  var cardAudioPane = sheetPanes.cardAudioPane
  var bodies = [null, cardLyricsPane(), cardQueuePane(), cardAudioPane(), cardLookPane()]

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
        transition: 'height ' + MP_DUR_UNFOLD + 's cubic-bezier(.22,1,.36,1)',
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
      h(
        'div',
        {
          key: 'page-' + String(index),
          ref: contentRef,
          id: 'mp-card-panel-' + String(index),
          role: 'tabpanel',
          'aria-labelledby': 'mp-card-tab-' + String(index),
          className: 'mp-card-page' + (index === 2 ? ' mp-card-page-queue' : ''),
          style: { '--mp-queue-height': playerQueueHeight(snap.queue.length, layout.tabRoom) + 'px', animation: 'mp-page-in ' + MP_DUR_MOVE + 's cubic-bezier(.22,1,.36,1) backwards' },
        },
        bodies[index],
      ),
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
        var parsed = Number(next)
        if (Number.isFinite(parsed)) setIndex(parsed)
      },
    }),
  )

  if (props.integrated === true) {
    return h(
      'div',
      { className: 'mp-console-root', ref: rootRef },
      h('div', {
        className: 'mp-console-catcher' + (props.open === true ? ' is-on' : ''),
        onClick: onClose,
      }),
      h(
        'div',
        {
          className: 'mp-console' + (props.open === true ? ' is-open' : ''),
          style: {
            bottom: '32px',
            '--mp-panel-scale': String(panelScale),
            maxHeight: 'max(240px, calc(90% - ' + String(Math.round((MP_TOP_MARGIN + cardBottom) * 0.9 * 10) / 10) + 'px))',
          },
        },
        h(
          'div',
          { className: 'mp-console-panel' },
          h('div', { className: 'mp-console-panel-inner' },
            h('div', { className: 'mp-console-panel-pad' }, header, body),
            h('div', { className: 'mp-console-dock', ref: dockRef }, dock),
          ),
        ),
        h('div', { className: 'mp-console-transport', ref: barRef }, props.bar || null),
      ),
    )
  }

  return h(FoliaPanelShell, {
    rootRef: rootRef,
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

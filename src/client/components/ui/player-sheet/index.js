/**
 * Floating player card — the layout of Folia's `panelTab/shell` with its motion.
 *
 * Motion is now driven by the same library Folia uses (framer-motion, bundled into
 * `src/vendor/framer.bundle.js`), so the dynamics match rather than approximate:
 *
 *   surface   motion.div, initial { opacity:0, scale:.92 } → { 1, 1 } over .3s
 *             `ease: [0.22, 1, 0.36, 1]` (KIT_EASE.out), exit over .22s, inside
 *             AnimatePresence (kitTransition('unfold' | 'move'))
 *   tab mark  motion.span with the same `layoutId` inside whichever tab is open:
 *             framer animates position AND width as one shared element (.22s)
 *   tab body  keyed page remounts with `.st-page-in` (opacity 0 + translateY 6px,
 *             .22s out) — Folia's kit.css
 *   surface h body = 12 + 1px hairline + 8 + measured content, animated .3s out
 *
 * When the host's React cannot host framer (a thin runtime, the test harness) the
 * vendor bundle fails to load and this falls back to the CSS-only card.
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

  var bodyHPair = useState(0)
  var bodyH = bodyHPair[0]
  var setBodyH = bodyHPair[1]
  // Both the viewport and the real anchor offset decide the maximum expanded height.
  // Resizing the window must re-clamp the body, otherwise it keeps its old height.
  var viewportPair = useState(0)
  var viewportH = viewportPair[0]
  var setViewportH = viewportPair[1]
  // Integrated panel: its transport is inside the card, so the card sits on the capsule's
  // own bottom edge instead of above it. Standalone mode keeps the old anchor.
  var cardBottom = props.bar ? 32 : props.anchor && props.anchor.bottom >= 0 ? props.anchor.bottom : MP_BOTTOM_GAP

  var contentRef = useRef(null)
  var queueListRef = useRef(null)
  var underRef = useRef(null)
  // The under-cover block grows when a long title wraps to a second line; the header cannot
  // reserve a fixed height for it or the block slides up over the cover. Measure it.
  var underHPair = useState(0)
  var underH = underHPair[0]
  var setUnderH = underHPair[1]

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

  useEffect(
    function () {
      if (props.open !== true) return undefined
      function update() {
        setViewportH(window.innerHeight || 800)
      }
      update()
      window.addEventListener('resize', update)
      return function () {
        window.removeEventListener('resize', update)
      }
    },
    [props.open],
  )

  useLayoutEffect(
    function () {
      if (props.open !== true) return
      var el = contentRef.current
      if (el === null || index === 2) return
      setBodyH(clampCardBodyHeight(el.scrollHeight, viewportH, cardBottom))
    },
    [props.open, index, viewportH, cardBottom],
  )

  // The under-cover block changes height with the title (one line, two lines, no album);
  // the header follows it so the block never climbs into the cover.
  useLayoutEffect(
    function () {
      var el = underRef.current
      if (el === null) return undefined
      setUnderH(el.offsetHeight)
      if (typeof ResizeObserver !== 'function') return undefined
      var observer = new ResizeObserver(function () {
        setUnderH(el.offsetHeight)
      })
      observer.observe(el)
      return function () {
        observer.disconnect()
      }
    },
    [props.open, track ? track.path : ''],
  )

  useEffect(
    function () {
      if (props.open !== true) return undefined
      var el = contentRef.current
      if (el === null || typeof ResizeObserver !== 'function') return undefined
      var observer = new ResizeObserver(function () {
        if (index === 2) return
        setBodyH(clampCardBodyHeight(el.scrollHeight, viewportH, cardBottom))
      })
      observer.observe(el)
      return function () {
        observer.disconnect()
      }
    },
    [props.open, index, viewportH, cardBottom],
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

  function coverArt(size, radius) {
    return h(
      'div',
      {
        className: 'mp-card-art',
        onClick: isCover
          ? undefined
          : function () {
              setIndex(0)
            },
        style: {
          width: size === 'fill' ? '100%' : String(size) + 'px',
          height: size === 'fill' ? '100%' : String(size) + 'px',
          flex: '0 0 auto',
          overflow: 'hidden',
          borderRadius: String(radius) + 'px',
          background: 'var(--dsw-alias-bg-layer-2,rgba(255,255,255,.06))',
          cursor: isCover ? 'default' : 'pointer',
          transition: 'width ' + MP_DUR_MOVE + 's cubic-bezier(.22,1,.36,1), height ' + MP_DUR_MOVE + 's cubic-bezier(.22,1,.36,1)',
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
            icon('music', size === 'fill' ? 44 : 18),
          ),
    )
  }

  // SongCredits (the block under the cover): 18/26 semibold title, 13/20 artists
  // separated by a dim slash, 12/18 album.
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
  var viewportForLayout = viewportH > 0 ? viewportH : 800
  var viewportForWidth = typeof window !== 'undefined' && window.innerWidth ? window.innerWidth : 1400
  // The panel is wider than the old 360px card now; keep the cover a square and let it
  // grow with the available content width instead of leaving a portrait window.
  var panelWidthForLayout = viewportForWidth <= 560
    ? viewportForWidth - 32
    : viewportForWidth <= 760
      ? Math.min(448, viewportForWidth - 220)
      : Math.min(448, viewportForWidth - 260)
  var panelContentWidth = Math.max(220, panelWidthForLayout - MP_PADDING * 2)
  // The panel-wide type scale: every page uses the same width-derived multiplier, not
  // only the song header. Clamped so a narrow popover does not collapse the copy.
  var panelScale = Math.max(1, Math.min(1.35, panelWidthForLayout / 360))
  // The listener asked for 90% of the previous maximum: the card keeps a tenth of its old
  // free height as breathing room above the dock (and above the fullscreen button).
  var cardMaxH = Math.max(240, Math.round((viewportForLayout - MP_TOP_MARGIN - cardBottom) * 0.9))
  var coverRoom = cardMaxH - MP_PADDING * 2 - MP_DOCK_HEIGHT - MP_DOCK_GAP - MP_COVER_GAP - underHForLayout
  var coverSizePx = Math.max(140, Math.min(panelContentWidth, Math.round(viewportForLayout * 0.52), Math.round(coverRoom)))
  var coverBig = String(coverSizePx) + 'px'
  var coverScale = Math.max(1, Math.min(1.45, coverSizePx / 336))
  var headerH = isCover
    ? 'calc(' + coverBig + ' + ' + String(MP_COVER_GAP) + 'px + ' + String(underHForLayout) + 'px)'
    : String(MP_FOLDED) + 'px'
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
          background: 'var(--dsw-alias-bg-layer-2,rgba(255,255,255,.06))',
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

  var bodyHeight = isCover ? 0 : MP_BODY_GAP + MP_BODY_LINE + MP_BODY_UNDER + (bodyH > 0 ? bodyH : 0)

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
        background: 'var(--dsw-alias-border-l1,rgba(255,255,255,.07))',
      },
    }),
    h(
      'div',
      {
        className: 'mp-card-scroll',
        style: {
          minHeight: '0',
          flex: '1 1 auto',
          overflowY: 'auto',
          overflowX: 'hidden',
          overscrollBehavior: 'contain',
          paddingTop: index === 2 ? '0' : String(MP_BODY_UNDER) + 'px',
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
          style: { animation: 'mp-page-in ' + MP_DUR_MOVE + 's cubic-bezier(.22,1,.36,1) backwards' },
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
      { className: 'mp-console-root' },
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
            // The queue owns a three-region flex layout: a definite card height gives
            // its body a real remainder to scroll, instead of relying on content height.
            // Only while open: keeping this height while collapsed leaves an empty tall
            // card (the panel rows go to 0fr, the bar remains).
            ...(index === 2 && props.open === true ? { height: String(cardMaxH) + 'px' } : null),
            maxHeight: 'max(240px, calc(90% - ' + String(Math.round((MP_TOP_MARGIN + cardBottom) * 0.9 * 10) / 10) + 'px))',
          },
        },
        h(
          'div',
          { className: 'mp-console-panel' },
          h('div', { className: 'mp-console-panel-inner' },
            h('div', { className: 'mp-console-panel-pad' }, header, body),
          ),
        ),
        h('div', { className: 'mp-console-dock' }, dock),
        props.bar || null,
      ),
    )
  }

  return h(FoliaPanelShell, {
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

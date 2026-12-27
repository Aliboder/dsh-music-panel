/**
 * Folia lyric styles (batch 1: DOM / Canvas).
 *
 * `src/folia-build/styles.bundle.js` is compiled from Folia's own style directories;
 * this file is the boundary: one host builds Folia's VisualizerSharedProps (clock,
 * lines, theme, audio bands) and mounts the selected style once per song.
 */

// FOLIA_STYLES lives in folia-visual.js: the 11.5MB bundle now loads on demand
// through client.visual.js, so it is null until the first stage/backdrop mounts.

var FOLIA_STYLE_META = [
  // Same order values as each style's own entry.tsx in Folia.
  { id: 'tune', labelKey: 'sheet.foliaStyleTune', glyph: 'note', order: 5 },
  { id: 'sonnet', labelKey: 'sheet.foliaStyleSonnet', glyph: 'note', order: 10 },
  { id: 'tempera', labelKey: 'sheet.foliaStyleTempera', glyph: 'note', order: 20 },
  { id: 'lumiere', labelKey: 'sheet.foliaStyleLumiere', glyph: 'note', order: 25 },
  { id: 'hanabi', labelKey: 'sheet.foliaStyleHanabi', glyph: 'star', order: 26 },
  { id: 'machi', labelKey: 'sheet.foliaStyleMachi', glyph: 'disc', order: 27 },
  { id: 'nebbia', labelKey: 'sheet.foliaStyleNebbia', glyph: 'note', order: 29 },
  { id: 'miro', labelKey: 'sheet.foliaStyleMiro', glyph: 'note', order: 29.25 },
  { id: 'metaphor', labelKey: 'sheet.foliaStyleMetaphor', glyph: 'disc', order: 29.5 },
  { id: 'classic', labelKey: 'sheet.foliaStyleClassic', glyph: 'note', order: 30 },
  { id: 'cadenza', labelKey: 'sheet.foliaStyleCadenza', glyph: 'note', order: 40 },
  { id: 'partita', labelKey: 'sheet.foliaStylePartita', glyph: 'list', order: 50 },
  { id: 'fume', labelKey: 'sheet.foliaStyleFume', glyph: 'note', order: 60 },
  { id: 'tilt', labelKey: 'sheet.foliaStyleTilt', glyph: 'note', order: 70 },
  { id: 'claddagh', labelKey: 'sheet.foliaStyleCladdagh', glyph: 'disc', order: 80 },
  { id: 'monet', labelKey: 'sheet.foliaStyleMonet', glyph: 'disc', order: 90 },
  { id: 'cappella', labelKey: 'ui.visualizerCappella', glyph: 'user', order: 110 },
  { id: 'diorama', labelKey: 'sheet.foliaStyleDiorama', glyph: 'disc', order: 120 },
  { id: 'still', labelKey: 'sheet.foliaStyleStill', glyph: 'note', order: 130 },
]

function foliaStyleEntry(mode) {
  if (FOLIA_STYLES === null) return null
  var entries = FOLIA_STYLES.FOLIA_STYLE_ENTRIES || {}
  return entries[mode] || null
}

/**
 * Convert once, then apply Folia's leading staff-credit policy (smart): a long intro
 * keeps the credits, a short one compacts or hides them. Without this a time-stamped
 * "作词：…" block stays in the article and the fume camera frames that credit instead of
 * the sung line.
 */
/** Folia's parser always synthesizes words, so every style may index them; legacy/line-level lines must too. */
function ensureStyleLineWords(line) {
  if (line === null || line === undefined) return line
  if (Array.isArray(line.words) && line.words.length > 0) return line
  var bundle = FOLIA_PENDOLO || FOLIA_STYLES
  var start = Number(line.startTime) || 0
  var end = Number(line.endTime) || start + 4
  var words = bundle && typeof bundle.buildTimedWords === 'function'
    ? bundle.buildTimedWords(String(line.fullText || ''), start, end)
    : (String(line.fullText || '') === '' ? [] : [{ text: String(line.fullText), startTime: start, endTime: end }])
  return words.length > 0 ? Object.assign({}, line, { words }) : line
}

function foliaStyleLines(raw, title, artist) {
  var lines = foliaPendoloLines(raw)
  // 标准歌词已在 mpPrepareLyrics 做过职员表处理。旧格式也用公共解析器，
  // 避免时计的首屏取决于其他样式是否加载过。
  var parser = typeof MPFoliaLyrics !== 'undefined' && MPFoliaLyrics || FOLIA_STYLES
  if (parser && typeof parser.applyLyricStaffPolicy === 'function' && raw && raw.some(function (line) {
    return line && typeof line.fullText !== 'string'
  })) {
    try {
      var data = parser.applyLyricStaffPolicy(
        { lines: lines, title: title || '', artist: artist || '' },
        { policy: 'smart' },
      )
      if (data !== null && data !== undefined && Array.isArray(data.lines)) lines = data.lines
    } catch (error) {}
  }
  // The lines are already Folia's own (or converted by foliaPendoloLines above):
  // pass them on untouched, as Folia's app does. Only a line that crossed the
  // legacy boundary without words gets the parser's estimated timeline here.
  return lines
    .filter(function (line) {
      return line && typeof line.fullText === 'string' && line.fullText.trim() !== ''
    })
    .map(ensureStyleLineWords)
}

// Folia derives the visualizer theme from the cover palette (generateBuiltinDualTheme) and
// keeps it for the song. One cache is shared by every style and the backdrop, so a song
// extracts its cover once.
function foliaLineIndex(lines, time) {
  for (var index = lines.length - 1; index >= 0; index -= 1) {
    var line = lines[index]
    if (!line || time < line.startTime) continue
    if (time <= ((line.renderHints && line.renderHints.renderEndTime) ?? line.endTime)) return index
  }
  return -1
}

function foliaLineForActive(lines, active) {
  var current = Number(active)
  if (!isFinite(current) || current < 0) return -1
  var mapped = -1
  for (var index = 0; index < lines.length; index += 1) {
    if (Number(lines[index].sourceIndex) <= current) mapped = index
  }
  return lines.length === 0 ? -1 : mapped
}

function foliaTuning(defaults, override, extra) {
  return Object.assign({}, defaults || {}, override || {}, extra || {})
}

function foliaAbsoluteUrl(url) {
  if (typeof url !== 'string' || url === '') return ''
  try {
    return new URL(url, window.location.href).href
  } catch (error) {
    return url
  }
}

function foliaPlainFallback(props) {
  var lines = Array.isArray(props && props.lines) ? props.lines : []
  return h(
    'div',
    { className: 'mp-np-lyrics is-full' },
    h(
      'div',
      { className: 'mp-np-lyrics-inner' },
      lines.map(function (line, index) {
        return h(
          'div',
          { key: String(index), className: 'mp-np-line' + (index === Number(props && props.active) ? ' is-active' : '') },
          h('div', { className: 'mp-np-line-text' }, line && typeof line.fullText === 'string' ? line.fullText : line && typeof line.text === 'string' ? line.text : ''),
        )
      }),
    ),
  )
}

function FoliaStyleHost(props) {
  if ((props.mode === 'pendolo' ? !foliaPendoloRenderer() : !FOLIA_STYLES) || typeof useMotionValue !== 'function') {
    return foliaPlainFallback(props)
  }
  return h(
    FoliaStyleBoundary,
    { styleProps: props },
    h(FoliaStyleStage, props),
  )
}

/**
 * One style failing (WebGL context loss, a missing boundary shim) must not take the
 * player down: render the plain lyric fallback instead.
 */
class FoliaStyleBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { failed: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { failed: true, error: error }
  }

  componentDidUpdate(previous) {
    // 调谐换歌时保留 Pixi 舞台，失败后仍允许下一首重试。
    if (this.state.failed && (previous.styleProps.seed !== this.props.styleProps.seed || previous.styleProps.mode !== this.props.styleProps.mode)) {
      this.setState({ failed: false, error: null })
    }
  }

  componentDidCatch(error) {
    if (typeof console !== 'undefined' && console.warn) {
      console.warn('[dsh-music] Folia style failed:', this.props.styleProps && this.props.styleProps.mode, error)
    }
  }

  render() {
    if (this.state.failed === true) {
      var mode = this.props.styleProps && this.props.styleProps.mode ? String(this.props.styleProps.mode) : 'unknown'
      var message = this.state.error && this.state.error.message ? this.state.error.message : String(this.state.error || '未知错误')
      return h(
        'div',
        { className: 'mpv3-style-failure', role: 'alert' },
        h('div', null, '歌词样式 ' + mode + ' 渲染失败：' + message),
        foliaPlainFallback(this.props.styleProps),
      )
    }
    return this.props.children
  }
}

function registerFoliaStyle(meta) {
  mpRegisterStyle({
    id: meta.id,
    labelKey: meta.labelKey,
    glyph: meta.glyph,
    order: meta.order,
    render: function (props) {
      return h(FoliaLazyStyle, Object.assign({}, props, { mode: meta.id }))
    },
  })
}

/**
 * 同 Folia VisualizerRenderer：只在外层保留一个稳定的 Suspense。
 * 首次挂载先留空，换样式时保留旧画面，直到选中的 React.lazy 组件能绘制。
 */
function FoliaLazyStyle(props) {
  var stagePending = useFoliaStylePending('backgrounds')
  var pending = useFoliaStylePending(props.mode)
  var shown = useRef(null)
  var shownMode = pending || stagePending ? shown.current : props.mode
  useLayoutEffect(function () { shown.current = shownMode }, [shownMode])
  return h(
    React.Suspense,
    { fallback: null },
    shownMode === null ? null : h(FoliaStyleHost, Object.assign({}, props, { mode: shownMode })),
  )
}

FOLIA_STYLE_META.forEach(registerFoliaStyle)





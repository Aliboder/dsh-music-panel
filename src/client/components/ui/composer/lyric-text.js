/**
 * Folia RemoteLyricBlock 的 paint：始终用同一渐变，只有进度变化才写 CSS。
 * 离场时仍是同一行 DOM，保留字距和已唱颜色，换行时只替换一次内容。
 */
function composerPaintSegments(segments, nodes, painted, time, reduced, floatLongWords) {
  segments.forEach(function (segment, index) {
    var node = nodes[index]
    if (!node) return
    var span = segment.endTime - segment.startTime
    var fill = !reduced && segment.timed && span > 0
      ? Math.round(Math.max(0, Math.min(1, (time - segment.startTime) / span)) * 1000) / 10
      : (time >= segment.startTime ? 100 : 0)
    // Do not rely on a transition: a seek, typing or a reduced-motion change
    // must be able to cancel the lift even when the word's fill is unchanged.
    var lift = floatLongWords && !reduced && span >= 0.42 && fill > 0 && fill < 100
      ? 'translateY(-' + (1.3 * Math.pow(Math.sin(Math.PI * fill / 100), 2)).toFixed(3) + 'px)'
      : ''
    if (node.style.transform !== lift) node.style.transform = lift
    if (painted[index] === fill) return
    painted[index] = fill
    node.style.setProperty('--remote-fill', fill + '%')
  })
}

// Measure the unscrolled row only on a line or size change. Word boxes keep
// their width even when raised. The translation yields space before we scroll.
function composerMeasureRow(layer, segments, nodes) {
  var main = layer.firstElementChild
  var width = layer.clientWidth
  var travel = main.offsetWidth - width
  if (travel <= 0 || width <= 0) return null
  var boxes = []
  var previous = 0
  segments.forEach(function (segment, index) {
    var node = nodes[index]
    if (!node || !segment.timed) return
    var right = node.offsetLeft + node.offsetWidth
    boxes.push({ start: segment.startTime, end: segment.endTime, left: previous, right: right })
    previous = right
  })
  return { width: width, travel: travel, boxes: boxes }
}

function composerScrollPosition(layout, time, start, end, reduced) {
  if (!layout) return 0
  var travel = layout.travel
  var width = layout.width
  var boxes = layout.boxes
  if (!boxes.length) {
    // Plain LRC: show overlapping pages, without inventing a word clock.
    if (!(end > start) || !isFinite(end - start)) return 0
    var steps = Math.ceil(travel / (width * 0.85))
    var page = Math.floor(Math.max(0, (time - start) / (end - start)) * (steps + 1))
    return Math.min(steps, page) * travel / steps
  }
  var head = 0
  for (var i = 0; i < boxes.length; i += 1) {
    var box = boxes[i]
    if (time < box.start) break
    var part = box.end > box.start ? Math.min(1, (time - box.start) / (box.end - box.start)) : 1
    head = box.left + (box.right - box.left) * part
  }
  var offset = reduced ? Math.floor(head / (width * 0.8)) * width * 0.8 : head - width * 0.66
  return Math.min(travel, Math.max(0, offset))
}

function ComposerLyricText(props) {
  var lines = props.lines
  var clock = props.clock
  var pair = useState(function () { return lyricActiveIndex(lines, clock.getTime()) })
  var index = pair[0]
  var setIndex = pair[1]
  var line = lines[index] || null
  var next = lines[index + 1]
  var layerRef = useRef(null)
  var nodesRef = useRef([])
  var segments = useMemo(function () { return composerSegments(line) }, [line])
  var translation = props.showTranslation && line ? line.translation : ''
  var lastRow = useRef(null)

  useLayoutEffect(function () {
    var layer = layerRef.current
    var painted = []
    var skipEntry = !lastRow.current || lastRow.current.lines !== lines || lastRow.current.index + 1 !== index
    lastRow.current = { lines: lines, index: index }
    var requested = index
    var start = line ? line.time : -Infinity
    var end = next ? next.time : Infinity
    var pageEnd = line && line.end > start ? Math.min(end, line.end) : end
    var viewport = layer.parentElement
    var layout = null
    var priorShift = null
    function measure() {
      layout = line ? composerMeasureRow(layer, segments, nodesRef.current) : null
      priorShift = null
      paint()
    }
    function paint() {
      var time = clock.getTime()
      var active = lyricActiveIndex(lines, time)
      if (requested !== active) {
        requested = active
        setIndex(active)
      }
      if (active !== index) return
      if (clock.jumped) skipEntry = true
      var floatWords = props.floatLongWords && !clock.typing && clock.playing && end - start >= 0.75
      composerPaintSegments(segments, nodesRef.current, painted, time, clock.reduced, floatWords)
      var shift = composerScrollPosition(layout, time, start, pageEnd, clock.reduced)
      if (shift !== priorShift) {
        priorShift = shift
        layer.firstElementChild.style.transform = shift ? 'translateX(-' + shift + 'px)' : ''
        var edge = !layout ? '' : shift <= 0 ? 'start' : shift >= layout.travel ? 'end' : 'middle'
        if (!edge) viewport.removeAttribute('data-scroll')
        else if (viewport.dataset.scroll !== edge) viewport.dataset.scroll = edge
      }
      var motion = clock.reduced || !clock.playing || clock.jumped
        ? { y: 0, opacity: 1 }
        : composerLineMotion(time, start, end, clock.typing, skipEntry)
      if (props.floatLongWords) motion.y = 0
      var opacity = String(motion.opacity)
      var transform = motion.y ? 'translateY(' + motion.y + 'px)' : ''
      if (layer.style.opacity !== opacity) layer.style.opacity = opacity
      if (layer.style.transform !== transform) layer.style.transform = transform
    }
    measure()
    var unsubscribe = clock.subscribe(paint)
    var resize = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null
    if (resize) {
      resize.observe(viewport)
      resize.observe(layer.firstElementChild)
    }
    return function () {
      if (resize) resize.disconnect()
      unsubscribe()
    }
  }, [clock, lines, index, segments, props.floatLongWords, translation])

  return h('span', { className: 'mp-composer-lyric-viewport' },
    h('span', { ref: layerRef, className: 'mp-composer-lyric-layer' },
      h('span', { className: 'mp-composer-lyric-main' },
        segments.length === 0 ? (line ? line.text : props.fallback) : segments.map(function (segment, i) {
          if (!segment.timed && /^\s+$/.test(segment.text)) return segment.text
          return h('span', {
            key: i, className: 'mp-composer-lyric-word',
            ref: function (node) { nodesRef.current[i] = node },
          }, segment.text)
        }),
      ),
      translation ? h('span', { className: 'mp-composer-lyric-trans' }, translation) : null,
    ),
  )
}

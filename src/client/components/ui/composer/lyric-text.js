/**
 * Folia RemoteLyricBlock 的 paint：始终用同一渐变，只有进度变化才写 CSS。
 * 离场时仍是同一行 DOM，保留字距和已唱颜色，换行时只替换一次内容。
 */
function composerPaintSegments(segments, nodes, painted, time, reduced) {
  segments.forEach(function (segment, index) {
    var node = nodes[index]
    if (!node) return
    var span = segment.endTime - segment.startTime
    var fill = !reduced && segment.timed && span > 0
      ? Math.round(Math.max(0, Math.min(1, (time - segment.startTime) / span)) * 1000) / 10
      : (time >= segment.startTime ? 100 : 0)
    if (painted[index] === fill) return
    painted[index] = fill
    node.style.setProperty('--remote-fill', fill + '%')
  })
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
    function paint() {
      var time = clock.getTime()
      var active = lyricActiveIndex(lines, time)
      if (requested !== active) {
        requested = active
        setIndex(active)
      }
      if (active !== index) return
      if (clock.jumped) skipEntry = true
      composerPaintSegments(segments, nodesRef.current, painted, time, clock.reduced)
      var motion = clock.reduced || !clock.playing || clock.jumped
        ? { y: 0, opacity: 1 }
        : composerLineMotion(time, start, end, false, skipEntry)
      var opacity = String(motion.opacity)
      var transform = motion.y ? 'translateY(' + motion.y + 'px)' : ''
      if (layer.style.opacity !== opacity) layer.style.opacity = opacity
      if (layer.style.transform !== transform) layer.style.transform = transform
    }
    paint()
    return clock.subscribe(paint)
  }, [clock, lines, index, segments])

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

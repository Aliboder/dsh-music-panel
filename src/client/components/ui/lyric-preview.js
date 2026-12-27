/**
 * 匹配窗只解析一次候选。优先让 Folia 读取原始逐字、翻译和音译，
 * 旧版 Host 的 t/time 结构统一转成秒，预览与写入共用同一份时间轴。
 */
async function mpMatchPreviewData(body, candidate) {
  var doc = null
  if (body.raw && typeof body.raw.type === 'string') {
    try {
      doc = await MPFoliaLyrics.parse(body.raw, { songId: Number(candidate.id) || 0 })
    } catch (error) {
      // 仍可使用 Host 已解析的时间轴或 LRC。
    }
  }
  var lrc = String(body.lrc || '')
  if (!doc || !Array.isArray(doc.lines) || !doc.lines.length) {
    var rows = (Array.isArray(body.lines) ? body.lines : []).filter(Boolean).map(function (line) {
      return Object.assign({}, line, { time: Number(line.time != null ? line.time : line.t) })
    }).filter(function (row) { return isFinite(row.time) })
    if (!rows.length) rows = parseLrcText(lrc)
    var lines = legacyLinesToFolia(rows)
    lines.forEach(function (line, index) {
      var row = rows[index]
      if (!row.words || !row.words.length) line.words = []
      line.romanization = row.romanization || row.romaji || ''
    })
    doc = { lines: lines, isWordByWord: body.wordLevel === true }
  }
  var lyrics = doc.lines.filter(function (line) { return line.fullText && line.fullText.trim() !== '' })
  function merge(text, field) {
    if (!text || !lyrics.length || lyrics.some(function (line) { return line[field] })) return
    var plain = lyrics.map(function (line) { return { time: line.startTime, text: line.fullText } })
    mergeLyricTranslation(plain, text)
    plain.forEach(function (item, index) {
      if (item.translation) lyrics[index] = Object.assign({}, lyrics[index], { [field]: item.translation })
    })
  }
  merge(body.translation, 'translation')
  merge(body.romaji, 'romanization')
  var wordLevel = doc.isWordByWord === true || body.wordLevel === true
  var translation = lyrics.some(function (line) { return !!line.translation })
  var romaji = lyrics.some(function (line) { return !!line.romanization })
  if (lyrics.length && (wordLevel || translation || romaji || !lrc.trim() || candidate.source === 'amll')) {
    lrc = MPFoliaLyrics.serializeEnhancedLrc({ lines: lyrics, isWordByWord: wordLevel }, {
      includeTranslation: true, includeRomanization: true, wordTiming: wordLevel ? 'word' : 'line',
    }) || lrc
  }
  return {
    lrc: lrc, lines: lyrics, wordLevel: wordLevel, translation: translation, romaji: romaji,
    pureMusic: body.pureMusic === true || MPFoliaLyrics.isPureMusicLyricText(lrc),
  }
}

// Folia 的全局时间在 DSH 由正在发声的 deck 提供。编辑其他曲目时停在首句。
function mpMatchClock(path, offsetMs, listener) {
  var current = false
  var playing = false
  var frame = null
  var previous = null
  function tick() {
    frame = null
    if (document.hidden) return
    var time = current ? composerPlaybackSeconds(false, offsetMs, prefsStore.get().lyricGlobalOffsetMs) : 0
    if (time !== previous) {
      previous = time
      listener(time)
    }
    if (playing) frame = mpRequestVisualFrame(tick)
  }
  function refresh() {
    if (frame !== null) mpCancelVisualFrame(frame)
    var snap = player.getSnapshot()
    current = !!path && MPLyricLoader.keyOf(snap.queue[snap.index]) === path
    playing = current && snap.playing
    tick()
  }
  var off = player.subscribe(refresh)
  var offTime = player.subscribeTime(function () { if (!playing && current) tick() })
  document.addEventListener('visibilitychange', refresh)
  refresh()
  return function () {
    off()
    offTime()
    document.removeEventListener('visibilitychange', refresh)
    if (frame !== null) mpCancelVisualFrame(frame)
  }
}

// 每次换行或尺寸变化时才测量。逐帧只更新正在变化的字和横向滚动位置。
function mpPaintMatchLine(container, line, time, segments) {
  if (!container || !line) return
  var metrics = container.mpMatchMetrics
  if (segments) {
    container.style.textAlign = 'left'
    var width = container.clientWidth
    var max = Math.max(0, container.scrollWidth - width)
    var centers = Array.from(container.children, function (node) {
      return node.offsetLeft + node.offsetWidth / 2
    })
    if (!max) container.style.textAlign = 'center'
    metrics = container.mpMatchMetrics = { line: line, segments: segments, max: max, width: width, centers: centers }
  }
  if (!metrics || metrics.line !== line) return
  var words = metrics.segments
  var scroll = 0
  for (var i = 0; i < container.children.length; i++) {
    var node = container.children[i]
    var word = words.length ? words[i] : line
    var duration = word.endTime - word.startTime
    var progress = duration > 0 ? MPFoliaLyrics.clampMatchProgress((time - word.startTime) * 100 / duration)
      : time >= word.startTime ? 100 : 0
    if (node.mpMatchProgress !== progress) {
      node.mpMatchProgress = progress
      node.style.backgroundImage = MPFoliaLyrics.matchGradient('var(--dsw-alias-state-business-primary)', 'var(--dsw-alias-label-tertiary)', progress)
    }
    if (word.timed !== false && time >= word.startTime) {
      scroll = words.length ? metrics.centers[i] - metrics.width / 2 : progress * metrics.max / 100
    }
  }
  if (metrics.max) container.scrollLeft = Math.min(metrics.max, Math.max(0, scroll))
}

function LyricMatchPreview(props) {
  var data = props.data
  var scroller = useRef(null)
  var latest = useRef(0)
  var displayPair = useState(function () { return MPFoliaLyrics.resolveMatchDisplay(data, 0) })
  var display = displayPair[0]
  var visible = useRef(display)
  var line = display.currentLine || data.lines[0]
  // 与播放栏共用 Folia 的原文分段。时间轴可能省略空格、标点，逐词直接拼接会丢字。
  var segments = useMemo(function () {
    if (!line.words?.length) return []
    if (line.words.length === 1 && line.words[0].text === line.fullText) return line.words
    return composerSegments({ text: line.fullText, time: line.startTime, end: line.endTime, words: line.words })
  }, [line])
  var next = display.currentLine ? display.nextLine : data.lines[1]
  var subtitle = line.translation || (next && next.fullText) || ''
  useLayoutEffect(function () {
    return mpMatchClock(props.path, props.offsetMs, function (time) {
      latest.current = time
      var shown = MPFoliaLyrics.resolveMatchDisplay(data, time)
      if (shown.currentLine !== visible.current.currentLine || shown.nextLine !== visible.current.nextLine) {
        visible.current = shown
        displayPair[1](shown)
      } else {
        mpPaintMatchLine(scroller.current, shown.currentLine || data.lines[0], time)
      }
    })
  }, [props.path, props.offsetMs, data])
  useLayoutEffect(function () {
    var el = scroller.current
    function measure() { mpPaintMatchLine(el, line, latest.current, segments) }
    measure()
    if (typeof ResizeObserver !== 'function') return
    var observer = new ResizeObserver(measure)
    observer.observe(el)
    return function () { observer.disconnect() }
  }, [line, segments])
  var key = MPFoliaLyrics.matchLineKey(line)
  return h('div', { className: cx('mp-lym-lines', (data.wordLevel || data.translation || data.romaji) && 'has-badges') },
    h('div', { className: 'mp-lym-badges' },
      data.wordLevel ? h(KitTag, { tone: 'info' }, t('sheet.badgeWord')) : null,
      data.translation ? h(KitTag, { tone: 'success' }, t('sheet.badgeTranslation')) : null,
      data.romaji ? h(KitTag, { tone: 'accent' }, t('sheet.badgeRomaji')) : null,
    ),
    h('div', { key: key, ref: scroller, className: 'mp-lym-line', title: line.fullText },
      segments.length
        ? segments.map(function (segment, index) { return h('span', { key: index }, segment.text) })
        : h('span', null, line.fullText),
    ),
    h('div', { key: 'sub-' + key, className: cx('mp-lym-sub', line.translation && 'is-translation'), title: subtitle }, subtitle),
  )
}

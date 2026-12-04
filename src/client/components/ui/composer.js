/**
 * composer seats: the inline lyric line and the single queue button next to the chat
 * input. Both are optional and disappear when nothing is playing.
 */

function firstComposerTranslation(value) {
  var parts = String(value || '').split(/\r?\n/)
  for (var i = 0; i < parts.length; i += 1) {
    var text = parts[i].trim()
    if (text !== '') return text
  }
  return ''
}

/** The strip reads {time, text, translation}; Folia's lines carry the same data. */
/** 按字符数把一段文本铺到 [start, end) 上：没有可靠逐词时间时用它保证仍能逐字填充。 */
function composerDistributeWords(parts, start, end) {
  var list = parts.filter(function (part) { return part !== '' })
  if (list.length === 0) return []
  if (!(end > start)) end = start + Math.max(2, Math.min(8, String(list.join('')).length * 0.25))
  var total = list.reduce(function (sum, part) { return sum + Math.max(1, Array.from(part).length) }, 0)
  var at = start
  return list.map(function (part) {
    var weight = Math.max(1, Array.from(part).length)
    var span = (end - start) * (weight / total)
    var word = { text: part, start: at, end: at + span }
    at += span
    return word
  })
}

function composerLyricRows(lines) {
  var source = Array.isArray(lines) ? lines : []
  return source.map(function (line, index) {
    var text = String(line.fullText !== undefined ? line.fullText : line.text || '')
    var start = Number(mpLineStart(line)) || 0
    var nextAt = index + 1 < source.length ? Number(mpLineStart(source[index + 1])) : NaN
    var end = Number(mpLineEnd(line))
    if (!isFinite(end) || end <= start) {
      end = isFinite(nextAt) && nextAt > start ? nextAt : start + Math.max(2, Math.min(8, text.length * 0.25))
    }
    // 逐词时间：与播放页同一份 Folia Line 的 words（text/startTime/endTime）。
    var words = (Array.isArray(line.words) ? line.words : [])
      .filter(function (word) { return word && String(word.text || '') !== '' })
      .map(function (word) {
        return {
          text: String(word.text || ''),
          start: Number(word.startTime) || 0,
          end: Number(word.endTime) || 0,
        }
      })
    // 逐词时间可用的条件：至少两个词、时间单调、跨度覆盖这行的过半时间。
    var timed = words.length > 1 && words[0].start >= start - 1 && words[0].start < end
    var lastStart = -Infinity
    words.forEach(function (word) {
      if (word.start < lastStart - 0.01) timed = false
      if (word.end < word.start) timed = false
      lastStart = word.start
    })
    if (timed && words[words.length - 1].end - words[0].start < (end - start) * 0.4) timed = false
    if (!timed) {
      // 逐行歌词（LRC）或时间不可信的来源：拆成字符，按字符数铺满整行。
      var units = Array.from(text)
      words = composerDistributeWords(units, start, end)
    }
    return {
      time: start,
      text: text,
      translation: typeof line.translation === 'string' ? line.translation : '',
      words: words,
    }
  })
}

/**
 * 逐词 span 之间要把原文的词间内容原样填回去。
 * 事实：Folia 的 `words[].text` 只包含词本身，空格不在任何词里；
 * 而每个词 span 都是 inline-block，直接相邻就会让英文单词粘成一片
 * （Ishouldgetapiercingthroughmyheart）。这里按词在整行原文里的位置切出 glue；
 * 任何词在原文里定位不到时返回 null，调用方退回整行文本，避免错位或重复。
 */
/** 是否为需要预留左右呼吸空间的拉丁词（含数字/Latin 扩展字母）；CJK 字符之间不留缝。 */
function composerIsLatinWord(text) {
  var value = String(text || '')
  if (/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uac00-\ud7af]/.test(value)) return false
  return /[A-Za-z0-9\u00c0-\u024f]/.test(value)
}
function composerWordChunks(words, text) {
  var source = String(text || '')
  var chunks = []
  var cursor = 0
  // 有的平台（QQ QRC / YRC）把词后的空格放在 word.text 的尾部：
  // 这个词又被渲染成 inline-block，尾部空格会在行内块里被折叠掉，于是英文粘连。
  // 所以这里把每个词的文本拆成「前导空白 + 核心词 + 尾部空白」：
  // 空白一律作为 glue 输出，核心词才参与高亮/放大；fullText 里的间隙也并进 glue。
  for (var index = 0; index < words.length; index += 1) {
    var word = words[index]
    var raw = String(word.text || '')
    var core = raw.trim()
    if (core === '') {
      if (raw === '') continue
      // 纯空白词（逐字符回退时会出现）：正常对齐并作为 glue 输出，不能重复计空格。
      var spaceAt = source.indexOf(raw, cursor)
      if (spaceAt >= 0) {
        if (spaceAt > cursor) chunks.push({ glue: source.slice(cursor, spaceAt) })
        chunks.push({ glue: raw })
        cursor = spaceAt + raw.length
      } else {
        chunks.push({ glue: raw })
      }
      continue
    }
    var coreAt = raw.indexOf(core)
    var lead = coreAt > 0 ? raw.slice(0, coreAt) : ''
    var trail = coreAt + core.length < raw.length ? raw.slice(coreAt + core.length) : ''
    var at = source.indexOf(raw, cursor)
    if (at >= 0) {
      if (at > cursor) chunks.push({ glue: source.slice(cursor, at) })
      cursor = at + raw.length
    } else {
      // fullText 已被平台拼成无空格文本：用核心词对齐，空格仍从词自带的尾部补回。
      var coreSourceAt = source.indexOf(core, cursor)
      if (coreSourceAt < 0) return null
      if (coreSourceAt > cursor) chunks.push({ glue: source.slice(cursor, coreSourceAt) })
      cursor = coreSourceAt + core.length
    }
    if (lead !== '') chunks.push({ glue: lead })
    chunks.push({ word: { text: core, start: word.start, end: word.end, latin: composerIsLatinWord(core) }, index: index })
    // 行尾的尾随空白不画：它只会多出一段无意义宽度（原文的行尾空格同样不显示）。
    if (trail !== '' && index < words.length - 1) chunks.push({ glue: trail })
  }
  var tail = cursor < source.length ? source.slice(cursor) : ''
  tail = tail.replace(/\s+$/, '')
  if (tail !== '') chunks.push({ glue: tail })
  return chunks
}
function composerLyricContent(entry, clockValue) {
  var translation = firstComposerTranslation(entry.translation)
  var clock = typeof clockValue === 'number' ? clockValue : null
  // 逐词精确时间：每个词按自己的 startTime/endTime 上色；正在唱的那个词内部再做一次渐变，
  // 和播放页的字词计时同源（Folia Line.words）。没有逐词数据的行退回整行文本。
  var HIGHLIGHT = 'var(--mp-composer-accent, var(--dsw-alias-state-business-primary, #7aaaff))'
  var DIM = 'var(--dsw-alias-label-tertiary, #8a8a93)'
  function wordStyle(word) {
    if (clock === null) return undefined
    var start = Number(word.start) || 0
    var end = Number(word.end) || 0
    if (clock < start) return { color: DIM }
    if (!(end > start) || clock >= end) return { color: HIGHLIGHT }
    // 成熟做法（Apple Music 风格的逐词组件如 am-lyrics 也是这样）：
    // 颜色由一个带羽化边界的线性渐变给出，而不是硬切一半，过渡看起来更顺。
    var p = Math.max(0, Math.min(1, (clock - start) / (end - start))) * 100
    var lo = Math.max(0, p - 6)
    var hi = Math.min(100, p + 6)
    return {
      backgroundImage: 'linear-gradient(90deg, ' + HIGHLIGHT + ' ' + lo.toFixed(1) + '%, ' + DIM + ' ' + hi.toFixed(1) + '%)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent',
      WebkitTextFillColor: 'transparent',
    }
  }
  // 当前正在唱的词：最后一个已开始的词，且还没到它的结束时间。
  // 当前词 = 最后一个已经开始的词，一直保持到下一个词开始。
  // （之前到词尾就取消，词与词之间会掉一帧，看起来像闪；也避免间隙里没有词被放大。）
  var currentWord = -1
  if (clock !== null && Array.isArray(entry.words)) {
    for (var wordIndex = 0; wordIndex < entry.words.length; wordIndex += 1) {
      if (clock >= (Number(entry.words[wordIndex].start) || 0)) currentWord = wordIndex
    }
  }
  // 逐词渲染时把词间原文（空格等）作为 glue 一起渲染；找不到就退回整行文本。
  var chunks = clock !== null && Array.isArray(entry.words) && entry.words.length > 0
    ? composerWordChunks(entry.words, entry.text)
    : null
  var main = chunks !== null
    ? h('span', { key: 'main', className: 'mp-composer-lyric-main' },
        chunks.map(function (chunk, chunkIndex) {
          if (chunk.word === undefined) {
            return h('span', { key: 'g-' + chunkIndex, className: 'mp-composer-lyric-glue' }, chunk.glue)
          }
          return h('span', {
            key: 'w-' + chunk.index,
            className: 'mp-composer-lyric-word' + (chunk.word.latin ? ' is-latin' : '') + (chunk.index === currentWord ? ' is-current' : ''),
            style: wordStyle(chunk.word),
          }, chunk.word.text)
        }),
      )
    : h('span', { key: 'main', className: 'mp-composer-lyric-main' }, entry.text)
  return [
    main,
    translation
      ? h('span', { key: 'trans', className: 'mp-composer-lyric-trans' }, translation)
      : null,
  ]
}

function ComposerLyricText(props) {
  var line = props.line
  var showTranslation = props.showTranslation === true
  var text = line ? line.text : props.fallback
  var translation = showTranslation && line ? firstComposerTranslation(line.translation) : ''
  var key = (props.index >= 0 ? props.index : 'fallback') + '|' + text + '|' + translation
  // 逐词数据必须跟着视图状态走：只存 text/translation 的话，渲染时拿不到 words。
  var words = line && Array.isArray(line.words) ? line.words : []
  var pair = useState(function () {
    return { current: { key: key, text: text, translation: translation, words: words }, previous: null }
  })
  var view = pair[0]
  var setView = pair[1]
  useEffect(
    function () {
      setView(function (previous) {
        if (previous.current && previous.current.key === key) return previous
        return {
          current: { key: key, text: text, translation: translation, words: words },
          previous: previous.current,
        }
      })
    },
    [key, text, translation, line],
  )
  var current = view.current
  var leaving = view.previous
  return h(
    'span',
    { className: 'mp-composer-lyric-viewport' },
    leaving
      ? h(
          'span',
          { key: 'out-' + leaving.key, className: 'mp-composer-lyric-layer is-leaving', 'aria-hidden': 'true' },
          composerLyricContent(leaving),
        )
      : null,
    h(
      'span',
      { key: 'in-' + current.key, className: 'mp-composer-lyric-layer is-entering' },
      composerLyricContent(current, props.clock),
    ),
  )
}

/** 频谱 → 4 个条的高度（0..1）。低频更响，做一点压缩让四条都动得起来。 */
function composerBands(wave) {
  var count = wave ? wave.length : 0
  if (count === 0) return [0, 0, 0, 0]
  var ranges = [[0.0, 0.04], [0.04, 0.12], [0.12, 0.28], [0.28, 0.55]]
  return ranges.map(function (range) {
    var from = Math.floor(range[0] * count)
    var to = Math.max(from + 1, Math.floor(range[1] * count))
    var sum = 0
    for (var i = from; i < to; i += 1) sum += wave[i] || 0
    var value = (sum / (to - from)) / 255
    return Math.min(1, Math.max(0, Math.pow(value, 0.72) * 1.2))
  })
}

/** 输入框前的波形：逐帧读播放器频谱，暂停/无频谱时落平。 */
function ComposerEq(props) {
  var barsRef = useRef([])
  var frameRef = useRef(0)
  var playing = props.playing === true
  useEffect(function () {
    var levels = [0, 0, 0, 0]
    function paint() {
      for (var i = 0; i < levels.length; i += 1) {
        var bar = barsRef.current[i]
        if (bar) bar.style.height = (3 + levels[i] * 9).toFixed(1) + 'px'
      }
    }
    if (!playing) {
      paint()
      return undefined
    }
    var reduced = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      levels = [0.3, 0.3, 0.3, 0.3]
      paint()
      return undefined
    }
    var stopped = false
    function tick() {
      if (stopped) return
      var wave = null
      try { wave = typeof player.getWave === 'function' ? player.getWave() : null } catch (error) { wave = null }
      var bands = composerBands(wave)
      for (var i = 0; i < levels.length; i += 1) levels[i] = levels[i] * 0.55 + bands[i] * 0.45
      paint()
      frameRef.current = window.requestAnimationFrame(tick)
    }
    frameRef.current = window.requestAnimationFrame(tick)
    return function () {
      stopped = true
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
      frameRef.current = 0
    }
  }, [playing])
  return h('span', { className: 'mp-composer-eq' + (playing ? '' : ' is-paused'), 'aria-hidden': 'true' },
    [0, 1, 2, 3].map(function (index) {
      return h('i', { key: index, ref: function (element) { barsRef.current[index] = element } })
    }),
  )
}
var MP_COMPOSER_ACCENT_FALLBACK = '#7aaaff'

/** 设置里的颜色 → CSS 颜色；'' 表示跟随主题默认。 */
function composerLyricAccent(value, accent) {
  var setting = typeof value === 'string' ? value : ''
  if (/^#[0-9a-fA-F]{6}$/.test(setting)) return setting
  if (setting !== 'follow' || accent === null || typeof accent !== 'object') return ''
  var hue = Number(accent.h)
  var sat = Number(accent.s)
  var light = Number(accent.l)
  if (!isFinite(hue) || !isFinite(sat) || !isFinite(light)) return ''
  // 深色底上保证可读：饱和度 45–90、亮度 60–78。
  sat = Math.max(45, Math.min(90, sat))
  light = Math.max(60, Math.min(78, light))
  return 'hsl(' + Math.round((hue % 360 + 360) % 360) + ' ' + Math.round(sat) + '% ' + Math.round(light) + '%)'
}

/** 跟随歌曲：取当前封面的主题色（与播放页同一个取色实现）。 */
function useComposerLyricAccent(coverUrl, enabled) {
  var pair = useState(null)
  useEffect(function () {
    if (enabled !== true || coverUrl === '' || typeof Image === 'undefined' || typeof coverAccentFromUrl !== 'function') {
      pair[1](null)
      return undefined
    }
    var cancelled = false
    var img = new Image()
    img.onload = function () {
      if (cancelled) return
      coverAccentFromUrl(coverUrl, img).then(function (accent) {
        if (!cancelled) pair[1](accent)
      })
    }
    img.onerror = function () { if (!cancelled) pair[1](null) }
    img.src = coverUrl
    return function () {
      cancelled = true
      img.onload = null
      img.onerror = null
    }
  }, [coverUrl, enabled])
  return pair[0]
}
function ComposerLyrics() {
  var prefs = usePrefs()
  var snap = usePlayerSnapshot()
  var time = usePlayerTime()
  var track = snap.queue[snap.index] || null
  var trackPath = track ? track.path : ''
  var pair = useState([])
  var lines = pair[0]
  var setLines = pair[1]
  var offsetPair = useState(0)
  var lyricOffsetMs = offsetPair[0]
  var setLyricOffsetMs = offsetPair[1]
  // The parsed document the strip's lines came from: a change of the line filters re-runs
  // the display pass on it, exactly as the player page does.
  var docRef = useRef(null)
  var lyricRulesKey = mpLyricRulesKey()
  // The same source settings the player page reloads for: the strip follows the same lyric.
  var lyricSourceKey = (prefs.lyricLocalPriority === 'online' ? 'online' : 'local')
    + '\u0000' + String(prefs.lyricPreferredSource || '')
    + '\u0000' + (prefs.lyricKeepProviderWordTiming !== false ? 'keep-own' : 'all-sources')
    + '\u0000' + (Array.isArray(prefs.lyricFormatOrder) ? prefs.lyricFormatOrder.join(',') : '')
  var lastSourceKeyRef = useRef(null)
  var reloadPair = useState(0)
  var lyricReload = reloadPair[0]
  var setLyricReload = reloadPair[1]

  useEffect(
    function () {
      function onLyricsCleared() {
        setLyricReload(function (value) {
          return value + 1
        })
      }
      window.addEventListener('dsh-music:lyrics-cleared', onLyricsCleared)
      return function () {
        window.removeEventListener('dsh-music:lyrics-cleared', onLyricsCleared)
      }
    },
    [],
  )

  useEffect(
    function () {
      if (prefs.composerLyrics !== true || trackPath === '') {
        setLines([])
        setLyricOffsetMs(0)
        docRef.current = null
        return undefined
      }
      var cancelled = false
      // A changed source setting invalidates the shared load before reading it again.
      if (lastSourceKeyRef.current !== null && lastSourceKeyRef.current !== lyricSourceKey) {
        MPLyricLoader.invalidate(trackPath)
      }
      lastSourceKeyRef.current = lyricSourceKey
      var active = snap.queue[snap.index]
      if (!active) return undefined
      var unsubscribe = MPLyricLoader.subscribe(trackPath, function (next) {
        if (cancelled || next.upgraded === undefined) return
        docRef.current = next.document === null
          ? null
          : { document: next.document, chorusRanges: next.chorusRanges }
        setLyricOffsetMs(Number(next.offsetMs) || 0)
        setLines(composerLyricRows(next.lyrics))
      })
      async function load() {
        try {
          // One resolved lyric for every surface: the strip follows the same source the
          // stage and the player card show, including a matched or imported online lyric.
          var loaded = await MPLyricLoader.load(active)
          if (cancelled) return
          docRef.current = loaded.document === null
            ? null
            : { document: loaded.document, chorusRanges: loaded.chorusRanges }
          setLyricOffsetMs(Number(loaded.offsetMs) || 0)
          setLines(composerLyricRows(loaded.lyrics))
        } catch (error) {
          if (!cancelled) setLines([])
        }
      }
      load()
      return function () {
        cancelled = true
        if (typeof unsubscribe === 'function') unsubscribe()
      }
    },
    [prefs.composerLyrics, trackPath, lyricSourceKey, lyricReload],
  )

  // A changed line filter re-bakes the strip from the same document (no new request).
  useEffect(
    function () {
      var saved = docRef.current
      if (saved === null || trackPath === '') return
      setLines(composerLyricRows(mpPrepareLyrics(saved.document, trackPath, saved.chorusRanges).lyrics))
    },
    [lyricRulesKey],
  )

  var composerCoverUrl = track !== null && typeof trackCoverSrc === 'function' ? String(trackCoverSrc(track) || '') : ''
  var lyricCoverAccent = useComposerLyricAccent(composerCoverUrl, prefs.composerLyricColor === 'follow')
  var lyricAccentColor = composerLyricAccent(prefs.composerLyricColor, lyricCoverAccent)
  if (prefs.composerLyrics !== true || track === null) return null
  // Same clock as the player page: the lyric record's per-song offset plus the global one,
  // and the preview clip's start (Folia adds it in the one lyric clock every surface uses).
  var composerClipStartSec = (Number(time.clipStartMs) || 0) / 1000
  var clockSec = lyricClock(
    time.currentTime + composerClipStartSec,
    lyricOffsetMs,
    prefs.lyricGlobalOffsetMs,
  )
  var index = lyricActiveIndex(lines, clockSec)
  var line = index >= 0 ? lines[index] : null
  // 当前这一行的时钟：逐词填充由每行 words 自带的 startTime/endTime 决定，
  // 这里只把同一个时钟交给渲染层（与播放页同一套时间基准）。
  return h(
    'div',
    { className: 'mp-composer-lyrics', style: lyricAccentColor === '' ? undefined : { '--mp-composer-accent': lyricAccentColor } },
    h('span', { className: 'mp-composer-lyric-icon' }, icon('note', 12)),
    // 正在播放时在音符与歌词之间给一条实时频谱波形（暂停时落平）。
    h(ComposerEq, { playing: snap.playing === true }),
    h(ComposerLyricText, {
      line: line,
      index: index,
      clock: clockSec,
      fallback: trackTitleOf(track),
      showTranslation:
        prefs.composerTranslation !== false && prefs.showTranslation === true,
    }),
  )
}

/**
 * Where the composer's queue pops out: above the bar, its right edge on the button's, clamped
 * into the window. Folia's rule for every queue surface — opening it must not move the page.
 */
function composerQueueStyle(rect) {
  var viewportWidth = typeof window !== 'undefined' && window.innerWidth ? window.innerWidth : 1400
  var viewportHeight = typeof window !== 'undefined' && window.innerHeight ? window.innerHeight : 900
  var width = Math.min(340, viewportWidth - 16)
  var right = rect ? Math.max(8, viewportWidth - rect.right) : 16
  var bottom = rect ? Math.max(8, viewportHeight - rect.top + 8) : 56
  return {
    // A popover opens in the top layer, whose margin:auto/inset:0 must be reset here.
    inset: 'auto',
    position: 'fixed',
    left: 'auto',
    right: right + 'px',
    top: 'auto',
    bottom: bottom + 'px',
    width: width + 'px',
    margin: 0,
    padding: 0,
    border: 0,
    background: 'transparent',
    overflow: 'visible',
    color: 'inherit',
  }
}

/**
 * The queue beside the composer, in the top layer.
 *
 * The chat input is the host's DOM: an ancestor with a transform or a backdrop-filter would
 * turn `position: fixed` into "fixed to that box" and clip the popover. Promoting the element
 * with the HTML popover API escapes that box (Chromium), and a browser without it simply
 * ignores the attribute — the same element then sits at the fixed coordinates.
 */
function ComposerQueuePopover(props) {
  var ref = useRef(null)
  useEffect(function () {
    var node = ref.current
    if (node === null || typeof node.showPopover !== 'function') return
    if (typeof node.matches === 'function' && node.matches(':popover-open')) return
    try {
      node.showPopover()
    } catch (error) {
      // Already open, or refused: the fixed coordinates still place it.
    }
  }, [])
  return h(
    'div',
    {
      ref: ref,
      popover: 'manual',
      className: 'mp-composer-queue-pop',
      style: composerQueueStyle(props.rect),
    },
    props.children,
  )
}

/**
 * The composer seat is one control: the current track's queue button. It opens the queue
 * beside itself — the page does not move (Folia's rule for every queue surface). Pause and
 * resume live one row above in the sidebar transport, which is always visible.
 */
function ComposerCluster() {
  var prefs = usePrefs()
  var snap = usePlayerSnapshot()
  var time = usePlayerTime()
  var anchorPair = useState(null)
  var anchor = anchorPair[0]
  var setAnchor = anchorPair[1]
  var openPair = useState(false)
  var open = openPair[0]
  var setOpen = openPair[1]
  var track = snap.queue[snap.index] || null
  var coverUrl = track !== null && typeof trackCoverSrc === 'function' ? String(trackCoverSrc(track) || '') : ''
  var coverAccent = useComposerLyricAccent(coverUrl, prefs.composerLyricColor === 'follow')
  var ringAccent = composerLyricAccent(prefs.composerLyricColor, coverAccent)
  var ringDuration = track !== null ? effectivePlayerDuration(time.duration, track.durationSec || 0, time.preview === true) : 0
  var ringPosition = ringDuration > 0 ? Math.max(0, Math.min(Number(time.currentTime) || 0, ringDuration)) : 0
  var ringProgress = ringDuration > 0 ? ringPosition / ringDuration : 0
  var ringLength = 2 * Math.PI * 9
  useEffect(function () {
    if (!open) return undefined
    function onKey(event) {
      if (event.key !== 'Escape') return
      event.stopPropagation()
      setOpen(false)
    }
    document.addEventListener('keydown', onKey, true)
    return function () {
      document.removeEventListener('keydown', onKey, true)
    }
  }, [open])
  if (prefs.composerListButton === false || track === null) return null

  function toggle(event) {
    var el = event && event.currentTarget
    if (el && typeof el.getBoundingClientRect === 'function') setAnchor(el.getBoundingClientRect())
    setOpen(!open)
  }

  return h(
    'div',
    { className: 'mp-composer-cluster' },
    h(
      'button',
      {
        type: 'button',
        className: cx('mp-cbtn', open && 'is-on'),
        'data-queue-toggle': 'true',
        'aria-expanded': open ? 'true' : 'false',
        title: t('page.queue'),
        onClick: toggle,
      },
      h('span', {
        className: 'mp-cbtn-glyph',
        style: ringAccent === '' ? undefined : { '--mp-composer-accent': ringAccent },
      },
        h('svg', { className: 'mp-cbtn-ring', viewBox: '0 0 20 20', 'aria-hidden': 'true' },
          h('circle', { className: 'mp-cbtn-ring-track', cx: '10', cy: '10', r: '9' }),
          h('circle', {
            className: 'mp-cbtn-ring-fill',
            cx: '10',
            cy: '10',
            r: '9',
            style: {
              strokeDasharray: String(ringLength),
              strokeDashoffset: String(ringLength * (1 - ringProgress)),
            },
          }),
        ),
        icon('playlist', 14),
      ),
      h('span', null, trackTitleOf(track)),
    ),
    open
      ? h(
          ComposerQueuePopover,
          { rect: anchor },
          h(P3Queue, {
            open: true,
            style: { position: 'static', right: 'auto', bottom: 'auto', width: '100%', maxHeight: 'min(560px, 60vh)' },
            onClose: function () {
              setOpen(false)
            },
            onLocate: function () {
              // The one action that does move: reveal the plugin panel and locate the
              // current track in its source playlist. Opening the queue again would
              // strand the user on the chat page.
              setOpen(false)
              p3OpenPanel()
              p3LocateCurrent(snap)
            },
          }),
        )
      : null,
  )
}


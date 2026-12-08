/**
 * 歌词内容与文本组件。
 */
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

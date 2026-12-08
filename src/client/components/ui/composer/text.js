/**
 * 输入框歌词文本：翻译、断词与分词。
 */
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

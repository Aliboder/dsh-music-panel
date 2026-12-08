/**
 * 歌词 → Folia Line 桥接：在线路径、逐字时间线、行转换。
 */

/** Split `online:<provider>:<id>` (null when the path is a local one). */
function onlinePathOf(path) {
  var match = /^online:([^:]+):(.+)$/.exec(String(path || ''))
  return match === null ? null : { provider: match[1], id: match[2] }
}

// ── word-level (karaoke) timeline ──────────────────────────────────────
// The Host returns `lines` from `/lyric/new` (word timing in seconds) next to
// the LRC text. Attach it to the parsed lines by timestamp so the player can
// colour each word as it is sung; tracks without it keep line-level colouring.

/**
 * Merge word timelines into parsed LRC lines, nearest-first and one-to-one.
 * @param {Array<{time:number,text:string,translation:string}>} lines
 * @param {Array<{t:number,end:number,words?:Array<{t:number,end:number,text:string}>}>} wordLines
 */
function attachWordTimeline(lines, wordLines) {
  if (!Array.isArray(lines) || lines.length === 0) return lines
  if (!Array.isArray(wordLines) || wordLines.length === 0) return lines
  var pool = wordLines.filter(function (row) {
    return row && Array.isArray(row.words) && row.words.length > 0 && isFinite(Number(row.t))
  })
  if (pool.length === 0) return lines

  var used = {}
  lines.forEach(function (line) {
    if (!line || !isFinite(line.time) || line.time < 0) return
    var best = -1
    var bestDiff = Infinity
    for (var i = 0; i < pool.length; i += 1) {
      if (used[i] === true) continue
      var diff = Math.abs(Number(pool[i].t) - line.time)
      if (diff < bestDiff) {
        bestDiff = diff
        best = i
      }
    }
    // Credits and translations sit on their own timestamps; 0.6s is enough to
    // match a sung line without stealing a neighbour's timeline.
    if (best < 0 || bestDiff > 0.6) return
    used[best] = true
    line.words = pool[best].words.map(function (word) {
      return {
        t: Number(word.t) || 0,
        end: Number(word.end) || 0,
        text: String(word.text || ''),
      }
    })
    if (isFinite(Number(pool[best].end))) line.end = Number(pool[best].end)
  })
  return lines
}

/**
 * Folia's `Line` is the player's lyric line, exactly as the parser produced it.
 *
 * Folia's own app keeps `LyricData.lines` in the store and hands those very objects
 * to the visualizers; there is no second shape. The plugin does the same: the player
 * stores these lines, the stage converts nothing, and `startTime`/`endTime`/`fullText`/
 * `words[].startTime` are read with Folia's names everywhere. Only legacy producers
 * (the Host's `/lyrics` route, the LRC fallback, the match dialogs) still emit
 * `{time, end, text, words:[{t,end,text}]}`, and they go through `legacyLinesToFolia`.
 */
function foliaLyricLines(document) {
  var source = document && Array.isArray(document.lines) ? document.lines : []
  return source.filter(function (line) {
    return line && isFinite(Number(line.startTime))
  })
}

/** Folia's parser always leaves line.words non-empty; the legacy bridge must too, or word-driven styles (partita/cadenza) draw nothing. */
function legacyWordTimeline(text, start, end) {
  var bundle = typeof FOLIA_PENDOLO !== 'undefined' ? FOLIA_PENDOLO : null
  if (bundle && typeof bundle.buildTimedWords === 'function') {
    return bundle.buildTimedWords(String(text || ''), Number(start) || 0, Number(end) || (Number(start) || 0) + 4)
  }
  return String(text || '') === ''
    ? []
    : [{ text: String(text), startTime: Number(start) || 0, endTime: Number(end) || (Number(start) || 0) + 4 }]
}

/** Legacy `{time,end,text,translation,words:[{t,end,text}]}` → Folia's `Line`. */
function legacyLinesToFolia(lines) {
  var source = Array.isArray(lines) ? lines : []
  return source
    .map(function (line, index) {
      if (!line || !isFinite(Number(line.time))) return null
      var start = Number(line.time) || 0
      // Folia's parser ends a line at the next line's start; only the last line
      // (and lines whose neighbour has no usable time) keeps a fallback span.
      var next = source[index + 1]
      var nextStart = next && isFinite(Number(next.time)) ? Number(next.time) : NaN
      var end = Number(line.end)
      if (!isFinite(end) || end <= start) {
        end = isFinite(nextStart) && nextStart > start ? nextStart : start + 4
      }
      return {
        fullText: String(line.text || ''),
        startTime: start,
        endTime: end,
        words: (function () {
          var mapped = (Array.isArray(line.words) ? line.words : [])
            .filter(function (word) {
              return word && String(word.text || '') !== ''
            })
            .map(function (word) {
              var wordStart = Number(word.t)
              var wordEnd = Number(word.end)
              return {
                text: String(word.text || ''),
                startTime: isFinite(wordStart) ? wordStart : start,
                endTime: isFinite(wordEnd) && wordEnd > wordStart ? wordEnd : start,
              }
            })
          // A line-level source has no words at all. Folia's parser synthesizes them; a
          // legacy line has to cross the same boundary or word-driven styles go blank.
          return mapped.length > 0 ? mapped : legacyWordTimeline(line.text, start, end)
        })(),
        translation: typeof line.translation === 'string' ? line.translation : '',
        ...(line.isChorus === true ? { isChorus: true } : {}),
      }
    })
    .filter(function (line) {
      return line !== null
    })
}

/** Folia's line start in seconds (Folia's `startTime`, legacy `time` for old producers). */
function mpLineStart(line) {
  if (!line) return NaN
  return isFinite(Number(line.startTime)) ? Number(line.startTime) : Number(line.time)
}

/** Folia's line end in seconds (Folia's `endTime`, legacy `end` for old producers). */
function mpLineEnd(line) {
  if (!line) return NaN
  return isFinite(Number(line.endTime)) ? Number(line.endTime) : Number(line.end)
}

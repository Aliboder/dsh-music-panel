/**
 * 歌词准备流水线：副歌范围、来源标签、规则应用与最终产出。
 */

/** This song's saved segmentation record, or null when it has none (or it is malformed). */
function readLyricSegmentation(songKey) {
  if (typeof MPFoliaLyrics === 'undefined' || MPFoliaLyrics === null) return null
  if (typeof MPFoliaLyrics.isLyricSegmentationRecord !== 'function') return null
  var key = String(songKey || '')
  if (key === '') return null
  var record = lyricSegmentationMap()[key]
  return MPFoliaLyrics.isLyricSegmentationRecord(record) ? record : null
}

/** Save (or, with null, forget) this song's segmentation. Returns what is now stored. */
function saveLyricSegmentation(songKey, boundaries) {
  var key = String(songKey || '')
  if (key === '' || typeof MPFoliaLyrics === 'undefined' || MPFoliaLyrics === null) return null
  var map = lyricSegmentationMap()
  if (boundaries === null) {
    delete map[key]
    writeLyricSegmentationMap(map)
    return null
  }
  var record = MPFoliaLyrics.createLyricSegmentationRecord(key, 'manual', boundaries)
  map[key] = record
  writeLyricSegmentationMap(map)
  return record
}

// ── one place where lyrics become what the visualizers draw ───────────
// Folia's `createLyricsSetter` order: line rules -> staff-credit policy -> chorus
// decoration -> the listener's saved segmentation -> icu-folia's default split.
// Everything ahead of the word split is a display decision taken on the finished
// timeline, so it runs again whenever the listener changes a rule (no re-fetch).

/** Chorus ranges from the Host's `/online/chorus` answer (empty when unknown). */
function mpChorusRanges(body) {
  var chorus = body && body.chorus ? body.chorus : null
  if (chorus === null || typeof chorus !== 'object') return []
  var start = Number(chorus.startSec)
  var end = Number(chorus.endSec)
  if (!isFinite(start) || !isFinite(end) || start < 0 || end <= start) return []
  return [{ startTime: start, endTime: end }]
}

/** How many of the lines on screen carry this song's saved split (0 when none does). */
function mpSegmentationLineCount(lines, songKey) {
  if (typeof MPFoliaLyrics === 'undefined' || MPFoliaLyrics === null) return 0
  if (typeof MPFoliaLyrics.countAppliedSegmentationLines !== 'function') return 0
  var record = readLyricSegmentation(songKey)
  if (record === null) return 0
  return MPFoliaLyrics.countAppliedSegmentationLines({ lines: Array.isArray(lines) ? lines : [] }, record)
}

/** The name to show for the source a lyric came from (AMLL is a database, not a platform). */
function mpLyricSourceLabel(id) {
  var key = String(id || '')
  if (key === '') return ''
  if (key === 'amll') return 'AMLL'
  var info = typeof providerInfoOf === 'function' ? providerInfoOf(key) : null
  if (info !== null && typeof info === 'object' && typeof info.displayName === 'string' && info.displayName !== '') {
    return info.displayName
  }
  return key
}

/**
 * Apply the listener's line rules to already-converted Folia lines. The normal path filters
 * inside Folia's `prepare`; a legacy Host answer (no parseable document) has no document to
 * prepare, so the same rules run on the converted lines instead.
 */
function mpApplyLineRulesToFolia(lines) {
  if (!Array.isArray(lines) || lines.length === 0) return lines
  var rules = lyricFilterRules()
  if (rules.length === 0) return lines
  if (typeof MPFoliaLyrics === 'undefined' || MPFoliaLyrics === null) return lines
  if (typeof MPFoliaLyrics.applyLyricLineRules !== 'function'
    || typeof MPFoliaLyrics.compileLyricLineRules !== 'function') return lines
  try {
    var filtered = MPFoliaLyrics.applyLyricLineRules({ lines: lines }, MPFoliaLyrics.compileLyricLineRules(rules))
    return filtered !== null && Array.isArray(filtered.lines) ? filtered.lines : lines
  } catch (error) {
    return lines
  }
}

/** A signature of the listener's display-pass settings, so a change re-runs it. */
function mpLyricRulesKey() {
  var state = typeof prefsStore !== 'undefined' && prefsStore !== null ? prefsStore.get() : {}
  var presets = Array.isArray(state.lyricFilterPresets) ? state.lyricFilterPresets : []
  return presets.join(',') + '\u0000' + String(state.lyricFilterWords || '')
}

/**
 * The lyric clock a surface should read: the player's position, shifted by the per-song
 * correction and Folia's device-wide offset. Both surfaces (stage and composer strip)
 * must use this, or the same lyric runs on two clocks.
 */
function lyricClock(seconds, offsetMs, globalOffsetMs) {
  return Number(seconds) - ((Number(offsetMs) || 0) + (Number(globalOffsetMs) || 0)) / 1000
}

/**
 * The Host's raw text as Folia's local-file source (LRC / enhanced LRC / TTML / VTT /
 * QRC / YRC / KRC / .fia), or null when there is nothing to parse.
 */
function mpLocalRawSource(body) {
  if (!body || typeof body.raw !== 'string' || body.raw === '') return null
  return {
    type: 'local',
    lrcContent: body.raw,
    ...(typeof body.translation === 'string' && body.translation !== '' ? { tLrcContent: body.translation } : {}),
    ...(typeof body.formatHint === 'string' && body.formatHint !== '' ? { formatHint: body.formatHint } : {}),
  }
}

/**
 * Local lyrics as the renderers need them, shared by every surface that shows a local
 * file's lyrics: the Host's raw text through Folia's pipeline, or the Host's own lines
 * when the text carries no timeline.
 *
 * `folia` says which shape `lyrics` is in: the pipeline's lines are Folia's `Line`,
 * the fallback is still the Host's `{time, text, translation}`.
 *
 * @returns {Promise<{ lyrics: Array<object>, pureMusic: boolean, isWordByWord: boolean, document: object|null, folia: boolean }>}
 */
async function mpLocalLyricLines(body, songKey) {
  var raw = mpLocalRawSource(body)
  if (raw !== null && typeof MPFoliaLyrics !== 'undefined' && MPFoliaLyrics !== null) {
    try {
      var parsed = await MPFoliaLyrics.parse(raw, { songId: 0 })
      if (parsed && Array.isArray(parsed.lines) && parsed.lines.length > 0) {
        var shown = mpPrepareLyrics(parsed, songKey, [])
        return { lyrics: shown.lyrics, pureMusic: shown.pureMusic, isWordByWord: shown.isWordByWord, document: parsed, folia: true }
      }
    } catch (error) {
      // Fall through to the Host's own lines: a file the parser cannot read still shows.
    }
  }
  return {
    lyrics: Array.isArray(body && body.lines) ? body.lines : [],
    pureMusic: false,
    isWordByWord: false,
    document: null,
    folia: false,
  }
}

/**
 * The display-time pass over one parsed Folia document.
 * @returns {{ lyrics: Array<object>, pureMusic: boolean, isWordByWord: boolean }}
 */
function mpPrepareLyrics(document, songKey, chorusRanges) {
  if (!document || typeof MPFoliaLyrics === 'undefined' || MPFoliaLyrics === null) {
    return { lyrics: [], pureMusic: false, isWordByWord: false }
  }
  // The source's own timing, taken before `prepare` rewrites anything: a word-level
  // lyric must be told apart from a line-level one whose words Folia synthesised, or
  // the automatic pick would think every LRC already has word timing.
  var isWordByWord = document.isWordByWord === true
  var next = document
  if (typeof MPFoliaLyrics.prepare === 'function') {
    next = MPFoliaLyrics.prepare(next, {
      policy: 'smart',
      rules: lyricFilterRules(),
      chorusRanges: Array.isArray(chorusRanges) ? chorusRanges : [],
    })
  }
  if (!next) return { lyrics: [], pureMusic: false, isWordByWord }
  // A lyric that is only "纯音乐，请欣赏" is no lyric at all (Folia's setter agrees).
  if (typeof MPFoliaLyrics.isPureMusicLyricLines === 'function'
    && MPFoliaLyrics.isPureMusicLyricLines(next.lines)) {
    return { lyrics: [], pureMusic: true, isWordByWord }
  }
  // The listener's saved split for this song, then icu-folia's default for the rest.
  var record = readLyricSegmentation(songKey)
  if (record !== null && typeof MPFoliaLyrics.applyLyricWordSegmentation === 'function') {
    next = MPFoliaLyrics.applyLyricWordSegmentation(next, record)
  }
  if (typeof MPFoliaLyrics.applyAutoWordSegmentation === 'function'
    && typeof MPFoliaLyrics.isIcuFoliaReady === 'function' && MPFoliaLyrics.isIcuFoliaReady()) {
    next = MPFoliaLyrics.applyAutoWordSegmentation(next)
  }
  return { lyrics: foliaLyricLines(next), pureMusic: false, isWordByWord }
}


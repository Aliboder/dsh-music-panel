/**
 * 分词记录：缓存、读写与清理。
 */

// ── saved word segmentation (one record per song) ─────────────────────
// Folia keeps this in IndexedDB behind a service; the plugin's convention is one
// localStorage map, as lyricOffsetMemory does for the timeline offset. The record
// shape and the baking are Folia's own (lyricSegmentationRecord.ts), so a record has
// the same meaning in both apps: line key -> the boundaries that rejoin to its text.
var LYRIC_SEGMENTATION_KEY = 'lyric_segmentations'
var LYRIC_SEGMENTATION_MAX = 300

// Parsed once and kept: the player asks for the count on every render, and the map can
// hold hundreds of records.
var lyricSegmentationCache = null

function lyricSegmentationMap() {
  if (lyricSegmentationCache !== null) return lyricSegmentationCache
  var map = {}
  if (typeof window !== 'undefined') {
    try {
      var raw = window.localStorage.getItem(LYRIC_SEGMENTATION_KEY)
      var parsed = raw === null ? null : JSON.parse(raw)
      if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) map = parsed
    } catch (error) {
      map = {}
    }
  }
  lyricSegmentationCache = map
  return map
}

function writeLyricSegmentationMap(map) {
  if (typeof window === 'undefined') return
  var keys = Object.keys(map)
  if (keys.length > LYRIC_SEGMENTATION_MAX) {
    keys
      .sort(function (left, right) {
        return (Number(map[left] && map[left].updatedAt) || 0) - (Number(map[right] && map[right].updatedAt) || 0)
      })
      .slice(0, keys.length - LYRIC_SEGMENTATION_MAX)
      .forEach(function (key) {
        delete map[key]
      })
  }
  lyricSegmentationCache = map
  try {
    window.localStorage.setItem(LYRIC_SEGMENTATION_KEY, JSON.stringify(map))
  } catch (error) {
    // Storage full or blocked: the lyrics in this session keep the split until a reload.
  }
}

/**
 * Forget every client-side lyric memory: the saved offsets (the bundle's map) and the
 * saved word-splits used by the player. 存储与备份 calls this so a clear also holds in the
 * running session, not only after a reload.
 */
function clearLyricClientCaches() {
  if (typeof FOLIA_STYLES !== 'undefined' && FOLIA_STYLES && FOLIA_STYLES.clearFontStrokes) FOLIA_STYLES.clearFontStrokes()
  try {
    if (typeof MPFoliaLyrics !== 'undefined' && MPFoliaLyrics !== null && typeof MPFoliaLyrics.clearLyricOffsets === 'function') {
      MPFoliaLyrics.clearLyricOffsets()
    }
  } catch (error) {
    // A missing/older bundle leaves the offsets until reload; the key is removed below.
  }
  lyricSegmentationCache = null
  try {
    window.localStorage.removeItem(LYRIC_SEGMENTATION_KEY)
  } catch (error) {
    // Blocked storage: nothing to forget.
  }
  // The shared loader keeps up to 12 resolved lyrics; a clear has to drop them or the
  // current song keeps showing the lyric whose files were just removed.
  if (typeof MPLyricLoader !== 'undefined' && MPLyricLoader !== null && typeof MPLyricLoader.invalidate === 'function') {
    MPLyricLoader.invalidate()
  }
  // Let every lyric surface re-read now that the files and the memory copy are gone.
  try {
    window.dispatchEvent(new CustomEvent('dsh-music:lyrics-cleared'))
  } catch (error) {
    // A missing CustomEvent (old harness) keeps the cleared flag only.
  }
}

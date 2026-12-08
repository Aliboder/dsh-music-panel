/**
 * 响度测量缓存：按「曲目 + 体积」落在 localStorage，1200 条上限。
 *
 * 从 effects/loudness.js 拆出（批次 2）：这里只关心命中与淘汰，不关心怎么测。
 */
var LOUDNESS_CACHE_KEY = 'music.loudness.v1'
var loudnessCache = readLoudnessCache()
function readLoudnessCache() {
  try {
    var raw = window.localStorage.getItem(LOUDNESS_CACHE_KEY)
    var parsed = raw === null ? null : JSON.parse(raw)
    return parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch (error) {
    return {}
  }
}

function writeLoudnessCache(cache) {
  try {
    window.localStorage.setItem(LOUDNESS_CACHE_KEY, JSON.stringify(cache))
  } catch (error) {
    // Quota/private mode: in-memory cache still works.
  }
}

function loudnessCacheKey(item, blob) {
  return String(item.path || '') + '|' + String(blob.size || 0)
}

function lookupLoudnessMeasurement(key) {
  var row = loudnessCache[key]
  if (!row || typeof row.loudness !== 'number' || !Number.isFinite(row.loudness)) return null
  return {
    loudness: row.loudness,
    peak: typeof row.peak === 'number' ? row.peak : null,
    leadIn: typeof row.leadIn === 'number' ? row.leadIn : 0,
  }
}

function storeLoudnessMeasurement(key, measured) {
  loudnessCache[key] = {
    loudness: measured.loudness,
    peak: measured.peak,
    leadIn: typeof measured.leadIn === 'number' ? measured.leadIn : 0,
    at: Date.now(),
  }
  var keys = Object.keys(loudnessCache)
  if (keys.length > 1200) {
    keys
      .sort(function (left, right) {
        return (loudnessCache[left].at || 0) - (loudnessCache[right].at || 0)
      })
      .slice(0, keys.length - 1200)
      .forEach(function (old) {
        delete loudnessCache[old]
      })
  }
  writeLoudnessCache(loudnessCache)
}


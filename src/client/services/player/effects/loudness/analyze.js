/**
 * 响度分析的编排：解码 blob → 做算术 → 落缓存；库服务器只拿到前缀时走 partial。
 *
 * 缓存、算术、worker 各自成文件，这里只串流程。
 */
var loudnessDecoder = null
function loudnessContext() {
  if (loudnessDecoder !== null) return loudnessDecoder
  // Folia decodes at 22.05 kHz so the file measurement and the live meter use
  // the same analysis band. decodeAudioData resamples into this context.
  var Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext
  try {
    if (Offline) loudnessDecoder = new Offline(2, 1, 22050)
    else loudnessDecoder = new (window.AudioContext || window.webkitAudioContext)()
  } catch (error) {
    loudnessDecoder = null
  }
  return loudnessDecoder
}

function analyzeLoudnessBlob(item, blob, isCurrent, onMeasured) {
  if (!item || !blob || typeof isCurrent !== 'function') return Promise.resolve(null)
  if (!isCurrent()) return Promise.resolve(null)
  var key = loudnessCacheKey(item, blob)
  var cached = lookupLoudnessMeasurement(key)
  if (cached !== null) {
    noteBalanceMeasurement(item.path, 'file', cached)
    if (profileFor(item.path, item) === null) {
      noteProfile(item.path, { programLoudness: cached.loudness, peak: cached.peak, leadIn: cached.leadIn, partial: false })
    }
    if (isCurrent() && typeof onMeasured === 'function') onMeasured(cached)
    return Promise.resolve(cached)
  }
  var decoder = loudnessContext()
  if (decoder === null) return Promise.resolve(null)
  var measuredBuffer = null
  return blob
    .arrayBuffer()
    .then(function (bytes) {
      return isCurrent() ? decoder.decodeAudioData(bytes) : null
    })
    .then(function (buffer) {
      if (!buffer || !isCurrent()) return null
      if (item.onlineProvider && item.durationSec > 0 && buffer.duration < item.durationSec * 0.5) return null
      measuredBuffer = buffer
      return fullProfileOfBuffer(buffer, false).then(function (profile) {
        if (profile && typeof profile.programLoudness === 'number' && profile.programLoudness > -90) return profile
        return lufsFromAudioBuffer(buffer).then(function (lufs) {
          return lufs === null ? null : {
            programLoudness: lufs,
            peak: peakOfAudioBuffer(buffer),
            leadIn: leadInOfAudioBuffer(buffer),
            partial: false,
          }
        })
      })
    })
    .then(function (profile) {
      if (!profile || typeof profile.programLoudness !== 'number' || !isCurrent()) return null
      var measured = {
        loudness: profile.programLoudness,
        peak: typeof profile.peak === 'number' ? profile.peak : peakOfAudioBuffer(measuredBuffer),
        leadIn: typeof profile.leadIn === 'number' ? profile.leadIn : leadInOfAudioBuffer(measuredBuffer),
        partial: false,
      }
      noteBalanceMeasurement(item.path, 'file', measured)
      noteProfile(item.path, Object.assign({}, profile, { partial: false, duration: measuredBuffer.duration }))
      storeLoudnessMeasurement(key, measured)
      if (typeof onMeasured === 'function') onMeasured(measured)
      return measured
    })
    .catch(function () {
      // Corrupt/unsupported file: keep the user volume.
      return null
    })
}

/** A library server's front: decode whatever the range prefix gave us. */
function analyzePartialLoudnessBlob(item, blob, isCurrent) {
  if (!item || !blob || (typeof isCurrent === 'function' && !isCurrent())) return Promise.resolve(null)
  var decoder = loudnessContext()
  if (decoder === null) return Promise.resolve(null)
  var measuredBuffer = null
  return blob
    .arrayBuffer()
    .then(function (bytes) { return isCurrent && !isCurrent() ? null : decoder.decodeAudioData(bytes) })
    .then(function (buffer) {
      if (!buffer || (isCurrent && !isCurrent())) return null
      measuredBuffer = buffer
      return fullProfileOfBuffer(buffer, true).then(function (profile) {
        if (profile && typeof profile.programLoudness === 'number' && profile.programLoudness > -90) {
          return Object.assign({}, profile, { partial: true })
        }
        return lufsFromAudioBuffer(buffer).then(function (lufs) {
          return lufs === null ? null : {
            programLoudness: lufs,
            peak: peakOfAudioBuffer(buffer),
            leadIn: leadInOfAudioBuffer(buffer),
            partial: true,
          }
        })
      })
    })
    .then(function (measured) {
      if (!measured || (typeof isCurrent === 'function' && !isCurrent())) return null
      noteProfile(item.path, measured)
      return measured
    })
    .catch(function () { return null })
}

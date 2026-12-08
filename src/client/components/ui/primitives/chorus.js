/**
 * 副歌起点缓存与进度。
 */
// 在线歌曲的高潮（chorus）起点：与 Folia 的进度条高潮标记同源（provider 的 getChorusRanges）。
// 缓存按 provider:id，取到后通知订阅者重算位置。
var mpChorusStartCache = {}
var mpChorusStartWaiters = []

function mpChorusStartOf(track) {
  if (!track || typeof track.onlineProvider !== 'string' || track.onlineProvider === '' || track.onlineProvider === 'local') return null
  if (typeof track.onlineId !== 'string' || track.onlineId === '') return null
  var key = track.onlineProvider + ':' + track.onlineId
  if (Object.prototype.hasOwnProperty.call(mpChorusStartCache, key)) return mpChorusStartCache[key]
  mpChorusStartCache[key] = null
  getJson(API + 'online/chorus?provider=' + encodeURIComponent(track.onlineProvider) + '&id=' + encodeURIComponent(track.onlineId))
    .then(function (body) {
      var ranges = Array.isArray(body && body.chorus) ? body.chorus : []
      var start = null
      ranges.forEach(function (range) {
        var at = Number(range && (range.startTime !== undefined ? range.startTime : range.start))
        if (isFinite(at) && at >= 0 && (start === null || at < start)) start = at
      })
      mpChorusStartCache[key] = start
      mpChorusStartWaiters.slice().forEach(function (notify) { notify(key) })
    })
    .catch(function () {
      mpChorusStartCache[key] = null
    })
  return null
}

function useChorusStart(track) {
  var key = track && typeof track.onlineProvider === 'string' && track.onlineProvider !== '' ? track.onlineProvider + ':' + track.onlineId : ''
  var pair = useState(null)
  useEffect(function () {
    if (key === '') { pair[1](null); return undefined }
    var cached = mpChorusStartCache[key]
    pair[1](cached === undefined ? null : cached)
    mpChorusStartOf(track)
    function notify(changed) { if (changed === key) pair[1](mpChorusStartCache[key]) }
    mpChorusStartWaiters.push(notify)
    return function () {
      var at = mpChorusStartWaiters.indexOf(notify)
      if (at >= 0) mpChorusStartWaiters.splice(at, 1)
    }
  }, [key])
  return pair[0]
}

/** 高潮标记在进度条上的比例；和 Folia 一样，贴着两端 1% 内的不画。 */
function mpChorusFractionOf(startSec, offsetMs, durationSec) {
  if (startSec === null || !(durationSec > 0)) return null
  var fraction = (Number(startSec) + (Number(offsetMs) || 0) / 1000) / durationSec
  if (!isFinite(fraction) || fraction <= 0.01 || fraction >= 0.99) return null
  return fraction
}

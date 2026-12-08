/**
 * ReplayGain 的纯策略：模式归一化、来源分类、Host 端点、把响应读成四个数字。
 *
 * 从 player/core.js 提出（批次 2）。这些判断只依赖入参，不碰播放状态，
 * 因此可以单测；真正「写 deck 增益」的部分仍留在 core 的闭包里。
 */
var PlayerGainPolicy = (function () {
  var MODES = ['auto', 'off', 'track', 'album']

  /** 未知值一律当 auto（Folia 的默认）。 */
  function normalizeMode(mode) {
    return mode === 'off' || mode === 'track' || mode === 'album' ? mode : 'auto'
  }

  /**
   * Folia's getPlaybackSourceRef kinds: a local file, a library server, or a streaming platform.
   * 来源分类决定增益从哪读（本地标签 / OpenSubsonic / 平台自报）。
   */
  function sourceKind(item) {
    if (item === null || item === undefined) return 'local'
    var provider = String(item.onlineProvider || '')
    if (provider === '') return 'local'
    return provider === 'navidrome' ? 'navidrome' : 'online'
  }

  /**
   * The Host route that holds this song's figures; null when the item cannot have any.
   *
   * 在线曲目走平台缓存（Host 把播放地址里的增益记在缓存旁）；本地曲目读标签。
   */
  function endpointOf(item, apiPrefix) {
    if (item === null || item === undefined) return null
    if (typeof item.onlineProvider === 'string' && item.onlineProvider !== '') {
      if (typeof item.onlineId !== 'string' || item.onlineId === '') return null
      return apiPrefix + 'online/replaygain?provider=' + encodeURIComponent(item.onlineProvider)
        + '&id=' + encodeURIComponent(item.onlineId)
    }
    if (typeof item.path !== 'string' || item.path === '') return null
    return apiPrefix + 'replaygain?path=' + encodeURIComponent(item.path)
  }

  /** Read the Host's answer into the four figures, dropping anything unusable. */
  function infoOf(body) {
    var info = {}
    if (!body || typeof body !== 'object') return null
    if (typeof body.trackGain === 'number' && isFinite(body.trackGain)) info.trackGain = body.trackGain
    if (typeof body.trackPeak === 'number' && isFinite(body.trackPeak)) info.trackPeak = body.trackPeak
    if (typeof body.albumGain === 'number' && isFinite(body.albumGain)) info.albumGain = body.albumGain
    if (typeof body.albumPeak === 'number' && isFinite(body.albumPeak)) info.albumPeak = body.albumPeak
    return Object.keys(info).length > 0 ? info : null
  }

  /** 一条记录是否够算出增益（至少要有单曲或专辑增益之一）。 */
  function hasFigures(info) {
    return info !== null
      && info !== undefined
      && (typeof info.trackGain === 'number' || typeof info.albumGain === 'number')
  }

  /** 单曲 / 专辑模式下的实际增益；没有数据就是 0（不做任何补偿）。 */
  function dbFor(info, mode) {
    if (!hasFigures(info)) return 0
    return calculateReplayGain(info, mode).effectiveGainDb
  }

  return {
    MODES: MODES,
    normalizeMode: normalizeMode,
    sourceKind: sourceKind,
    endpointOf: endpointOf,
    infoOf: infoOf,
    hasFigures: hasFigures,
    dbFor: dbFor,
  }
})()

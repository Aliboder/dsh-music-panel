/**
 * 歌词加载用到的 Host 端点：纯字符串构造，不碰缓存、不碰状态。
 *
 * 加载器本身是「缓存 + 并发去重 + 订阅 + 起播门」
 * 一体的服务，硬拆会把三张共享表穿到四个工厂里；但 URL 构造是纯的、且是唯一容易
 * 拼错（少 & 、顺序错、忘记 encode）的部分，所以单独成模块并配单测。
 */
var MPLyricUrls = (function () {
  function enc(value) {
    return encodeURIComponent(String(value === undefined || value === null ? '' : value))
  }

  function cloudQuery(track) {
    return track.variant === 'cloud' ? '&variant=cloud&cloudOwner=' + enc(track.cloudOwner) : ''
  }

  /** 平台歌词；preferred 是用户在设置里选的优先来源。 */
  function onlineLyric(track, wanted) {
    return (
      API +
      'online/lyric?provider=' + enc(track.onlineProvider) +
      '&id=' + enc(track.onlineId) +
      cloudQuery(track) +
      '&title=' + enc(track.title) +
      '&artist=' + enc(track.artist) +
      '&album=' + enc(track.album) +
      '&duration=' + enc(track.durationSec || 0) +
      '&preferred=' + enc((wanted && wanted.lyricPreferredSource) || '')
    )
  }

  /** 副歌区间：Folia 的显示层用它给 hook 行上色，与歌词一起请求。 */
  function onlineChorus(track) {
    return API + 'online/chorus?provider=' + enc(track.onlineProvider) + '&id=' + enc(track.onlineId)
  }

  /** 本地歌词；priority 决定先读文件自带还是先联网，formatOrder 是格式优先顺序。 */
  function local(track, wanted) {
    var priority = wanted && wanted.lyricLocalPriority === 'online' ? 'online' : 'local'
    var formatOrder = wanted && Array.isArray(wanted.lyricFormatOrder) ? wanted.lyricFormatOrder.join(',') : ''
    return (
      API +
      'lyrics?path=' + enc(track.path) +
      '&priority=' + enc(priority) +
      '&formatOrder=' + enc(formatOrder)
    )
  }

  /** 自动匹配（Folia 的 matchLyrics）：文件里的词都不可用时问一次。 */
  function autoMatch(track, wanted, mode) {
    var priority = wanted && wanted.lyricLocalPriority === 'online' ? 'online' : 'local'
    var order = wanted && Array.isArray(wanted.lyricFormatOrder) ? wanted.lyricFormatOrder.join(',') : ''
    return (
      API +
      (mode === 'warm' ? 'lyrics/prematch?path=' : 'lyrics/auto?path=') + enc(track.path) +
      '&preferred=' + enc((wanted && wanted.lyricPreferredSource) || '') +
      (mode ? '&priority=' + priority + '&formatOrder=' + enc(order) : '')
    )
  }

  /**
   * 找更好的时间轴（Folia 的 best lyric）。
   *
   * `options.only` 把搜索限制在一个来源；`requireWordLevel` 让行级结果算作未命中
   * （keepProviderWordTiming 只认逐字时间轴）。
   */
  function bestLyric(track, wanted, options) {
    var opts = options !== null && typeof options === 'object' ? options : {}
    return (
      API +
      'online/best-lyric?provider=' + enc(track.onlineProvider) + cloudQuery(track) +
      '&id=' + enc(track.onlineId) +
      '&title=' + enc(track.title) +
      '&artist=' + enc(track.artist) +
      '&album=' + enc(track.album) +
      '&duration=' + enc(track.durationSec || 0) +
      '&preferred=' + enc((wanted && wanted.lyricPreferredSource) || '') +
      (opts.only === undefined || opts.only === '' ? '' : '&only=' + enc(opts.only)) +
      (opts.requireWordLevel === true ? '&requireWordLevel=1' : '') +
      // Remember the upgrade on the song record: the next play reads it from there.
      '&persist=1'
    )
  }

  return {
    cloudQuery: cloudQuery,
    onlineLyric: onlineLyric,
    onlineChorus: onlineChorus,
    local: local,
    autoMatch: autoMatch,
    bestLyric: bestLyric,
  }
})()

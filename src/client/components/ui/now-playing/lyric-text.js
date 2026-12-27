/**
 * 播放页的歌词文本规则：来源标签与导出用的 LRC。
 *
 * 两段都是纯推导（输入歌词/来源，输出字符串），不碰组件状态，因此可以直接单测。
 */

/** 来源 id → 界面上显示的名字。未知来源不显示标签。 */
function nowPlayingLyricSourceLabel(sourceId) {
  if (sourceId === 'embedded') return t('sheet.srcEmbedded')
  if (sourceId === 'lrc' || sourceId === 'local') return t('sheet.srcLocal')
  if (sourceId === 'online') return t('sheet.srcOnline')
  if (sourceId === 'imported') return t('sheet.srcImported')
  if (sourceId === 'pure') return t('sheet.srcPureMusic')
  return ''
}

/**
 * 歌词 → 可导出的 LRC 文本。
 *
 * 每行前缀时间戳（[mm:ss.xx]，两位秒），译文跟在同一时间戳下另起一行——与本地文件的
 * 双语 lrc 写法一致，重新导入时能原样读回两条。没有时间轴的行走 0 秒。
 */
function nowPlayingLyricExportText(lyrics) {
  return (Array.isArray(lyrics) ? lyrics : [])
    .map(function (line) {
      var total = mpLineStart(line) || 0
      var minutes = Math.floor(total / 60)
      var seconds = total % 60
      var stamp =
        '[' + (minutes < 10 ? '0' : '') + String(minutes) + ':' + (seconds < 10 ? '0' : '') + seconds.toFixed(2) + ']'
      var text = stamp + String(line.fullText !== undefined ? line.fullText : line.text || '')
      if (line.translation) text += '\n' + stamp + String(line.translation)
      return text
    })
    .join('\n')
}

// 导出使用显示规则生效前的原文。Folia 仅把单曲偏移记在 .fia 中，不改音节的时间戳。
function currentLyricFileEntry(track, saved, source, offsetMs) {
  if (!track || !saved || saved.path !== (track.variant === 'cloud' ? MPLyricLoader.keyOf(track) : track.path) || source === 'pure') return null
  var original = saved.document
  if (!original || !Array.isArray(original.lines) || !original.lines.length) return null
  var segments = readLyricSegmentation(saved.path)
  var lyrics = segments ? MPFoliaLyrics.applyLyricWordSegmentation(original, segments) || original : original
  var online = !!track.onlineProvider
  var kind = source === 'imported' || source === 'embedded' ? source
    : track.onlineProvider === 'navidrome' ? 'navidrome' : online || source === 'online' ? 'online' : 'local'
  var song = { title: String(track.title || ''), artist: String(track.artist || ''), album: String(track.album || ''),
    durationMs: Math.round((Number(track.durationSec) || 0) * 1000) }
  // 不把本机路径、平台附带数据或 URL 写进分享文件。
  if (online) song.key = 'online:' + track.onlineProvider + ':' + track.onlineId
  var name = online ? '' : String(track.path).split(/[\\/]/).pop().replace(/\.[^.]+$/, '')
  return { lyrics: lyrics, song: song, songKey: song.key || name, localPath: name, source: kind, offsetMs: offsetMs }
}

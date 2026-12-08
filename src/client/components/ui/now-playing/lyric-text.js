/**
 * 播放页的歌词文本规则：来源标签与导出用的 LRC。
 *
 * 从 now-playing/index.js 提出（批次 5）。两段都是纯推导（输入歌词/来源，输出字符串），
 * 原先夹在组件的渲染前计算里，只能靠读源码确认格式对不对。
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

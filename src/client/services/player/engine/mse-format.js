/**
 * MediaSource 的两条纯规则：内容类型 → MSE 类型串，以及「这个时间点是否已在缓冲区」。
 *
 * 从 player/core.js 提出（批次 3）。两段原先内联在 MSE 会话的 130 行里，但都不依赖会话：
 * 一个只看响应头，一个只看 TimeRanges。抽出来之后能直接用假对象验证。
 */

/**
 * Content-Type → MediaSource 的 mime 字符串。
 *
 * Chromium 不认裸的 audio/mp4（要带编解码串），而 m4a 的几种写法都是同一件事；
 * 参数（`; charset=...`）要先去掉，大小写无所谓。其它类型原样交回，交给
 * `isTypeSupported` 判定。
 */
function mseMimeFor(contentType) {
  var mime = String(contentType || 'audio/mpeg').split(';')[0].trim().toLowerCase()
  if (mime === 'audio/mp4' || mime === 'audio/m4a' || mime === 'audio/x-m4a') return 'audio/mp4; codecs="mp4a.40.2"'
  return mime
}

/**
 * 目标时间是否落在已缓冲的某一段里（TimeRanges 的 start/end 是闭区间）。
 * 缓冲区为空、或 ranges 不存在时返回 false——调用方据此决定「要不要等下一次 updateend」。
 */
function timeRangesCover(buffered, target) {
  if (buffered === null || buffered === undefined) return false
  var length = Number(buffered.length) || 0
  if (length === 0) return false
  for (var index = 0; index < length; index += 1) {
    if (target >= buffered.start(index) && target <= buffered.end(index)) return true
  }
  return false
}

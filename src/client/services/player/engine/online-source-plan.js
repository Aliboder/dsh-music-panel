/**
 * 在线歌曲走哪条取流路径。
 *
 * 一处判断决定三件事之一（MSE 失败后的回退读同一套体积判据）。优先级写成表，也就能直接测：
 *
 *  - 文件太大 → direct。Chromium 的音频 SourceBuffer 上限约 12 MiB，长音频在不做背压时
 *    约 1 秒后抛 QuotaExceededError；媒体元素能直接按 URL 渐进读，所以大文件不进 MSE。
 *  - 有字节流、MSE 接得住这个编解码 → mse（代理流上拖动最稳）。
 *  - 有字节流、MSE 接不住（没有 MediaSource / 编解码不支持）→ direct：媒体元素自己读，
 *    正是 Folia 对在线歌曲的做法。
 *  - 拿不到可读字节流 → blob（字节总得先攒齐才会出声）。
 *
 * blob 只在「体积已知且不超过上限」时才值得：桌面壳转给渲染进程的响应没有
 * content-length（见 x-music-total-bytes 的由来），未知体积可能是几十 MB，
 * 而大 Blob 在壳的协议下会直接 Failed to fetch。
 */
function onlineSourcePlan(input) {
  var tooLarge = input.tooLarge === true
  if (tooLarge) return 'direct'
  var streamable = input.hasBody === true
  // MSE keeps seeking on the proxied stream steady, and it needs a body plus a codec it can
  // append. Everything else hands the address to the media element, which is exactly what
  // Folia does with a fresh online song.
  if (streamable && input.supportsMse === true && input.typeSupported === true) return 'mse'
  // No body at all: the bytes must be collected somewhere before anything can sound.
  if (!streamable) return 'blob'
  // A whole-file buffer is only worth it for a file known to be small. An unreadable size may
  // be tens of megabytes, and a big Blob never finishes behind the desktop shell's protocol.
  return mpOnlinePlanSmallKnown(input) ? 'blob' : 'direct'
}

/** Known and within the buffer cap: only that file is worth collecting before it sounds. */
function mpOnlinePlanSmallKnown(input) {
  var total = Number(input.totalBytes)
  if (!isFinite(total) || total <= 0) return false
  // Mirrors MP_MSE_MAX_STREAM_BYTES in rules/online-fallback.js; the player passes that limit.
  var cap = Number(input.limit)
  if (!isFinite(cap) || cap <= 0) cap = 10 * 1024 * 1024
  return total <= cap
}

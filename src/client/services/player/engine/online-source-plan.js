/**
 * 在线歌曲走哪条取流路径。
 *
 * 一处判断决定三件事之一（提前 return 的 tooLarge、编解码不支持、以及 MSE 失败后的
 * 回退都读这张表）。优先级写成表，也就能直接测：
 *
 *  - 文件太大 → direct。Chromium 的音频 SourceBuffer 上限约 12 MiB，长音频在不做背压时
 *    约 1 秒后抛 QuotaExceededError；媒体元素能直接按 URL 渐进读，所以大文件不进 MSE。
 *  - 环境没有 MediaSource → blob。
 *  - 拿不到可读字节流、或编解码不支持 → blob（整块读比渐进读多等一会儿，但能播）。
 *  - 其余 → mse。
 */
function onlineSourcePlan(input) {
  var tooLarge = input.tooLarge === true
  if (tooLarge) return 'direct'
  if (input.supportsMse !== true) return 'blob'
  if (input.hasBody !== true) return 'blob'
  if (input.typeSupported !== true) return 'blob'
  return 'mse'
}

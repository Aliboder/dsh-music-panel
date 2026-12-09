/**
 * 播放状态的唯一判据：元素本身在不在放。
 *
 * 这一层重做之后，`state` 里**不再存 playing**：它由 core 的 `snapshot()` 现算
 * （HiFi 模式读 HiFi 自己的状态），所以 UI 不可能拿到一份过期缓存。
 * 事件（play / playing / pause / ended / emptied / loadstart）只负责通知「可能变了」。
 *
 * 纯函数放这里，方便单测。
 */

/** 元素的实际播放状态；判断不出来（不是媒体元素 / 没有 paused 字段）时返回 null。 */
function playingOfElement(element) {
  if (element === null || element === undefined || typeof element !== 'object') return null
  if (typeof element.paused !== 'boolean') return null
  if (element.ended === true) return false
  return element.paused === false
}

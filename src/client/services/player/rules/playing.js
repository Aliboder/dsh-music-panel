/**
 * 播放按钮的唯一真相：元素是不是真的在放。
 *
 * `state.playing` 是事件推断出来的缓存——`play`/`pause` 事件、跨淡交接、MSE 回退、
 * 跳曲失败都在改它，任何一处漏改，图标（还有封面的跳动条、系统媒体会话）就和声音对不上。
 * 所以真正的判据只有元素本身：`paused === false` 且没 `ended`。
 * 这里放纯函数，方便单测；校对动作在 core 的 timeupdate 路径上，每 250ms 一次。
 */

/** 元素的实际播放状态；判断不出来（不是媒体元素 / 没有 paused 字段）时返回 null。 */
function playingOfElement(element) {
  if (element === null || element === undefined || typeof element !== 'object') return null
  if (typeof element.paused !== 'boolean') return null
  if (element.ended === true) return false
  return element.paused === false
}

/** 状态与元素不一致吗？不一致才需要纠正；元素状态不明时不动。 */
function playingNeedsResync(statePlaying, actual) {
  if (actual === null) return false
  return actual !== (statePlaying === true)
}

/** 给日志的一句话（只在校正时用，平时不写）。 */
function playingResyncNote(actual) {
  return actual === true ? '元素在播、状态是暂停，已纠正' : '元素已停、状态是在播，已纠正'
}

/**
 * 播放器卡片的尺寸常量与高度计算。
 */

var MP_PADDING = 12
var MP_DOCK_HEIGHT = 34
var MP_DOCK_GAP = 12
var MP_BODY_GAP = 12
var MP_BODY_LINE = 1
var MP_BODY_UNDER = 8
var MP_FOLDED = 48
var MP_COVER_GAP = 14
var MP_MIN_COVER = 96
// Room at the top of the window the card must leave free: the player page's fullscreen
// button (`.mp-np-fs`: top 22px + 36px tall) plus a 12px gap. Without it the card's top
// edge reaches the button and covers it (the card is bottom-anchored at the FAB offset).
var MP_TOP_MARGIN = 70
var MP_BOTTOM_GAP = 24
/** Folia PanelShell 的 tab room。DSH 的播放胶囊与页签也在面板内部。 */
function playerCardLayout(viewport, bottom, transportHeight, dockHeight) {
  var maxHeight = Math.max(240, Math.round((viewport - MP_TOP_MARGIN - bottom) * 0.9))
  var headerRoom = maxHeight - MP_PADDING * 2 - transportHeight - dockHeight
  var bodyTop = MP_BODY_GAP + MP_BODY_LINE + MP_BODY_UNDER
  return {
    headerRoom: headerRoom,
    bodyTop: bodyTop,
    tabRoom: Math.max(0, headerRoom - MP_FOLDED - bodyTop),
  }
}

// Folia QueueTab.tsx：短队列按实际行数，长队列留半行提示可滚动。
// 高度只由可用空间与曲数决定，测量时不读取正在运动的父级。
function playerQueueHeight(count, room) {
  var rows = Math.min(count, 7.5) * P3_QUEUE_ROW_H
  var padding = P3_QUEUE_PAD_TOP + 12
  var available = room - MP_FOLDED - padding
  return padding + Math.max(Math.min(rows, 2 * P3_QUEUE_ROW_H), Math.min(rows, available))
}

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
// The card is bottom-anchored at the real anchor offset, so its body room is
// viewport - top margin - bottom offset - card chrome. Using the fixed bottom gap here
// ignored that offset and let the dock slide under the clipped edge.
function clampCardBodyHeight(measured, viewport, bottom, topClearance) {
  var height = viewport > 0 ? viewport : (typeof window === 'undefined' ? 800 : window.innerHeight || 800)
  var gap = bottom >= 0 ? bottom : MP_BOTTOM_GAP
  var top = Number(topClearance) >= 0 && Number(topClearance) > 0 ? Number(topClearance) : MP_TOP_MARGIN
  var room = height - top - gap - MP_PADDING * 2 - MP_FOLDED - MP_DOCK_HEIGHT - MP_DOCK_GAP - MP_BODY_GAP - MP_BODY_LINE - MP_BODY_UNDER
  return Math.max(0, Math.min(measured, room))
}

/**
 * 播放卡（底部页签）与队列弹层的锚点状态。
 *
 * 从 now-playing/index.js 提出（批次 5）。三件事其实是一件事：卡片和队列都从某个控件
 * 「旁边」打开，所以状态里存的是那个控件的矩形（right/bottom 两个坐标），不是屏幕坐标。
 *
 * 两条规则原样保留：
 * - 卡片锚点为 { right: -1, bottom: -1 } 表示「用默认角落」（没有点击来源时）；
 * - 队列弹层宽度上限 340 且至少留 8px 边距，向上展开（bottom 从控件顶边算）。
 */

/**
 * @param {{onToggleQueue?: () => void}} props 队列开关交给外壳（面板与聊天页共用一处状态）
 */
function useNowPlayingSheet(props) {
  // Bottom sheet (cover / local / controls / queue / quality), opened from "词".
  var sheetPair = useState(false)
  var sheetOpen = sheetPair[0]
  var setSheetOpen = sheetPair[1]
  // Where the "词" control sits, so the card opens beside it (Folia anchors its panel
  // to the round handle the same way). -1 means "use the default corner".
  var anchorPair = useState({ right: -1, bottom: -1 })
  var sheetAnchor = anchorPair[0]
  var setSheetAnchor = anchorPair[1]
  var wordBtnRef = useRef(null)
  // The queue pops out beside whichever control opened it (capsule or secondary row):
  // the player page stays, and the popover is the panel's queue, only anchored here.
  var queueAnchorPair = useState(null)
  var queueAnchor = queueAnchorPair[0]
  var setQueueAnchor = queueAnchorPair[1]
  function toggleQueue(event) {
    var el = event && event.currentTarget
    if (el && typeof el.getBoundingClientRect === 'function') setQueueAnchor(el.getBoundingClientRect())
    if (typeof props.onToggleQueue === 'function') props.onToggleQueue()
  }
  function queuePopoverStyle(rect) {
    var width = Math.min(340, (window.innerWidth || 1400) - 16)
    var right = rect ? Math.max(8, window.innerWidth - rect.right) : 24
    var bottom = rect ? Math.max(8, window.innerHeight - rect.top + 10) : 96
    return {
      left: 'auto',
      right: right + 'px',
      top: 'auto',
      bottom: bottom + 'px',
      width: width + 'px',
      maxHeight: 'min(560px, 60vh)',
    }
  }

  return {
    open: sheetOpen,
    setOpen: setSheetOpen,
    anchor: sheetAnchor,
    setAnchor: setSheetAnchor,
    wordBtnRef: wordBtnRef,
    queueAnchor: queueAnchor,
    toggleQueue: toggleQueue,
    popoverStyle: queuePopoverStyle,
  }
}

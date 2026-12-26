/**
 * 播放队列的窗口化渲染：滚动提示、行高常量与虚拟列表。
 */

/** Floating rail marker: point at the playing row, click to scroll it into view. */
function QueueScrollHint(props) {
  var pair = useState(null)
  var direction = pair[0]
  var setDirection = pair[1]
  var frameRef = useRef(0)
  useEffect(function () {
    var list = props.listRef && props.listRef.current
    if (!list) return undefined
    function update() {
      var index = Number(props.currentIndex)
      if (!Number.isInteger(index) || index < 0 || index >= Number(props.queueLength)) {
        setDirection(null)
        return
      }
      var rowHeight = Number(props.rowHeight) || P3_QUEUE_ROW_H
      var top = P3_QUEUE_PAD_TOP + index * rowHeight
      var bottom = top + rowHeight
      // Only up/down are meaningful: hide the hint while the row is already fully
      // visible, otherwise point toward the side it is on. This is index math, not
      // DOM lookup, because the windowed list may not have mounted that row.
      var next = top >= list.scrollTop && bottom <= list.scrollTop + list.clientHeight
        ? null
        : top < list.scrollTop ? 'up' : 'down'
      setDirection(function (old) { return old === next ? old : next })
    }
    function schedule() {
      if (frameRef.current !== 0) return
      frameRef.current = window.requestAnimationFrame(function () {
        frameRef.current = 0
        update()
      })
    }
    update()
    list.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    var observer = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null
    if (observer !== null) observer.observe(list)
    return function () {
      list.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (observer !== null) observer.disconnect()
      if (frameRef.current !== 0) window.cancelAnimationFrame(frameRef.current)
    }
  }, [props.currentPath, props.currentIndex, props.queueLength, props.listRef, props.rowHeight])
  if (direction === null) return h('span', { className: 'mp-queue-scroll-slot', 'aria-hidden': 'true' })
  var glyph = direction === 'up' ? 'chevronUp' : 'chevronDown'
  return h(IconButton, {
    icon: glyph,
    size: 15,
    className: 'mp-queue-scroll-btn',
    title: t('page.locateCurrent'),
    onClick: function (event) {
      event.stopPropagation()
      var list = props.listRef && props.listRef.current
      var index = Number(props.currentIndex)
      if (!list || !Number.isInteger(index) || index < 0) return
      var rowHeight = Number(props.rowHeight) || P3_QUEUE_ROW_H
      var target = P3_QUEUE_PAD_TOP + index * rowHeight - (list.clientHeight - rowHeight) / 2
      if (typeof list.scrollTo === 'function') list.scrollTo({ top: Math.max(0, target), behavior: 'smooth' })
      else list.scrollTop = Math.max(0, target)
    },
  })
}

var P3_QUEUE_ROW_H = 64
var P3_QUEUE_PAD_TOP = 6

/**
 * Windowed queue rows. A 127-track queue used to mount 127 covers and 381 icon
 * buttons during the tab animation; only the rows around the viewport now exist.
 * The list keeps its own scroller and spacers preserve the full scroll height.
 */
function QueueVirtualList(props) {
  var listRef = props.listRef
  var count = Math.max(0, Number(props.count) || 0)
  var rowHeight = Number(props.rowHeight) || P3_QUEUE_ROW_H
  var overscan = props.overscan === undefined ? 4 : props.overscan
  // 弹层只在首次可见时定位。点击行或移动歌曲后保持用户的滚动位置。
  var initial = useRef(props.initialIndex)
  var rangePair = useState(function () {
    var start = Math.max(0, Math.min(count - 12, (initial.current || 0) - overscan - 1))
    return { start: start, end: Math.min(count, start + 12) }
  })
  var range = rangePair[0]
  var setRange = rangePair[1]
  var frameRef = useRef(0)
  useLayoutEffect(function () {
    var list = listRef && listRef.current
    if (!list) return undefined
    function update() {
      var height = list.clientHeight
      if (!height) return // 输入框 popover 在 showPopover 之前不可测量，等 ResizeObserver 通知。
      if (initial.current !== undefined) {
        var index = initial.current
        initial.current = undefined
        if (index >= 0 && index < count && P3_QUEUE_PAD_TOP + (index + 1) * rowHeight > height) {
          // 和 Folia 一样在当前曲目上方留一首已播放的歌曲。
          list.scrollTop = Math.max(0, index - (height >= rowHeight * 2 + P3_QUEUE_PAD_TOP ? 1 : 0)) * rowHeight
        }
      }
      var first = Math.floor(Math.max(0, list.scrollTop - P3_QUEUE_PAD_TOP) / rowHeight)
      var last = Math.ceil(Math.max(0, list.scrollTop + height - P3_QUEUE_PAD_TOP) / rowHeight)
      var start = Math.max(0, first - overscan)
      var end = Math.min(count, last + overscan)
      setRange(function (old) {
        return old.start === start && old.end === end ? old : { start: start, end: end }
      })
    }
    function schedule() {
      if (frameRef.current !== 0) return
      frameRef.current = window.requestAnimationFrame(function () {
        frameRef.current = 0
        update()
      })
    }
    update()
    list.addEventListener('scroll', schedule, { passive: true })
    var observer = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null
    if (observer !== null) observer.observe(list)
    return function () {
      list.removeEventListener('scroll', schedule)
      if (observer !== null) observer.disconnect()
      if (frameRef.current !== 0) window.cancelAnimationFrame(frameRef.current)
      frameRef.current = 0
    }
  }, [listRef, count, rowHeight, overscan])
  var start = Math.max(0, Math.min(Number(range.start) || 0, count))
  var end = Math.max(start, Math.min(Number(range.end) || 0, count))
  var rows = []
  if (start > 0) rows.push(h('div', { key: 'queue-top', style: { height: String(start * rowHeight) + 'px' } }))
  for (var at = start; at < end; at += 1) rows.push(props.renderRow(at, at))
  if (end < count) rows.push(h('div', { key: 'queue-bottom', style: { height: String((count - end) * rowHeight) + 'px' } }))
  return h('div', { className: 'mpv3-queue-list', ref: listRef }, rows)
}

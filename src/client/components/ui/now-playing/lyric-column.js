/**
 * 歌词栏宽度：拖动分隔条、键盘微调、以及按窗口实际可用宽度收窄。
 *
 * 从 now-playing/index.js 提出（批次 5）。这套逻辑原先夹在组件里，占用三个 useState
 * 之上的 70 行；它只关心「一列有多宽」，与播放状态、歌词内容都不相干。
 *
 * 两条不变的规则原样保留：拖动时每根分隔条的手柄比例不同（布局把两列中心线的中点
 * 钉在界面中心，所以左边界每单位位移算 1/4、右边界算 3/4）；落盘的宽度永远不超过
 * 当前窗口能放下的宽度。
 */

/**
 * @param {{prefs: object, setPrefs: (patch: object) => void}} props
 */
function useLyricColumnWidth(props) {
  var prefs = props.prefs
  var setPrefs = props.setPrefs

  // Lyrics column width, dragged by the splitter on the right of the lyrics.
  var lyricWidthPair = useState(clamp(Number(prefs.npLyricWidth) || 560, 360, 900))
  var lyricWidth = lyricWidthPair[0]
  var setLyricWidth = lyricWidthPair[1]
  var paneGap = clamp(Number(prefs.npPaneGap) || 60, 12, 96)

  function applyLyricWidth(value, persist) {
    var next = clamp(Math.round(Number(value) || 560), 360, 900)
    setLyricWidth(next)
    if (persist === true) setPrefs({ npLyricWidth: next })
  }

  function beginLyricResize(event, side) {
    if (event.button !== undefined && event.button !== 0) return
    event.preventDefault()
    var handle = event.currentTarget
    if (handle && handle.classList) handle.classList.add('is-dragging')
    var startX = event.clientX
    // The rendered column may be narrower than the stored preference when the
    // window is small, so drag from what is actually on screen.
    var pane = document.querySelector('.mp-np-right')
    var startWidth = pane === null ? lyricWidth : pane.getBoundingClientRect().width
    var latest = Math.round(startWidth)
    // Never persist a width the current interface cannot fit; the CSS formula
    // caps it the same way.
    var fitMax = 900
    var body = document.querySelector('.mp-np-body')
    var cover = document.querySelector('.mp-np-left')
    if (body !== null && cover !== null) {
      var styles = window.getComputedStyle(body)
      var contentWidth =
        body.getBoundingClientRect().width -
        (parseFloat(styles.paddingLeft) || 0) -
        (parseFloat(styles.paddingRight) || 0)
      var leftSplit = document.querySelector('.mp-np-split[data-side="left"]')
      var rightSplit = document.querySelector('.mp-np-split[data-side="right"]')
      var gapWidth = leftSplit === null ? 24 : leftSplit.getBoundingClientRect().width
      var splitWidth = rightSplit === null ? 24 : rightSplit.getBoundingClientRect().width
      fitMax = Math.min(900, (contentWidth - 0.5 * cover.getBoundingClientRect().width - gapWidth - 2 * splitWidth) / 1.5)
    }
    document.body.style.userSelect = 'none'
    function move(moveEvent) {
      // The layout pins the midpoint of the two column centre lines to the
      // interface centre: the left boundary moves -1/4 and the right boundary
      // +3/4 of a width change, so each handle needs its own ratio to track the
      // pointer exactly.
      var dx = moveEvent.clientX - startX
      latest = clamp(side === 'left' ? startWidth - 4 * dx : startWidth + (4 * dx) / 3, 360, fitMax)
      setLyricWidth(latest)
    }
    function finish() {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', finish)
      window.removeEventListener('pointercancel', finish)
      if (handle && handle.classList) handle.classList.remove('is-dragging')
      document.body.style.userSelect = ''
      setPrefs({ npLyricWidth: Math.round(latest) })
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', finish)
    window.addEventListener('pointercancel', finish)
  }

  function onLyricSplitKey(event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      applyLyricWidth(lyricWidth - 24, true)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      applyLyricWidth(lyricWidth + 24, true)
    } else if (event.key === 'Home') {
      event.preventDefault()
      applyLyricWidth(560, true)
    }
  }

  return {
    width: lyricWidth,
    paneGap: paneGap,
    apply: applyLyricWidth,
    beginResize: beginLyricResize,
    onKey: onLyricSplitKey,
  }
}

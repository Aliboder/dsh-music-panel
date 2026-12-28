/**
 * 输入框右侧按钮簇。
 */

/**
 * The composer seat is one control: the current track's queue button. It opens the queue
 * beside itself — the page does not move (Folia's rule for every queue surface). Pause and
 * resume live one row above in the sidebar transport, which is always visible.
 */
function ComposerCluster() {
  var prefs = usePrefs()
  var snap = usePlayerSnapshot()
  var time = usePlayerTime()
  var anchorPair = useState(null)
  var anchor = anchorPair[0]
  var setAnchor = anchorPair[1]
  var [view, setView] = useState('closed')
  var open = view !== 'closed'
  var managing = view === 'manage'
  var searchTrigger = useRef(null)
  var track = snap.queue[snap.index] || null
  var coverUrl = track !== null && typeof trackCoverSrc === 'function' ? String(trackCoverSrc(track) || '') : ''
  var coverAccent = useComposerLyricAccent(coverUrl, prefs.composerLyricColor === 'follow')
  var ringAccent = composerLyricAccent(prefs.composerLyricColor, coverAccent)
  var ringDuration = track !== null ? effectivePlayerDuration(time.duration, track.durationSec || 0, time.preview === true) : 0
  var ringPosition = ringDuration > 0 ? Math.max(0, Math.min(Number(time.currentTime) || 0, ringDuration)) : 0
  var ringProgress = ringDuration > 0 ? ringPosition / ringDuration : 0
  var ringLength = 2 * Math.PI * 9
  useLayoutEffect(function () {
    if (view === 'queue' && searchTrigger.current) {
      searchTrigger.current.focus({ preventScroll: true })
      searchTrigger.current = null
    }
  }, [view])
  useEffect(function () {
    // 搜索和另存歌单由各自的 Modal 处理 Escape，每次只退一层。
    if (view !== 'queue') return undefined
    function onKey(event) {
      if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing || event.keyCode === 229) return
      event.stopPropagation()
      setView('closed')
    }
    document.addEventListener('keydown', onKey, true)
    return function () {
      document.removeEventListener('keydown', onKey, true)
    }
  }, [view])
  if (prefs.composerListButton === false || track === null) return null

  function toggle(event) {
    var el = event && event.currentTarget
    if (el && typeof el.getBoundingClientRect === 'function') setAnchor(el.getBoundingClientRect())
    setView(open ? 'closed' : 'queue')
  }

  // 宿主 Modal 自带 Portal。降级弹窗也要脱离输入框的定位和裁剪区域。
  var manager = managing ? h(QueueManager, { snap: snap, onClose: function () { setView('queue') } }) : null
  if (manager && !hostComponent('Modal')) manager = require('react-dom').createPortal(manager, document.body)

  return h(
    'div',
    { className: 'mp-composer-cluster' },
    h(
      'button',
      {
        type: 'button',
        className: cx('mp-cbtn', open && 'is-on'),
        'data-queue-toggle': 'true',
        'aria-expanded': open ? 'true' : 'false',
        title: t('page.queue'),
        onClick: toggle,
      },
      h('span', {
        className: 'mp-cbtn-glyph',
        style: ringAccent === '' ? undefined : { '--mp-composer-accent': ringAccent },
      },
        h('svg', { className: 'mp-cbtn-ring', viewBox: '0 0 20 20', 'aria-hidden': 'true' },
          h('circle', { className: 'mp-cbtn-ring-track', cx: '10', cy: '10', r: '9' }),
          h('circle', {
            className: 'mp-cbtn-ring-fill',
            cx: '10',
            cy: '10',
            r: '9',
            style: {
              strokeDasharray: String(ringLength),
              strokeDashoffset: String(ringLength * (1 - ringProgress)),
            },
          }),
        ),
        icon('playlist', 14),
      ),
      h('span', null, trackTitleOf(track)),
    ),
    open
      ? h(
          ComposerQueuePopover,
          { rect: anchor, suspended: managing },
          h(QueuePanel, {
            open: true,
            suspended: managing,
            onManage: function (event) {
              searchTrigger.current = event.currentTarget
              setView('manage')
            },
            // 这个队列是从输入框弹出来的：底部的「词」开关管输入框上方的歌词条。
            lyricToggle: true,
            style: { position: 'static', right: 'auto', bottom: 'auto', width: '100%', maxHeight: 'inherit' },
            onClose: function () {
              setView('closed')
            },
            onLocate: function () {
              // The one action that does move: reveal the plugin panel and locate the
              // current track in its source playlist. Opening the queue again would
              // strand the user on the chat page.
              setView('closed')
              p3OpenPanel()
              p3LocateCurrent(snap)
            },
          }),
        )
      : null,
    manager,
  )
}

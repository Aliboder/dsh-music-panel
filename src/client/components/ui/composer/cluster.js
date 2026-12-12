/**
 * 输入框右侧按钮簇。
 */

/**
 * The composer seat is two controls on one row: the lyric toggle (the strip above the
 * input) and the current track's queue button. The queue opens beside itself — the page
 * does not move (Folia's rule for every queue surface). Pause and resume live one row
 * above in the sidebar transport, which is always visible.
 */
function ComposerCluster() {
  var prefs = usePrefs()
  var snap = usePlayerSnapshot()
  var time = usePlayerTime()
  var anchorPair = useState(null)
  var anchor = anchorPair[0]
  var setAnchor = anchorPair[1]
  var openPair = useState(false)
  var open = openPair[0]
  var setOpen = openPair[1]
  var track = snap.queue[snap.index] || null
  var coverUrl = track !== null && typeof trackCoverSrc === 'function' ? String(trackCoverSrc(track) || '') : ''
  var coverAccent = useComposerLyricAccent(coverUrl, prefs.composerLyricColor === 'follow')
  var ringAccent = composerLyricAccent(prefs.composerLyricColor, coverAccent)
  var ringDuration = track !== null ? effectivePlayerDuration(time.duration, track.durationSec || 0, time.preview === true) : 0
  var ringPosition = ringDuration > 0 ? Math.max(0, Math.min(Number(time.currentTime) || 0, ringDuration)) : 0
  var ringProgress = ringDuration > 0 ? ringPosition / ringDuration : 0
  var ringLength = 2 * Math.PI * 9
  useEffect(function () {
    if (!open) return undefined
    function onKey(event) {
      if (event.key !== 'Escape') return
      event.stopPropagation()
      setOpen(false)
    }
    document.addEventListener('keydown', onKey, true)
    return function () {
      document.removeEventListener('keydown', onKey, true)
    }
  }, [open])
  if (track === null) return null
  var lyricsOn = prefs.composerLyrics === true
  var showListButton = prefs.composerListButton !== false

  function toggle(event) {
    var el = event && event.currentTarget
    if (el && typeof el.getBoundingClientRect === 'function') setAnchor(el.getBoundingClientRect())
    setOpen(!open)
  }

  return h(
    'div',
    { className: 'mp-composer-cluster' },
    // 输入框歌词开关：写的是设置 → 歌词 → 「输入框歌词」那一个 prefs 键，两处永远同态；
    // 歌词条关掉后这颗按钮仍在，才能一键再开。
    h(IconButton, {
      icon: 'note',
      size: 14,
      className: 'mp-cbtn-lyrics',
      active: lyricsOn,
      pressed: lyricsOn,
      title: lyricsOn ? t('page.composerLyricsHide') : t('page.composerLyricsShow'),
      onClick: function () {
        setPrefs({ composerLyrics: !lyricsOn })
      },
    }),
    showListButton
      ? h(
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
        )
      : null,
    open && showListButton
      ? h(
          ComposerQueuePopover,
          { rect: anchor },
          h(QueuePanel, {
            open: true,
            style: { position: 'static', right: 'auto', bottom: 'auto', width: '100%', maxHeight: 'min(560px, 60vh)' },
            onClose: function () {
              setOpen(false)
            },
            onLocate: function () {
              // The one action that does move: reveal the plugin panel and locate the
              // current track in its source playlist. Opening the queue again would
              // strand the user on the chat page.
              setOpen(false)
              p3OpenPanel()
              p3LocateCurrent(snap)
            },
          }),
        )
      : null,
  )
}


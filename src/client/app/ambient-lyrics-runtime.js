/** DSH's idle and visibility rules follow dsh-audio-reactive's immersion runtime. */
function startAmbientLyrics(win, doc, playback, preferences, publish) {
  var events = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'scroll']
  var motion = win.matchMedia('(prefers-reduced-motion: reduce)')
  var canOpen = typeof win.HTMLElement?.prototype.showPopover === 'function'
  var armedAt = null
  var timer = null
  var previousDelay = null
  var mode = ''
  var target = null

  function show(nextMode, nextTarget) {
    if (mode === nextMode && target === nextTarget) return
    mode = nextMode
    target = nextTarget
    publish({ mode: mode, target: target })
  }

  function update() {
    var prefs = preferences.get()
    var snap = playback.getSnapshot()
    var track = snap.queue[snap.index]
    var playingMusic = snap.playing === true && track && track.kind !== 'podcast' && !track.podcastProgramId
    var active = (prefs.idleLyricsEnabled === true || prefs.chatLyricsBackgroundEnabled === true)
      && playingMusic && !doc.hidden && !motion.matches
    // Check host-owned surfaces only while playback can display a stage.
    if (active && timer === null) timer = win.setInterval(update, 100)
    if (!active) {
      if (timer !== null) win.clearInterval(timer)
      timer = null
      armedAt = null
      show('', null)
      return
    }

    var manual = doc.fullscreenElement || doc.querySelector('.mp-np.is-open')
    var busy = doc.querySelector(
      '[role="dialog"][aria-modal="true"], dialog[open], [data-menu-popup], .mp-overlay.is-on .mp-dialog,'
      + ' [data-voice-activity="requesting"], [data-voice-activity="recording"], [data-voice-activity="transcribing"]',
    ) || (canOpen && doc.querySelector(':popover-open:not([data-mp-ambient-fullscreen])'))
    var delay = prefs.idleLyricsDelaySec
    if (delay !== previousDelay) armedAt = null
    previousDelay = delay
    if (!canOpen || prefs.idleLyricsEnabled !== true || manual || busy) {
      armedAt = null
    } else {
      var now = win.performance.now()
      if (armedAt === null) armedAt = now
      if (now - armedAt >= delay * 1000) {
        show('fullscreen', null)
        return
      }
    }

    var chat = !manual && prefs.chatLyricsBackgroundEnabled === true
      ? Array.from(doc.querySelectorAll('[data-conversation-region="chat"]:not([data-conversation-variant="embedded"]) [data-mp-ambient-chat]'))
        .find(function (node) {
          return !node.parentElement.closest('[hidden], [inert]') && node.getClientRects().length > 0
            && win.getComputedStyle(node).visibility === 'visible'
        })
      : null
    show(chat ? 'chat' : '', chat || null)
  }

  function reset() {
    armedAt = null
    update()
  }
  function onActivity() {
    armedAt = null
    if (mode === 'fullscreen') update()
  }

  events.forEach(function (event) {
    win.addEventListener(event, onActivity, { capture: true, passive: true })
  })
  doc.addEventListener('visibilitychange', reset)
  doc.addEventListener('fullscreenchange', reset)
  motion.addEventListener('change', reset)
  var stopPlaying = playback.subscribe(update)
  var stopPrefs = preferences.subscribe(update)
  update()

  return {
    disableFullscreen: function () { canOpen = false; reset() },
    stop: function () {
      stopPlaying()
      stopPrefs()
      if (timer !== null) win.clearInterval(timer)
      events.forEach(function (event) { win.removeEventListener(event, onActivity, true) })
      doc.removeEventListener('visibilitychange', reset)
      doc.removeEventListener('fullscreenchange', reset)
      motion.removeEventListener('change', reset)
      show('', null)
    },
  }
}

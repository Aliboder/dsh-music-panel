/**
 * 待机舞台运行时：什么时候该出现、什么时候让位。
 *
 * 判定只依赖三件事实：正在播音乐、DSH 页面可见、用户没有在操作。
 * 参考 dsh-audio-reactive 的 immersion runtime，本项目的三处改动：
 *
 * 1. **全屏第一次输入必须被吞掉**：浮层盖住了下面整个界面，如果输入穿透，
 *    「点一下退出」会同时点到看不见的按钮，「按一个键退出」会把字符打进输入框。
 * 2. **计时用时间戳 + 300ms 的轻量检查**：忙碌面（宿主弹窗、语音活动、别的 popover）
 *    只在到点时查一次，不在每一拍都查 DOM。
 * 3. **聊天锚点带缓存**：只在缓存失效或超过 1s 时重新查找。
 */

var MP_AMBIENT_ACTIVITY_EVENTS = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'scroll']
var MP_AMBIENT_SWALLOW_EVENTS = ['pointerdown', 'keydown', 'wheel', 'touchstart']
var MP_AMBIENT_TICK_MS = 300
var MP_AMBIENT_CHAT_CACHE_MS = 1000

function mpAmbientBusySelector(canOpen) {
  var selector = '[role="dialog"][aria-modal="true"], dialog[open], [data-menu-popup],'
    + ' .mp-overlay.is-on .mp-dialog, [data-voice-activity="requesting"],'
    + ' [data-voice-activity="recording"], [data-voice-activity="transcribing"]'
  // 只认「别的」popover：待机全屏自己就是 popover，不能算忙。
  if (canOpen) selector += ', :popover-open:not([data-mp-ambient-fullscreen])'
  return selector
}

function startAmbientLyrics(win, doc, playback, preferences, publish) {
  var motion = win.matchMedia('(prefers-reduced-motion: reduce)')
  var canOpen = typeof win.HTMLElement?.prototype.showPopover === 'function'
  var busySelector = mpAmbientBusySelector(canOpen)
  var now = function () { return win.performance.now() }
  var lastActivityAt = now()
  var mode = ''
  var target = null
  var chatNode = null
  var chatCheckedAt = -Infinity
  var swallowing = false
  var stopped = false
  var tickTimer = null

  function show(nextMode, nextTarget) {
    if (mode === nextMode && target === nextTarget) return
    mode = nextMode
    target = nextTarget
    // 任何原因离开全屏（暂停、页面隐藏、减少动画、手动关闭）都要把吞输入的监听撤掉。
    if (mode !== 'fullscreen') removeSwallow()
    publish({ mode: mode, target: target })
  }

  function playingMusic(snap) {
    if (!snap.playing && preferences.get().externalLyricsEnabled === true && typeof mpExternalLyrics !== 'undefined') {
      var external = mpExternalLyrics.get()
      if (external.track && !external.paused) return true
    }
    var track = snap.queue[snap.index]
    return snap.playing === true && Boolean(track) && track.kind !== 'podcast' && !track.podcastProgramId
  }

  function active() {
    var prefs = preferences.get()
    return (prefs.idleLyricsEnabled === true || prefs.chatLyricsBackgroundEnabled === true)
      && playingMusic(playback.getSnapshot())
      && !doc.hidden
      && !motion.matches
  }

  function manualSurface() {
    return Boolean(doc.fullscreenElement || doc.querySelector('.mp-np.is-open'))
  }

  function busySurface() {
    try {
      return Boolean(doc.querySelector(busySelector))
    } catch (error) {
      return false
    }
  }

  /** 聊天正文后的锚点：可见、没被隐藏、且在常规（非 embedded）会话里。 */
  function visibleChat(node) {
    if (!node || node.isConnected === false) return false
    if (node.parentElement && node.parentElement.closest('[hidden], [inert], [data-conversation-variant="embedded"]')) return false
    if (typeof node.getClientRects === 'function') {
      var rect = node.getClientRects()[0]
      if (!rect || rect.width === 0 || rect.height === 0) return false
    }
    return win.getComputedStyle(node).visibility === 'visible'
  }

  function findChat() {
    var nodes = doc.querySelectorAll(
      '[data-conversation-region="chat"]:not([data-conversation-variant="embedded"]) [data-mp-ambient-chat]',
    )
    for (var index = 0; index < nodes.length; index += 1) {
      if (visibleChat(nodes[index])) return nodes[index]
    }
    return null
  }

  function chatAnchor() {
    var stamp = now()
    if (visibleChat(chatNode) && stamp - chatCheckedAt < MP_AMBIENT_CHAT_CACHE_MS) return chatNode
    chatNode = findChat()
    chatCheckedAt = stamp
    return chatNode
  }

  function addSwallow() {
    if (swallowing) return
    swallowing = true
    MP_AMBIENT_SWALLOW_EVENTS.forEach(function (type) {
      win.addEventListener(type, swallow, { capture: true, passive: false })
    })
  }

  function removeSwallow() {
    if (!swallowing) return
    swallowing = false
    MP_AMBIENT_SWALLOW_EVENTS.forEach(function (type) {
      win.removeEventListener(type, swallow, true)
    })
  }

  /** 全屏里的第一下输入：拦在窗口捕获阶段，下面的界面收不到，也就不可能误触。 */
  function swallow(event) {
    if (mode !== 'fullscreen') return
    event.preventDefault()
    event.stopPropagation()
    exitFullscreen()
  }

  function enterFullscreen() {
    lastActivityAt = now()
    show('fullscreen', null)
    addSwallow()
  }

  function exitFullscreen() {
    lastActivityAt = now()
    show('', null)
  }

  function onActivity(event) {
    lastActivityAt = now()
    if (mode !== 'fullscreen') return
    // 可吞的事件交给 swallow（它要 preventDefault，必须是非 passive 的监听）。
    if (event && MP_AMBIENT_SWALLOW_EVENTS.indexOf(event.type) >= 0) return
    exitFullscreen()
  }

  function reset() {
    lastActivityAt = now()
    // 偏好、播放和可见性变化时同步撤下旧舞台，不能等下一拍才解除全屏输入拦截。
    tick()
  }

  function delayMs() {
    var seconds = Number(preferences.get().idleLyricsDelaySec)
    if (!isFinite(seconds)) seconds = 30
    return Math.min(600, Math.max(1, Math.round(seconds))) * 1000
  }

  function tick() {
    if (stopped) return
    if (!active()) {
      if (mode !== '') show('', null)
      return
    }
    var prefs = preferences.get()
    if (manualSurface()) {
      if (mode !== '') show('', null)
      return
    }
    // 聊天和待机共用运行时。只关待机时运行时不会卸载，必须在这里退回聊天。
    if (mode === 'fullscreen' && prefs.idleLyricsEnabled === true && canOpen) return
    var chat = prefs.chatLyricsBackgroundEnabled === true ? chatAnchor() : null
    show(chat ? 'chat' : '', chat || null)
    if (prefs.idleLyricsEnabled !== true || !canOpen) return
    if (now() - lastActivityAt < delayMs()) return
    if (busySurface()) {
      // 有东西挡着：等它关掉，下一次检查再试。
      lastActivityAt = now()
      return
    }
    enterFullscreen()
  }

  MP_AMBIENT_ACTIVITY_EVENTS.forEach(function (type) {
    win.addEventListener(type, onActivity, { capture: true, passive: true })
  })
  doc.addEventListener('visibilitychange', reset)
  doc.addEventListener('fullscreenchange', reset)
  motion.addEventListener('change', reset)
  var stopPlaying = playback.subscribe(reset)
  var stopPrefs = preferences.subscribe(reset)
  tickTimer = win.setInterval(tick, MP_AMBIENT_TICK_MS)
  tick()

  return {
    /** showPopover 不可用（旧宿主）时退成「只保留聊天背景」。 */
    disableFullscreen: function () {
      canOpen = false
      if (mode === 'fullscreen') exitFullscreen()
    },
    stop: function () {
      stopped = true
      stopPlaying()
      stopPrefs()
      if (tickTimer !== null) win.clearInterval(tickTimer)
      tickTimer = null
      removeSwallow()
      MP_AMBIENT_ACTIVITY_EVENTS.forEach(function (type) {
        win.removeEventListener(type, onActivity, true)
      })
      doc.removeEventListener('visibilitychange', reset)
      doc.removeEventListener('fullscreenchange', reset)
      motion.removeEventListener('change', reset)
      show('', null)
    },
  }
}

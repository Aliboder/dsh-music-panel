/**
 * 系统媒体会话（Windows SMTC / macOS 播放中心）：卡片上的曲目信息与系统媒体键。
 *
 * 三条硬约束（来自 Folia 的 mediaSessionSync，违反任何一条都会出卡片问题）：
 *   1. **先写有效的位置状态，再换 metadata**：Chromium 在时长为 0 时替换 metadata 会把整张
 *      卡片摘掉，表现就是「卡片消失」或「只剩网页标题」；
 *   2. **封面必须交给系统能加载的形式**（见 media/artwork.js）：在线代理 URL 要先抓成
 *      blob、缩到 512、转 JPEG data URL；
 *   3. **只保一份「已发布到哪个 key」的状态**。失败不另记标记：下一次时间同步发现
 *      publishedKey 与当前曲目不同，自然就会重试。这比维护 pending 标记少一半状态。
 *
 * 分工：本文件决定「什么时候发布、发布什么」；图片怎么取、怎么缓存、什么时候取消全在
 * media/artwork.js。日志只服务一件事——卡片不对时能分清「没跑到 / 没写成 / 写成了」。
 */
function createMediaSession(deps) {
  var artwork = createMediaArtwork({
    currentKey: function () { return publishedKey },
    publish: function (item, entry) {
      // 抓到图：补同一张卡片。写不进去（例如位置暂时无效）就清掉 key，
      // 让下一次时间同步带着已缓存的图重发，而不是把图丢掉。
      if (writeMetadata(item, [entry])) {
        publishedKey = keyOf(item)
        note('info', '系统卡片已补上封面', { title: String(item.title || '') }, 'artwork:' + keyOf(item))
      } else {
        publishedKey = ''
      }
    },
  })

  /** 已经发布成功的卡片 key（空串 = 还没成功发布过）。这是唯一的发布状态。 */
  var publishedKey = ''
  var lastPositionSyncAt = 0
  var lastNoteKey = ''

  // ── 基础设施 ───────────────────────────────────────────────────────────

  function available() {
    return typeof navigator !== 'undefined' && navigator !== null && 'mediaSession' in navigator
  }

  /**
   * 一行诊断。两条通道都写：__mpMusicLog 进插件日志文件（可被模型读取），
   * console 走客户端捕获（宿主 console 被改动时仍有一条路）。同一个 key 只写一次。
   */
  function note(level, message, data, key) {
    if (key !== undefined && key !== null) {
      if (key === lastNoteKey) return
      lastNoteKey = key
    }
    try {
      if (typeof window !== 'undefined' && typeof window.__mpMusicLog === 'function') {
        window.__mpMusicLog(level, 'MediaSession', message, data === null || data === undefined ? undefined : data)
      }
      if (typeof console !== 'undefined' && typeof console.warn === 'function') {
        var text = '[Music:MediaSession] ' + message
        if (data === null || data === undefined) console.warn(text)
        else console.warn(text, data)
      }
    } catch (error) {
      /* 记日志失败不影响播放 */
    }
  }

  function keyOf(item) {
    return [item.path, item.title, item.artist, item.album, artwork.srcOf(item)].join('\u0001')
  }

  /** 位置状态：优先用播放状态里的时长（曲目表自带），没有就问元素。 */
  function positionState() {
    var state = deps.getState()
    var duration = Number(state.duration)
    if (!(duration > 0)) {
      var audio = deps.getAudio()
      var fromElement = audio !== null && isFinite(audio.duration) ? Number(audio.duration) : 0
      duration = fromElement > 0 ? fromElement : 0
    }
    if (!(duration > 0)) return null
    var position = Number(state.currentTime)
    if (!isFinite(position)) {
      var element = deps.getAudio()
      position = element !== null && isFinite(element.currentTime) ? Number(element.currentTime) : 0
    }
    return { duration: duration, position: clamp(position, 0, duration), playbackRate: 1 }
  }

  /** 写卡片里的这一步（先位置、后元数据）。返回是否写成。 */
  function writeMetadata(item, artworkList) {
    var position = positionState()
    if (position === null) return false
    try {
      if (typeof navigator.mediaSession.setPositionState === 'function') {
        navigator.mediaSession.setPositionState(position)
      }
      navigator.mediaSession.metadata = new MediaMetadata({
        title: String(item.title || ''),
        artist: String(item.artist || ''),
        album: String(item.album || ''),
        artwork: artworkList,
      })
      return true
    } catch (error) {
      note('warn', '写系统卡片失败', {
        title: String(item.title || ''),
        error: error instanceof Error ? error.message : String(error),
      }, 'write-failed:' + String(item.path || ''))
      return false
    }
  }

  function setPlaybackState() {
    if (!available()) return
    try {
      // Folia src/hooks/useMediaSessionBridge.ts。没有当前曲目时退出系统播放状态。
      navigator.mediaSession.playbackState = deps.currentItem()
        ? (deps.getState().playing === true ? 'playing' : 'paused')
        : 'none'
    } catch (error) {
      /* 尽力而为 */
    }
  }

  /** 发布失败时留给日志的现场：为什么这个时刻算不出位置。 */
  function positionFacts(item) {
    var audio = deps.getAudio()
    return {
      title: String(item.title || ''),
      stateDuration: Number(deps.getState().duration) || 0,
      audioDuration: audio !== null && isFinite(audio.duration) ? Number(audio.duration) : -1,
      readyState: audio !== null ? Number(audio.readyState) : -1,
      hasCurrentSrc: audio !== null && String(audio.currentSrc || '') !== '',
    }
  }

  // ── 对外接口 ───────────────────────────────────────────────────────────

  /** 把当前曲目发布到卡片；同一首歌重复调用只同步播放状态。 */
  function syncMediaSession(unloaded) {
    if (!available()) {
      note('warn', '这个渲染进程没有 Media Session，系统卡片不会出现', null, 'no-session')
      return
    }
    var item = deps.currentItem()
    if (item === null) {
      // 切歌瞬间会短暂没有当前曲目：只有明确卸载或队列真的空了才清卡片，
      // 否则 Chromium 会把整张卡摘掉，换源之后也建不回来。
      if ((unloaded === true || deps.getState().queue.length === 0) && publishedKey !== '') {
        publishedKey = ''
        artwork.cancel()
        try { navigator.mediaSession.metadata = null } catch (error) { /* 窗口正在关 */ }
      }
      setPlaybackState()
      return
    }
    if (typeof MediaMetadata === 'undefined') {
      note('warn', '这个渲染进程没有 MediaMetadata 构造器', null, 'no-metadata')
      setPlaybackState()
      return
    }
    var key = keyOf(item)
    if (key !== publishedKey) {
      var current = artwork.read(item)
      if (writeMetadata(item, current.list)) {
        publishedKey = key
        artwork.cancel()
        if (current.pending) artwork.schedule(item, key)
        note('info', '系统卡片已发布', {
          title: String(item.title || ''),
          artist: String(item.artist || ''),
          hasArtwork: current.list.length > 0,
          artworkPending: current.pending === true,
        }, 'published:' + key)
      } else {
        note('warn', '还没有可用的播放位置，稍后重试', positionFacts(item), 'waiting:' + key)
      }
    }
    setPlaybackState()
  }

  /**
   * 时间同步。除了更新位置状态，还承担「补发」：时间在走说明已经起播，
   * 此时若 publishedKey 仍与当前曲目不同，就直接发布——不依赖元素事件是否到齐。
   */
  function syncMediaPosition(force) {
    if (!available()) return
    var now = Date.now()
    if (force !== true && now - lastPositionSyncAt < 1000) return
    lastPositionSyncAt = now
    var item = deps.currentItem()
    if (item !== null && publishedKey !== keyOf(item)) {
      syncMediaSession()
      return
    }
    var position = positionState()
    if (position === null) return
    try {
      if (typeof navigator.mediaSession.setPositionState === 'function') {
        navigator.mediaSession.setPositionState(position)
      }
    } catch (error) {
      /* 尽力而为 */
    }
  }

  /** 元素有了可用时间轴（loadedmetadata / durationchange）：补一次发布。 */
  function noteMediaTimelineReady() {
    syncMediaSession()
  }

  /** 系统媒体键。老浏览器只支持部分动作，逐个 try。 */
  function syncMediaHandlers() {
    if (!available()) return
    var api = deps.getApi()
    var handlers = {
      play: function () { api.play() },
      pause: function () { api.pause() },
      previoustrack: function () { api.prev() },
      nexttrack: function () { api.next() },
      seekto: function (details) {
        if (details !== null && details !== undefined && typeof details.seekTime === 'number') api.seek(details.seekTime)
      },
    }
    Object.keys(handlers).forEach(function (action) {
      try {
        navigator.mediaSession.setActionHandler(action, handlers[action])
      } catch (error) {
        /* 这个动作不被支持 */
      }
    })
  }

  note('info', '媒体会话模块已装载', {
    hasMediaSession: available(),
    hasMediaMetadata: typeof MediaMetadata !== 'undefined',
  }, null)

  return {
    syncMediaSession: syncMediaSession,
    syncMediaPosition: syncMediaPosition,
    noteMediaTimelineReady: noteMediaTimelineReady,
    syncMediaHandlers: syncMediaHandlers,
  }
}

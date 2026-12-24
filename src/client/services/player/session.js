/**
 * 播放会话：把「听歌统计」与「位置持久化」两半装在一起，对外保留同一张脸。
 *
 * 会话层分两半：session/listening-stats.js（计数与上报）与 session/persist.js
 * （快照、保存、恢复），本文件只做装配：
 *  - 两半各需要对方一次（统计每 5 秒要落状态、恢复要重置计数），用延迟绑定的空壳解开；
 *  - 其余对外方法原样转发，core 的调用点一处都不用改。
 */
function createPlayerSession(deps) {
  var persistence = null
  var stats = createListeningSession({
    getState: deps.getState,
    getAudio: deps.getAudio,
    currentItem: deps.currentItem,
    // persistence 在下面才建好，所以这里只包一层，调用发生时它已经存在。
    savePlaybackState: function () {
      if (persistence !== null) persistence.savePlaybackState()
    },
  })
  persistence = createPlaybackPersistence({
    getState: deps.getState,
    currentItem: deps.currentItem,
    isLeader: deps.isLeader,
    patch: deps.patch,
    getMedia: deps.getMedia,
    load: deps.load,
    setPendingResume: deps.setPendingResume,
    resetSession: stats.resetSession,
    sessionPath: function () { return stats.get().path },
  })

  /**
   * Folia's light prefetch window (the next two songs and the previous one): a queue move
   * should start with its lyric already local. Lyrics only — the Host resolves stream URLs
   * per play, so there is nothing to prefetch for the audio element.
   */
  function prefetchLyricsAround() {
    if (typeof MPLyricLoader === 'undefined' || MPLyricLoader === null) return
    if (typeof MPLyricLoader.prefetch !== 'function') return
    if (deps.getState().index < 0 || deps.getState().queue.length === 0) return
    var around = []
    for (var offset = -1; offset <= 2; offset += 1) {
      var at = deps.getState().index + offset
      if (at < 0 || at >= deps.getState().queue.length) continue
      var item = deps.getState().queue[at]
      if (item && item.onlineProvider && item.onlineProvider !== 'navidrome') around.push(item)
    }
    var state = deps.getState()
    MPLyricLoader.prefetch(around, state.queue[state.index + 1], state.queue[state.index])
  }

  function flushOnHide() {
    // 之前这里写的是裸 flushListening：它在 listening-stats 的工厂里，本作用域没有，
    // 每次切走标签页都抛 ReferenceError（诊断日志里抓到的）。
    stats.flushListening(true)
    // 同一类错误：这两个也在 persistence 工厂里，裸调用同样只会抛 ReferenceError，
    // 而它被 try 吞掉，表现成「切走标签页时进度和状态没保存」。
    persistence.flushSessionPosition()
    persistence.savePlaybackState()
  }

  return {
    get: stats.get,
    resetSession: stats.resetSession,
    reportProviderPlayback: stats.reportProviderPlayback,
    reportPlayed: stats.reportPlayed,
    prefetchLyricsAround: prefetchLyricsAround,
    reportCacheDistrust: stats.reportCacheDistrust,
    durationOf: stats.durationOf,
    isLocalTrack: stats.isLocalTrack,
    flushListening: stats.flushListening,
    flushSessionPosition: persistence.flushSessionPosition,
    playbackTrackSnapshot: persistence.playbackTrackSnapshot,
    savePlaybackState: persistence.savePlaybackState,
    trackListening: stats.trackListening,
    trackFromSaved: persistence.trackFromSaved,
    restorePlayback: persistence.restorePlayback,
    tryRestore: persistence.tryRestore,
    flushOnHide: flushOnHide,
  }
}

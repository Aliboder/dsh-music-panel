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
    musicSession: deps.musicSession,
    restoreMusic: deps.restoreMusic,
    resetSession: stats.resetSession,
    sessionPath: function () { return stats.get().path },
    getSession: stats.get,
  })

  // Folia prefetchService 的窗口按实际播放表取，随机模式不重新洗牌。
  function nearbyTracks() {
    var state = deps.getState()
    var queue = state.queue
    var seen = new Set([queue[state.index] && queue[state.index].path])
    var tracks = []
    if (state.index < 0 || queue.length < 2) return tracks
    for (var offset of [1, 2, -1]) {
      var at = state.index + offset
      if (state.loop === 'all') at = (at + queue.length) % queue.length
      var item = queue[at]
      if (!item || seen.has(item.path) || !mpCanPlayTrack(item)) continue
      seen.add(item.path)
      tracks.push(item)
    }
    return tracks
  }

  function prefetchLyricsAround() {
    if (typeof MPLyricLoader === 'undefined' || !MPLyricLoader || typeof MPLyricLoader.prefetch !== 'function') return
    var state = deps.getState()
    var current = state.queue[state.index]
    if (!current) return
    var around = [current].concat(nearbyTracks()).filter(function (item) {
      return item.onlineProvider && item.onlineProvider !== 'navidrome'
    })
    var next = mpPlayableIndex(state.queue, state.index, state.loop)
    MPLyricLoader.prefetch(around, state.queue[next], current)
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
    nearbyTracks: nearbyTracks,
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
    episodePosition: persistence.episodePosition,
    invalidateRestore: persistence.invalidateRestore,
    flushOnHide: flushOnHide,
  }
}

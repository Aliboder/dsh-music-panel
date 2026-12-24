/**
 * 播放状态的持久化与恢复：队列快照、定时保存、启动恢复、位置回写。
 *
 * 这里所有「写 state」都经 deps.patch（合并 + 只通知
 * 一次）；上一轮正是因为把 `state = …` 机械替换成 `deps.getState() = …` 才炸的。
 *
 * 本地曲目要能在库列表里对上才恢复得了；在线曲目靠行内字段重建（见 trackFromSaved）。
 */
function createPlaybackPersistence(deps) {
  var restoreAttempted = false

  function flushSessionPosition() {
    if (deps.sessionPath() === '' || deps.sessionPath().indexOf('online:') === 0 || readPrefs().rememberPerTrack !== true) return
    var item = deps.currentItem()
    if (item === null || item.path !== deps.sessionPath()) return
    var seconds = deps.getState().currentTime
    if (!(seconds > 0)) return
    try {
      postJson(API + 'position', { path: deps.sessionPath(), seconds: seconds }).catch(function () {})
    } catch (error) {
      // Best effort.
    }
  }

  function playbackTrackSnapshot(track) {
    var snapshot = {
      path: track.path,
      title: trackTitleOf(track),
      artist: trackArtistOf(track),
      album: track.album || '',
      albumId: track.albumId || '',
      durationSec: Number(track.durationSec) || 0,
      coverUrl: track.coverUrl || '',
      hasCover: track.hasCover === true,
      // Self-hosted artwork is addressed by id; persisting it keeps the
      // restored queue's covers intact.
      coverArtId: track.coverArtId || '',
      onlineProvider: track.onlineProvider || '',
      onlineId: track.onlineId || '',
      qualityHint: track.qualityHint || '',
      // The artist page opens on catalog ids; a restored queue must keep them too.
      artistsDetail: Array.isArray(track.artistsDetail) ? track.artistsDetail : [],
    }
    // 来源歌单跟着队列持久化：重启后「定位歌曲」仍能回到那张歌单。
    if (track.sourcePlaylist && typeof track.sourcePlaylist === 'object') snapshot.sourcePlaylist = track.sourcePlaylist
    return snapshot
  }

  function savePlaybackState() {
    if (!deps.isLeader()) return
    var item = deps.currentItem()
    if (item === null) return
    var duration = deps.getState().duration > 0 ? deps.getState().duration : item.durationSec || 0
    // Keep the saved queue bounded (playback.json caps at 500): store a
    // window around the current track so restore never picks the wrong one.
    var queueItems = deps.getState().queue.map(playbackTrackSnapshot)
    var index = deps.getState().index
    if (queueItems.length > 500) {
      var start = Math.max(0, Math.min(index - 250, queueItems.length - 500))
      queueItems = queueItems.slice(start, start + 500)
      index -= start
    }
    // The original order is saved too: 切回顺序时要按它还原。Same 500 cap, windowed
    // around the playing track so its own spot survives.
    var baseItems = deps.getState().baseQueue.map(playbackTrackSnapshot)
    if (baseItems.length > 500) {
      var baseAt = queueIndexOf(deps.getState().baseQueue, item)
      var baseStart = Math.max(0, Math.min((baseAt >= 0 ? baseAt : 0) - 250, baseItems.length - 500))
      baseItems = baseItems.slice(baseStart, baseStart + 500)
    }
    try {
      postJson(API + 'state', {
        playMode: deps.getState().playMode,
        queue: queueItems,
        baseQueue: baseItems.length > 0 ? baseItems : queueItems,
        index: index,
        positionSec: deps.getState().currentTime,
        durationSec: duration,
        loop: deps.getState().loop,
      }).catch(function () {})
    } catch (error) {
      // Best effort.
    }
  }

  function trackFromSaved(entry, byPath) {
    if (typeof entry === 'string') return byPath[entry] || null
    if (entry === null || typeof entry !== 'object') return null
    if (entry.onlineProvider && entry.onlineId) {
      return {
        path: entry.path || 'online:' + entry.onlineProvider + ':' + entry.onlineId,
        title: entry.title || '',
        artist: entry.artist || '',
        album: entry.album || '',
        albumId: entry.albumId || '',
        durationSec: Number(entry.durationSec) || 0,
        hasCover: entry.hasCover === true,
        coverUrl: entry.coverUrl || '',
        coverArtId: entry.coverArtId || '',
        onlineUrl: onlineStreamUrl(entry.onlineProvider, entry.onlineId),
        onlineProvider: entry.onlineProvider,
        onlineId: entry.onlineId,
        qualityHint: entry.qualityHint || '',
        artistsDetail: Array.isArray(entry.artistsDetail) ? entry.artistsDetail : [],
        ...(entry.sourcePlaylist && typeof entry.sourcePlaylist === 'object' ? { sourcePlaylist: entry.sourcePlaylist } : {}),
        sampleRate: 0,
        size: 0,
        mtime: 0,
      }
    }
    var local = byPath[entry.path] || null
    if (local !== null && entry.sourcePlaylist && typeof entry.sourcePlaylist === 'object') {
      return Object.assign({}, local, { sourcePlaylist: entry.sourcePlaylist })
    }
    return local
  }

  function restorePlayback(saved, tracks) {
    if (!saved || !Array.isArray(saved.queue) || saved.queue.length === 0) return false
    var byPath = {}
    ;(Array.isArray(tracks) ? tracks : []).forEach(function (track) {
      byPath[track.path] = track
    })
    function tracksFrom(entries) {
      var list = []
      ;(Array.isArray(entries) ? entries : []).forEach(function (entry) {
        var track = trackFromSaved(entry, byPath)
        if (track !== null && typeof track.path === 'string' && track.path !== '') list.push(track)
      })
      return list
    }
    var activeQueue = tracksFrom(saved.queue)
    if (activeQueue.length === 0) return false
    // Older saves had no baseQueue (their queue was the only order); older still had no
    // playMode (their loop/order pair is migrated by storedPlayMode).
    var savedMode = storedPlayMode(saved)
    var baseQueue = tracksFrom(saved.baseQueue)
    if (baseQueue.length === 0) baseQueue = activeQueue.slice()
    // 随机模式保留上次那张随机表；其它模式按原顺序开始。
    var queue = savedMode === 'random' ? activeQueue : baseQueue
    var wanted = saved.queue[saved.index]
    var wantedPath = typeof wanted === 'string' ? wanted : wanted && wanted.path ? wanted.path : ''
    var index = 0
    for (var i = 0; i < queue.length; i += 1) {
      if (wantedPath !== '' && queue[i].path === wantedPath) {
        index = i
        break
      }
    }
    // `patch` merges and notifies once; the old inline assignment stopped being valid
    // when the closure moved out of `createPlayer` (it must not write the state object).
    deps.patch({
      queue: queue,
      baseQueue: baseQueue,
      index: index,
      playMode: savedMode,
      loop: LOOP_OF_MODE[savedMode],
      currentTime: saved.positionSec > 0 ? saved.positionSec : 0,
      duration: saved.durationSec > 0 ? saved.durationSec : 0,
      playing: false,
    })
    deps.getMedia().syncMediaSession()
    deps.resetSession(queue[index])
    deps.setPendingResume(saved.positionSec > 0 ? saved.positionSec : null)
    // Paused by default (NetEase/Spotify behaviour); the setting can ask
    // for playback to start right after restore.
    deps.load(index, readPrefs().autoResume === true)
    return true
  }

  function tryRestore() {
    if (restoreAttempted) return
    restoreAttempted = true
    if (readPrefs().resumeOnStart !== true) return
    var beforeRestore = deps.currentItem()
    getJson(API + 'state')
      .then(async function (result) {
        var saved = result && result.state
        if (!saved || !Array.isArray(saved.queue) || !saved.queue.length) return
        var needsLibrary = saved.queue.concat(saved.baseQueue || []).some(function (row) {
          return typeof row === 'string' || (row && !(row.onlineId && row.onlineProvider))
        })
        var current = typeof libraryStore !== 'undefined' && libraryStore.get()
        var body = !needsLibrary ? null : current && current.phase === 'ready' ? current : await getJson(API + 'library')
        if (deps.currentItem() === beforeRestore) restorePlayback(saved, body && body.tracks)
      })
      .catch(function () {
        // Resume is best effort.
      })
  }

  return {
    flushSessionPosition: flushSessionPosition,
    playbackTrackSnapshot: playbackTrackSnapshot,
    savePlaybackState: savePlaybackState,
    trackFromSaved: trackFromSaved,
    restorePlayback: restorePlayback,
    tryRestore: tryRestore,
  }
}

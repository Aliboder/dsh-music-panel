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
  var committed = null
  var writeId = 0
  var writer = Date.now().toString(36) + Math.random().toString(36).slice(2)

  function episodePosition(item, seconds) {
    if (!item || item.kind !== 'podcast' || typeof storageGet !== 'function') return 0
    var id = String(item.podcastProgramId || item.path)
    var key = 'music.podcastPositions'
    var list = storageGet(key, [])
    if (!Array.isArray(list)) list = []
    if (seconds === undefined) {
      var row = list.find(function (entry) { return entry && entry.id === id })
      return row && Number.isFinite(row.at) && row.at > 0 ? row.at : 0
    }
    // null 表示明确清除，装载期间被动收到的 0 不得抹掉续听位置。
    if (seconds !== null && !(Number.isFinite(seconds) && seconds > 0)) return
    list = list.filter(function (entry) { return entry && entry.id !== id })
    if (seconds !== null && (!item.durationSec || seconds < item.durationSec - 3)) list.unshift({ id: id, at: seconds })
    storageSet(key, list.slice(0, 200))
  }

  function positionOf(item, state) {
    if (item && item.kind === 'podcast' && deps.getSession) {
      var session = deps.getSession()
      if (session.path === item.path && (session.episodeEnded || session.preview)) return 0
    }
    return state.currentTime
  }

  function flushSessionPosition() {
    var current = deps.currentItem()
    if (current && current.kind === 'podcast' && current.path === deps.sessionPath()) {
      episodePosition(current, positionOf(current, deps.getState()))
      return
    }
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
      albumId: track.albumDetail?.ref === false ? '' : track.albumId || '',
      durationSec: Number(track.durationSec) || 0,
      coverUrl: track.coverUrl || '',
      ...(track.statsCover ? { statsCover: track.statsCover } : {}),
      hasCover: track.hasCover === true,
      // Self-hosted artwork is addressed by id; persisting it keeps the
      // restored queue's covers intact.
      coverArtId: track.coverArtId || '',
      onlineProvider: track.onlineProvider || '',
      onlineId: track.onlineId || '',
      ...(track.variant === 'cloud' ? { variant: 'cloud', cloudOwner: /^[a-f0-9]{64}$/.test(track.cloudOwner) ? track.cloudOwner : '' } : {}),
      ...(track.unavailable && track.onlineProvider && !['account','source-off','source-missing','matching-only','navidrome-unconfigured'].includes(track.unavailableReason)
        ? { unavailable: true, unavailableReason: track.unavailableReason } : {}),
      ...(track.libraryScope ? { libraryScope: track.libraryScope } : {}),
      qualityHint: track.qualityHint || '',
      // The artist page opens on catalog ids; a restored queue must keep them too.
      artistsDetail: Array.isArray(track.artistsDetail) ? track.artistsDetail.map(function (row) {
        return row?.ref === false ? { name: row.name, id: '' } : row
      }) : [],
    }
    // 来源歌单跟着队列持久化：重启后「定位歌曲」仍能回到那张歌单。
    if (track.sourcePlaylist && typeof track.sourcePlaylist === 'object') snapshot.sourcePlaylist = track.sourcePlaylist
    if (track.kind === 'podcast') {
      snapshot.kind = 'podcast'
      snapshot.podcastProgramId = track.podcastProgramId
      snapshot.podcastChannelId = track.podcastChannelId
      snapshot.podcastChannelName = track.podcastChannelName
      snapshot.podcastPaid = track.podcastPaid === true
    }
    return snapshot
  }

  // 每一行只保存一次。对象引用区分重复行，路径用于兼容旧快照。
  function orderOf(queue, base) {
    var refs = new Map(), paths = new Map()
    function add(map, key, index) {
      if (!map.has(key)) map.set(key, [])
      map.get(key).push(index)
    }
    for (var i = queue.length - 1; i >= 0; i--) {
      add(refs, queue[i], i)
      add(paths, queue[i].path, i)
    }
    var used = new Set(), order = []
    function take(rows) {
      while (rows && rows.length) {
        var index = rows.pop()
        if (!used.has(index)) { used.add(index); order.push(index); return true }
      }
      return false
    }
    base.forEach(function (row) { take(refs.get(row)) || take(paths.get(row.path)) })
    queue.forEach(function (_, n) { if (!used.has(n)) order.push(n) })
    return order
  }

  function* pack(state) {
    var data = { format: 2, index: state.index, positionSec: state.currentTime, durationSec: state.duration }
    data.playMode = state.playMode
    data.loop = state.loop
    data.podcastMode = state.podcastMode === true
    data.queue = []
    // 长队列分批复制，曲库分页替换或清空队列时，不再继续构造旧快照。
    for (var i = 0; i < state.queue.length; i++) {
      if (i && i % 1024 === 0 && state.queue.length > 2048) yield
      data.queue.push(packRow(state.queue[i]))
    }
    if (state.playMode === 'random') data.baseOrder = orderOf(state.queue, state.baseQueue)
    return data
  }

  function packRow(row) {
    if (!row.onlineProvider && !row.sourcePlaylist) return { path: row.path, title: row.title }
    var saved = playbackTrackSnapshot(row)
    Object.keys(saved).forEach(function (key) {
      var value = saved[key]
      if (value === '' || value === false || (Array.isArray(value) && !value.length)) delete saved[key]
    })
    return saved
  }

  function* packSession(state) {
    var data = yield* pack(state)
    if (state.podcastMode && deps.musicSession) {
      var music = deps.musicSession()
      if (music) data.music = yield* pack(music)
    }
    return data
  }

  async function savePlaybackState(explicit) {
    if (!deps.isLeader()) return
    var item = deps.currentItem()
    if (!item && explicit !== true) return
    var state = deps.getState()
    var seconds = positionOf(item, state)
    var ticket = ++writeId
    var same = committed && committed.queue === state.queue && committed.base === state.baseQueue &&
      committed.mode === state.playMode && committed.loop === state.loop && committed.length === state.queue.length
    var data
    if (same) {
      data = { revision: committed.revision, progressOnly: true, index: state.index }
    } else {
      committed = null
      var steps = packSession(state)
      var step = steps.next()
      while (!step.done) {
        // 页面离开时不依赖下一次调度，避免最后的进度丢失。
        if (typeof scheduler !== 'undefined' && scheduler.yield && !(typeof document !== 'undefined' && document.hidden)) {
          await scheduler.yield()
          if (ticket !== writeId || !deps.isLeader()) return
        }
        step = steps.next()
      }
      data = step.value
    }
    data.compact = true
    data.writer = writer
    data.serial = ticket
    data.durationSec = state.duration > 0 ? state.duration : item && item.durationSec || 0
    data.positionSec = seconds
    if (item && item.kind === 'podcast') episodePosition(item, seconds)
    var snapshot = { queue: state.queue, base: state.baseQueue, index: state.index, length: state.queue.length,
      item: item, mode: state.playMode, loop: state.loop }
    return postJson(API + 'state', data).then(function (result) {
      if (ticket !== writeId) return
      if (result && result.needsSnapshot && same) {
        committed = null
        return savePlaybackState(explicit)
      } else if (result && result.revision) {
        snapshot.revision = result.revision
        committed = snapshot
      }
    }).catch(function () { if (ticket === writeId) committed = null })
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
        ...(entry.statsCover ? { statsCover: entry.statsCover } : {}),
        coverArtId: entry.coverArtId || '',
        ...(entry.kind === 'podcast' || String(entry.path).startsWith('online:netease:podcast:') ? {
          kind: 'podcast', podcastProgramId: entry.podcastProgramId || entry.path.split(':').pop(),
          podcastChannelId: entry.podcastChannelId || '', podcastChannelName: entry.podcastChannelName || entry.artist,
          podcastPaid: entry.podcastPaid === true,
        } : {}),
        onlineUrl: onlineStreamUrl(entry.onlineProvider, entry.onlineId),
        onlineProvider: entry.onlineProvider,
        onlineId: entry.onlineId, restored: true,
        ...(entry.variant === 'cloud' ? { variant: 'cloud', cloudOwner: /^[a-f0-9]{64}$/.test(entry.cloudOwner) ? entry.cloudOwner : '' } : {}),
        ...(entry.unavailable ? { unavailable: true, unavailableReason: entry.unavailableReason } : {}),
        ...((entry.onlineProvider === 'navidrome' || entry.onlineProvider === 'fnmusic')
          ? { libraryScope: entry.libraryScope || '' } : {}),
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

  function restorePlayback(saved, tracks, library) {
    if (!saved || !Array.isArray(saved.queue) || saved.queue.length === 0) return false
    var byPath = {}
    ;(Array.isArray(tracks) ? tracks : []).forEach(function (track) {
      byPath[track.path] = track
    })
    function unpack(record) {
      var mode = storedPlayMode(record)
      var rows = record.queue.map(function (entry) {
        var row = trackFromSaved(entry, byPath)
        if (!row && library) {
          var path = typeof entry === 'string' ? entry : entry?.path
          if (path && !path.startsWith('online:')) {
            var reason = mpLocalAbsence(path, library)
            if (reason !== 'local-missing' || library.phase === 'error') row = {
              path: path, title: entry.title || path.split(/[\\/]/).pop(), unavailable: true, unavailableReason: reason,
            }
          }
        }
        if (row && typeof mpCanPlayTrack === 'function' && !mpCanPlayTrack(row, true)) return null
        return row ? Object.assign({}, row) : null
      })
      var active = rows.filter(Boolean)
      var base = active.slice()
      if (mode === 'random') {
        var old = Array.isArray(record.baseOrder)
          ? record.baseOrder.map(function (at) { return rows[at] }).filter(Boolean)
          : (record.baseQueue || []).map(function (entry) { return trackFromSaved(entry, byPath) }).filter(Boolean)
        base = orderOf(active, old).map(function (at) { return active[at] })
      }
      var item = rows[record.index]
      return { queue: active, baseQueue: base, index: item ? active.indexOf(item) : -1,
        playMode: mode, loop: LOOP_OF_MODE[mode], playing: false,
        podcastMode: record.podcastMode === true || !!(item && item.kind === 'podcast'),
        currentTime: item && record.positionSec > 0 ? record.positionSec : 0,
        duration: item && record.durationSec > 0 ? record.durationSec : 0 }
    }
    var restored = unpack(saved)
    var music = restored.podcastMode && Array.isArray(saved.music?.queue) ? unpack(saved.music) : null
    var fallback = !restored.queue.length && music !== null
    if (fallback) restored = music
    if (!restored.queue.length) return false
    if (deps.restoreMusic) deps.restoreMusic(fallback ? null : music)
    var selected = restored.queue[restored.index]
    if (selected && typeof mpCanPlayTrack === 'function' && !mpCanPlayTrack(selected)) selected.resumeWaiting = true
    deps.patch(restored)
    deps.getMedia().syncMediaSession()
    deps.setPendingResume(restored.currentTime || null, selected?.path)
    if (restored.index < 0 || selected.resumeWaiting) return true
    deps.resetSession(restored.queue[restored.index])
    deps.load(restored.index, !fallback && readPrefs().autoResume === true)
    return true
  }

  function tryRestore() {
    if (restoreAttempted) return
    restoreAttempted = true
    if (readPrefs().resumeOnStart !== true) return
    var beforeRestore = deps.currentItem()
    var beforeQueue = deps.getState().queue
    var beforeWrite = writeId
    getJson(API + 'state')
      .then(async function (result) {
        var saved = result && result.state
        if (!saved || !Array.isArray(saved.queue) || !saved.queue.length) return
        var all = saved.queue.concat(saved.baseQueue || [], saved.music?.queue || [])
        var sources = all.some(function (row) { return !!row?.onlineProvider }) && typeof mpWaitForSources === 'function'
          ? mpWaitForSources() : null
        var needsLibrary = all.some(function (row) {
          return typeof row === 'string' || (row && !(row.onlineId && row.onlineProvider))
        })
        var current = typeof libraryStore !== 'undefined' && libraryStore.get()
        var body = !needsLibrary ? null : current && current.phase === 'ready' ? current :
          await getJson(API + 'library').catch(function () { return { phase: 'error', tracks: [] } })
        if (sources) await sources
        if (writeId === beforeWrite && deps.getState().queue === beforeQueue &&
            deps.currentItem() === beforeRestore) restorePlayback(saved, body && body.tracks, body)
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
    episodePosition: episodePosition,
    invalidateRestore: function () { writeId++; committed = null },
  }
}

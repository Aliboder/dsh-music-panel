/** 建议仅用于预览。按行生成差异，交由 Host 比对路径、时间戳和整理版本。 */
function p3OrganizePreview(tracks, mode, name, suggestions, tools) {
  var aliases = { artist: new Map(), album: new Map() }
  function standard(key, raw) {
    var text = tools.cleanLocalLibraryName(raw)
    if (!text) return ''
    var id = tools.normalizeLocalLibraryName(text)
    if (!aliases[key].has(id)) aliases[key].set(id, text)
    return aliases[key].get(id)
  }
  var splitId = mode === 'splitAlbum' ? Date.now().toString(36) : ''
  var rows = []
  var target = tools.cleanLocalLibraryName(name)
  tracks.forEach(function (track) {
    var values = {}
    var path = track.path
    if (mode === 'restore') {
      if (!track.originalTags) return
      values = track.originalTags
    } else if (mode === 'alias') {
      if (!target) return
      values.aliases = target
    } else if (mode === 'splitAlbum') {
      if (!target) return
      values.album = target
      values.albumGroup = 'split:' + tools.normalizeLocalLibraryName(target) + ':' + splitId
    } else if (mode === 'artist' || mode === 'album') {
      if (!target) return
      values[mode] = target
      if (mode === 'album') values.albumGroup = tools.normalizeLocalLibraryName(target)
    } else if (mode === 'online') {
      var suggestion = suggestions.get(path)
      if (!suggestion) return
      if (suggestion.title) values.title = suggestion.title
      if (suggestion.coverUrl) {
        values.coverUrl = suggestion.coverUrl
      }
      if (!track.album) values.album = suggestion.album
      if (!track.artist) values.artist = suggestion.artist
    } else {
      var artist = track.artist || ''
      var base = path.split(/[\\/]/).pop().replace(/\.[^.]+$/, '')
      var parts = /^(.+?)\s+[-–—]\s+(.+)$/u.exec(base)
      if (!artist && parts && (track.title === base || track.title === parts[2])) {
        artist = parts[1]
        if (track.title === base) values.title = parts[2].trim()
      }
      values.artist = standard('artist', artist)
      var folder = String(track.folder || '').split(/[\\/]/).pop()
      values.album = standard('album', track.album || folder)
    }
    var change = { path: path, mtime: track.mtime, size: track.size }
    if (mode === 'auto' || mode === 'online') change.origin = mode
    var differences = []
    if (values.coverUrl) {
      change.coverUrl = values.coverUrl
      change.replaceCover = track.hasCover === true
      differences.push({ key: 'cover', before: '', after: values.coverUrl })
    }
    ;['title', 'artist', 'album', 'albumGroup', 'aliases'].forEach(function (key) {
      var next = values[key] || ''
      if (!next && mode !== 'restore') return
      var previous = key === 'aliases' ? (track.aliases || []).join('、') : track[key] || ''
      if (next === previous) return
      if (mode === 'restore') change.reset = true
      else change[key] = next
      if (key !== 'albumGroup') differences.push({ key: key, before: previous, after: next })
    })
    if (mode === 'restore') change.reset = true
    if (differences.length || change.albumGroup || change.reset) {
      var row = { track: track, change: change, differences: differences }
      if (mode === 'online' && suggestion.reviewArtist) row.reviewArtist = suggestion.reviewArtist
      rows.push(row)
    }
  })
  return rows
}

function p3StartMetadataFill(tools, tracks, source, update, options) {
  var plan = options || { artist: true, album: true }
  var sources = Array.isArray(source) ? source : [source]
  var pending = new Map()
  var paused = false
  var completed = new Set()
  tracks.forEach(function (track) {
    if (!track.title || track.unavailable || track.noAutoMatch) return
    if (plan.artist && !track.artist || plan.album && !track.album ||
      plan.cover && (!track.hasCover || plan.replace) || plan.title && !track.originalTags) pending.set(track.path, track)
  })
  var suggestions = new Map()
  var failed = new Set()
  var queue = tools.createLocalMetadataFillQueue({
    now: Date.now, concurrency: 2,
    schedule: function (fn, delay) {
      var timer = setTimeout(fn, delay)
      return function () { clearTimeout(timer) }
    },
    process: async function (path, signal) {
      var track = pending.get(path)
      var error = false
      var suggestion = {}
      var needCover = plan.cover && (!track.hasCover || plan.replace)
      var target = { artist: track.artist || '', album: track.album }
      var near = null
      function mayUseCover(item) {
        return needCover && item.coverUrl && (!track.hasCover || !track.album || plan.allowDifferentAlbum ||
          tools.normalizeLocalLibraryName(track.album) === tools.normalizeLocalLibraryName(item.album || ''))
      }
      function offer(best) {
        if (plan.artist && !track.artist && !suggestion.artist && best.artists?.length) suggestion.artist = best.artists.join(' / ')
        if (plan.album && !track.album && !suggestion.album && best.album) suggestion.album = best.album
        if (plan.title && !track.originalTags && best.title) suggestion.title = best.title
        if (!suggestion.coverUrl && mayUseCover(best)) suggestion.coverUrl = best.coverUrl
      }
      for (var id of sources) {
        var params = new URLSearchParams({ source: id, title: track.title,
          artist: track.artist || '', album: track.album || '', duration: String(track.durationSec || 0) })
        if (options) params.set('localPath', path)
        try {
          var body = await getJson(API + 'lyric-match/search?' + params, { signal: signal })
          if (signal.aborted) return 'skipped'
          if (body.skipped) { completed.add(path); failed.delete(path); return 'skipped' }
          if (body.error) throw Error(body.error)
          var candidates = body.candidates || []
          var accepted = candidates.filter(function (item) { return tools.acceptsAutomaticMetadataCandidate(target, item) })
          if (!accepted.length) {
            if (!near) near = candidates.find(function (item) {
              return tools.isNearAutomaticMetadataCandidate(target, item) && item.artists?.length
            })
            continue
          }
          offer(accepted.find(mayUseCover) || accepted[0])
          if ((!needCover || suggestion.coverUrl) && (!plan.album || track.album || suggestion.album) &&
              (!plan.artist || track.artist || suggestion.artist)) break
        } catch {
          if (signal.aborted) return 'skipped'
          error = true
        }
      }
      if (signal.aborted) return 'skipped'
      if (near && !Object.keys(suggestion).length) {
        offer(near)
        if (Object.keys(suggestion).length) suggestion.reviewArtist = near.artists.join(' / ')
      }
      var matched = Object.keys(suggestion).length > 0
      if (!matched && error) { failed.add(path); return 'failed' }
      failed.delete(path)
      completed.add(path)
      if (matched) suggestions.set(path, suggestion)
      return matched ? 'matched' : 'no-match'
    },
  })
  function publish() {
    var state = queue.getProgress()
    update({ progress: Object.assign({}, state, { completed: completed.size, total: pending.size }),
      paused: paused, failed: failed.size, suggestions: state.active || paused ? null : new Map(suggestions) })
  }
  var unsubscribe = queue.subscribe(publish)
  function start() {
    paused = false
    queue.enqueue(Array.from(pending.keys()).filter(function (path) { return !completed.has(path) }), { restart: true })
    publish()
  }
  start()
  return {
    pause: function () { paused = true; queue.cancel(); publish() },
    resume: start,
    cancel: function () { paused = false; queue.cancel(); publish() },
    dispose: function () { unsubscribe(); queue.cancel() },
  }
}

// 预览没有副作用。仅在确认应用后，交给 Folia 独立下载队列，失败的图片不阻塞文字信息。
async function p3ApplyArtwork(tools, changes, signal, progress) {
  var rows = new Map()
  changes.forEach(function (change) { if (change.coverUrl) rows.set(change.path, change) })
  var failed = 0
  var done = 0
  if (!rows.size) return 0
  var lane = tools.createLocalMetadataCoverLane({
    download: async function (path, url, requestSignal) {
      for (var attempt = 0; attempt < 2 && !requestSignal.aborted; attempt++) {
        try {
          var result = await postJson(API + 'library/artwork', { url: url }, { signal: requestSignal })
          if (result.id) { rows.get(path).artworkId = result.id; return true }
        } catch { /* 重试一次 */ }
      }
      return false
    },
  })
  var cancel = function () { lane.cancel() }
  signal.addEventListener('abort', cancel, { once: true })
  try {
    await Promise.all(Array.from(rows, function (entry) {
      return new Promise(function (resolve) {
        lane.submit(entry[0], entry[1].coverUrl, { onEnd: function (result) {
          if (result === 'failed') failed++
          progress(++done, rows.size)
          resolve()
        } })
      })
    }))
  } finally { signal.removeEventListener('abort', cancel) }
  return failed
}

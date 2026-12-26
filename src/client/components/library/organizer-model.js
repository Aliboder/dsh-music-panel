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
    var change = { path: path, mtime: track.mtime }
    var differences = []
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
    if (differences.length || change.albumGroup || change.reset) rows.push({ track: track, change: change, differences: differences })
  })
  return rows
}

function p3StartMetadataFill(tools, tracks, source, update) {
  var pending = new Map()
  tracks.forEach(function (track) {
    if ((!track.artist || !track.album) && track.title) pending.set(track.path, track)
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
      var params = new URLSearchParams({ source: source, title: track.title,
        artist: track.artist || '', album: track.album || '', duration: String(track.durationSec || 0) })
      try {
        var body = await getJson(API + 'lyric-match/search?' + params, { signal: signal })
        if (signal.aborted) return 'skipped'
        if (body.error) throw new Error(body.error)
        failed.delete(path)
        var best = (body.candidates || []).find(function (item) {
          return item.titleMatched === true && item.durationMatched !== false &&
            (!track.artist || (item.artists || []).some(function (artist) {
              return tools.normalizeLocalLibraryName(artist) === tools.normalizeLocalLibraryName(track.artist)
            }))
        })
        if (!best) return 'no-match'
        suggestions.set(path, { artist: (best.artists || []).join(' / '), album: best.album || '' })
        return 'matched'
      } catch (error) {
        if (signal.aborted) return 'skipped'
        failed.add(path)
        return 'failed'
      }
    },
  })
  function publish() {
    var state = queue.getProgress()
    update({ progress: state, failed: failed.size, suggestions: state.active ? null : new Map(suggestions) })
  }
  var unsubscribe = queue.subscribe(publish)
  queue.enqueue(Array.from(pending.keys()), { restart: true })
  publish()
  return {
    cancel: function () { queue.cancel() },
    dispose: function () { unsubscribe(); queue.cancel() },
  }
}

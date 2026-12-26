// Folia playlists carry only relative path hints for local tracks.
function mpLocalMatchHint(track) {
  var parts = String(track.path).replace(/\\/g, '/').split('/')
  var name = parts[parts.length - 1]
  return { id: track.path, fileName: name, filePath: parts.slice(-2).join('/'),
    fileSize: Number(track.size) || 0, duration: Math.round((track.durationSec || 0) * 1000) }
}

// Only exported rows need artist parsing. An import can index the entire library.
function mpLocalHint(track) {
  var hint = mpLocalMatchHint(track)
  hint.title = track.title || hint.fileName
  hint.importedMetadata = { albumName: track.album || '', artistNames: mpLibraryTools().splitLocalLibraryArtistNames(track.artist || '') }
  return hint
}

function mpPortableEntry(track) {
  if (!track || !track.path || track.kind === 'podcast') return null
  var provider = track.onlineProvider
  var id = String(provider ? track.onlineId || '' : track.path)
  if (!id || (provider && (id.length > 512 || /[\x00-\x1f]|:\/\/|[?#]/.test(id)))) return null
  var kind = provider === 'navidrome' ? 'navidrome' : provider ? 'online' : 'local'
  var ref = { kind: kind, mediaId: id }
  if (kind === 'online') ref.providerId = provider
  var song = { sourceRef: ref, name: track.title || id, id: id, durationMs: Math.round((track.durationSec || 0) * 1000),
    album: { name: track.album || '' }, artists: track.artist ? [{ name: track.artist }] : [] }
  return { key: (kind === 'online' ? 'online:' + provider : kind) + ':' + id, song: mpLibraryTools().toStoredSongSnapshot(song), addedAt: Date.now() }
}

function mpReadPortable(entry, index, tools) {
  if (entry.source === 'local') {
    var match = tools.matchFoliaLocalSong(entry.local, index)
    return match ? { path: match.id } : null
  }
  var song = entry.song
  var nas = entry.source === 'navidrome'
  var provider = nas ? 'navidrome' : song.sourceRef.providerId
  var id = nas ? entry.navidrome.id : song.sourceRef.mediaId
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}$/.test(provider || '') || !id || id.length > 512 || /[\x00-\x1f]|:\/\/|[?#]/.test(id) || provider === 'local') return null
  return { path: 'online:' + provider + ':' + id, online: { provider: provider, id: id,
    title: song.name, artist: (song.artists || []).map(function (a) { return a.name }).join(' / '),
    album: song.album?.name || '', durationSec: (song.durationMs || 0) / 1000 } }
}

function mpPortablePlaylist(text, tracks, tools) {
  var parsed = tools.parseFoliaPlaylistFile(text)
  if (!parsed.ok) return null
  var file = parsed.file
  var index = tools.buildFoliaLocalMatchIndex(tracks)
  var paths = new Set()
  var online = []
  var origin = file.origin && {
    provider: file.origin.sourceId, id: file.origin.collectionId, name: file.origin.name,
    savedAt: file.origin.savedAt, refreshedAt: file.origin.refreshedAt, playVia: file.origin.playVia,
    collectionType: file.origin.collectionType, scope: 'unconfirmed', imported: [], links: [],
  }
  var skip = file.invalidCount + file.mismatchedIdCount
  for (var entry of file.entries) {
    var row = mpReadPortable(entry, index, tools)
    if (!row || paths.has(row.path)) { skip++; continue }
    paths.add(row.path)
    if (origin && entry.fromOrigin) origin.imported.push(row.path)
    if (origin && entry.originalKey) origin.links.push({ path: row.path, key: entry.originalKey })
    if (row.online) {
      online.push(row.online)
    }
  }
  return { name: file.name, trackPaths: Array.from(paths), onlineEntries: online, skipped: skip, ...(origin ? { origin: origin } : {}) }
}

function mpSaveLibraryFile(name, suffix, text) {
  var url = URL.createObjectURL(new Blob([text], { type: 'application/json;charset=utf-8' }))
  try {
    var link = document.createElement('a')
    link.href = url
    link.download = mpLibraryTools().sanitizeDownloadFileName(name, 'music') + suffix
    link.click()
  } finally { setTimeout(function () { URL.revokeObjectURL(url) }, 3000) }
}

function mpWritePlaylist(name, tracks, origin) {
  tracks = tracks.filter(function (row) { return row && (row.onlineProvider || !row.unavailable) })
  var imported = new Set(origin?.imported)
  var links = new Map((origin?.links || []).map(function (row) { return [row.path, row.key] }))
  var entries = tracks.map(function (track) {
    var entry = mpPortableEntry(track)
    if (entry && imported.has(track.path)) entry.fromOrigin = true
    if (entry && links.has(track.path)) entry.originalKey = links.get(track.path)
    return entry
  }).filter(Boolean)
  var source = origin && {
    sourceId: origin.provider, collectionId: origin.id, name: origin.name || name,
    savedAt: origin.savedAt || Date.now(), refreshedAt: origin.refreshedAt,
    playVia: origin.playVia, collectionType: origin.collectionType,
  }
  var songs = tracks.filter(function (track) { return track && !track.onlineProvider }).map(mpLocalHint)
  return mpLibraryTools().serializeFoliaPlaylistFile({ entries: entries, name: name, origin: source, createdAt: Date.now() }, songs)
}

function mpExportPortable(name, tracks, count, origin) {
  var output = mpWritePlaylist(name, tracks, origin)
  if (output.exportedCount) mpSaveLibraryFile(name, '.folia-playlist.json', output.content)
  showToast(t('library.exported', { count: output.exportedCount, skip: (count || tracks.length) - output.exportedCount }))
}

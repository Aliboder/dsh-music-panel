/** 统计页统一以实际收听秒数计算，只有显示时才取整。 */
function p3Duration(seconds) {
  var value = Math.max(0, Math.round(Number(seconds) || 0))
  var minutes = Math.floor(value / 60) % 60
  if (value >= 3600) return Math.floor(value / 3600) + ' ' + t('p3.hour') + ' ' + minutes + ' ' + t('p3.minute')
  if (value < 60) return value + ' ' + t('p3.second')
  return minutes + ' ' + t('p3.minute') + (value % 60 ? ' ' + (value % 60) + ' ' + t('p3.second') : '')
}

function p3LocalStats(library) {
  var stats = library.stats || {}
  var local = new Map((library.tracks || []).map(function (track) { return [track.path, track] }))
  var entries = []
  Object.keys(stats).forEach(function (path) {
    var entry = stats[path]
    var track = local.get(path)
    if (!track || !entry) return
    entries.push({
      path: path,
      track: track,
      seconds: Number(entry.playSeconds) || 0,
      plays: Number(entry.plays) || 0,
      lastPlayedAt: Number(entry.lastPlayedAt) || 0,
    })
  })
  return entries.sort(function (a, b) { return b.seconds - a.seconds })
}

function p3ArtistStats(entries) {
  var artists = new Map()
  entries.forEach(function (entry) {
    var name = String(entry.track.artist || '').trim()
    if (!name) return
    var key = name.toLowerCase()
    var artist = artists.get(key)
    if (!artist) {
      artist = { name: name, seconds: 0, plays: 0, songs: 0, lastPlayedAt: 0 }
      artists.set(key, artist)
    }
    artist.seconds += entry.seconds
    artist.plays += entry.plays
    artist.songs += 1
    artist.lastPlayedAt = Math.max(artist.lastPlayedAt, entry.lastPlayedAt)
  })
  return Array.from(artists.values()).sort(function (a, b) { return b.seconds - a.seconds || b.plays - a.plays })
}

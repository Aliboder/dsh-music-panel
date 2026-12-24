/** 统计页统一以实际收听秒数计算，只有显示时才取整。 */
function p3Duration(seconds) {
  var value = Math.max(0, Math.round(Number(seconds) || 0))
  var minutes = Math.floor(value / 60) % 60
  if (value >= 3600) return Math.floor(value / 3600) + ' ' + t('p3.hour') + ' ' + minutes + ' ' + t('p3.minute')
  if (value < 60) return value + ' ' + t('p3.second')
  return minutes + ' ' + t('p3.minute') + (value % 60 ? ' ' + (value % 60) + ' ' + t('p3.second') : '')
}

function p3StatsTrack(path, entry) {
  var online = /^online:([^:]+):(.+)$/.exec(path)
  var track = { path: path, title: entry.title || '', artist: entry.artist || '', durationSec: entry.durationSec || 0 }
  if (online) {
    track.onlineProvider = online[1]
    track.onlineId = online[2]
  }
  return track
}

function p3LocalStats(library) {
  var stats = library.stats || {}
  var local = new Map((library.tracks || []).map(function (track) { return [track.path, track] }))
  var entries = []
  Object.keys(stats).forEach(function (path) {
    var entry = stats[path]
    if (!entry) return
    // 暂时未挂载的音乐目录也保留在总数里，避免重扫时总时长突然缩水。
    var track = local.get(path) || p3StatsTrack(path, entry)
    entries.push({
      path: path,
      track: track,
      available: !track.unavailable && (local.has(path) || !!track.onlineProvider),
      seconds: Number(entry.playSeconds) || 0,
      plays: Number(entry.plays) || 0,
      lastPlayedAt: Number(entry.lastPlayedAt) || 0,
    })
  })
  return p3StatsSorted(entries, 'seconds')
}

function p3ArtistStats(entries) {
  var artists = new Map()
  entries.forEach(function (entry) {
    var seen = new Set()
    // onlineTrackOf 使用「 / 」连接合作歌手。保留 AC/DC 等名字内部的斜线。
    String(entry.track.artist || '').split(/\s+\/\s+/).forEach(function (part) {
      var name = part.trim()
      var key = name.toLowerCase()
      if (!name || seen.has(key)) return
      seen.add(key)
      var artist = artists.get(key)
      if (!artist) {
        artist = { name: name, seconds: 0, plays: 0, songs: 0, lastPlayedAt: 0 }
        artists.set(key, artist)
      }
      artist.seconds += entry.seconds
      artist.plays += entry.plays
      artist.songs++
      artist.lastPlayedAt = Math.max(artist.lastPlayedAt, entry.lastPlayedAt)
    })
  })
  return p3StatsSorted(Array.from(artists.values()), 'seconds')
}

function p3StatsSorted(rows, sort) {
  return rows.slice().sort(function (a, b) {
    return b[sort] - a[sort] || b.seconds - a.seconds || b.plays - a.plays || b.lastPlayedAt - a.lastPlayedAt
  })
}

function p3StatsHistoryRows(entries, logs) {
  var byPath = new Map(entries.map(function (entry) { return [entry.path, entry] }))
  var rows = []
  ;(logs || []).forEach(function (log) {
    var entry = byPath.get(log.path)
    if (entry) rows.push(Object.assign({}, entry, { log: log }))
  })
  return rows
}

function p3StatsCurrent(row, current) {
  return !!(row.available && current && row.path === current.path &&
    (!row.log || current.statsLogAt === row.log.startedAt))
}

function p3PlayStats(rows, selected) {
  if (selected && !selected.available) return
  // 同一首歌在日志中可以出现多次。按点中的行定位，过滤离线歌曲之后再计算下标。
  var playable = rows.filter(function (row) { return row.available })
  var index = selected ? playable.indexOf(selected) : 0
  if (!playable.length || index < 0) return
  var queue = playable.map(function (row) {
    // 点击时才组装在线播放地址。日志标识只跟随本次队列，不修改原始曲库。
    var track = row.track.onlineProvider ? onlineTrackOf(row.track) : row.track
    return row.log ? Object.assign({}, track, { statsLogAt: row.log.startedAt }) : track
  })
  p3PlayList(queue, index)
}

function p3StatsDate(ts) {
  var date = new Date(ts)
  if (!ts || !isFinite(date.getTime())) return '—'
  return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate()) +
    ' ' + pad2(date.getHours()) + ':' + pad2(date.getMinutes())
}

/** 统计页统一以实际收听秒数计算，只有显示时才取整。 */
function p3Duration(seconds) {
  var value = Math.max(0, Math.round(Number(seconds) || 0))
  var minutes = Math.floor(value / 60) % 60
  if (value >= 3600) return Math.floor(value / 3600) + ' ' + t('p3.hour') + ' ' + minutes + ' ' + t('p3.minute')
  if (value < 60) return value + ' ' + t('p3.second')
  return minutes + ' ' + t('p3.minute') + (value % 60 ? ' ' + (value % 60) + ' ' + t('p3.second') : '')
}

// Folia 的最近播放保留了当时的封面。每个账号只读一次，避免长榜单逐行扫描历史。
function p3StatsArtwork(track, legacy, byProvider) {
  var provider = track.onlineProvider
  if (!legacy && typeof mpPlaysAccountOf === 'function') {
    if (!byProvider.has(provider)) {
      var account = mpPlaysAccountOf(provider)
      var songs = new Map()
      if (account != null) {
        mpRecentPlaysOf(provider, account).concat(mpReplayedSongsOf(provider, account)).forEach(function (song) {
          var id = String(song.id)
          if (!songs.has(id) && (song.coverUrl || song.coverArtId)) songs.set(id, song)
        })
      }
      byProvider.set(provider, songs)
    }
    var song = byProvider.get(provider).get(track.onlineId)
    if (song) {
      track.coverUrl = song.coverUrl || ''
      track.coverArtId = song.coverArtId || ''
      return
    }
  }
  // 旧记录无法确定账号，只查本地缓存。私有库不能拿当前服务器猜封面。
  if (provider !== 'navidrome' && provider !== 'fnmusic') track.statsCover = legacy ? 'cache' : 'song'
}

function p3StatsTrack(path, entry) {
  if (path.startsWith('legacy:online:')) path = path.slice(7)
  var online = /^online:([^:]+):(.+)$/.exec(path)
  var track = { path: path, title: entry.title || '', artist: entry.artist || '', durationSec: entry.durationSec || 0 }
  if (online) {
    track.onlineProvider = online[1]
    track.onlineId = online[2]
    track.coverUrl = entry.coverUrl || ''
    track.coverArtId = entry.coverArtId || ''
  }
  return track
}

function p3LocalStats(library) {
  var stats = library.stats || {}
  var local = new Map((library.tracks || []).map(function (track) { return [track.path, track] }))
  var entries = []
  var artwork = new Map()
  Object.keys(stats).forEach(function (path) {
    var entry = stats[path]
    if (!entry) return
    // 暂时未挂载的音乐目录也保留在总数里，避免重扫时总时长突然缩水。
    var track = local.get(path) || p3StatsTrack(path, entry)
    var legacy = path.startsWith('legacy:online:')
    var provider = track.onlineProvider
    var source = legacy ? 'legacy:' + provider : provider || 'local'
    if (library.statsSource && library.statsSource !== 'all' && library.statsSource !== source) return
    // 旧私有库的同一个 ID 在另一台服务器上可能对应完全不同的歌曲。
    var privateHistory = legacy && (provider === 'navidrome' || provider === 'fnmusic')
    if (provider && !track.coverUrl && !track.coverArtId) p3StatsArtwork(track, legacy, artwork)
    entries.push({
      source: source,
      path: path,
      track: track,
      available: !privateHistory && !track.unavailable && (local.has(path) || !!track.onlineProvider),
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
  return !!(row.available && current && row.track.path === current.path && !!current.statsLegacy === row.path.startsWith('legacy:') &&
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
    if (row.path.startsWith('legacy:')) track.statsLegacy = true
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

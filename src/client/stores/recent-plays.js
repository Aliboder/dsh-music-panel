/** Folia 的最近播放、再听一次和移除共用同一份记录。 */
function mpRecentScope(provider, accountId) {
  return provider === 'navidrome' ? { kind: 'navidrome', accountId: accountId }
    : { kind: 'online', providerId: provider, accountId: accountId }
}

function mpUpgradeRecentPlays() {
  var key = 'dsh-music:recent-plays'
  var plays = storageGet(key, {})
  if (!plays || typeof plays !== 'object' || Array.isArray(plays)) return
  var changed = false
  Object.keys(plays).forEach(function (scope) {
    if (!Array.isArray(plays[scope])) return
    plays[scope].forEach(function (entry) {
      if (entry && entry.song && entry.song.onlineProvider && !entry.song.sourceRef) {
        entry.song = mpHistorySong(entry.song)
        changed = true
      }
    })
    if (scope.indexOf('navidrome:') === 0 && !plays['#' + scope]) {
      plays['#' + scope] = plays[scope]
      delete plays[scope]
      changed = true
    }
  })
  // 旧 NAS 记录有服务器和用户摘要，可安全归并。其余旧点击记录保留原状。
  var legacy = storageGet(ONLINE_HISTORY_KEY, [])
  if (!Array.isArray(legacy)) legacy = []
  var kept = legacy.filter(function (row) {
    if (!row || !row.id || !row.scope || row.scope === 'signed-out' ||
        (row.provider !== 'navidrome' && row.provider !== 'fnmusic')) return true
    var scope = (row.provider === 'navidrome' ? '#' : '') + row.provider + ':' + row.scope
    var entries = plays[scope] || []
    if (!entries.some(function (p) { return p && p.song && String(p.song.id) === String(row.id) })) {
      entries.push({ at: row.playedAt, song: mpHistorySong(row), heardAt: 0, days: [] })
      plays[scope] = entries.sort(function (a, b) { return b.at - a.at })
    }
    changed = true
    return false
  })
  if (changed) {
    try {
      window.localStorage.setItem(key, JSON.stringify(plays))
      if (kept.length !== legacy.length) storageSet(ONLINE_HISTORY_KEY, kept)
      mpLibraryTools().resetRecentPlays()
    } catch (error) { /* 配额不足时不丢弃旧文件 */ }
  }
}

function mpRecentPlaysOf(provider, accountId) {
  if (accountId == null) return []
  return mpLibraryTools().recentPlayRecordsOf(mpRecentScope(provider, accountId)).map(function (entry) {
    return Object.assign({}, entry.song, { playedAt: entry.at })
  })
}

function mpReplayedSongsOf(provider, accountId) {
  return accountId == null ? [] : mpLibraryTools().replayedSongsOf(provider === 'navidrome' ? '#navidrome' : provider, accountId)
}

function mpWatchRecentPlays(watcher) { return mpLibraryTools().watchRecentPlays(watcher) }

function mpListenedSongsOf(provider, accountId) {
  var seen = new Set()
  var songs = mpReplayedSongsOf(provider, accountId).concat(mpRecentPlaysOf(provider, accountId))
  return songs.filter(function (track) {
    if (seen.has(track.id)) return false
    seen.add(track.id)
    return true
  }).slice(0, 30).map(mpFoliaSongOf)
}

function mpFoliaSongOf(track) {
  var detail = Array.isArray(track.artistsDetail) ? track.artistsDetail : []
  var artists = detail.length > 0
    ? detail.map(function (artist) { return { id: String(artist.id || ''), name: String(artist.name || '') } })
    : (track.artist ? String(track.artist).split(' / ').map(function (name) { return { id: '', name: name } }) : [])
  var song = {
    id: String(track.onlineId || track.id || ''),
    title: String(track.title || ''),
    artists: artists,
    album: { id: String(track.albumId || ''), name: String(track.album || '') },
    durationMs: Number(track.durationMs) || (Number(track.durationSec) || 0) * 1000,
  }
  if (track.coverUrl) song.coverUrl = String(track.coverUrl)
  if (track.variant) song.variant = String(track.variant)
  if (track.lyricIds && typeof track.lyricIds === 'object') song.lyricIds = track.lyricIds
  return song
}

function mpResetRecentPlays() {
  mpLibraryTools().resetRecentPlays()
}

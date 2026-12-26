// 同一条播放会话驱动普通播放和 HiFi，时间来自播放器的实际收听增量。
function mpPlaysAccountOf(provider) {
  var info = (onlineStore.get().providers || {})[provider]
  if (!info) return null
  if (provider === 'navidrome' || provider === 'fnmusic') return info.loggedIn && info.libraryScope || null
  if (!info.loggedIn) return info.status === 'unknown' ? null : ''
  var id = info.accountId || (info.user && info.user.id)
  return id ? String(id) : null
}

function startRecentPlaysRecorder() {
  mpUpgradeRecentPlays()
  return mpWatchRecentPlays(function () {
    onlineStore.set({ historyRevision: onlineStore.get().historyRevision + 1 })
  })
}

function mpRecordHeard(session, item, duration) {
  if (!item.onlineProvider || !item.onlineId || item.kind === 'podcast' || session.preview || session.seconds < 5) return
  var owner = mpPlaysAccountOf(item.onlineProvider)
  if (owner == null || (session.historyOwner != null && session.historyOwner !== owner)) return
  var tools = mpLibraryTools()
  if (!session.noted) {
    session.historyOwner = owner
    session.noted = true
    tools.noteSongPlayed(mpHistorySong(item), owner)
  }
  var length = Math.max(10, duration || Number(item.durationSec) || 240)
  var count = session.heardCount || 0
  if (session.seconds >= Math.min(length / 2, 240) + count * length) {
    session.heardCount = count + 1
    tools.noteSongListened(mpHistorySong(item), owner, length * 1000, count > 0)
  }
}

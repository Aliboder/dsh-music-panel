/**
 * 在线播放历史：记录、删除、来源标签与历史条目起播。
 */
function mpHistorySong(track) {
  var provider = track.onlineProvider || track.provider
  var id = String(track.onlineId || track.id || '')
  var song = {
    provider: provider, onlineProvider: provider, onlineId: id, id: id,
    sourceRef: { kind: 'online', providerId: provider, mediaId: id },
    name: track.title || track.name || '', title: track.title || track.name || '',
    artist: track.artist || '', album: track.album || '', albumId: track.albumId || '',
    durationSec: track.durationSec || 0, coverUrl: track.coverUrl || '',
    coverArtId: track.coverArtId || '', qualityHint: track.qualityHint || '',
    artistsDetail: Array.isArray(track.artistsDetail) ? track.artistsDetail : [],
    albumDetail: track.albumDetail || null,
  }
  if (provider === 'navidrome') song.sourceRef = { kind: 'navidrome', mediaId: id }
  return song
}

function removeHistory(track, owner) {
  var provider = track.onlineProvider
  if (owner == null || owner !== mpPlaysAccountOf(provider)) return false
  var tools = mpLibraryTools()
  return tools.forgetPlays([mpRecentScope(provider, owner)], [tools.getPlaybackSongKey(mpHistorySong(track))]) > 0
}

function playOnlineResults(results, index) {
  var list = Array.isArray(results) ? results : []
  var wanted = list[index]
  // Do not pre-block VIP-labelled rows: the platform decides whether this
  // account gets a full stream, a preview clip, or no stream at all.
  var playable = list.filter(function (item) {
    return item && item.id
  })
  if (playable.length === 0) return
  var at = 0
  if (wanted) {
    for (var i = 0; i < playable.length; i += 1) {
      if (playable[i].provider === wanted.provider && playable[i].id === wanted.id) {
        at = i
        break
      }
    }
  }
  var tracks = playable.map(onlineTrackOf)
  player.playList(tracks, at)
}

function playHistoryEntry(entry) {
  var track = onlineTrackOf(entry)
  player.playList([track], 0)
}

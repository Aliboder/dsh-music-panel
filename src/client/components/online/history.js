/**
 * 在线播放历史：记录、删除、来源标签与历史条目起播。
 */
function rememberOnline(track) {
  var entry = {
    provider: track.onlineProvider,
    scope: mpHistoryScope(track.onlineProvider),
    id: track.onlineId || '',
    title: track.title || '',
    artist: track.artist || '',
    album: track.album || '',
    albumId: track.albumId || '',
    durationSec: track.durationSec || 0,
    coverUrl: track.coverUrl || '',
    // Without this the recent list loses artwork for self-hosted tracks once
    // the entry round-trips through storage.
    coverArtId: track.coverArtId || '',
    qualityHint: track.qualityHint || '',
    // The song carries its own catalog refs (Folia's catalogRef). Dropping them here made
    // every artist page opened from 最近播放 lose the artist id and fall back to a name
    // search — the "417 songs but only one page" report started on that path.
    artistsDetail: Array.isArray(track.artistsDetail) ? track.artistsDetail : [],
    albumDetail: track.albumDetail && typeof track.albumDetail === 'object' ? track.albumDetail : null,
    playedAt: Date.now(),
  }
  if (!entry.provider || entry.id === '') return
  var state = onlineStore.get()
  var next = [entry].concat(
    state.history.filter(function (item) {
      return !(item.provider === entry.provider && item.id === entry.id && (item.scope || '') === entry.scope)
    }),
  )
  onlineStore.set({ history: next.slice(0, ONLINE_HISTORY_MAX) })
  writeOnlineHistory(next)
}

function removeHistory(entry) {
  var state = onlineStore.get()
  var next = state.history.filter(function (item) {
    return !(item.provider === entry.provider && item.id === entry.id && (item.scope || '') === (entry.scope || ''))
  })
  onlineStore.set({ history: next })
  writeOnlineHistory(next)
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
  rememberOnline(tracks[at])
}

function playHistoryEntry(entry) {
  var track = onlineTrackOf(entry)
  player.playList([track], 0)
  rememberOnline(track)
}

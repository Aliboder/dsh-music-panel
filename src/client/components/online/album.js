/**
 * 在线专辑：加载、缓存与关闭。
 */
var albumLoadToken = 0
var artistLoadToken = 0

async function openOnlineAlbum(track) {
  if (!track || (!track.album && !track.albumId)) return
  var provider = track.onlineProvider || onlineStore.get().provider
  // Providers without the albums capability have no album endpoint (Qishui's car API has
  // none); say so instead of opening a page that can only fail. Unknown capabilities
  // (providers not loaded yet, tests) do not block: the request decides then.
  var knownProvider = (onlineStore.get().providers || {})[provider]
  var caps = knownProvider && knownProvider.capabilities
  if (caps && caps.albums !== true) {
    showToast(t('online.albumUnsupported'))
    return
  }
  var token = (albumLoadToken += 1)
  onlineStore.set({
    albumId: String(track.albumId || ''),
    albumLookup: JSON.stringify([track.album || '', track.artist || '']),
    albumName: String(track.album || ''),
    albumArtist: String(track.artist || ''),
    albumCover: String(track.coverUrl || ''),
    albumProvider: provider,
    albumSongs: [],
    albumPhase: 'loading',
    albumError: '',
    // A search is sticky: the online views render the result list while a
    // query is active, and that check runs before every section branch. So a
    // row clicked under a search result would leave the panel on the search
    // list — the album view never gets a chance to render. Ending the search
    // here is what makes the click land, and it matches what opening an artist
    // already does.
    query: '',
    phase: 'idle',
    error: '',
  })
  setNav('album')
  try {
    var body = await getJson(
      API +
        'online/album?provider=' +
        encodeURIComponent(provider) +
        '&id=' +
        encodeURIComponent(track.albumId || '') +
        '&album=' +
        encodeURIComponent(track.album || '') +
        '&artist=' +
        encodeURIComponent(track.artist || ''),
    )
    if (token !== albumLoadToken) return
    onlineStore.set({
      albumName: body.name || track.album || '',
      albumArtist: body.artist || track.artist || '',
      albumCover: body.cover || track.coverUrl || '',
      albumSongs: Array.isArray(body.songs) ? body.songs : [],
      albumPhase: 'ready',
    })
  } catch (error) {
    if (token !== albumLoadToken) return
    onlineStore.set({
      albumSongs: [],
      albumPhase: 'error',
      albumError: errorText(error),
    })
  }
}

function closeOnlineAlbum() {
  albumLoadToken += 1
  onlineStore.set({
    albumId: '', albumLookup: '',
    albumName: '',
    albumArtist: '',
    albumCover: '',
    albumProvider: '',
    albumSongs: [],
    albumPhase: 'idle',
    albumError: '',
  })
}

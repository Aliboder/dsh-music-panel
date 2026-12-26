/**
 * 在线歌手：详情、全部歌曲分页与关闭。
 */
/**
 * The artist a track points at: the id already carried by the row when there is
 * one, so the page can open on the provider's own artist endpoint.
 */
function onlineArtistTarget(track, artistOverride) {
  var names = trackArtistNames(track)
  var artist = String(artistOverride || (names.length > 0 ? names[0] : (track && track.artist)) || '').trim()
  if (artist === '') return null
  var provider = (track && track.onlineProvider) || onlineStore.get().provider
  var artistId = ''
  var detail = Array.isArray(track && track.artistsDetail) ? track.artistsDetail : []
  for (var detailIndex = 0; detailIndex < detail.length; detailIndex += 1) {
    var entry = detail[detailIndex] || {}
    if (String(entry.name || '').trim() === artist && entry.id) {
      artistId = String(entry.id)
      break
    }
  }
  if (artistId === '' && detail.length === 1 && detail[0] && detail[0].id) artistId = String(detail[0].id)
  return { artist: artist, provider: provider, artistId: artistId }
}

async function openOnlineArtist(track, artistOverride, force) {
  var names = trackArtistNames(track)
  var artist = String(artistOverride || (names.length > 0 ? names[0] : (track && track.artist)) || '').trim()
  if (artist === '') return
  var provider = (track && track.onlineProvider) || onlineStore.get().provider
  // Folia opens the artist page with the id the song already carries; a name-only
  // visit falls back to the Host resolving one.
  var artistId = ''
  var detail = Array.isArray(track && track.artistsDetail) ? track.artistsDetail : []
  for (var detailIndex = 0; detailIndex < detail.length; detailIndex += 1) {
    var entry = detail[detailIndex] || {}
    if (String(entry.name || '').trim() === artist && entry.id) {
      artistId = String(entry.id)
      break
    }
  }
  if (artistId === '' && detail.length === 1 && detail[0] && detail[0].id) artistId = String(detail[0].id)
  var state = onlineStore.get()
  // Folia keeps the artist resource in memory per key: going back to the same artist
  // in one session shows the list instead of fetching it again.
  if (
    !force && String(state.artistProvider || '') === provider &&
    String(state.artistId || '') === artistId &&
    String(state.artistName || '') === artist &&
    Array.isArray(state.artistSongs) &&
    state.artistSongs.length > 0
  ) {
    setNav('artistSongs')
    return
  }
  var from = uiStore.get().nav
  var token = (artistLoadToken += 1)
  onlineStore.set({
    artistName: artist,
    artistProvider: provider,
    artistFrom: from,
    artistId: artistId,
    artistSongs: [],
    artistTotal: 0,
    artistHasMore: false,
    artistAllSongs: [],
    artistAllOffset: 0,
    artistAllHasMore: false,
    artistAllPhase: 'idle',
    artistAllLoading: false,
    artistAllError: '',
    artistPhase: 'loading',
    artistError: '',
    query: '',
    phase: 'idle',
    error: '',
  })
  setNav('artistSongs')
  try {
    // Folia's artist page opens with ARTIST_TOP_SONG_LIMIT (10) songs: one small request,
    // first paint at once. The full list is the artist_songs layer (`openArtistSongsList`).
    var head = await getJson(artistSongsUrl(provider, artist, artistId) + '&limit=' + ARTIST_TOP_SONG_SIZE + '&offset=0')
    if (token !== artistLoadToken) return
    var songs = Array.isArray(head.songs) ? head.songs : []
    var total = Number(head.total) || songs.length
    onlineStore.set({
      artistSongs: songs,
      artistTotal: total,
      // A platform that answers one bounded list reports hasMore=false itself; the
      // total is the fallback for providers that omit the flag.
      artistHasMore: head.hasMore === true || total > songs.length,
      artistPhase: 'ready',
    })
  } catch (error) {
    if (token !== artistLoadToken) return
    onlineStore.set({ artistSongs: [], artistPhase: 'error', artistError: errorText(error) })
  }
}

// Folia's ARTIST_TOP_SONG_LIMIT, and the page size its artist_songs layer reads.
var ARTIST_TOP_SONG_SIZE = 10
var ARTIST_ALL_PAGE_SIZE = 100
var artistAllLoadToken = 0

/** The artist songs endpoint for one artist (the page or the layer), without paging. */
function artistSongsUrl(provider, artistName, artistId) {
  return (
    API +
    'online/artist-songs?provider=' +
    encodeURIComponent(String(provider || '')) +
    '&artist=' +
    encodeURIComponent(String(artistName || '')) +
    (artistId ? '&artistId=' + encodeURIComponent(String(artistId)) : '')
  )
}

/**
 * The layer opened without its descriptor (a page restored by a build that did not know
 * this collection type): the route only carries provider + artist id. Ask the Host for the
 * artist name, then load the same layer — the id alone is enough for the paged endpoint.
 */
async function openArtistSongsLayerByArtistId(provider, artistId) {
  var state = onlineStore.get()
  if (state.artistAllProvider === provider && String(state.artistAllArtistId) === String(artistId) &&
      (state.artistAllPhase === 'loading' || state.artistAllPhase === 'ready')) return
  var ticket = ++artistAllLoadToken
  onlineStore.set({ artistAllProvider: provider, artistAllArtistId: artistId, artistAllPhase: 'loading', artistAllSongs: [] })
  var name = ''
  try {
    var detail = await getJson(
      API + 'online/artist?provider=' + encodeURIComponent(provider) + '&id=' + encodeURIComponent(artistId),
    )
    name = String((detail && detail.artist && detail.artist.name) || (detail && detail.name) || '')
  } catch {
    name = ''
  }
  if (ticket === artistAllLoadToken) await openArtistSongsList(provider, artistId, name || artistId)
}

/**
 * Folia's artist_songs collection layer (#918): the first page of the artist's full song
 * list. The artist page itself only ever loads the top ten; this layer is a separate
 * navigation level, so the page is gone and the list keeps its own cursor.
 */
async function openArtistSongsList(provider, artistId, artistName) {
  var name = String(artistName || '').trim()
  if (name === '') return
  var token = (artistAllLoadToken += 1)
  onlineStore.set({
    artistAllProvider: String(provider || ''),
    artistAllArtist: name,
    artistAllArtistId: String(artistId || ''),
    artistAllSongs: [],
    artistAllOffset: 0,
    artistAllTotal: 0,
    artistAllHasMore: false,
    artistAllPhase: 'loading',
    artistAllLoading: true,
    artistAllError: '',
  })
  try {
    var body = await getJson(
      artistSongsUrl(provider, name, artistId) + '&limit=' + ARTIST_ALL_PAGE_SIZE + '&offset=0',
    )
    if (token !== artistAllLoadToken) return
    var songs = Array.isArray(body.songs) ? body.songs : []
    onlineStore.set({
      artistAllSongs: songs,
      artistAllOffset: Number(body.nextOffset) || songs.length,
      artistAllTotal: Number(body.total) || songs.length,
      artistAllHasMore: body.hasMore === true,
      artistAllPhase: 'ready',
      artistAllLoading: false,
    })
  } catch (error) {
    if (token !== artistAllLoadToken) return
    onlineStore.set({ artistAllPhase: 'error', artistAllLoading: false, artistAllError: errorText(error) })
  }
}

/** One more page of the artist_songs layer, advancing by the Host's offset cursor. */
async function loadMoreArtistSongs() {
  var state = onlineStore.get()
  if (state.artistAllPhase !== 'ready' || state.artistAllHasMore !== true || state.artistAllLoading === true) return
  var token = artistAllLoadToken
  var offset = Number(state.artistAllOffset) || 0
  var provider = state.artistAllProvider
  onlineStore.set({ artistAllLoading: true, artistAllError: '' })
  try {
    var body = await getJson(
      artistSongsUrl(provider, state.artistAllArtist, state.artistAllArtistId) +
        '&limit=' + ARTIST_ALL_PAGE_SIZE + '&offset=' + String(offset),
    )
    if (token !== artistAllLoadToken) return
    var current = onlineStore.get()
    var seen = {}
    var merged = (current.artistAllSongs || []).slice()
    merged.forEach(function (song) { seen[onlineSongKey(song, provider)] = true })
    var incoming = Array.isArray(body.songs) ? body.songs : []
    incoming.forEach(function (song) {
      var key = onlineSongKey(song, provider)
      if (key !== '') {
        if (seen[key] === true) return
        seen[key] = true
      }
      merged.push(song)
    })
    // A cursor that cannot advance only repeats the page: end the list instead.
    var next = Number(body.nextOffset) || offset + incoming.length
    onlineStore.set({
      artistAllSongs: merged,
      artistAllOffset: next,
      artistAllHasMore: body.hasMore === true && next > offset,
      artistAllLoading: false,
    })
  } catch (error) {
    if (token !== artistAllLoadToken) return
    onlineStore.set({ artistAllLoading: false, artistAllError: errorText(error) })
  }
}

function closeOnlineArtist() {
  artistLoadToken += 1
  artistAllLoadToken += 1
  onlineStore.set({
    artistName: '',
    artistProvider: '',
    artistFrom: '',
    artistId: '',
    artistSongs: [],
    artistTotal: 0,
    artistHasMore: false,
    artistAllProvider: '',
    artistAllArtist: '',
    artistAllArtistId: '',
    artistAllSongs: [],
    artistAllOffset: 0,
    artistAllTotal: 0,
    artistAllHasMore: false,
    artistAllPhase: 'idle',
    artistAllLoading: false,
    artistAllError: '',
    artistPhase: 'idle',
    artistError: '',
  })
}

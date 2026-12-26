/** Navidrome / OpenSubsonic 适配。会话由宿主按请求传入。 */
import * as ND from '../../navidrome.js'
import { navidromeConfig } from './helpers.js'

export async function search(provider, query, cookie = '', session = {}) {
  const text = String(query ?? '').trim()
  if (text === '') return []
  return await ND.search(navidromeConfig(session), text)
}

export async function searchPage(provider, query, cookie = '', session = {}, page = 1) {
  const target = Math.max(1, Number(page) || 1)
  const results = await search(provider, query, cookie, session)
  return { results, total: results.length, page: target, hasMore: false }
}

export async function searchAlbums(provider, query, cookie = '', session = {}, page = 1) {
  const text = String(query ?? '').trim()
  const target = Math.max(1, Number(page) || 1)
  if (text === '') return { items: [], total: 0, page: target }
  const data = await ND.searchAlbums(navidromeConfig(session), text, {
    count: 30,
    offset: (target - 1) * 30,
  })
  return {
    items: (data.items || []).map((album) => Object.assign(album, { type: 'album' })),
    total: Number(data.total) || 0,
    page: target,
  }
}

function artistMatches(track, artist) {
  const wanted = String(artist ?? '').trim().toLowerCase()
  const actual = String(track && track.artist ? track.artist : '').trim().toLowerCase()
  if (wanted === '' || actual === '') return false
  if (actual === wanted || actual.includes(wanted)) return true
  const actualParts = actual.split(/\s*[\/,&、]\s*/)
  return wanted.split(/\s*[\/,&、]\s*/).some((part) => part !== '' && actualParts.includes(part))
}

function artistPageOfSlice(songs, offset, limit) {
  const list = Array.isArray(songs) ? songs : []
  const page = list.slice(offset, offset + limit)
  return {
    songs: page,
    total: list.length,
    hasMore: offset + page.length < list.length,
    nextOffset: offset + page.length,
  }
}

export async function artistSongs(provider, artist, cookie = '', session = {}, artistId = '', page = {}) {
  const name = String(artist ?? '').trim()
  const offset = Math.max(0, Number(page.offset) || 0)
  if (name === '') return { songs: [], total: 0, hasMore: false, nextOffset: 0 }
  const songs = await ND.search(navidromeConfig(session), name, { count: 500 })
  return artistPageOfSlice(songs.filter((song) => artistMatches(song, name)), offset, Math.max(1, Number(page.limit) || 200))
}

export async function albumSongs(provider, id, cookie = '', session = {}, hint = {}) {
  const result = await ND.albumSongs(navidromeConfig(session), id)
  return {
    id: String(id || ''),
    name: (result.album && result.album.name) || hint.album || '',
    cover: '',
    coverArtId: (result.album && result.album.coverArtId) || '',
    artist: (result.album && result.album.artist) || hint.artist || '',
    songs: result.songs,
  }
}

export async function resolveStream(provider, id, cookie = '', session = {}, quality = 'high') {
  return ND.resolveStream(navidromeConfig(session), id, quality)
}

export async function lyric(provider, id, cookie = '', session = {}) {
  try {
    return await ND.lyric(navidromeConfig(session), id)
  } catch {
    return { lrc: '', translation: '' }
  }
}

export async function songs(provider, cookie = '', session = {}, size = 200, view) {
  if (view === 'starred') return ND.starredSongs(navidromeConfig(session))
  if (view === 'random') return ND.songs(navidromeConfig(session), 100)
  return await ND.songs(navidromeConfig(session), size)
}

export async function nativeSongs(provider, session = {}, options = {}) {
  return await ND.nativeSongs(navidromeConfig(session), options)
}

export function forgetProviderTokens(provider) {
  ND.forgetAllNativeTokens()
}

export async function artists(provider, cookie = '', session = {}) {
  return ND.artists(navidromeConfig(session))
}

export async function albums(provider, cookie = '', session = {}, size = 200, offset, type) {
  return ND.albums(navidromeConfig(session), size, offset, type)
}

export async function artistAlbums(provider, id, cookie = '', session = {}) {
  return ND.artistAlbums(navidromeConfig(session), id)
}

function shapePlaylist(item) {
  return {
    provider: item.source || '',
    id: String(item.id || ''),
    name: item.name || '',
    cover: item.cover || '',
    trackCount: Number(item.trackCount) || 0,
    ...(Number(item.tracksUpdatedAt) > 0 ? { tracksUpdatedAt: Number(item.tracksUpdatedAt) } : {}),
    creator: item.creator || '',
    kind: item.kind || 'own',
    isOwned: item.isOwned === true || (item.kind || 'own') !== 'collect',
    isLike: item.isLike === true,
    isDefault: item.isDefault === true || item.isLike === true,
    // Whether「加入歌单」may offer this row: each platform decides with its own
    // mutation rules (Folia's mutations.canAddToPlaylist), so the picker never lists a
    // target the write would refuse. Undefined means the platform declared no rule.
    ...(item.addable === undefined ? {} : { addable: item.addable === true }),
  }
}

export async function myPlaylists(provider, cookie = '', session = {}) {
  return (await ND.myPlaylists(navidromeConfig(session))).map(shapePlaylist)
}

export async function playlistSongs(provider, id, cookie = '', session = {}) {
  const songs = await ND.playlistSongs(navidromeConfig(session), id)
  return { name: '', cover: '', trackCount: songs.length, songs }
}

export function coverArtUrl(session, id) {
  return ND.coverArtUrl(navidromeConfig(session), id)
}

export function replayGain(session, id) {
  return ND.songGain(navidromeConfig(session), id)
}

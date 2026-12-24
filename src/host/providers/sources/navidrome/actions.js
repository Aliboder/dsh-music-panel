/** Navidrome / OpenSubsonic 适配。会话由宿主按请求传入。 */
import * as ND from '../../navidrome.js'
import { navidromeConfig, shape } from './helpers.js'

function pageBounds(page) {
  return {
    limit: Math.max(1, Math.min(200, parseInt(page?.limit, 10) || 100)),
    offset: Math.max(0, parseInt(page?.offset, 10) || 0),
  }
}

function shapePlaylistSongs(provider, rows) {
  return (Array.isArray(rows) ? rows : []).map((song) => shape(provider, song))
}

export async function playlistSongsPage(provider, id, cookie = '', session = {}, page = {}) {
  const { limit, offset } = pageBounds(page)
  const result = await ND.playlistSongsPage(navidromeConfig(session), id, limit, offset)
  return {
    name: result.name || '',
    cover: result.cover || '',
    trackCount: Number(result.trackCount) || 0,
    songs: shapePlaylistSongs(provider, result.songs),
    hasMore: result.hasMore === true,
    nextOffset: Number(result.nextOffset) || offset,
  }
}

export async function onlineLiked(provider, id, cookie = '', session = {}) {
  const target = String(id || '')
  if (target === '') return false
  // Subsonic has no per-song status call; the starred list is the source of
  // truth. The player bar asks once per track, so one extra request is fine.
  const starred = await ND.starredIds(navidromeConfig(session))
  return starred.includes(target)
}

export async function setOnlineLiked(provider, song, on, cookie = '', session = {}) {
  const id = String((song && song.id) || '')
  if (id === '') throw new Error('缺少歌曲 id')
  return ND.setStarred(navidromeConfig(session), id, on === true)
}

export async function addOnlineSongToPlaylist(provider, song, playlistId, cookie = '', session = {}) {
  const id = String((song && song.id) || '')
  if (id === '') throw new Error('缺少歌曲 id')
  return ND.addSongToPlaylist(navidromeConfig(session), playlistId, id)
}

export async function onlineLikedIds(provider, cookie = '', session = {}) {
  // Navidrome has no "liked" playlist: favorites are the starred set itself.
  const starred = await ND.starredIds(navidromeConfig(session))
  return starred.map((songId) => 'online:navidrome:' + songId)
}

export async function providerProfile(provider, cookie = '', session = {}) {
  const cfg = navidromeConfig(session)
  return cfg.username === '' ? null : { nickname: cfg.username, avatarUrl: '' }
}

/** 仅将用户明确勾选保留的密码交给宿主会话存储。 */
export async function loginPassword(body) {
  const server = ND.normalizeServer(body?.server)
  const username = String(body?.username || '').trim()
  const password = String(body?.password || '')
  if (!server) return { error: 'BAD_SERVER', message: '服务器地址无效' }
  if (!username) return { error: 'BAD_USER', message: '请填写用户名' }
  if (!password) return { error: 'BAD_PASSWORD', message: '请填写密码' }

  const { salt, token } = ND.makeToken(password)
  const info = await ND.ping({ server, username, salt, token })
  const nativeSongs = body?.storePassword === true
  if (nativeSongs) {
    try {
      await ND.nativeSongs({ server, username, password }, { limit: 1 })
    } catch {
      return { error: 'NATIVE_LOGIN_FAILED', message: '原生接口登录失败，请检查密码' }
    }
  }
  return {
    session: { server, username, salt, token, password: nativeSongs ? password : '', nativeSongs, nickname: username },
    info: { serverVersion: info.serverVersion, type: info.type, nativeSongs },
  }
}

export function reportPlayback(provider, song, report, cookie, session) {
  return ND.scrobble(navidromeConfig(session), song.id, report.kind === 'submission')
}

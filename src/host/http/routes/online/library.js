/**
 * 在线媒体库：歌曲/歌手/专辑/歌单与收藏。
 */
import { createReadStream } from 'node:fs'
import { open } from 'node:fs/promises'
import { fail, readJson, sendJson } from '../../http.js'
import { isAllowedCoverUrl } from '../../url-safety.js'
import { readTrackMeta } from '../../../services/media/meta.js'
import { createCacheWriter } from '../../../services/media/cache-writer.js'
import { omni } from '../../../providers/sources/index.js'
import { createFoliaLoginBridge } from '../../../providers/login/folia-session.js'
import { createSourceAuthPort } from '../../../providers/login/source-auth.js'
import { loginFailureOf } from '../../../services/core/login-failure.js'
import { createAmllClient } from '../../../services/lyrics/amll.js'
import { pickBestLyricCandidate } from '../../../services/lyrics/lyrics-match.js'
import { classifyOnlineFailure } from '../../../services/playback/online-failure.js'
import { buildLyricSourceOrder, isLyricSource } from '../../../services/lyrics/lyrics-sources.js'
import { recommendPodcasts, searchPodcasts, channelPrograms, podcastProgram } from '../../../services/online/netease-podcasts.js'
import {
  buildLyricSearchQuery,
  findBestLyrics,
  linesFromLrc,
  lrcTime,
} from '../../../services/lyrics/lyrics-match-runner.js'
import {
  ONLINE_QUALITY_LADDER, ONLINE_REFERERS, ONLINE_UA, cdnFailureMessage, nextLowerOnlineQuality, onlineAudioMime, onlineLyricKey, onlineReferer, onlineSongId, peekFirstChunk, rangeStartOf, replayGainHeaders, retriableCdnStatus, sniffAudioMime, sniffFileAudioMime, writeUpstreamBody,
} from './stream.js'

import { currentListeningScopes } from '../../../stores/stats-scope.js'

export async function matchesWriteScope(body, ctx) {
  const provider = String(body.provider || '')
  if (!ctx.providerStore?.summary) return false
  const current = (await currentListeningScopes(ctx.providerStore, ctx.accountStore, provider)).get(provider)
  if (!current || current !== body.writeScope) return false
  if (provider === 'navidrome' || provider === 'fnmusic') {
    const scope = await ctx.accountScope(provider)
    const songs = Array.isArray(body.songs) ? body.songs : body.song ? [body.song] : []
    if (!scope || songs.some(row => row?.libraryScope !== scope)) return false
  }
  return true
}

function ok(res, ...args) { sendJson(res, ...args); return true }
function err(res, ...args) { fail(res, ...args); return true }

export async function handleLibraryRoutes(ctx, req, res, route) {
  const { REQUIRED_DEPS, lyricRecords, mediaCache, cacheWriter, onlineFailureOf, resolveStreamInfo, serveCachedAudio, isOnlineSource, supportsQrLogin, localServiceStatus, restartLocalService, recentReports, allowPlaybackReport, loginStore, login, lyricMatchIo, ioOverride, fetchLyricSource, payloadHasWords, findMatchedLyric, settings, providerStore, accountStore, accountReads, kugouSessions, profileState, vipInfoState, vipState, invalidateProviderCaches } = ctx
  const { url, pathname, method, params } = route
    if (pathname === '/online/replacement' && method === 'GET') {
      const provider = params.get('provider')
      const id = (params.get('id') || '').trim()
      if (!id || !['netease', 'qq'].includes(provider) || !isOnlineSource(provider)) {
        return err(res, 400, 'BAD_REQUEST', '没有可查询的歌曲')
      }
      try {
        const result = await omni.songReplacement(provider, {}, { id })
        const song = result?.song
        const available = song && song.id && String(song.id) !== id && song.resourceState !== false && !song.unavailable
        return ok(res, 200, { ok: true, replacement: available ? result : null })
      } catch {
        return err(res, 502, 'REPLACEMENT_FAILED', '其他版本查询失败')
      }
    }
    if (pathname === '/online/cloud' && method === 'GET') {
      const provider = (params.get('provider') || '').trim()
      if (!isOnlineSource(provider)) return err(res, 400, 'BAD_PROVIDER', '未知平台')
      try {
        const session = providerStore === undefined ? {} : await providerStore.session(provider)
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        const page = Math.max(1, Number(params.get('page')) || 1)
        const cursor = Number(params.get('offset'))
        const offset = params.has('offset') && Number.isSafeInteger(cursor) && cursor >= 0 ? cursor : (page - 1) * 100
        const result = await omni.cloudSongs(provider, { cookie, session }, page, offset)
        const songs = Array.isArray(result) ? result : result.songs
        const nextOffset = Number.isSafeInteger(result.nextOffset) ? result.nextOffset : offset + songs.length
        const total = Number.isSafeInteger(result.total) ? result.total : undefined
        const more = result.hasMore ?? (total == null ? songs.length >= 100 : nextOffset < total)
        return ok(res, 200, { ok: true, provider, page, songs, total, nextOffset, hasMore: !!more && nextOffset > offset })
      } catch (error) {
        return err(res, 502, 'CLOUD_FAILED', error instanceof Error ? error.message : '云盘获取失败')
      }
    }

    if (pathname === '/online/songs' && method === 'GET') {
      const provider = (params.get('provider') || '').trim()
      if (!isOnlineSource(provider)) {
        return err(res, 400, 'BAD_PROVIDER', '未知平台')
      }
      try {
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        const session = providerStore === undefined ? {} : await providerStore.session(provider)
        const size = Number(params.get('size')) || 200
        const offset = Math.max(Number(params.get('offset')) || 0, 0)
        const view = provider === 'navidrome' && ['random', 'starred'].includes(params.get('view')) ? params.get('view') : ''
        if (!view && omni.useNativeSongs(provider, session)) {
          const page = await omni.nativeSongs(provider, { session }, {
            offset,
            limit: size,
            sort: params.get('sort') || '',
            order: params.get('order') || 'asc',
          })
          return ok(res, 200, {
            ok: true,
            provider,
            native: true,
            songs: page.songs,
            total: page.total,
            offset: page.offset,
          })
        }
        const songs = await omni.songs(provider, { cookie, session }, size, view)
        return ok(res, 200, { ok: true, provider, native: false, songs, total: songs.length, offset: 0 })
      } catch (error) {
        return err(res, 502, 'SONGS_FAILED', error instanceof Error ? error.message : '歌曲列表获取失败')
      }
    }

    // Artist and album cards for a self-hosted library. These are lists
    // only: a row opens the shared /online/album view above, so there is no
    // provider-specific album detail path.
    if (pathname === '/online/artists' && method === 'GET') {
      const provider = (params.get('provider') || '').trim()
      if (!isOnlineSource(provider)) {
        return err(res, 400, 'BAD_PROVIDER', '未知平台')
      }
      try {
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        const session = providerStore === undefined ? {} : await providerStore.session(provider)
        const artists = await omni.artists(provider, { cookie, session })
        return ok(res, 200, { ok: true, provider, artists })
      } catch (error) {
        return err(res, 502, 'ARTISTS_FAILED', error instanceof Error ? error.message : '歌手列表获取失败')
      }
    }

    if (pathname === '/online/albums' && method === 'GET') {
      const provider = (params.get('provider') || '').trim()
      if (!isOnlineSource(provider)) {
        return err(res, 400, 'BAD_PROVIDER', '未知平台')
      }
      try {
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        const session = providerStore === undefined ? {} : await providerStore.session(provider)
        const size = Number(params.get('size')) || 200
        const offset = Math.max(0, Math.trunc(Number(params.get('offset')) || 0))
        const albums = await omni.albums(provider, { cookie, session }, size, offset, params.get('type'))
        return ok(res, 200, { ok: true, provider, albums })
      } catch (error) {
        return err(res, 502, 'ALBUMS_FAILED', error instanceof Error ? error.message : '专辑列表获取失败')
      }
    }

    if (pathname === '/online/artist' && method === 'GET') {
      const provider = (params.get('provider') || '').trim()
      const id = (params.get('id') || '').trim()
      if (!isOnlineSource(provider) || id === '') {
        return err(res, 400, 'BAD_PROVIDER', '未知平台')
      }
      try {
        const session = providerStore === undefined ? {} : await providerStore.session(provider)
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        const page = {
          limit: Math.min(100, Math.max(1, parseInt(params.get('limit'), 10) || 50)),
          offset: Math.min(10000, Math.max(0, parseInt(params.get('offset'), 10) || 0)),
        }
        const result = await omni.artistAlbums(provider, id, { cookie, session, page })
        return ok(res, 200, { ok: true, provider, artist: result.artist, albums: result.albums, hasMore: result.hasMore === true })
      } catch (error) {
        return err(res, 502, 'ARTIST_FAILED', error instanceof Error ? error.message : '歌手专辑获取失败')
      }
    }

    if (pathname === '/online/my-playlists' && method === 'GET') {
      const provider = (params.get('provider') || '').trim()
      if (!isOnlineSource(provider)) {
        return err(res, 400, 'BAD_PROVIDER', '未知平台')
      }
      try {
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        const session = providerStore === undefined ? {} : await providerStore.session(provider)
        const playlists = await omni.myPlaylists(provider, { cookie, session })
        // 上游 getListeningRankCollections 会下载两张完整榜单。先用账号头像占位，打开时才请求该榜。
        if (omni.capabilities(provider)?.listeningRank === true) {
          const profile = await profileState(provider).catch(() => null)
          if (profile?.accountId) {
            const cards = ['week', 'all'].map(range => ({
              id: 'listening-rank-' + range + '-' + profile.accountId,
              name: range === 'week' ? '最近一周' : (provider === 'qq' ? '年度排行' : '所有时间'),
              cover: profile.avatarUrl || '', type: 'listening', listeningRank: range,
              isOwned: false, addable: false, creator: profile.nickname || '',
            }))
            playlists.unshift(...cards)
          }
        }
        return ok(res, 200, { ok: true, provider, playlists })
      } catch (error) {
        return err(
          res,
          502,
          'PLAYLISTS_FAILED',
          error instanceof Error ? error.message : '歌单获取失败',
        )
      }
    }

    if (pathname === '/online/album' && method === 'GET') {
      const provider = (params.get('provider') || '').trim()
      const id = (params.get('id') || '').trim()
      if (!isOnlineSource(provider)) {
        return err(res, 400, 'BAD_PROVIDER', '未知平台')
      }
      // The Chinese platforms may send only a name and let albumSongs fall
      // back to an album-name search, so an empty id stays valid for them.
      // Navidrome addresses albums purely by id and has no such fallback.
      if (omni.requiresAlbumId(provider) && id === '') {
        return err(res, 400, 'BAD_REQUEST', '缺少专辑 id')
      }
      try {
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        const session = providerStore === undefined ? {} : await providerStore.session(provider)
        const result = await omni.albumSongs(provider, id, { cookie, session }, {
          name: params.get('name') || '',
          album: params.get('album') || '',
          artist: params.get('artist') || '',
        })
        return ok(res, 200, { ok: true, provider, ...result })
      } catch (error) {
        return err(
          res,
          502,
          'ALBUM_FAILED',
          error instanceof Error ? error.message : '专辑获取失败',
        )
      }
    }

    if (pathname === '/online/playlist-songs' && method === 'GET') {
      const provider = (params.get('provider') || '').trim()
      const id = (params.get('id') || '').trim()
      if (!isOnlineSource(provider) || id === '') {
        return err(res, 400, 'BAD_REQUEST', '缺少 provider / id')
      }
      try {
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        const session = providerStore === undefined ? {} : await providerStore.session(provider)
        if (id.startsWith('listening-rank-')) {
          const range = id.split('-')[2] === 'all' ? 'all' : 'week'
          const owner = await profileState(provider)
          if (!owner?.accountId || id !== 'listening-rank-' + range + '-' + owner.accountId) {
            return err(res, 409, 'ACCOUNT_CHANGED', '排行账号已变更')
          }
          const songs = await omni.listeningRank(provider, range, { cookie, session })
          if (owner.accountId !== (await profileState(provider))?.accountId) return err(res, 409, 'ACCOUNT_CHANGED', '排行账号已变更')
          return ok(res, 200, {
            ok: true,
            provider,
            name: range === 'week' ? '最近一周' : (provider === 'qq' ? '年度排行' : '所有时间'),
            cover: songs.find((song) => song.coverUrl)?.coverUrl || owner.avatarUrl || '',
            trackCount: songs.length,
            songs,
          })
        }
        const limit = params.get('limit')
        const offset = params.get('offset')
        const result = await omni.playlistSongsPage(provider, id, { cookie, session }, {
          limit: limit === null ? 100 : Number(limit),
          offset: offset === null ? 0 : Number(offset),
        })
        return ok(res, 200, {
          ok: true,
          provider,
          name: result.name,
          cover: result.cover,
          description: result.description || '',
          trackCount: result.trackCount,
          songs: result.songs,
          hasMore: result.hasMore === true,
          nextOffset: result.nextOffset,
        })
      } catch (error) {
        return err(
          res,
          502,
          'PLAYLIST_SONGS_FAILED',
          error instanceof Error ? error.message : '歌单歌曲获取失败',
        )
      }
    }

    if (pathname === '/online/liked' && method === 'GET') {
      const provider = (params.get('provider') || '').trim()
      const id = (params.get('id') || '').trim()
      if (!isOnlineSource(provider) || id === '') {
        return err(res, 400, 'BAD_REQUEST', '缺少 provider / id')
      }
      try {
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        const session = providerStore === undefined ? {} : await providerStore.session(provider)
        const liked = await omni.liked(provider, id, { cookie, session })
        return ok(res, 200, { ok: true, liked })
      } catch (error) {
        return err(res, 502, 'LIKE_STATE_FAILED', error instanceof Error ? error.message : '喜欢状态查询失败')
      }
    }

    if (pathname === '/online/liked-ids' && method === 'GET') {
      const provider = (params.get('provider') || '').trim()
      if (!isOnlineSource(provider)) {
        return err(res, 400, 'BAD_PROVIDER', '未知平台')
      }
      try {
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        const session = providerStore === undefined ? {} : await providerStore.session(provider)
        if (params.get('count') === '1') {
          const count = await omni.likedCount(provider, { cookie, session })
          return ok(res, 200, { ok: true, count })
        }
        const checks = params.getAll('check')
        if (checks.length) {
          if (checks.length > 50 || checks.some(id => !id.trim())) return err(res, 400, 'BAD_REQUEST', '无效的收藏检查范围')
          const states = await omni.areSongsLiked(provider, checks, { cookie, session })
          return ok(res, 200, { ok: true, states })
        }
        const snapshot = await omni.likedSnapshot(provider, { cookie, session })
        return ok(res, 200, { ok: true, ...snapshot })
      } catch (error) {
        return err(res, 502, 'LIKE_LIST_FAILED', error instanceof Error ? error.message : '喜欢列表读取失败')
      }
    }

    if (pathname === '/online/like' && method === 'POST') {
      let body
      try {
        body = await readJson(req)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      const provider = String(body?.provider || '')
      const rawSong = body?.song && typeof body.song === 'object' ? body.song : null
      const songId = onlineSongId(rawSong)
      if (!isOnlineSource(provider) || rawSong === null || songId === '') {
        return err(res, 400, 'BAD_REQUEST', '缺少 provider / song')
      }
      const song = { ...rawSong, id: songId }
      try {
        if (!await matchesWriteScope(body, ctx)) return err(res, 409, 'ACCOUNT_CHANGED', '账号已变化或尚未就绪，请刷新后重试')
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        const session = providerStore === undefined ? {} : await providerStore.session(provider)
        if (!await matchesWriteScope(body, ctx)) return err(res, 409, 'ACCOUNT_CHANGED', '账号已变化或尚未就绪，请刷新后重试')
        await omni.setLiked(provider, song, body?.on === true, { cookie, session })
        return ok(res, 200, { ok: true, liked: body?.on === true })
      } catch (error) {
        return err(res, 502, 'LIKE_FAILED', error instanceof Error ? error.message : '喜欢操作失败')
      }
    }

    if (pathname === '/online/playlist-create' && method === 'POST') {
      let body
      try { body = await readJson(req) } catch { return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON') }
      const provider = String(body?.provider || '')
      const name = typeof body?.name === 'string' ? body.name.trim() : ''
      if (!isOnlineSource(provider) || !name || omni.capabilities(provider)?.playlistCreate !== true) {
        return err(res, 400, 'BAD_REQUEST', '名称为空或该平台不支持创建歌单')
      }
      try {
        if (!await matchesWriteScope(body, ctx)) return err(res, 409, 'ACCOUNT_CHANGED', '账号已变化或尚未就绪，请刷新后重试')
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        const session = providerStore === undefined ? {} : await providerStore.session(provider)
        if (!await matchesWriteScope(body, ctx)) return err(res, 409, 'ACCOUNT_CHANGED', '账号已变化或尚未就绪，请刷新后重试')
        const playlist = await omni.createPlaylist(provider, { cookie, session }, name)
        if (!playlist?.id) throw new Error('平台未返回歌单编号，请先刷新我的歌单')
        return ok(res, 200, { ok: true, playlist })
      } catch (error) {
        return err(res, 502, 'PLAYLIST_CREATE_FAILED', error instanceof Error ? error.message : '创建歌单失败')
      }
    }

    if (pathname === '/online/playlist-add' && method === 'POST') {
      let body
      try {
        body = await readJson(req)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      const provider = String(body?.provider || '')
      const playlistId = String(body?.playlistId || '').trim()
      const batch = Array.isArray(body?.songs)
      const rows = batch ? body.songs : [body?.song]
      if (!isOnlineSource(provider) || !playlistId || !rows.length || rows.length > 50 ||
          (batch && omni.capabilities(provider)?.playlistTrackMutations !== true) ||
          rows.some(item => !onlineSongId(item).trim() ||
            (batch && !item.onlineProvider && !item.provider) ||
            [item.onlineProvider, item.provider, item.sourceRef?.sourceId].some(owner => owner && owner !== provider))) {
        return err(res, 400, 'BAD_REQUEST', '请选择同平台的歌单与歌曲，每次最多 50 首')
      }
      const songs = rows.map(item => ({ ...item, id: onlineSongId(item) }))
      const song = batch ? songs : songs[0]
      try {
        if (!await matchesWriteScope(body, ctx)) return err(res, 409, 'ACCOUNT_CHANGED', '账号已变化或尚未就绪，请刷新后重试')
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        const session = providerStore === undefined ? {} : await providerStore.session(provider)
        if (!await matchesWriteScope(body, ctx)) return err(res, 409, 'ACCOUNT_CHANGED', '账号已变化或尚未就绪，请刷新后重试')
        await omni.addToPlaylist(provider, song, playlistId, { cookie, session })
        return ok(res, 200, { ok: true })
      } catch (error) {
        return err(res, 502, 'PLAYLIST_ADD_FAILED', error instanceof Error ? error.message : '加入歌单失败')
      }
    }

    if (pathname === '/online/subscription' && method === 'GET') {
      const provider = (params.get('provider') || '').trim()
      const type = (params.get('type') || '').trim()
      const id = (params.get('id') || '').trim()
      if (!isOnlineSource(provider) || (type !== 'album' && type !== 'playlist') || id === '') {
        return err(res, 400, 'BAD_REQUEST', '缺少 provider / type / id')
      }
      try {
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        const subscribed = await omni.subscriptionStatus(provider, type, id, { cookie })
        return ok(res, 200, { ok: true, subscribed })
      } catch (error) {
        return err(res, 502, 'SUBSCRIPTION_FAILED', error instanceof Error ? error.message : '订阅状态获取失败')
      }
    }

    if (pathname === '/online/subscription' && method === 'POST') {
      let body
      try {
        body = await readJson(req)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      const provider = String(body?.provider || '')
      const type = String(body?.type || '')
      const id = String(body?.id || '')
      const subscribed = body?.subscribed === true
      if (!isOnlineSource(provider) || (type !== 'album' && type !== 'playlist') || id === '') {
        return err(res, 400, 'BAD_REQUEST', '缺少 provider / type / id')
      }
      try {
        if (!await matchesWriteScope(body, ctx)) return err(res, 409, 'ACCOUNT_CHANGED', '账号已变化或尚未就绪，请刷新后重试')
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        if (!await matchesWriteScope(body, ctx)) return err(res, 409, 'ACCOUNT_CHANGED', '账号已变化或尚未就绪，请刷新后重试')
        await omni.subscribeCollection(provider, type, id, subscribed, { cookie })
        return ok(res, 200, { ok: true, subscribed })
      } catch (error) {
        return err(res, 502, 'SUBSCRIPTION_FAILED', error instanceof Error ? error.message : '订阅操作失败')
      }
    }

    if (pathname === '/online/playlist-remove' && method === 'POST') {
      let body
      try {
        body = await readJson(req)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      const provider = String(body?.provider || '')
      const playlistId = String(body?.playlistId || '')
      const rawSong = body?.song && typeof body.song === 'object' ? body.song : null
      const songId = String(rawSong?.id || rawSong?.onlineId || '')
      if (!isOnlineSource(provider) || playlistId === '' || rawSong === null || songId === '') {
        return err(res, 400, 'BAD_REQUEST', '缺少 provider / playlistId / song')
      }
      try {
        if (!await matchesWriteScope(body, ctx)) return err(res, 409, 'ACCOUNT_CHANGED', '账号已变化或尚未就绪，请刷新后重试')
        const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
        const session = providerStore === undefined ? {} : await providerStore.session(provider)
        if (!await matchesWriteScope(body, ctx)) return err(res, 409, 'ACCOUNT_CHANGED', '账号已变化或尚未就绪，请刷新后重试')
        await omni.removeFromPlaylist(provider, { ...rawSong, id: songId }, playlistId, { cookie, session })
        return ok(res, 200, { ok: true })
      } catch (error) {
        return err(res, 502, 'PLAYLIST_REMOVE_FAILED', error instanceof Error ? error.message : '从歌单移除失败')
      }
    }

    // Self-hosted covers cannot go through /online/cover: that route only
    // allows the public provider CDNs, and a Navidrome server is by design a
    // private or user-owned host. This route builds the authenticated
    // getCoverArt URL from the stored session, so the caller supplies only an
    // id and can never point the proxy at an arbitrary host.
  return false
}

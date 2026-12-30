/**
 * 在线封面：Subsonic 与各平台封面代理。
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

function ok(res, ...args) { sendJson(res, ...args); return true }
function err(res, ...args) { fail(res, ...args); return true }

export async function handleCoversRoutes(ctx, req, res, route) {
  const { REQUIRED_DEPS, lyricRecords, mediaCache, cacheWriter, onlineFailureOf, resolveStreamInfo, serveCachedAudio, isOnlineSource, supportsQrLogin, localServiceStatus, restartLocalService, recentReports, allowPlaybackReport, loginStore, login, lyricMatchIo, ioOverride, fetchLyricSource, payloadHasWords, findMatchedLyric, settings, providerStore, accountStore, accountReads, kugouSessions, profileState, vipInfoState, vipState, invalidateProviderCaches } = ctx
  const { url, pathname, method, params } = route
    if (pathname === '/online/subsonic-cover' && method === 'GET') {
      const provider = (params.get('provider') || 'navidrome').trim()
      const id = (params.get('id') || '').trim()
      if (!omni.supportsCoverArt(provider) || id === '') {
        return err(res, 400, 'BAD_REQUEST', '缺少封面 id')
      }
      const session = providerStore === undefined ? {} : await providerStore.session(provider)
      let target = ''
      try {
        target = await omni.coverArtUrl(provider, session, id)
      } catch {
        return err(res, 400, 'BAD_SERVER', '服务器地址无效')
      }
      if (target === '') return err(res, 404, 'NO_COVER', '没有封面')
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 10_000)
      try {
        const upstream = await fetch(target, { signal: controller.signal, redirect: 'follow' })
        if (!upstream.ok) return err(res, 502, 'COVER_FAILED', 'HTTP ' + upstream.status)
        const type = upstream.headers.get('content-type') || 'image/jpeg'
        if (!type.startsWith('image/')) return err(res, 502, 'COVER_FAILED', '不是图片')
        const buffer = Buffer.from(await upstream.arrayBuffer())
        res.writeHead(200, {
          'content-type': type,
          'cache-control': 'private, no-store',
          'content-length': String(buffer.length),
        })
        return res.end(buffer)
      } catch {
        return err(res, 504, 'COVER_TIMEOUT', '封面获取超时')
      } finally {
        clearTimeout(timer)
      }
    }

    if (pathname === '/online/cover' && method === 'GET') {
      const mediaUrl = params.get('url') || ''
      // 飞牛的协议 URL 只给出封面标识。目标主机由已登录的模组决定。
      if (mediaUrl.startsWith('folia-mod://fnmusic/_media/cover?')) {
        try {
          const coverId = new URL(mediaUrl).searchParams.get('coverId')
          if (!coverId || coverId.length > 512) return err(res, 400, 'BAD_REQUEST', '封面标识无效')
          const upstream = await omni.openCover('fnmusic', coverId)
          const mime = (upstream.headers.get('content-type') || '').split(';')[0]
          if (!upstream.ok || !/^image\/(png|jpeg|webp|avif|gif)$/i.test(mime)) {
            await upstream.body?.cancel()
            return err(res, 404, 'NO_COVER', '封面不可用')
          }
          const chunks = []
          let bytes = 0
          for await (const chunk of upstream.body) {
            bytes += chunk.byteLength
            if (bytes > 16 * 1024 * 1024) return err(res, 413, 'COVER_TOO_LARGE', '封面过大')
            chunks.push(chunk)
          }
          res.writeHead(200, { 'content-type': mime, 'cache-control': 'private, no-store', 'content-length': String(bytes) })
          res.end(Buffer.concat(chunks))
          return true
        } catch { return err(res, 502, 'NO_COVER', '封面读取失败') }
      }
      const provider = (params.get('provider') || '').trim()
      const id = (params.get('id') || '').trim()
      const kind = (params.get('kind') || '').trim()
      const request = cacheWriter?.capture(provider)
      // Stable resource identity: playlist/album covers use a kind prefix so a playlist
      // never shares a cache entry with a song or another collection id.
      const cacheId = !id ? '' : await ctx.storageId(provider, kind ? JSON.stringify(['cover', kind, id]) : id)
      // 1) A cover cached with a played-through song, or a collection cover cached on
      // first fetch (Folia caches covers by resource, not by the remote URL). The caller
      // also sends the remote URL, used when nothing is cached yet.
      if (mediaCache !== undefined && isOnlineSource(provider) && cacheId !== '') {
        let cachedCover = await mediaCache.coverFile(provider, cacheId)
        // 兼容旧版平台标准数字集合 ID。特殊字符的旧键已无法证明归属，按需重取。
        if (!cachedCover && ['album', 'artist', 'playlist'].includes(kind) && /^[0-9]+$/.test(id)) {
          cachedCover = await mediaCache.coverFile(provider, await ctx.storageId(provider, kind + '-' + id))
        }
        if (cachedCover !== null) {
          res.writeHead(200, {
            'content-type': cachedCover.mime,
            'cache-control': 'public, max-age=604800',
            'content-length': cachedCover.size,
          })
          createReadStream(cachedCover.file).pipe(res)
          return true
        }
      }
      let target = mediaUrl.trim()
      const lookup = params.get('lookup')
      if (!target && (lookup === 'cache' || lookup === 'song')) {
        // 只在旧统计行的图片实际加载且未命中缓存时查询。无账号的旧记录不外发。
        if (lookup === 'song' && !kind && id && id.length <= 512 && isOnlineSource(provider)
            && provider !== 'navidrome' && provider !== 'fnmusic') {
          try {
            const song = await ctx.readSongDetail(provider, id)
            if (song && String(song.id) === id && (!song.provider || song.provider === provider)) {
              target = song.coverUrl || ''
            }
          } catch { /* 没有可恢复的封面，保留音符占位。 */ }
        }
        if (!target) return err(res, 404, 'NO_COVER', '没有封面')
      }
      let parsed = null
      try {
        parsed = new URL(target)
      } catch {
        parsed = null
      }
      if (parsed === null || (parsed.protocol !== 'http:' && parsed.protocol !== 'https:')) {
        return err(res, 400, 'BAD_URL', '非法图片地址')
      }
      if (!isAllowedCoverUrl(target)) {
        return err(res, 400, 'BAD_URL', '封面域名不在允许列表')
      }
      try {
        const upstream = await fetch(parsed.toString(), {
          redirect: 'follow',
          headers: {
            'User-Agent': ONLINE_UA,
            // Each platform's CDN may check its own Referer (Kuwo's artwork, Douyin's).
            Referer: isOnlineSource(provider) ? onlineReferer(provider) : 'https://y.qq.com/',
          },
        })
        if (!upstream.ok) return err(res, 502, 'COVER_FAILED', 'HTTP ' + upstream.status)
        const contentType = upstream.headers.get('content-type') || 'image/jpeg'
        const headers = {
          'content-type': contentType,
          'cache-control': 'public, max-age=86400',
        }
        const buffer = Buffer.from(await upstream.arrayBuffer())
        if (mediaCache !== undefined && request?.cover() !== false && isOnlineSource(provider) && cacheId !== '' && /^image\//i.test(contentType)) {
          const ext = /png/i.test(contentType) ? 'png' : /webp/i.test(contentType) ? 'webp' : /gif/i.test(contentType) ? 'gif' : 'jpg'
          try {
            await mediaCache.writeCover({ provider, id: cacheId, buffer, mime: contentType, ext })
          } catch {
            // A cache write failure must not turn a valid cover into an error.
          }
        }
        headers['content-length'] = buffer.length
        res.writeHead(200, headers)
        res.end(buffer)
        return true
      } catch (error) {
        return err(
          res,
          502,
          'COVER_FAILED',
          error instanceof Error ? error.message : '封面代理失败',
        )
      }
    }

  return false
}

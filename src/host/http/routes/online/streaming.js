/**
 * 在线取流：直链解析、缓存命中与流式转发。
 */
import { parseRangeHeader } from '../../../vendor/folia-hifi/sourceBridge.cjs'
import { fail, readJson, sendJson } from '../../http.js'
import { isAllowedCoverUrl } from '../../url-safety.js'
import { readTrackMeta } from '../../../services/media/meta.js'
import { createCacheWriter } from '../../../services/media/cache-writer.js'
import { omni } from '../../../providers/sources/index.js'
import { AUDIO_QUALITY_LEVELS, servedAudioQuality } from '../../../providers/sources/quality.js'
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
  ONLINE_QUALITY_LADDER, ONLINE_REFERERS, ONLINE_UA, cdnFailureMessage, nextLowerOnlineQuality, onlineAudioMime, onlineLyricKey, onlineReferer, onlineSongId, onlineTotalBytes, peekFirstChunk, rangeStartOf, replayGainHeaders, retriableCdnStatus, sniffAudioMime, sniffFileAudioMime, writeUpstreamBody,
} from './stream.js'

// Folia electron/hifi/sourceBridge.cjs：有的服务器把登录页或 API 错误以 200 返回。
const REJECTED_CONTENT_TYPE = /json|xml|html/i

function ok(res, ...args) { sendJson(res, ...args); return true }
function err(res, ...args) { fail(res, ...args); return true }

export async function handleStreamingRoutes(ctx, req, res, route) {
  const { getHandle, REQUIRED_DEPS, lyricRecords, mediaCache, cacheWriter, streamCache, onlineFailureOf, resolveStreamInfo, serveCachedAudio, isOnlineSource, supportsQrLogin, localServiceStatus, restartLocalService, recentReports, allowPlaybackReport, loginStore, login, lyricMatchIo, ioOverride, fetchLyricSource, payloadHasWords, findMatchedLyric, settings, providerStore, accountStore, accountReads, kugouSessions, profileState, vipInfoState, vipState, invalidateProviderCaches } = ctx
  const { url, pathname, method, params } = route
    if (pathname === '/online/stream' && (method === 'GET' || method === 'HEAD')) {
      const provider = (params.get('provider') || '').trim()
      const id = (params.get('id') || '').trim()
      if (!isOnlineSource(provider) || id === '') {
        return err(res, 400, 'BAD_REQUEST', '缺少 provider / id')
      }
      // The platform decides whether this account gets a full stream, a preview
      // clip, or no stream. A VIP label on the row is metadata, not a gate: a
      // non-VIP account may still play the track or receive a free preview.
      // The client sends the default quality it shows in the panel; older URLs
      // without the parameter keep using the host's saved value.
      const request = cacheWriter?.capture(provider)
      const offer = ctx.desktopMedia?.prepareOffer(req, provider, id)
      const config = await settings.read()
      const requestedQuality = (params.get('quality') || '').trim()
      const preferred = AUDIO_QUALITY_LEVELS.includes(requestedQuality)
        ? requestedQuality
        : config.onlineQuality || 'standard'
      // Folia's omni resolves the stored preference against the levels the source tells apart
      // before it asks the provider (omni.ts audioQualityFor) — and before a cached copy is
      // matched by level. The cache lookup, the URL cache, the provider call and the quality
      // ladder below all speak that one level.
      const quality = omni.qualityFor(provider, preferred)
      const rangeHeader = req.headers.range
      const hasRange = typeof rangeHeader === 'string' && rangeHeader !== ''
      // 已有字节偏移必须对应同一编码。旧接口、异档缓存和 CDN 降档都要遵守这一约束。
      const fixedQuality = hasRange || params.get('direct') === '1' || !!req.desktopTrack
      const supportsLegacyStream = !fixedQuality && omni.supportsLegacyStream(provider)
      const legacyStreamRequest = supportsLegacyStream && params.get('legacy') === '1'
      try {
        // 1) A copy written after a full play (Folia's rule) plays before the platform is
        // asked, as long as it was fetched at the quality the option now asks for.
        // 命中缓存就已经答过这个请求：必须回 true（回 undefined 等于「没处理」，
        // 上层会继续匹配到 404 兜底，再写一次响应）。
        if (await serveCachedAudio(req, res, provider, id, { quality, request, offer })) return true

        // 2) Miss: resolve the CDN URL and stream it through. Nothing is written here: a
        // song is cached only after /online/played says it was heard to its end.

        // Share the preflight URL. The initiating player owns retry timing and
        // cancellation. In particular a provider refusal must never be retried here.
        let stream = legacyStreamRequest
          ? await omni.legacyStream(provider, id)
          : await resolveStreamInfo(provider, id, quality)
        if (stream === null) stream = { url: '' }
        if (stream.url === '') {
          // No address: a copy of another quality is better than no song (Folia's
          // `playCopyOfAnyLevel`). Only then is the failure reported.
          // 命中缓存就已经答过这个请求：必须回 true，回 undefined 等于「没处理」。
          if (!fixedQuality && await serveCachedAudio(req, res, provider, id, { anyQuality: true, request, offer })) return true
          // NetEase answers 404 for region-locked / delisted tracks. Keep the
          // real reason visible instead of blaming the user's login state.
          const message =
            provider === 'netease' && Number(stream.code) === 404
              ? '网易云版权限制：该曲目在当前地区暂不可播放'
              : '该曲目暂不可播（可能需要登录或 VIP）'
          return ok(res, 404, {
            ok: false,
            error: {
              code: 'NO_STREAM',
              message,
              case: (Number(stream.code) === 404 ? 'region-restricted' : 'no-audio'),
            },
          })
        }
        const controller = new AbortController()
        // Chromium abandons the old range on a seek. Cancel even a pending CDN read.
        if (res.destroyed) return true
        res.once?.('close', () => { if (!res.writableEnded) controller.abort() })
        const timer = setTimeout(() => controller.abort(), 15000)
        const upstreamHeaders = {
          'User-Agent': ONLINE_UA,
          Referer: onlineReferer(provider),
        }
        // Forward the browser's Range request so seeking streams from the
        // right offset.
        // Always forward the browser's Range, including `bytes=0-`.
        // Chromium treats a 200 answer to a Range request as "not seekable"
        // and restarts playback when the user scrubs (Chromium issue 973357);
        // a proxied 206 is what keeps seeking working.
        if (hasRange) upstreamHeaders.Range = rangeHeader
        let upstream
        try {
          upstream = await (stream.open ?? fetch)(stream.url, {
            redirect: 'follow',
            signal: controller.signal,
            headers: upstreamHeaders,
          })
        } catch (error) {
          if (res.destroyed) return true
          // The platform gave an address but the request failed; a copy of another level
          // still beats silence, as in Folia's `loadOnlineSongAudioSource`.
          if (!fixedQuality && await serveCachedAudio(req, res, provider, id, { anyQuality: true, request, offer })) return true
          throw error
        } finally {
          clearTimeout(timer)
        }
        if (upstream.status === 416) {
          res.writeHead(416, { 'content-range': upstream.headers.get('content-range') || '' })
          res.end()
  return true
        }
        if (!upstream.ok) {
          streamCache.drop(provider, id, quality)
          if (upstream.status === 429) {
            const after = upstream.headers.get('retry-after')
            const ms = Number.isFinite(Number(after)) ? Number(after) * 1000 : Date.parse(after) - Date.now()
            if (upstream.body) await upstream.body.cancel().catch(() => {})
            return err(res, 429, 'UPSTREAM_LIMIT', cdnFailureMessage(429), {
              case: 'retry-later', upstreamStatus: 429, retryAfterMs: Math.max(0, ms || 0),
            })
          }
          // KuGou's current /song/url can hand back an old CDN object for a
          // still-existing hash. Folia resolves that case through its legacy
          // mobile play-info endpoint; do the same before degrading quality.
          if (supportsLegacyStream && upstream.status === 404 && !legacyStreamRequest) {
            let legacy = null
            try {
              legacy = await omni.legacyStream(provider, id)
            } catch {
              // Fall through to the quality ladder.
            }
            if (legacy !== null && legacy.url !== '') {
              if (upstream.body !== null) await upstream.body.cancel().catch(() => {})
              const retryUrl = new URL(req.url ?? '/', 'http://localhost')
              retryUrl.searchParams.set('legacy', '1')
              return getHandle()(
                Object.assign(Object.create(req), { url: retryUrl.pathname + retryUrl.search }),
                res,
                { ...ctx, url: retryUrl, pathname, method, params: retryUrl.searchParams },
              )
            }
          }
          // Folia falls back down the quality ladder before giving up. A CDN
          // 404 for a resolved level means that level is unavailable to this
          // account, not that the song is unplayable: retry one level lower.
          if (!req.desktopTrack && supportsLegacyStream && upstream.status === 404) {
            const lower = nextLowerOnlineQuality(quality, omni.qualityLevels(provider))
            if (lower !== null) {
              if (upstream.body !== null) await upstream.body.cancel().catch(() => {})
              const retryUrl = new URL(req.url ?? '/', 'http://localhost')
              retryUrl.searchParams.set('quality', lower)
              return getHandle()(
                Object.assign(Object.create(req), { url: retryUrl.pathname + retryUrl.search }),
                res,
                { ...ctx, url: retryUrl, pathname, method, params: retryUrl.searchParams },
              )
            }
          }
          // The platform signed this address for one CDN node, and that node refused this
          // client (issue #26: NetEase hands an overseas listener a mainland node → HTTP 403,
          // while the same file is served fine by another node). Asking the platform again
          // mints a fresh signature, so retry once at the same quality (a new node), then once
          // a level lower (Folia's ladder), and only then report.
          const alreadyDegraded = supportsLegacyStream && upstream.status === 404
          const refreshed = Math.max(0, Number(params.get('refresh')) || 0)
          // A media element asks for a new byte range on every seek. Each answer must be
          // bytes of the SAME file; lowering the quality mid-resource would mix two
          // encodings under one Content-Range. MSE's single full request may still use
          // the quality ladder, but a Range request may only re-sign the same quality.
          const nextQuality = refreshed === 0 || fixedQuality ? quality : nextLowerOnlineQuality(quality, omni.qualityLevels(provider))
          if (!alreadyDegraded && retriableCdnStatus(upstream.status) && refreshed < 2 && nextQuality !== null) {
            if (upstream.body !== null) await upstream.body.cancel().catch(() => {})
            const retryUrl = new URL(req.url ?? '/', 'http://localhost')
            retryUrl.searchParams.set('refresh', String(refreshed + 1))
            if (nextQuality !== quality) retryUrl.searchParams.set('quality', nextQuality)
            return getHandle()(
              Object.assign(Object.create(req), { url: retryUrl.pathname + retryUrl.search }),
              res,
              { ...ctx, url: retryUrl, pathname, method, params: retryUrl.searchParams },
            )
          }
          return err(res, 502, 'UPSTREAM_FAILED', cdnFailureMessage(upstream.status), {
            upstreamStatus: Number(upstream.status) || 0,
          })
        }
        if (REJECTED_CONTENT_TYPE.test(upstream.headers.get('content-type') || '')) {
          streamCache.drop(provider, id, quality)
          await upstream.body?.cancel().catch(() => {})
          if (!fixedQuality && await serveCachedAudio(req, res, provider, id, { anyQuality: true, request, offer })) return true
          return err(res, 502, 'INVALID_AUDIO_RESPONSE', '音源未返回音频数据', { case: 'refused' })
        }
        // Folia electron/hifi/sourceBridge.cjs：fetch 已解压，传输长度不能当媒体长度。
        const encoding = upstream.headers.get('content-encoding')
        const decoded = encoding && encoding.toLowerCase() !== 'identity'
        if (decoded && upstream.status === 206) {
          await upstream.body?.cancel().catch(() => {})
          return err(res, 502, 'INVALID_AUDIO_RANGE', '压缩分段与音频位置不一致')
        }
        const seekStart = rangeStartOf(rangeHeader)
        // A container can only be sniffed from a request that starts at byte 0: a later
        // range begins mid-file. HEAD carries no body, so it keeps the header-derived type.
        const canSniff = method === 'GET'
          && upstream.body !== null
          && (!hasRange || seekStart === 0)
        const peeked = canSniff ? await peekFirstChunk(upstream.body) : null
        const firstChunk = peeked === null ? null : peeked.first
        const bodyReader = peeked === null ? null : peeked.reader
        const sniffedMime = sniffAudioMime(firstChunk)
        const headers = {
          // Issue #28: the bytes win over a CDN's wrong content-type (NetEase sends FLAC
          // as audio/mpeg at lossless/hires), because the media element trusts the label.
          'content-type': sniffedMime || onlineAudioMime(upstream.headers.get('content-type'), stream.url, quality),
          'cache-control': 'no-store',
          'x-content-type-options': 'nosniff',
          // We always proxy Range (cache hit serves it locally, a miss is
          // forwarded upstream), so advertise it even when the CDN omits the
          // header. Without this the browser refuses to seek and restarts.
          'accept-ranges': 'bytes',
        }
        if (stream.preview === true) headers['x-music-preview'] = '1'
        if (stream.preview === true && Number(stream.clipStartMs) > 0) {
          headers['x-music-preview-start-ms'] = String(Math.round(stream.clipStartMs))
        }
        // What this answer actually is: the quality really served (a lowered tier the provider
        // reported, not the one requested), so the player can trust the answer itself —
        // Folia learns the same from the URL it was handed. Custom headers are relayed by the shell.
        const servedQuality = servedAudioQuality(stream, quality)
        headers['x-music-quality'] = servedQuality
        Object.assign(headers, replayGainHeaders(stream.replayGain))
        // The desktop shell hands our responses to the renderer without the connection-level
        // headers (its app.asar lib/main.js WITHHELD_RESPONSE_HEADERS drops content-length,
        // content-encoding and transfer-encoding). The player sizes a stream from that length
        // to decide whether a big file may be buffered at all, so publish the real total under
        // a custom name, which is relayed intact.
        const totalBytes = decoded ? null : onlineTotalBytes(upstream.headers)
        if (totalBytes !== null) headers['x-music-total-bytes'] = String(totalBytes)
        if (req.desktopTrack) {
          const track = req.desktopTrack
          // A refreshed link must still point at the same encoding. A wrong range (including
          // a 200 starting at zero) must reach the player's fallback, never the decoder.
          const range = /^bytes (\d+)-(\d+)\/(\d+)$/i.exec(upstream.headers.get('content-range') || '')
          const length = upstream.headers.get('content-length')
          const expected = hasRange && range ? Number(range[2]) - seekStart + 1 : track.size
          if (stream.preview || totalBytes !== track.size || servedQuality !== track.quality ||
              (length !== null && Number(length) !== expected) ||
              (hasRange && (upstream.status !== 206 || !range || Number(range[1]) !== seekStart ||
              Number(range[2]) < seekStart || Number(range[2]) > Number(rangeHeader.split('-')[1])))) {
            controller.abort()
            return err(res, 502, 'INVALID_AUDIO_RANGE', '音频分段与请求不一致')
          }
          headers['content-type'] = track.type
          // The custom desktop protocol drops this header. Native HTTP needs it even if
          // the CDN itself only declared a Content-Range and sent chunked data.
          headers['content-length'] = String(expected)
        } else if (!hasRange || upstream.status === 206) {
          await offer?.(headers, servedQuality)
        }
        const totalHeader = decoded ? null : upstream.headers.get('content-length')
        const total = Number(totalHeader)
        const ignoredRange = hasRange && upstream.status === 200
        // 桌面首次的定长探测遇到不支持分段的节点时，沿用完整响应顺序读取。
        // 伪装成支持分段会使长播客每续一段都再次从开头下载。
        const sequential = offer && /^bytes=0-\d+$/i.test(rangeHeader?.trim())
        let slice = null
        if (ignoredRange && !sequential && Number.isSafeInteger(total) && total > 0) {
          slice = parseRangeHeader(rangeHeader, total)
          if (!slice || slice.unsatisfiable) {
            await (bodyReader ?? upstream.body)?.cancel().catch(() => {})
            res.writeHead(416, { 'content-range': 'bytes */' + total })
            res.end()
            return true
          }
        }
        // 没有声明长度时，保留原有的整曲读取退路。受控转发器不能走这条路径。
        if (ignoredRange && !slice && !stream.open && method === 'GET' && seekStart > 0) {
          const bodyTimer = setTimeout(() => controller.abort(), 30000)
          try {
            const body = upstream.body === null ? Buffer.alloc(0) : Buffer.from(await upstream.arrayBuffer())
            const total = body.length
            const range = parseRangeHeader(rangeHeader, total)
            if (!range || range.unsatisfiable) {
              res.writeHead(416, { 'content-range': 'bytes */' + total })
              res.end()
              return true
            }
            const part = body.subarray(range.start, range.end + 1)
            headers['content-length'] = String(part.length)
            headers['content-range'] = 'bytes ' + range.start + '-' + range.end + '/' + total
            headers['x-music-total-bytes'] = String(total)
            res.writeHead(206, headers)
            res.end(part)
            return true
          } catch (error) {
            if (upstream.body !== null) upstream.body.cancel().catch(() => {})
            return err(res, 502, 'UPSTREAM_RANGE_FAILED', error instanceof Error ? error.message : '音频范围请求失败')
          } finally {
            clearTimeout(bodyTimer)
          }
        }
        if (slice) {
          headers['content-length'] = String(slice.end - slice.start + 1)
          headers['content-range'] = 'bytes ' + slice.start + '-' + slice.end + '/' + total
        } else {
          if (totalHeader !== null && !req.desktopTrack) headers['content-length'] = totalHeader
          const contentRange = decoded ? null : upstream.headers.get('content-range')
          if (contentRange !== null) headers['content-range'] = contentRange
        }
        res.writeHead(slice || upstream.status === 206 ? 206 : 200, headers)
        if (method === 'HEAD') {
          if (upstream.body !== null) upstream.body.cancel().catch(() => {})
          res.end()
  return true
        }
        const complete = await writeUpstreamBody(res, upstream, firstChunk, bodyReader, {
          onStop: () => controller.abort(),
          slice: slice && (slice.start !== 0 || slice.end !== total - 1) ? slice : null,
          length: headers['content-length'],
        })
        if (!complete) return true
        if (!res.writableEnded) res.end()
        // Remember how this stream turned out: /online/played only caches a song whose
        // last stream was the real thing, never a provider-marked preview clip.
        if (provider !== 'fnmusic' && request?.audio()) {
          cacheWriter.noteStream(provider, id, { preview: stream.preview === true })
        }
  return true
      } catch (error) {
        if (res.headersSent || res.destroyed || res.writableEnded) {
          if (!res.destroyed && !res.writableEnded) res.destroy()
          return true
        }
        // 平台自己的拒流（登录态失效、平台没这首歌）到这里只剩一句上游原文；分类交给界面层，
        // 客户端按 case 取本地化文案（Folia 的 noAudio 是「{{provider}}未返回音频」）。
        // message 保持上游原文：日志与排查要的是原因，不是给人看的句子。
        const failure = onlineFailureOf(provider, error)
        return err(
          res,
          502,
          'STREAM_FAILED',
          error instanceof Error ? error.message : '在线播放失败',
          { case: failure.case, status: Number(error?.status) || 0, retryAfterMs: Number(error?.retryAfterMs) || 0,
            timedOut: error?.code === 'timeout' || error?.code === 'ETIMEDOUT' },
        )
      }
    }

  return false
}

/**
 * The writer behind Folia's "played the whole song" cache rule.
 *
 * The client only reports a track after it reached its end. This service then fetches the
 * audio itself and decides whether what came back may stand in for the song: a preview clip,
 * an error page, a file shorter than half the song is never stored, and a copy already on
 * disk is only written over by a file proven to be (almost) the whole song. The cover has a
 * separate lifetime. Either write counts towards the shared size limit.
 *
 * Everything here mirrors Folia's `playedTrackCache.ts` / `wholeSongCheck.ts` /
 * `mediaCacheGuard.ts`; the thresholds are theirs.
 *
 * @module dsh-music-panel/cache-writer
 */

import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { MIN_CACHEABLE_AUDIO_BYTES } from '../../stores/media-cache.js'
import { readTrackMeta } from './meta.js'

import { holdPlayLength } from '../../vendor/local-library-folia/scan.bundle.mjs'

const DOWNLOAD_TIMEOUT_MS = 30_000
const COVER_TIMEOUT_MS = 10_000
const MAX_COVER_BYTES = 8 * 1024 * 1024
/** An error page, not audio. Folia uses the same blacklist so that odd CDNs still pass. */
const NON_AUDIO_CONTENT_TYPE = /^(text\/|application\/(json|xml|xhtml))|html/i

function keyOf(provider, id) {
  return String(provider) + ':' + String(id)
}

function limitBytesOf(limitGb) {
  const gigabytes = Number(limitGb)
  return Number.isFinite(gigabytes) && gigabytes > 0 ? Math.round(gigabytes * 1024 * 1024 * 1024) : 0
}

// 只下载了文件开头时，容器头里仍可能带着整曲时长。先核对字节范围。
// 返回 null 表示普通的未知长度响应，-1 表示已经明确不是完整资源。
function wholeResponseLength(response) {
  const range = response.headers.get('content-range')
  const length = response.headers.get('content-length')
  let bytes = length === null ? null : Number(length)
  if (bytes !== null && (!Number.isSafeInteger(bytes) || bytes <= 0)) return -1
  if (response.status === 206 || range) {
    const match = /^bytes\s+0-(\d+)\/(\d+)$/i.exec(range?.trim() || '')
    if (!match) return -1
    const total = Number(match[2])
    if (!Number.isSafeInteger(total) || Number(match[1]) + 1 !== total || (bytes !== null && bytes !== total)) return -1
    bytes = total
  }
  // fetch 会自动解压，压缩传输时声明的长度与解压后字节数不可直接比较。
  const encoding = response.headers.get('content-encoding')
  return encoding && encoding.toLowerCase() !== 'identity' ? null : bytes
}

/**
 * @param {{
 *   mediaCache: object,
 *   omni: object,
 *   providerStore?: object,
 *   isAllowedCoverUrl: (url: string) => boolean,
 *   userAgent: string,
 *   refererFor: (provider: string) => string,
 * }} deps
 */
export function createCacheWriter(deps) {
  const { mediaCache, omni, providerStore, isAllowedCoverUrl, userAgent, refererFor } = deps
  const epochs = new Map()
  let audioRevision = 0
  let coverRevision = 0

  // 文件队列只覆盖落盘。较慢的下载和时长探测从请求开始就要记住当时的
  // 账号、缓存目录与清理次数。setDir 每次真正换目录都会重新绑定 store。
  function capture(provider) {
    const epoch = epochs.get(provider)
    const store = mediaCache.store
    const audio = audioRevision, cover = coverRevision
    const current = () => epoch === epochs.get(provider) && store === mediaCache.store
    return {
      audio: () => audio === audioRevision && current(),
      cover: () => cover === coverRevision && current(),
      reason: () => epoch === epochs.get(provider) ? 'cleared' : 'signed-out',
    }
  }

  function clear(category = 'all') {
    if (category !== 'cover') {
      audioRevision++
      previewed.clear()
      distrusted.clear()
    }
    if (category !== 'audio') coverRevision++
    if (category === 'all') epochs.clear()
  }

  function dropProvider(provider) {
    epochs.set(provider, (epochs.get(provider) || 0) + 1)
    for (const set of [previewed, distrusted]) {
      for (const key of set) if (key.startsWith(provider + ':')) set.delete(key)
    }
  }
  /** Songs whose last stream was a provider-marked preview clip. */
  const previewed = new Set()
  /** Songs whose cached copy failed to play in this session (Folia's distrust mark). */
  const distrusted = new Set()

  function noteStream(provider, id, info = {}) {
    const key = keyOf(provider, id)
    if (info.preview === true) previewed.add(key)
    else previewed.delete(key)
  }

  function markDistrusted(provider, id) {
    distrusted.add(keyOf(provider, id))
  }

  function isDistrusted(provider, id) {
    return distrusted.has(keyOf(provider, id))
  }

  function clearDistrusted(provider, id) {
    distrusted.delete(keyOf(provider, id))
  }

  async function readPlayLength(buffer, mime) {
    let dir = null
    try {
      dir = await mkdtemp(join(tmpdir(), 'dsh-music-probe-'))
      const ext = String(mime || '').includes('flac') ? 'flac' : String(mime || '').includes('mp4') || String(mime || '').includes('m4a') ? 'm4a' : 'mp3'
      const file = join(dir, 'probe.' + ext)
      await writeFile(file, buffer)
      const meta = await readTrackMeta(file)
      return meta.durationSec
    } catch {
      return 0
    } finally {
      if (dir !== null) await rm(dir, { recursive: true, force: true }).catch(() => {})
    }
  }

  async function resolveStream(provider, id, quality) {
    // 设备标识和续期由各模组负责。缓存回填和正常播放使用同一份会话。
    const cookie = providerStore === undefined ? '' : await providerStore.cookie(provider)
    const session = providerStore === undefined ? {} : await providerStore.session(provider)
    let stream = null
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        stream = await omni.stream(provider, id, { cookie, session }, quality)
        break
      } catch (error) {
        if (attempt === 1) throw error
        await new Promise((resolve) => setTimeout(resolve, 400))
      }
    }
    return stream
  }

  async function storeCover(provider, id, coverUrl, request = capture(provider)) {
    if (!request.cover()) return false
    if (typeof coverUrl !== 'string' || coverUrl === '') return false
    if (!isAllowedCoverUrl(coverUrl)) return false
    if (await mediaCache.hasCover(provider, id)) return false
    if (!request.cover()) return false
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), COVER_TIMEOUT_MS)
    try {
      const response = await fetch(coverUrl, {
        redirect: 'follow',
        signal: controller.signal,
        headers: { 'User-Agent': userAgent, Referer: refererFor(provider) },
      })
      if (!response.ok) return false
      const mime = String(response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase()
      if (!mime.startsWith('image/')) return false
      const buffer = Buffer.from(await response.arrayBuffer())
      if (buffer.length < 1024 || buffer.length > MAX_COVER_BYTES) return false
      if (!request.cover()) return false
      const ext = mime.includes('png') ? 'png' : mime.includes('webp') ? 'webp' : mime.includes('gif') ? 'gif' : 'jpg'
      const written = await mediaCache.writeCover({ provider, id, mime, ext, buffer })
      return written !== null && request.cover()
    } catch {
      return false
    } finally {
      clearTimeout(timer)
    }
  }

  /**
   * Cache one song after it was played to its end.
   * @returns {Promise<{ stored: boolean, reason?: string, quality?: string, cover?: boolean }>}
   */
  async function storePlayed(input, request) {
    const provider = String(input?.provider || '').trim()
    const id = String(input?.id || '').trim()
    const quality = String(input?.quality || '')
    if (provider === '' || id === '') return { stored: false, reason: 'bad-request' }
    request ??= capture(provider)
    const cacheId = input.cacheId || id
    const audio = await storeAudio(input, provider, id, cacheId, quality, request)
    // Folia cachePlayedTrackAssets 分别判断音频和封面。只清过封面时，音频命中仍能补图。
    const cover = await storeCover(provider, cacheId, input.coverUrl, request).catch(() => false)
    if ((audio.stored && request.audio()) || (cover && request.cover())) await mediaCache.prune(limitBytesOf(input.limitGb))
    const result = request.audio() ? audio : { stored: false, reason: request.reason() }
    return { ...result, cover: cover && request.cover() }
  }

  async function storeAudio(input, provider, id, cacheId, quality, request) {
    if (!request.audio()) return { stored: false, reason: request.reason() }
    if (previewed.has(keyOf(provider, id))) {
      previewed.delete(keyOf(provider, id))
      return { stored: false, reason: 'preview' }
    }
    const existing = await mediaCache.lookup(provider, cacheId)
    if (!request.audio()) return { stored: false, reason: request.reason() }
    const cachedAt = level => existing !== null && existing.quality === level && !isDistrusted(provider, id)
    async function reuse(level) {
      await mediaCache.touch(provider, cacheId)
      return { stored: false, reason: 'cached', quality: level }
    }
    if (cachedAt(quality)) return reuse(quality)
    let stream = null
    try {
      stream = await resolveStream(provider, id, quality)
    } catch {
      return { stored: false, reason: 'no-stream' }
    }
    if (!request.audio()) return { stored: false, reason: request.reason() }
    if (!stream || typeof stream.url !== 'string' || stream.url === '') {
      return { stored: false, reason: 'no-stream' }
    }
    if (stream.preview === true) return { stored: false, reason: 'preview' }
    // Folia omni.getAudioSource 的 noteAudioSourceLevel：只采信平台声明区分的档位。
    // Host 在听完时重新取址，平台这次返回的档位可能与播放时不同。
    const listed = omni.qualityLevels?.(provider)
    const level = listed?.includes(stream.quality) ? stream.quality : quality
    if (cachedAt(level)) return reuse(level)
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), DOWNLOAD_TIMEOUT_MS)
    try {
      const response = await (stream.open ?? fetch)(stream.url, {
        redirect: 'follow',
        signal: controller.signal,
        headers: { 'User-Agent': userAgent, Referer: refererFor(provider) },
      })
      async function skip(reason) {
        await response.body?.cancel().catch(() => {})
        return { stored: false, reason }
      }
      if (!response.ok) return skip('http-' + response.status)
      const bytes = wholeResponseLength(response)
      if (bytes === -1) return skip('incomplete')
      if (stream.open && (response.headers.get('content-length') === null || bytes === null || bytes > 128 * 1024 * 1024)) {
        return skip('size')
      }
      const mime = String(response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase()
      if (NON_AUDIO_CONTENT_TYPE.test(mime)) return skip('not-audio')
      const buffer = Buffer.from(await response.arrayBuffer())
      if (!request.audio()) return { stored: false, reason: request.reason() }
      if (bytes !== null && buffer.length !== bytes) return { stored: false, reason: 'incomplete' }
      if (buffer.length < MIN_CACHEABLE_AUDIO_BYTES) return { stored: false, reason: 'too-small' }
      const measured = await (deps.readPlayLength ?? readPlayLength)(buffer, mime)
      const stated = Number(input?.durationSec) > 0 ? Number(input.durationSec) : 0
      const { verdict } = holdPlayLength({ durationMs: stated * 1000 }, measured)
      if (verdict === 'clip') return { stored: false, reason: 'clip' }
      if (existing !== null && verdict !== 'whole') return { stored: false, reason: 'not-whole' }
      if (!request.audio()) return { stored: false, reason: request.reason() }
      const written = await mediaCache.store({
        provider,
        id: cacheId,
        quality: level,
        replayGain: stream.replayGain || null,
        mime: mime || 'audio/mpeg',
        buffer,
        durationSec: measured > 0 ? measured : stated,
      })
      if (written === null) return { stored: false, reason: 'store-failed' }
      if (request.audio()) clearDistrusted(provider, id)
      return { stored: true, quality: level }
    } catch (error) {
      return { stored: false, reason: error?.name === 'AbortError' ? 'timeout' : 'download-failed' }
    } finally {
      clearTimeout(timer)
    }
  }

  return {
    capture,
    clear,
    dropProvider,
    noteStream,
    markDistrusted,
    isDistrusted,
    clearDistrusted,
    storePlayed,
    storeCover,
  }
}

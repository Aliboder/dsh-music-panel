/**
 * 在线取流工具：UA/Referer、MIME 嗅探、上游响应转发、ReplayGain 头、质量阶梯与歌曲键。
 */

import { open } from 'node:fs/promises'
import { pipeline } from 'node:stream/promises'
import { audioQualityLevelsOf, UNLISTED_AUDIO_QUALITY_LEVELS } from '../../../providers/sources/quality.js'

export const ONLINE_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'

export const ONLINE_REFERERS = {
  netease: 'https://music.163.com/',
  qq: 'https://y.qq.com/',
  kugou: 'https://www.kugou.com/',
  kugouLite: 'https://www.kugou.com/',
  bodian: 'https://www.kuwo.cn/',
  qishui: 'https://music.douyin.com/',
}

/** A CDN often answers octet-stream; MSE and <audio> both need a real audio type. */
export function onlineAudioMime(upstreamType, streamUrl, quality) {
  const type = String(upstreamType || '').split(';')[0].trim().toLowerCase()
  if (type.startsWith('audio/')) return type
  let path = ''
  try { path = new URL(streamUrl).pathname.toLowerCase() } catch (error) {}
  if (path.endsWith('.flac')) return 'audio/flac'
  if (path.endsWith('.m4a') || path.endsWith('.mp4')) return 'audio/mp4'
  if (path.endsWith('.ogg') || path.endsWith('.opus')) return 'audio/ogg'
  if (path.endsWith('.wav')) return 'audio/wav'
  if (path.endsWith('.mp3')) return 'audio/mpeg'
  if (quality === 'lossless' || quality === 'hires') return 'audio/flac'
  return 'audio/mpeg'
}

/**
 * Issue #28: NetEase's CDN labels a real FLAC file as `audio/mpeg`. The browser trusts the
 * label, tries to demux MP3, and reports a decode failure. Sniff the container from the first
 * bytes instead of believing the header; return null when the bytes say nothing.
 */
export function sniffAudioMime(chunk) {
  if (chunk === null || chunk === undefined || chunk.length < 4) return null
  const tag = chunk.subarray(0, 4).toString('latin1')
  if (tag === 'fLaC') return 'audio/flac'
  if (tag === 'OggS') return 'audio/ogg'
  if (tag === 'RIFF') return 'audio/wav'
  // ID3 的第 4 字节是版本号。
  if (tag.startsWith('ID3')) return 'audio/mpeg'
  if (chunk.length >= 8 && chunk.subarray(4, 8).toString('latin1') === 'ftyp') return 'audio/mp4'
  // MPEG audio frame sync: 11 set bits at the start of an MP3 frame.
  if (chunk[0] === 0xff && (chunk[1] & 0xe0) === 0xe0) return 'audio/mpeg'
  return null
}

/**
 * The same sniff for a copy in Folia's media cache: its stored mime came from the CDN, and a
 * NetEase lossless copy carries the same wrong audio/mpeg label. Read the file's first bytes.
 */
export async function sniffFileAudioMime(file) {
  if (typeof file === 'string') {
    let handle
    try {
      handle = await open(file, 'r')
      return await sniffFileAudioMime(handle)
    } catch {
      return null
    } finally {
      await handle?.close().catch(() => {})
    }
  }
  if (typeof file?.read !== 'function') return null
  const header = Buffer.alloc(16)
  const read = await file.read(header, 0, header.length, 0)
  return sniffAudioMime(header.subarray(0, read.bytesRead))
}

// 查到缓存到写出响应之间，淘汰、重写或手动清空都可能移走文件。
// 发头前按同一文件句柄检查长度、嗅探和读取，丢失时仍可走未命中分支。
export async function sendCachedFile(req, res, entry, headers, { range, prepare } = {}) {
  let file
  try {
    file = await open(entry.file, 'r')
    const info = await file.stat()
    if (!info.isFile() || info.size !== entry.size) return false
    if (prepare && await prepare(file) === false) return false
    if (res.destroyed || res.writableEnded) return true
    const start = range?.start ?? 0
    const end = range?.end ?? entry.size - 1
    headers['content-length'] = end - start + 1
    if (range) headers['content-range'] = 'bytes ' + start + '-' + end + '/' + entry.size
    res.writeHead(range ? 206 : 200, headers)
    if (req.method === 'HEAD' || end < start) res.end()
    else await pipeline(file.createReadStream({ start, end }), res)
    return true
  } catch {
    if (!res.headersSent && !res.destroyed && !res.writableEnded) return false
    // 与 Folia sourceBridge 一致，已经开始传输后只中断当前连接。
    if (!res.destroyed && !res.writableEnded) res.destroy()
    return true
  } finally {
    await file?.close().catch(() => {})
  }
}

/** Read only the first chunk so the container can be sniffed before headers go out. */
export async function peekFirstChunk(body) {
  if (body === null || typeof body.getReader !== 'function') return null
  const reader = body.getReader()
  try {
    const first = await reader.read()
    if (first.done) {
      try { reader.releaseLock() } catch (error) {}
      return null
    }
    return { first: Buffer.from(first.value), reader }
  } catch (error) {
    try { reader.releaseLock() } catch (releaseError) {}
    throw error
  }
}

async function* upstreamChunks(upstream, firstChunk, reader) {
  if (reader === null) {
    if (upstream.body !== null) yield* upstream.body
    return
  }
  let complete = false
  try {
    if (firstChunk?.length) yield firstChunk
    while (true) {
      const next = await reader.read()
      if (next.done) {
        complete = true
        return
      }
      yield next.value
    }
  } finally {
    if (!complete) await reader.cancel().catch(() => {})
    reader.releaseLock()
  }
}

/**
 * Write the peeked first chunk (if any) and the rest of the upstream body. With no peek, the
 * original stream is iterated as before. A CDN that ignored a byte range can be sliced in flight.
 */
export async function writeUpstreamBody(res, upstream, firstChunk, reader, { onStop, slice, length } = {}) {
  // A Buffer is a Uint8Array, but writing one through a plain Node response is fine while a
  // fake/test sink stringifies it differently. Hand over a plain view either way.
  const writeChunk = (chunk) => res.write(Buffer.isBuffer(chunk)
    ? new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength)
    : chunk)
  // `res.write` returning false is the consumer's backpressure signal (the browser's
  // media buffer is full). A podcast file is tens of megabytes, so ignoring it lets the
  // upstream download run far ahead into the Node response queue. The socket then holds
  // most of the file and playback can sit silent until the queue drains. Stop reading
  // upstream until the response drains.
  const awaitDrain = () => new Promise((resolve) => {
    if (typeof res.once !== 'function' || res.destroyed || res.writableEnded) { resolve(); return }
    let settled = false
    const done = () => {
      if (settled) return
      settled = true
      res.removeListener('drain', done)
      res.removeListener('close', done)
      res.removeListener('error', done)
      resolve()
    }
    res.once('drain', done)
    res.once('close', done)
    res.once('error', done)
  })
  let offset = 0
  const expected = Number(length)
  const checkLength = !slice && Number.isSafeInteger(expected) && expected >= 0
  for await (const chunk of upstreamChunks(upstream, firstChunk, reader)) {
    if (res.writableEnded || res.destroyed) {
      onStop?.()
      return false
    }
    const base = offset
    offset += chunk.byteLength
    if (checkLength && offset > expected) throw new Error('Excess audio data')
    if (slice) {
      if (offset <= slice.start) continue
      const start = Math.max(0, slice.start - base)
      const end = Math.min(chunk.byteLength, slice.end + 1 - base)
      const part = Buffer.from(chunk.buffer, chunk.byteOffset + start, end - start)
      if (res.write(part) === false) await awaitDrain()
      if (offset > slice.end) return !res.writableEnded && !res.destroyed
    } else if (writeChunk(chunk) === false) {
      await awaitDrain()
    }
    if (res.writableEnded || res.destroyed) {
      onStop?.()
      return false
    }
  }
  if (slice ? offset <= slice.end : checkLength && offset !== expected) throw new Error('Incomplete audio response')
  return true
}

/**
 * The whole resource's length as the CDN declared it: Content-Range's total wins over a
 * partial Content-Length. Used for the `x-music-total-bytes` answer header below.
 */
export function onlineTotalBytes(headers) {
  if (headers === null || headers === undefined || typeof headers.get !== 'function') return null
  const range = headers.get('content-range')
  if (typeof range === 'string' && range !== '') {
    const slash = range.lastIndexOf('/')
    const total = Number(range.slice(slash + 1))
    if (Number.isFinite(total) && total > 0) return total
  }
  const length = Number(headers.get('content-length'))
  return Number.isFinite(length) && length > 0 ? length : null
}

export function replayGainHeaders(gain) {
  const headers = {}
  if (gain === null || typeof gain !== 'object') return headers
  for (const [field, name] of [
    ['trackGain', 'x-music-track-gain'],
    ['albumGain', 'x-music-album-gain'],
    ['trackPeak', 'x-music-track-peak'],
    ['albumPeak', 'x-music-album-peak'],
  ]) {
    if (typeof gain[field] === 'number' && Number.isFinite(gain[field])) {
      headers[name] = String(gain[field])
    }
  }
  return headers
}

export function onlineReferer(provider) {
  return ONLINE_REFERERS[provider] || 'https://www.kugou.com/'
}

/** 未声明档位时和 Folia 一样用四档，只有显式支持 ultra 的音源才有第五档。 */
export const ONLINE_QUALITY_LADDER = UNLISTED_AUDIO_QUALITY_LEVELS

export function rangeStartOf(value) {
  const match = /^bytes=(\d+)-(\d*)$/.exec(String(value || '').trim())
  return match === null ? null : Number.parseInt(match[1], 10)
}

export function nextLowerOnlineQuality(quality, listed) {
  const levels = audioQualityLevelsOf(listed)
  const index = levels.indexOf(quality)
  return index > 0 ? levels[index - 1] : null
}

/**
 * A CDN answer that is about this request, not this song: a node rejecting the client it was
 * asked from (403), an object the node no longer has, throttling, or a node that is down. Worth
 * one more signed address before the listener is told the track is unavailable.
 */
export function retriableCdnStatus(status) {
  const code = Number(status) || 0
  return code === 403 || code === 404 || code === 408 || code === 429 || code >= 500
}

/**
 * What a refused CDN answer means, in one line.
 *
 * Before this, only the status reached the client, and a status is not a reason: the client fed
 * the answer to its media element and Chromium reported the kernel's
 * `PipelineStatus::DEMUXER_ERROR_COULD_NOT_OPEN` instead (issue #26).
 */
export function cdnFailureMessage(status) {
  const code = Number(status) || 0
  if (code === 403) return '音乐平台 CDN 节点拒绝了取流请求（HTTP 403）'
  if (code === 404 || code === 410) return '音乐平台 CDN 上已没有这个文件（HTTP ' + code + '）'
  if (code === 429) return '音乐平台 CDN 正在限流，请稍后再试（HTTP 429）'
  if (code >= 500) return '音乐平台 CDN 暂时不可用（HTTP ' + code + '）'
  return '音乐平台 CDN 返回 HTTP ' + code
}

/** Client tracks carry onlineId; accept both wire shapes. */
export function onlineSongId(song) {
  if (song === null || typeof song !== 'object') return ''
  return String(song.id || song.onlineId || '')
}

/** The lyric record key for an online song (the same store local files use). */
export function onlineLyricKey(provider, id, cloudOwner) {
  const suffix = provider === 'netease' && typeof cloudOwner === 'string'
    ? ':cloud:' + (/^[a-f0-9]{64}$/.test(cloudOwner) ? cloudOwner : '') : ''
  return 'online:' + String(provider ?? '') + ':' + String(id ?? '') + suffix
}

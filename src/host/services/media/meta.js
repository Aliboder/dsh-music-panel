import { createHash as hashCover } from 'node:crypto'
/**
 * Track metadata via `music-metadata`, plus a small cover-art cache.
 *
 * Scanning needs `duration` and "has a cover" for every file, and the browser
 * needs the cover bytes only for the rows it actually renders. Keeping the two
 * apart means a 268-track library is not held in memory as decoded artwork.
 *
 * @module dsh-music-panel/meta
 */

// DSH 0.3.0-rc.2 can fail to initialize debug while activating the plugin
// (#45). Share one on-demand import across scans, covers and embedded lyrics.
let musicMetadataModule
export function loadMusicMetadata() {
  if (musicMetadataModule === undefined) {
    musicMetadataModule = import('music-metadata').catch((error) => {
      // A temporary resolution failure must not pin a rejected promise.
      musicMetadataModule = undefined
      throw error
    })
  }
  return musicMetadataModule
}

import { openAsBlob } from 'node:fs'
import { hasLegacyId3Tags, repairLatin1DecodedGbkText } from '../../vendor/local-library-folia/scan.bundle.mjs'
import { createHash } from 'node:crypto'
import { lstat, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

const art = new Map()
const keys = new Map()
const pending = new Map()
const maxBytes = 32 * 1024 * 1024
let bytes = 0
let epoch = 0

function textOf(value) {
  if (typeof value === 'string') return value.trim()
  if (Array.isArray(value)) return value.filter((item) => typeof item === 'string').join(' / ').trim()
  return ''
}

// Only the metadata blocks of a FLAC are examined. Unchanged files stay on
// parseFile's seekable path. Never rewrite the user's media or load it all into RAM.
async function parseTags(file, duration) {
  const { parseBlob, parseFile } = await loadMusicMetadata()
  if (/\.flac$/i.test(file)) {
    try {
      const { repairFlacMetadata } = await import('../../vendor/local-library-folia/flac.bundle.mjs')
      const source = await openAsBlob(file, { type: 'audio/flac' })
      const repaired = await repairFlacMetadata(source, true)
      if (repaired !== source) return await parseBlob(repaired, { duration })
    } catch { /* The regular parser can still read tags in an unusual container. */ }
  }
  return parseFile(file, { duration })
}

function finite(value) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0
}

/**
 * Read tags, duration and format facts for one file. Never throws: a broken or
 * unfamiliar file yields zeros, and the caller falls back to the file name.
 *
 * @param {string} file
 * @param {() => void} [retry] 标记临时故障，避免索引永久缓存空标签。
 */
export async function readTrackMeta(file, retry) {
  const empty = {
    title: '',
    artist: '',
    album: '',
    year: 0,
    durationSec: 0,
    sampleRate: 0,
    bitrate: 0,
    codec: '',
    hasCover: false,
  }
  let loaded = false
  try {
    await loadMusicMetadata()
    loaded = true
    const meta = await parseTags(file, true)
    const common = meta.common ?? {}
    const format = meta.format ?? {}
    const tag = hasLegacyId3Tags(format.tagTypes) ? value => repairLatin1DecodedGbkText(textOf(value)) : textOf
    return {
      title: tag(common.title),
      artist: tag(common.artist),
      album: tag(common.album),
      year: finite(common.year),
      trackNumber: finite(common.track?.no) || undefined,
      discNumber: finite(common.disk?.no) || undefined,
      durationSec: finite(format.duration),
      sampleRate: finite(format.sampleRate),
      bitrate: finite(format.bitrate),
      codec: textOf(format.codec),
      ...(common.picture?.[0]?.data?.length ? { pictureId: hashCover('sha256').update(common.picture[0].data).digest('hex') } : {}),
      hasCover: Array.isArray(common.picture) && common.picture.length > 0,
    }
  } catch (error) {
    if (!loaded || ['EBUSY', 'EACCES', 'EPERM', 'EIO', 'ENOENT'].includes(error?.code)) retry?.()
    return empty
  }
}

/**
 * The front cover for one file, cached by mtime so a re-scan after an edit
 * invalidates it. Returns null when the file has no embedded picture.
 *
 * @param {string} file
 * @param {number} mtime
 * @returns {Promise<{ mime: string, data: Buffer } | null>}
 */
export async function readCover(file, mtime, folderCover = '', size = 0) {
  const generation = epoch
  if (/^(?:cover\.(?:jpe?g|png)|poster\.png)$/i.test(folderCover)) {
    const path = join(dirname(file), folderCover)
    const info = await lstat(path).catch(() => null)
    if (info?.isFile() && info.size > 0 && info.size <= 24 * 1024 * 1024) {
      const image = await loadCover(path + ':' + info.mtimeMs + ':' + info.size, size, generation, async () => {
        const data = await readFile(path)
        if (data[0] === 255 && data[1] === 216) return { data, mime: 'image/jpeg' }
        if (data.readUInt32BE(0) === 0x89504e47) return { data, mime: 'image/png' }
        return null
      })
      if (image) return image
    }
    if (folderCover === 'poster.png') return null
  }
  return loadCover(file + ':' + mtime, size, generation, async () => {
    const { selectCover } = await loadMusicMetadata()
    const meta = await parseTags(file, false)
    const picture = selectCover(meta.common.picture)
    if (!picture?.data?.length) return null
    return { mime: picture.format || 'image/jpeg', data: Buffer.from(picture.data) }
  })
}

function remember(id, value, generation) {
  if (!value || generation !== epoch || value.data.length > maxBytes) return value
  if (art.has(id)) return art.get(id)
  art.set(id, value)
  bytes += value.data.length
  while (bytes > maxBytes || art.size > 512) {
    const oldest = art.keys().next().value
    bytes -= art.get(oldest).data.length
    art.delete(oldest)
  }
  return value
}

function cached(id) {
  const value = art.get(id)
  if (value) {
    art.delete(id)
    art.set(id, value)
  }
  return value
}

function share(key, action) {
  if (pending.has(key)) return pending.get(key)
  const run = action().catch(() => null).finally(() => {
    if (pending.get(key) === run) pending.delete(key)
  })
  pending.set(key, run)
  return run
}

async function loadCover(key, size, generation, load) {
  const known = keys.get(key)
  const suffix = size ? ':' + size : ''
  const hit = known && cached(known + suffix)
  if (hit) return hit
  const source = (known && cached(known)) || await share('src:' + key, async () => {
    const original = await load()
    if (!original) return null
    const id = createHash('sha256').update(original.data).digest('hex')
    if (generation === epoch) {
      if (keys.size >= 4096) keys.delete(keys.keys().next().value)
      keys.set(key, id)
    }
    return remember(id, { ...original, id }, generation)
  })
  if (!source || !size) return source
  const id = source.id + suffix
  const thumb = cached(id) || await share(id, async () => {
    const { default: sharp } = await import('sharp')
    const data = await sharp(source.data, { limitInputPixels: 40_000_000 })
      .rotate().resize(size, size, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toBuffer()
    return remember(id, { data, mime: 'image/webp', id }, generation)
  })
  return thumb || source
}

export function clearCoverCache() {
  epoch++
  art.clear()
  keys.clear()
  pending.clear()
  bytes = 0
}

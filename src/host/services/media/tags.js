/**
 * Read and rewrite the editable tag set of one audio file.
 *
 * Reading and writing both go through `music-metadata` (pure JavaScript, no
 * external binaries), using its format independent common tags:
 *   - FLAC → Vorbis comments
 *   - MP3  → ID3v2.3 / ID3v2.4
 *
 * The rewrite always targets a sibling temp file and only replaces the
 * original after a read-back check, so a failed write cannot truncate or
 * corrupt the audio. Cover art and unedited tags are preserved.
 *
 * @module dsh-music-panel/tags
 */

import { copyFile, open, rename, unlink } from 'node:fs/promises'
import { extname } from 'node:path'
import { loadMusicMetadata } from './meta.js'
import { downloadCover } from './cover-fetch.js'

/** Editable fields, in UI order. */
export const TAG_FIELDS = [
  'title',
  'artist',
  'album',
  'year',
  'track',
  'disc',
  'genre',
  'albumArtist',
  'composer',
  'lyricist',
  'comment',
  'lyrics',
]

/** Longest single-value field accepted by the writer. */
export const MAX_FIELD_LENGTH = 20_000
/** Lyrics get their own (larger) cap. */
export const MAX_LYRICS_LENGTH = 500_000

/**
 * @param {string} file
 * @returns {'flac' | 'id3' | null}
 */
export function formatOf(file) {
  const ext = extname(file).toLowerCase()
  if (ext === '.flac') return 'flac'
  if (ext === '.mp3') return 'id3'
  return null
}

function unsupportedError(file) {
  return Object.assign(new Error(`当前格式不支持编辑元数据（仅 FLAC / MP3）：${extname(file) || file}`), {
    code: 'UNSUPPORTED_FORMAT',
  })
}

function joined(value) {
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.filter((item) => typeof item === 'string').join(' / ')
  return ''
}

/** `3` or `3/12`, the way a track or disc number is shown and typed. */
function formatNumberPair(no, of) {
  const first = Number.isInteger(no) && no > 0 ? String(no) : ''
  return Number.isInteger(of) && of > 0 ? `${first}/${of}` : first
}

/**
 * @param {string} text
 * @returns {{ no: number | null, of: number | null } | null | undefined} `null` for an empty value, `undefined` when it is not a number
 */
function parseNumberPair(text) {
  const value = text.trim()
  if (value === '') return null
  const match = /^(\d{1,9})?(?:\s*\/\s*(\d{1,9}))?$/.exec(value)
  if (match === null) return undefined
  return {
    no: match[1] === undefined ? null : Number(match[1]),
    of: match[2] === undefined ? null : Number(match[2]),
  }
}

/**
 * The ID3 comment shown in the editor: the one without a descriptor. The others
 * belong to applications (`iTunNORM`, `iTunSMPB`, …) and are left alone.
 */
function mainComment(comments) {
  const list = Array.isArray(comments) ? comments : []
  return list.find((comment) => !comment?.descriptor)
}

/**
 * The Vorbis `COMMENT` field. `common.comments` also holds `DESCRIPTION`, which
 * is not the comment a listener edits: NetEase keeps its `163 key` there.
 */
function vorbisComment(meta) {
  const tag = (meta.native?.vorbis ?? []).find((entry) => String(entry?.id).toUpperCase() === 'COMMENT')
  return typeof tag?.value === 'string' ? tag.value : ''
}

function isVorbis(meta) {
  return Array.isArray(meta.native?.vorbis)
}

/**
 * The lyrics text exactly as stored. `common.lyrics` holds the parsed view, in
 * which the LRC line stamps are taken out of the text; the editor and the lyric
 * calibration need the original.
 */
function rawLyrics(meta) {
  for (const list of Object.values(meta.native ?? {})) {
    for (const tag of list) {
      const id = String(tag?.id ?? '').toUpperCase()
      if (!['USLT', 'ULT', 'LYRICS', 'UNSYNCEDLYRICS', 'SYNCEDLYRICS'].includes(id)) continue
      const text = typeof tag.value === 'string' ? tag.value : tag.value?.text
      if (typeof text === 'string' && text !== '') return text
    }
  }
  const first = (meta.common.lyrics ?? []).find((entry) => typeof entry?.text === 'string' && entry.text !== '')
  return first === undefined ? '' : first.text
}

function tagsOf(meta) {
  const common = meta.common
  return {
    title: joined(common.title),
    artist: joined(common.artist),
    album: joined(common.album),
    year: joined(common.date) || (Number.isInteger(common.year) ? String(common.year) : ''),
    track: formatNumberPair(common.trackNumber, common.trackTotal),
    disc: formatNumberPair(common.discNumber, common.discTotal),
    genre: joined(common.genres),
    albumArtist: joined(common.albumArtist),
    composer: joined(common.composers),
    lyricist: joined(common.lyricists),
    comment: isVorbis(meta) ? vorbisComment(meta) : joined(mainComment(common.comments)?.text),
    lyrics: rawLyrics(meta),
  }
}

/**
 * The `music-metadata` patch for the fields which differ from the file. Fields
 * left alone are not written, so their multiple values stay as they are.
 */
function patchOf(meta, current, next) {
  const patch = {}
  const changed = (field) => next[field] !== current[field]
  const text = (value) => (value === '' ? null : value)
  if (changed('title')) patch.title = text(next.title)
  if (changed('artist')) {
    patch.artist = text(next.artist)
    // A cleared artist would read back from the list of individual artists.
    if (next.artist === '') patch.artists = null
  }
  if (changed('album')) patch.album = text(next.album)
  if (changed('year')) {
    patch.date = text(next.year)
    if (next.year === '') patch.year = null
  }
  if (changed('track')) {
    const pair = parseNumberPair(next.track)
    patch.trackNumber = pair?.no ?? null
    patch.trackTotal = pair?.of ?? null
  }
  if (changed('disc')) {
    const pair = parseNumberPair(next.disc)
    patch.discNumber = pair?.no ?? null
    patch.discTotal = pair?.of ?? null
  }
  if (changed('genre')) patch.genres = text(next.genre)
  if (changed('albumArtist')) {
    patch.albumArtist = text(next.albumArtist)
    if (next.albumArtist === '') patch.albumArtists = null
  }
  if (changed('composer')) patch.composers = text(next.composer)
  if (changed('lyricist')) patch.lyricists = text(next.lyricist)
  if (changed('comment') && isVorbis(meta)) {
    patch.native = { COMMENT: text(next.comment) }
  } else if (changed('comment')) {
    const comments = Array.isArray(meta.common.comments) ? meta.common.comments : []
    const main = mainComment(comments)
    const others = comments.filter((comment) => comment !== main)
    const edited = next.comment === '' ? [] : [{ language: 'chi', ...main, text: next.comment }]
    patch.comments = edited.length + others.length === 0 ? null : [...edited, ...others]
  }
  if (changed('lyrics')) Object.assign(patch, lyricsPatch(meta, next.lyrics, patch.native))
  return patch
}

/**
 * The patch which makes `text` the lyrics of the file, replacing every lyrics
 * entry it holds. In Vorbis comments the text goes to `LYRICS`; the alias
 * `UNSYNCEDLYRICS` is removed, as the old text would otherwise stay next to it.
 *
 * @param {import('music-metadata').IAudioMetadata} meta
 * @param {string} text
 * @param {Record<string, string | null>} [native] native fields already in the patch
 */
function lyricsPatch(meta, text, native = {}) {
  const lyrics = text === '' ? null : { language: 'chi', text }
  return isVorbis(meta) ? { lyrics, native: { ...native, UNSYNCEDLYRICS: null, SYNCEDLYRICS: null } } : { lyrics }
}

/**
 * The lyrics frames of an ID3v2 tag as stored. `common.lyrics` cannot be written
 * back as it is: its text is the parsed view, without the LRC line stamps.
 */
function storedId3Lyrics(meta) {
  const entries = []
  for (const [type, list] of Object.entries(meta.native ?? {})) {
    if (!type.startsWith('ID3v2')) continue
    for (const tag of list) {
      const value = tag?.value
      if (value === null || typeof value !== 'object') continue
      if (tag.id === 'USLT' || tag.id === 'ULT') {
        entries.push({ language: value.language, descriptor: value.descriptor, text: value.text })
      } else if (tag.id === 'SYLT' || tag.id === 'SLT') {
        entries.push(value)
      }
    }
  }
  return entries
}

/** The pictures of the file with the front cover replaced; other pictures are kept. */
function withCover(pictures, cover, selectCover) {
  const list = Array.isArray(pictures) ? pictures : []
  // Without a front cover, the picture shown as the cover is replaced only when it
  // has no other role: a lone back cover stays.
  const shown = selectCover(list)
  const replaced = (picture) =>
    picture.type === 'Cover (front)' ||
    (picture === shown && (picture.type === undefined || picture.type === 'Other'))
  return [
    { format: cover.mime, type: 'Cover (front)', description: '', data: cover.buffer },
    ...list.filter((picture) => !replaced(picture)),
  ]
}

// Only called on the sibling copy after music-metadata identified *both* tags.
// A full replaceId3 would rebuild even the v2 frames the editor cannot interpret.
async function removeLegacyFooter(temp) {
  const handle = await open(temp, 'r+')
  try {
    const footer = Buffer.alloc(128)
    const offset = (await handle.stat()).size - footer.length
    // Match the parser's APEv2 exception: APETAGEX can put "TAG" exactly here.
    if (offset < 0 || (await handle.read(footer, 0, footer.length, offset)).bytesRead !== footer.length ||
        footer.toString('latin1', 0, 3) !== 'TAG' || footer.toString('latin1', 96, 104) === 'APETAGEX') {
      throw new Error('无法确认 ID3v1 标签位置，已取消写入')
    }
    await handle.truncate(offset)
  } finally {
    await handle.close()
  }
}

// Keep existing v2.3 frames (including application-specific comments) untouched.
// Only v2.2 and standalone v1 require a conversion. Keep the stored LRC stamps.
async function applyPatch(file, format, meta, patch, updateFile) {
  if (format === 'id3') {
    const types = meta.format.tagTypes
    if (types.includes('ID3v2.3')) return updateFile(file, patch, { id3Version: 3 })
    if (types.includes('ID3v2.2') || (types.includes('ID3v1') && !types.includes('ID3v2.4'))) {
      const stored = storedId3Lyrics(meta)
      const kept = { ...meta.common, lyrics: stored.length === 0 ? null : stored }
      return updateFile(file, { ...kept, ...patch }, { replaceId3: true })
    }
  }
  return updateFile(file, patch)
}

/**
 * Coerce an untrusted patch object into the editable field set (strings only).
 *
 * @param {unknown} input
 * @returns {Record<string, string>}
 */
export function normalizeTags(input) {
  const out = {}
  for (const field of TAG_FIELDS) {
    const raw = input !== null && typeof input === 'object' ? input[field] : undefined
    out[field] = typeof raw === 'string' ? raw : ''
  }
  return out
}

/**
 * @param {Record<string, string>} tags
 * @returns {string | null} a human error, or null when acceptable
 */
export function validateTags(tags) {
  for (const field of TAG_FIELDS) {
    const value = tags[field]
    if (typeof value !== 'string') return `字段 ${field} 必须是字符串`
    const limit = field === 'lyrics' ? MAX_LYRICS_LENGTH : MAX_FIELD_LENGTH
    if (value.length > limit) return `字段 ${field} 超长（上限 ${limit} 字符）`
  }
  return null
}

/**
 * @param {string} file absolute path already validated against the roots
 * @returns {Promise<{ format: 'flac' | 'id3', tags: Record<string, string> }>}
 */
export async function readTags(file) {
  const format = formatOf(file)
  if (format === null) throw unsupportedError(file)
  const { parseFile } = await loadMusicMetadata()
  const meta = await parseFile(file, { duration: false, skipCovers: true })
  return { format, tags: tagsOf(meta) }
}

/**
 * Rewrite the editable tags in place (atomic via temp file + read-back check).
 *
 * @param {string} file absolute path already validated against the roots
 * @param {unknown} input
 * @returns {Promise<{ format: 'flac' | 'id3', tags: Record<string, string> }>}
 */
export async function writeTags(file, input, coverUrl) {
  const format = formatOf(file)
  if (format === null) throw unsupportedError(file)
  const next = normalizeTags(input)
  const invalid = validateTags(next)
  if (invalid !== null) throw Object.assign(new Error(invalid), { code: 'INVALID_TAGS' })

  for (const field of ['track', 'disc']) {
    if (parseNumberPair(next[field]) === undefined) {
      throw Object.assign(new Error(`字段 ${field} 必须是数字（如 3 或 3/12）`), { code: 'INVALID_TAGS' })
    }
  }

  const cover = typeof coverUrl === 'string' && coverUrl.trim() !== '' ? await downloadCover(coverUrl.trim()) : null
  return rewrite(file, format, next, cover)
}

/** Calibration always replaces sync frames, even when the unsynced text already matches. */
export async function writeLyricsTag(file, text) {
  const format = formatOf(file)
  if (format === null) throw unsupportedError(file)
  if (typeof text !== 'string' || text.length > MAX_LYRICS_LENGTH) {
    throw Object.assign(new Error('内嵌歌词格式或长度无效'), { code: 'INVALID_TAGS' })
  }
  await rewrite(file, format, null, null, text)
  return format
}

async function rewrite(file, format, edits, cover, text) {
  const { parseFile, selectCover, updateFile } = await loadMusicMetadata()
  const temp = `${file}.mu-tags.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2)}.tmp${extname(file)}`
  try {
    await copyFile(file, temp)
    let meta = await parseFile(temp, { duration: false })
    let current = tagsOf(meta)
    const next = edits ?? { ...current, lyrics: text }
    const types = meta.format.tagTypes
    const migrateFooter = format === 'id3' && edits !== null && types.includes('ID3v1') &&
      (types.includes('ID3v2.3') || types.includes('ID3v2.4')) &&
      ['title', 'artist', 'album', 'year', 'track', 'genre', 'comment'].some(key => current[key] !== next[key])
    if (migrateFooter) {
      // Re-diff the submitted form against v2 alone. Footer-only fields still
      // present in the form become v2 values. Cleared fields stay empty.
      await removeLegacyFooter(temp)
      meta = await parseFile(temp, { duration: false })
      current = tagsOf(meta)
    }
    const patch = edits ? patchOf(meta, current, next) : lyricsPatch(meta, text)
    if (cover !== null) patch.picture = withCover(meta.common.picture, cover, selectCover)
    if (Object.keys(patch).length !== 0) await applyPatch(temp, format, meta, patch, updateFile)
    else if (!migrateFooter) return { format, tags: current }

    // Read back the temp file before touching the original. This catches a
    // writer that silently dropped a field or mangled the codec.
    const check = await parseFile(temp, { duration: false })
    if (migrateFooter && check.format.tagTypes.includes('ID3v1')) throw new Error('旧标签仍存在，已取消写入')
    const written = tagsOf(check)
    for (const field of TAG_FIELDS) {
      const expected =
        field === 'track' || field === 'disc'
          ? formatNumberPair(parseNumberPair(next[field])?.no, parseNumberPair(next[field])?.of)
          : next[field]
      if (written[field] !== expected) {
        throw new Error(`标签写入校验失败（${field}）`)
      }
    }
    if ('lyrics' in patch && Object.values(check.native).flat().some(tag =>
      ['SYLT', 'SLT', 'SYNCEDLYRICS', 'UNSYNCEDLYRICS'].includes(String(tag.id).toUpperCase()))) {
      throw new Error('标签写入校验失败（旧同步歌词仍存在）')
    }
    if (cover !== null) {
      const front = (check.common.picture ?? []).find((picture) => picture.type === 'Cover (front)')
      if (!front || !Buffer.from(front.data).equals(cover.buffer)) throw new Error('封面写入校验失败')
    }

    await rename(temp, file)
    return { format, tags: written }
  } finally {
    await unlink(temp).catch(() => {})
  }
}

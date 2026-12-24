import { randomUUID } from 'node:crypto'
import { join } from 'node:path'
import { readJsonWithBackup, writeJsonAtomic } from './json-store.js'
import { playlistReferences } from './playlists.js'
import { normalizeCommentText, normalizeTagName, normalizeCommentAt, tagKeyOf, isKeepableComment } from '../vendor/local-library-folia/scan.bundle.mjs'

// No resident note cache. Reads, mutations and clear operations are serialized by data.js.
export async function readNotes(dir) {
  const saved = await readJsonWithBackup(join(dir, 'song-notes.json'))
  return Array.isArray(saved?.rows) ? saved : { revision: '', rows: [] }
}

function text(raw) { return typeof raw === 'string' ? raw.slice(0, 500) : '' }

function noteTrack(track) {
  const path = track?.path
  if (typeof path !== 'string' || !path || path.length > 4096 || /[\x00-\x1f]/.test(path)) throw Error('Invalid track')
  const row = { path, title: text(track.title), artist: text(track.artist), album: text(track.album),
    durationSec: Number.isFinite(track.durationSec) ? track.durationSec : 0, size: Number.isFinite(track.size) ? track.size : 0 }
  if (path.startsWith('online:')) {
    const ref = playlistReferences([{ provider: track.onlineProvider, id: String(track.onlineId) }], [path])[path]
    if (!ref) throw Error('Invalid source')
    Object.assign(row, { onlineProvider: ref.provider, onlineId: ref.id })
  }
  return row
}

export async function changeNotes(dir, body) {
  const before = await readNotes(dir)
  if (before.revision !== body?.revision) return null
  if (!['save', 'import', 'delete'].includes(body.op) || !Array.isArray(body.rows) || !body.rows.length ||
      body.rows.length > (body.op === 'import' ? 20000 : 1)) throw Error('Invalid notes')
  const rows = new Map(before.rows.map(row => [row.track.path, row]))
  for (const input of body.rows) {
    const track = noteTrack(input.track)
    const old = rows.get(track.path)
    const merge = body.op === 'import'
    const tags = new Map((merge ? old?.tags || [] : []).map(tag => [tagKeyOf(tag), tag]))
    for (const raw of input.tags || []) {
      const tag = normalizeTagName(text(raw))
      if (tag && !tags.has(tagKeyOf(tag))) tags.set(tagKeyOf(tag), tag)
    }
    const comments = (old?.comments || []).filter(c => body.op !== 'delete' || c.id !== input.id)
    const seen = new Set(comments.map(c => JSON.stringify([c.text, c.at])))
    if (body.op !== 'delete') for (const comment of input.comments || []) {
      const value = normalizeCommentText(typeof comment.text === 'string' ? comment.text : '')
      const at = normalizeCommentAt(comment.at)
      if (!isKeepableComment(value, at)) continue
      const signature = JSON.stringify([value, at])
      if (seen.has(signature)) continue
      seen.add(signature)
      comments.push({ id: randomUUID(), text: value, at,
        createdAt: merge && Number.isFinite(comment.createdAt) ? comment.createdAt : Date.now() })
    }
    if (tags.size > 32 || comments.length > 1000) throw Error('Note limit exceeded')
    if (comments.length || tags.size) rows.set(track.path, { track, tags: [...tags.values()], comments, updatedAt: Date.now() })
    else rows.delete(track.path)
  }
  const next = { revision: randomUUID(), rows: [...rows.values()] }
  if (Buffer.byteLength(JSON.stringify(next)) > 32 * 1024 * 1024) throw Error('Note limit exceeded')
  await writeJsonAtomic(join(dir, 'song-notes.json'), next, { compact: true })
  return next
}

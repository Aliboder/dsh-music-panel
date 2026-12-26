/**
 * User playlists for dsh-music-panel.
 *
 * One JSON file under `<DSH_HOME>/music/playlists.json`. Tracks are stored by
 * path or portable reference. Missing items remain available for manual repair.
 *
 * @module dsh-music-panel/playlists
 */

import { randomUUID } from 'node:crypto'
import { readJsonWithBackup, writeJsonAtomic } from './json-store.js'
import { join } from 'node:path'

import { removeFoliaPlaylistEntries, reorderFoliaPlaylistEntries } from '../vendor/local-library-folia/scan.bundle.mjs'

const MAX_PLAYLISTS = 200
const MAX_TRACKS = 5000
const MAX_NAME = 80
const DEFAULT_NAME = '新建播放列表'

// A portable reference has no session, stream URL, artwork URL or provider payload.
export function playlistReferences(entries, paths) {
  const result = {}
  if (!Array.isArray(entries) || !entries.length) return result
  const allowed = new Set(paths)
  const text = value => typeof value === 'string' ? value.slice(0, 500) : ''
  for (const row of entries.slice(0, MAX_TRACKS * 2)) {
    const provider = text(row?.provider)
    const id = typeof row?.id === 'string' ? row.id : ''
    const key = 'online:' + provider + ':' + id
    if (!allowed.has(key) || !/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}$/.test(provider) ||
        provider === 'local' || !id || id.length > 512 || /[\x00-\x1f]|:\/\/|[?#]/.test(id)) continue
    const scoped = (provider === 'navidrome' || provider === 'fnmusic') && /^[a-f0-9]{64}$/.test(row.libraryScope)
    result[key] = { provider, id, ...(row.unavailable === true ? { unavailable: true, unavailableReason: row.unavailableReason === 'taken-down' ? 'taken-down' : 'unavailable' } : {}), ...(scoped ? { libraryScope: row.libraryScope } : {}), title: text(row.title), artist: text(row.artist), album: text(row.album),
      durationSec: Number.isFinite(row.durationSec) ? Math.max(0, row.durationSec) : 0 }
  }
  return result
}

function playlistTracks(paths, entries) {
  const trackPaths = normalizeTrackPaths(paths)
  if (!Array.isArray(entries) || !entries.length) return { trackPaths }
  const onlineEntries = Object.values(playlistReferences(entries, trackPaths))
  return onlineEntries.length ? { trackPaths, onlineEntries } : { trackPaths }
}

// 只保存源歌单标识、账号摘要和上次导入的条目。手工追加的曲目不归远端管理。
function sourceOf(origin, paths) {
  if (!origin || typeof origin !== 'object') return {}
  const { provider, id, scope } = origin
  if (typeof provider !== 'string' || typeof id !== 'string' ||
      !playlistReferences([{ provider, id }], ['online:' + provider + ':' + id])['online:' + provider + ':' + id] ||
      typeof scope !== 'string' || (scope !== 'guest' && scope !== 'unconfirmed' && !/^[a-f0-9]{64}$/.test(scope))) return {}
  const local = new Set(paths)
  const imported = normalizeTrackPaths(origin.imported).filter(path => local.has(path))
  const links = []
  const prefix = (provider === 'navidrome' ? 'navidrome' : 'online:' + provider) + ':'
  for (const row of Array.isArray(origin.links) ? origin.links.slice(0, MAX_TRACKS) : []) {
    if (local.has(row?.path) && typeof row.key === 'string' && row.key.startsWith(prefix) &&
        row.key.length <= prefix.length + 512 && !/[\x00-\x1f?#]|:\/\//.test(row.key)) links.push({ path: row.path, key: row.key })
  }
  return { origin: { provider, id, scope, imported, links,
    ...(typeof origin.name === 'string' ? { name: origin.name.slice(0, 200) } : {}),
    ...(origin.collectionType === 'album' ? { collectionType: 'album' } : {}),
    ...(typeof origin.playVia === 'string' && /^[a-z0-9._-]{1,128}$/i.test(origin.playVia) ? { playVia: origin.playVia } : {}),
    ...(Number.isSafeInteger(origin.savedAt) ? { savedAt: origin.savedAt } : {}),
    ...(Number.isSafeInteger(origin.refreshedAt) ? { refreshedAt: origin.refreshedAt } : {}),
  } }
}

function cleanName(value) {
  const name = typeof value === 'string' ? value.trim() : ''
  return name.slice(0, MAX_NAME)
}

function normalizeTrackPaths(value) {
  if (!Array.isArray(value)) return []
  const seen = new Set()
  const out = []
  for (const item of value) {
    if (typeof item !== 'string' || item === '' || seen.has(item)) continue
    seen.add(item)
    out.push(item)
    if (out.length >= MAX_TRACKS) break
  }
  return out
}

/**
 * @param {{ dir: string }} options `dir` is `<DSH_HOME>/music`
 */
export function createPlaylists({ dir }) {
  const file = join(dir, 'playlists.json')
  let cache = null

  async function load() {
    if (cache !== null) return cache
    const parsed = await readJsonWithBackup(file)
    const rows = parsed !== null && Array.isArray(parsed.playlists) ? parsed.playlists : []
    cache = rows
      .filter((row) => row !== null && typeof row === 'object')
      .map((row) => ({
        id: typeof row.id === 'string' && row.id !== '' ? row.id : randomUUID(),
        name: cleanName(row.name) || DEFAULT_NAME,
        ...playlistTracks(row.trackPaths, row.onlineEntries),
        ...sourceOf(row.origin, normalizeTrackPaths(row.trackPaths)),
        createdAt: Number.isFinite(row.createdAt) ? row.createdAt : Date.now(),
        updatedAt: Number.isFinite(row.updatedAt) ? row.updatedAt : Date.now(),
      }))
      .slice(0, MAX_PLAYLISTS)
    return cache
  }

  // Serialise whole-file writes. Readers never see a failed or half-written update.
  let tail = Promise.resolve()
  const serial = operation => (...args) => {
    const result = tail.then(() => operation(...args))
    tail = result.catch(() => {})
    return result
  }
  async function save(rows) {
    await writeJsonAtomic(file, { playlists: rows })
    cache = rows
  }

  const api = {
    async list() {
      const rows = await load()
      return structuredClone(rows)
    },

    async create(name, initialPaths = [], onlineEntries = [], origin) {
      const rows = await load()
      if (rows.length >= MAX_PLAYLISTS) return null
      const now = Date.now()
      const playlist = {
        id: randomUUID(),
        name: cleanName(name) || DEFAULT_NAME,
        ...playlistTracks(initialPaths, onlineEntries),
        ...sourceOf(origin, normalizeTrackPaths(initialPaths)),
        createdAt: now,
        updatedAt: now,
      }
      await save([playlist, ...rows])
      return structuredClone(playlist)
    },

    /**
     * @param {string} id
     * @param {object} patch
     */
    async update(id, patch) {
      const rows = await load()
      const index = rows.findIndex(row => row.id === id)
      if (index < 0) return null
      const playlist = { ...rows[index] }
      if (patch.expectedUpdatedAt !== undefined && patch.expectedUpdatedAt !== playlist.updatedAt) return false
      if (typeof patch.name === 'string') playlist.name = cleanName(patch.name) || playlist.name
      const entries = playlist.trackPaths.map(key => ({ key }))
      if (Array.isArray(patch.orderedPaths)) {
        const order = reorderFoliaPlaylistEntries(entries, patch.orderedPaths, patch.expectedPaths || [])
        if (!order) return false
        playlist.trackPaths = order.map(row => row.key)
      } else if (Array.isArray(patch.replacePaths)) {
        if (patch.expectedUpdatedAt === undefined || !patch.replacePaths.length) return false
        playlist.trackPaths = normalizeTrackPaths(patch.replacePaths)
      } else {
        if (Array.isArray(patch.remove)) {
          playlist.trackPaths = removeFoliaPlaylistEntries(entries, patch.remove).map(row => row.key)
        }
        if (Array.isArray(patch.add)) {
          const combined = [...new Set(playlist.trackPaths.concat(patch.add))]
          if (combined.length > MAX_TRACKS) return false
          playlist.trackPaths = normalizeTrackPaths(combined)
        }
      }
      const refs = [...(playlist.onlineEntries || []), ...(Array.isArray(patch.onlineEntries) ? patch.onlineEntries : [])]
      const nextRefs = playlistReferences(refs, playlist.trackPaths)
      if (playlist.trackPaths.some(key => key.startsWith('online:') && !nextRefs[key] && !rows[index].trackPaths.includes(key))) return false
      if (Object.keys(nextRefs).length) playlist.onlineEntries = Object.values(nextRefs)
      else delete playlist.onlineEntries
      if (playlist.origin) {
        const imported = Array.isArray(patch.imported) && Array.isArray(patch.replacePaths) ? patch.imported : playlist.origin.imported
        const links = Array.isArray(patch.links) && Array.isArray(patch.replacePaths) ? patch.links : playlist.origin.links
        const source = { ...playlist.origin, imported, links }
        if (patch.relink && patch.replacePaths) {
          const { from, to } = patch.relink
          const before = rows[index].trackPaths
          if (!before.includes(from) || before.includes(to) || typeof to !== 'string' ||
              from.startsWith('online:') || to.startsWith('online:') || playlist.trackPaths.length !== before.length ||
              before.some((key, i) => playlist.trackPaths[i] !== (key === from ? to : key))) return false
          source.imported = source.imported.map(path => path === from ? to : path)
          source.links = source.links.map(row => row.path === from ? { path: to, key: row.key } : row)
        }
        if (patch.refreshScope && patch.replacePaths) {
          if (source.scope !== 'unconfirmed' && source.scope !== patch.refreshScope) return false
          source.scope = patch.refreshScope
          source.playVia = patch.playVia
          source.refreshedAt = Date.now()
        }
        const updated = sourceOf(source, playlist.trackPaths)
        if (!updated.origin) return false
        Object.assign(playlist, updated)
      }
      playlist.updatedAt = Math.max(Date.now(), playlist.updatedAt + 1)
      const next = rows.slice()
      next[index] = playlist
      // Folia reorderFoliaPlaylists 的 id 排列。复用条目重排校验，避免覆盖其他窗口刚改过的顺序。
      if (patch.orderedPlaylistIds !== undefined) {
        if (patch.move !== undefined || !Array.isArray(patch.orderedPlaylistIds) || !Array.isArray(patch.expectedPlaylistIds)) return false
        const ordered = reorderFoliaPlaylistEntries(
          next.map(row => ({ key: row.id, row })), patch.orderedPlaylistIds, patch.expectedPlaylistIds,
        )
        if (!ordered) return false
        next.splice(0, next.length, ...ordered.map(entry => entry.row))
      } else if (patch.move === -1 || patch.move === 1) {
        const dest = index + patch.move
        if (dest < 0 || dest >= rows.length) return false
        next.splice(index, 1)
        next.splice(dest, 0, playlist)
      }
      await save(next)
      return structuredClone(playlist)
    },

    async remove(id) {
      const rows = await load()
      if (!rows.some(row => row.id === id)) return false
      await save(rows.filter(row => row.id !== id))
      return true
    },

    /** Forget the memoized file; the next call re-reads it. */
    invalidate() {
      cache = null
    },
  }
  for (const name of ['list','create','update','remove']) api[name] = serial(api[name])
  return api
}

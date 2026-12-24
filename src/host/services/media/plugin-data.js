/**
 * Inspect and clear the plugin's own data directory (`<DSH_HOME>/music`).
 *
 * Entries overlapping configured music roots are protected. The plugin trash
 * holds originals, so even a full reset requires separate approval for those.
 *
 * @module dsh-music-panel/plugin-data
 */

import { emptyTrash } from './trash.js'
import { readdir, rm, stat } from 'node:fs/promises'
import { isAbsolute, join, relative, sep } from 'node:path'

const CATEGORIES = [
  // 洛雪脚本、脚本清单及选择只随全部数据清空，不能作为普通缓存误删。
  { id: 'settings', label: 'settings', names: ['settings.json', 'settings.json.bak', 'library-labels.json', 'library-labels.json.bak', 'lxmusic'] },
  // Every store writes a `.bak` copy next to the live file (json-store.js); clearing the
  // category has to remove it too or the next read resurrects the data (readJsonWithBackup).
  { id: 'favorites', label: 'favorites', names: ['favorites.json', 'favorites.json.bak'] },
  { id: 'notes', label: 'notes', names: ['song-notes.json', 'song-notes.json.bak'] },
  { id: 'playlists', label: 'playlists', names: ['playlists.json', 'playlists.json.bak'] },
  // 可重建索引包括 SQLite 的事务文件和异常恢复时隔离的损坏库。
  { id: 'library', label: 'library', names: ['library.db', 'library.db-wal', 'library.db-shm', 'library.db-journal', 'library.db.invalid'] },
  // 统计数据库、SQLite 附属文件及迁移前的 JSON 备份一起管理。
  { id: 'stats', label: 'stats', names: ['stats.db', 'stats.db-journal', 'stats.db-wal', 'stats.db-shm', 'stats.json', 'stats.json.bak'] },
  { id: 'lyrics', label: 'lyrics', names: ['lyric-states.json', 'lyric-states.json.bak', 'lyrics'] },
  { id: 'playback', label: 'playback', names: ['playback.json', 'playback.json.bak', 'playback-progress.json', 'playback-progress.json.bak'] },
  // Sign-ins. Besides the flat `sessions.json` (Navidrome and, before the Folia ports,
  // every Chinese platform), each ported source now keeps its own encrypted store: an
  // account session (`<id>-legacy-store.json`), the key that seals it (`<id>-seal.key`), the
  // source's own page store (device hint) and, for QQ, the embedded backend's device folder.
  { id: 'accounts', label: 'accounts', names: [
    'sessions.json', 'accounts.json', 'providers.json',
    'kugou-legacy-store.json', 'kugou-seal.key', 'kugou-page-store.json',
    'netease-legacy-store.json', 'netease-seal.key', 'netease-page-store.json',
    'qq-legacy-store.json', 'qq-seal.key', 'qq-page-store.json', 'qq-auth-state',
    'bodian-legacy-store.json', 'bodian-seal.key', 'bodian-page-store.json',
    'fnmusic-legacy-store.json', 'fnmusic-seal.key', 'fnmusic-page-store.json',
    'qishui-legacy-store.json', 'qishui-seal.key', 'qishui-page-store.json',
  ] },
  // The new-version check cache is regenerable state: clearing the cache clears it too.
  { id: 'cache', label: 'cache', names: ['cache', 'update-check.json', 'update-check.json.bak', 'online-songs.json'] },
  { id: 'trash', label: 'trash', names: ['trash'] },
  // 诊断日志（`logs/music/<日期>.jsonl`，写盘器自己清 7 天）：可以单独清，也随「清空全部」一起走。
  { id: 'logs', label: 'logs', names: ['logs'] },
]

function categoryOf(name) {
  if (process.platform === 'win32' && name.toLowerCase() === 'trash') return 'trash'
  for (const category of CATEGORIES) {
    if (category.names.includes(name)) return category.id
  }
  return 'other'
}

async function fileSize(path) {
  try {
    const info = await stat(path)
    return info.isFile() ? info.size : 0
  } catch {
    return 0
  }
}

async function walk(dir, base, rows) {
  let entries
  try {
    entries = await readdir(dir, { withFileTypes: true })
  } catch {
    return
  }
  for (const entry of entries) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      await walk(full, base, rows)
    } else if (entry.isFile()) {
      const size = await fileSize(full)
      rows.push({ path: relative(base, full), size })
    }
  }
}

/**
 * @param {string} dir
 * @returns {Promise<{dir:string, files:number, bytes:number, categories:Array<{id:string, files:number, bytes:number}>}>}
 */
export async function inspectData(dir) {
  const rows = []
  await walk(dir, dir, rows)
  const buckets = new Map()
  for (const row of rows) {
    const top = row.path.split(sep)[0]
    const id = categoryOf(top)
    const bucket = buckets.get(id) ?? { id, files: 0, bytes: 0 }
    bucket.files += 1
    bucket.bytes += row.size
    buckets.set(id, bucket)
  }
  const order = [...CATEGORIES.map((category) => category.id), 'other']
  const categories = order
    .map((id) => buckets.get(id))
    .filter((bucket) => bucket !== undefined)
    .map((bucket) => ({ id: bucket.id, files: bucket.files, bytes: bucket.bytes }))
  return {
    dir,
    files: rows.length,
    bytes: rows.reduce((total, row) => total + row.size, 0),
    categories,
  }
}

/** Categories a single row may clear; settings and accounts are only cleared wholesale. */
export const CLEARABLE_CATEGORIES = ['favorites', 'playlists', 'notes', 'stats', 'library', 'lyrics', 'playback', 'cache', 'trash', 'logs', 'other']

/**
 * Remove one category's entries from the plugin data directory. Settings and sign-ins are
 * deliberately not addressable here: logging the listener out is the clear-all path's job.
 *
 * @param {string} dir
 * @param {string} category
 * @param {string[]} [roots]
 * @param {string} [confirmTrash] Revision of the trash contents approved for deletion.
 */
export async function clearDataCategory(dir, category, roots = [], confirmTrash) {
  if (!CLEARABLE_CATEGORIES.includes(category)) return { removed: [], bytes: 0, protected: [] }
  return clearEntries(dir, roots, category, confirmTrash)
}

async function clearEntries(dir, roots, category, confirmTrash) {
  let entries
  try {
    entries = await readdir(dir, { withFileTypes: true })
  } catch {
    return { removed: [], bytes: 0, protected: [] }
  }
  const removed = []
  const protectedEntries = []
  let bytes = 0
  // Resolve any missing trash approval before a single setting is deleted.
  entries.sort((a, b) => Number(categoryOf(b.name) === 'trash') - Number(categoryOf(a.name) === 'trash'))
  for (const entry of entries) {
    if (category && categoryOf(entry.name) !== category) continue
    const full = join(dir, entry.name)
    if (isProtected(full, roots)) {
      protectedEntries.push(entry.name)
      continue
    }
    let size = 0
    if (entry.isDirectory()) {
      const rows = []
      await walk(full, dir, rows)
      size = rows.reduce((total, row) => total + row.size, 0)
    } else if (entry.isFile()) {
      size = await fileSize(full)
    }
    if (categoryOf(entry.name) === 'trash') {
      await emptyTrash(full, confirmTrash)
      removed.push(entry.name)
      bytes += size
      continue
    }
    try {
      await rm(full, { recursive: true, force: true })
      removed.push(entry.name)
      bytes += size
    } catch {
      /* A locked file must not stop the rest of the category. */
    }
  }
  return { removed, bytes, protected: protectedEntries }
}

function isProtected(entry, roots) {
  function contains(parent, child) {
    const path = relative(parent, child)
    return path !== '..' && !path.startsWith('..' + sep) && !isAbsolute(path)
  }
  return roots.some((root) => {
    if (typeof root !== 'string' || root === '') return false
    return contains(entry, root) || contains(root, entry)
  })
}

/**
 * Remove every plugin data entry under `dir`, except paths that overlap a
 * configured music root. Returns the removed entry names and bytes.
 *
 * @param {string} dir
 * @param {string[]} roots
 * @param {string} [confirmTrash] Revision of the trash contents approved for deletion.
 */
export async function clearData(dir, roots = [], confirmTrash) {
  return clearEntries(dir, roots, null, confirmTrash)
}

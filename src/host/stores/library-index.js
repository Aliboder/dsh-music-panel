/**
 * 本地媒体库的可重建索引。快照与曲目变更一起提交，绝不把收藏、统计或原件放进索引。
 * SQLite 只在读写这一小段同步代码里打开，遍历目录、读标签和插件清理都不持有数据库锁。
 */
import { existsSync, mkdirSync, renameSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, relative, isAbsolute, sep } from 'node:path'

const require = createRequire(import.meta.url)
const SCHEMA = `
  CREATE TABLE IF NOT EXISTS roots (
    root TEXT PRIMARY KEY, config TEXT NOT NULL, snapshot TEXT NOT NULL
  ) WITHOUT ROWID;
  CREATE TABLE IF NOT EXISTS entity_members (
    path TEXT PRIMARY KEY, root TEXT NOT NULL REFERENCES roots(root) ON DELETE CASCADE,
    assignment TEXT NOT NULL
  ) WITHOUT ROWID;
  CREATE TABLE IF NOT EXISTS tracks (
    root TEXT NOT NULL REFERENCES roots(root) ON DELETE CASCADE,
    path TEXT NOT NULL, metadata TEXT NOT NULL, version INTEGER NOT NULL,
    PRIMARY KEY(root,path)
  ) WITHOUT ROWID;
`

export function createLibraryIndex(dir) {
  const file = join(dir, 'library.db')
  let failure = ''
  let damaged = false

  function access(write, task) {
    if (!write && !existsSync(file)) return
    let db
    try {
      // 延迟到首次实际打开曲库，旧 Node 宿主仍能用内存扫描。
      const { DatabaseSync } = require('node:sqlite')
      if (write) {
        mkdirSync(dir, { recursive: true })
        if (damaged && existsSync(file)) {
          renameSync(file, file + '.invalid')
          damaged = false
        }
      }
      db = new DatabaseSync(file, { readOnly: !write })
      if (write) {
        db.exec('PRAGMA foreign_keys=ON; BEGIN IMMEDIATE;')
        db.exec(SCHEMA)
      }
      const value = task(db)
      if (write) db.exec('COMMIT')
      failure = ''
      return value
    } catch (error) {
      // 只隔离 SQLite 明确认定损坏的索引。锁冲突、目录不可写等情况不碰旧文件。
      if (error.errcode === 11 || error.errcode === 26) damaged = true
      failure = error.code || 'INDEX_UNAVAILABLE'
      return undefined
    } finally {
      db?.close()
    }
  }

  function load(roots) {
    return access(false, db => {
      const result = new Map()
      const records = db.prepare('SELECT config,snapshot FROM roots WHERE root=?')
      const songs = db.prepare('SELECT path,metadata,version FROM tracks WHERE root=?')
      for (const root of roots) {
        const row = records.get(root)
        if (!row) continue
        const snapshot = JSON.parse(row.snapshot)
        if (!snapshot?.tree?.files || !snapshot.tree.children) continue
        const tracks = songs.all(root).map(song => {
          const track = JSON.parse(song.metadata)
          const rel = relative(root, song.path)
          if (track.path !== song.path || !rel || isAbsolute(rel) || rel === '..' || rel.startsWith('..' + sep)) {
            throw Error('Invalid media index path')
          }
          return { track, version: song.version }
        })
        tracks.sort((a, b) => a.track.path.localeCompare(b.track.path, 'zh'))
        result.set(root, { config: row.config, snapshot, tracks })
      }
      return result
    }) ?? new Map()
  }

  function commit(root, state, changed, removed, replace) {
    return access(true, db => {
      db.prepare(`INSERT INTO roots VALUES (?,?,?)
        ON CONFLICT(root) DO UPDATE SET config=excluded.config, snapshot=excluded.snapshot`)
        .run(root, state.config, JSON.stringify(state.snapshot))
      if (replace) db.prepare('DELETE FROM tracks WHERE root=?').run(root)
      const drop = db.prepare('DELETE FROM tracks WHERE root=? AND path=?')
      for (const path of removed) drop.run(root, path)
      const put = db.prepare('INSERT OR REPLACE INTO tracks VALUES (?,?,?,?)')
      for (const { track, version } of changed) put.run(root, track.path, JSON.stringify(track), version)
      return true
    }) === true
  }

  // 仅移除用户已从设置中取消的目录。隐藏、掉线的目录仍保留索引。
  function retain(roots) {
    if (!existsSync(file) || damaged) return
    const stale = access(false, db => db.prepare('SELECT root FROM roots').all().some(row => !roots.includes(row.root)))
    if (!stale) return
    access(true, db => {
      const remove = db.prepare('DELETE FROM roots WHERE root=?')
      for (const { root } of db.prepare('SELECT root FROM roots').all()) {
        if (!roots.includes(root)) remove.run(root)
      }
    })
  }

  function readMembers() {
    return access(false, db => {
      if (!db.prepare("SELECT 1 FROM sqlite_master WHERE name='entity_members'").get()) return new Map()
      const rows = db.prepare('SELECT path,assignment FROM entity_members').all()
      return new Map(rows.map(row => [row.path, JSON.parse(row.assignment)]))
    }) ?? new Map()
  }

  function saveMembers(changes, removed) {
    if (!changes.length && !removed.length) return
    access(true, db => {
      const drop = db.prepare('DELETE FROM entity_members WHERE path=?')
      for (const path of removed) drop.run(path)
      const save = db.prepare('INSERT OR REPLACE INTO entity_members VALUES(?,?,?)')
      for (const [path, row] of changes) save.run(path, row.root, JSON.stringify(row))
    })
  }

  function bytes() {
    try { return statSync(file).size } catch { return 0 }
  }

  return { load, commit, retain, readMembers, saveMembers, bytes, error: () => failure }
}

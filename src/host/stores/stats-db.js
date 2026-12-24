/** 统计不是可重建的索引。首次写入在同一事务迁移所有旧记录，保留原 JSON 及其备份。 */
import { createRequire } from 'node:module'
import { existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const require = createRequire(import.meta.url)

export function statsDatabase(dir, sessionLimit, dayKey) {
  let DatabaseSync
  try { ({ DatabaseSync } = require('node:sqlite')) } catch { /* 旧宿主继续使用 JSON */ }
  const path = join(dir, 'stats.db')
  if (!DatabaseSync) {
    if (existsSync(path)) throw new Error('此宿主无法读取 SQLite 收听记录')
    return null
  }

  function read(libraryOnly = false) {
    if (!existsSync(path)) return null
    const db = new DatabaseSync(path)
    try {
      db.exec('BEGIN')
      const version = db.prepare('PRAGMA user_version').get().user_version
      if (version === 0) return null
      if (version !== 1) throw new Error('不支持的收听记录版本')
      // 首屏只显示入库时间和播放次数，避免反序列化所有每日细目、会话和时段。
      if (libraryOnly) {
        const rows = db.prepare("SELECT k,json_extract(v, '$.addedAt') addedAt,json_extract(v, '$.plays') plays FROM songs")
        const summary = Object.create(null)
        for (const { k, addedAt, plays } of rows.iterate()) summary[k] = { addedAt, plays }
        return summary
      }
      const entries = table => {
        const values = Object.create(null)
        for (const { k, v } of db.prepare('SELECT k,v FROM ' + table).iterate()) values[k] = JSON.parse(v)
        return values
      }
      const hourly = entries('hours')
      const hourTotals = hourly.total
      delete hourly.total
      const history = db.prepare('SELECT v FROM sessions ORDER BY rowid').all().map(row => JSON.parse(row.v))
      return { tracks: entries('songs'), hourly, hourTotals, history }
    } finally { db.close() }
  }

  function write(data, paths, session, days, cutoff) {
    mkdirSync(dir, { recursive: true })
    const db = new DatabaseSync(path)
    try {
      db.exec('BEGIN IMMEDIATE')
      const version = db.prepare('PRAGMA user_version').get().user_version
      if (version > 1) throw new Error('不支持的收听记录版本')
      const first = version === 0
      if (first) db.exec(`
        CREATE TABLE songs (k TEXT PRIMARY KEY, v TEXT NOT NULL) WITHOUT ROWID;
        CREATE TABLE hours (k TEXT PRIMARY KEY, v TEXT NOT NULL) WITHOUT ROWID;
        CREATE TABLE sessions (id TEXT UNIQUE, day TEXT NOT NULL, v TEXT NOT NULL);
        CREATE INDEX session_day ON sessions(day);
        PRAGMA user_version=1;
      `)
      const upsert = db.prepare('INSERT OR REPLACE INTO songs VALUES (?,?)')
      for (const key of first ? Object.keys(data.tracks) : paths) upsert.run(key, JSON.stringify(data.tracks[key]))
      if (first || session) {
        const hours = db.prepare('INSERT OR REPLACE INTO hours VALUES (?,?)')
        for (const day of first ? Object.keys(data.hourly) : days) hours.run(day, JSON.stringify(data.hourly[day]))
        hours.run('total', JSON.stringify(data.hourTotals))
        const add = db.prepare('INSERT INTO sessions VALUES (?,?,?) ON CONFLICT(id) DO UPDATE SET day=excluded.day,v=excluded.v')
        for (const row of first ? data.history : [session]) {
          add.run(row.id, dayKey(row.endedAt), JSON.stringify(row))
        }
        db.prepare('DELETE FROM hours WHERE k < ?').run(cutoff)
        db.prepare('DELETE FROM sessions WHERE day < ?').run(cutoff)
        db.prepare('DELETE FROM sessions WHERE rowid <= (SELECT rowid FROM sessions ORDER BY rowid DESC LIMIT 1 OFFSET ?)').run(sessionLimit)
      }
      if (first && db.prepare('SELECT count(*) AS n FROM songs').get().n !== Object.keys(data.tracks).length) {
        throw new Error('收听记录迁移数量异常')
      }
      db.exec('COMMIT')
    } finally { db.close() } // 未提交事务由 SQLite 回滚，清空时没有常驻句柄。
  }
  return { read, write }
}

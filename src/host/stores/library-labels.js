import { isArtworkId } from '../services/media/library-artwork.js'
/** 用户在库内调整的显示信息不属于可重建索引。保留一批逆操作，重启也能撤销。 */
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import { readJsonWithBackup, writeJsonAtomic } from './json-store.js'

const fields = ['title', 'artist', 'album', 'albumGroup', 'aliases']
const empty = { version: '', values: {}, undo: [] }
export function createLibraryLabels(dir) {
  const file = dir && join(dir, 'library-labels.json')
  let pending = Promise.resolve()

  async function read() {
    const data = file && await readJsonWithBackup(file)
    return data && typeof data.version === 'string' && data.values && Array.isArray(data.undo) ? data : empty
  }

  function update(input, getTracks) {
    const task = pending.then(async () => {
      if (!file) throw Error('当前曲库不支持保存整理记录')
      const data = await read()
      if (input?.version !== data.version) throw Error('整理记录已更新，请重新预览')
      if (input.collection) {
        const { key, id } = input.collection
        if (typeof key !== 'string' || key.length > 4096 || !/^(album|playlist|folder):.+$/.test(key) ||
            (id !== null && !isArtworkId(id))) throw Error('集合封面无效')
        const covers = { ...data.covers }
        if (id) covers[key] = id
        else delete covers[key]
        await writeJsonAtomic(file, { ...data, version: randomUUID(), covers }, { compact: true })
        return 1
      }
      const values = { ...data.values }
      const undo = []
      if (input.undo === true) {
        if (!data.undo.length) throw Error('没有可撤销的整理记录')
        for (const { path, previous } of data.undo) {
          if (previous) values[path] = previous
          else delete values[path]
        }
      } else {
        if (!Array.isArray(input.changes) || !input.changes.length) throw Error('请先选择要整理的歌曲')
        const tracks = await getTracks()
        const seen = new Set()
        for (const row of input.changes) {
          const track = tracks.get(row?.path)
          if (!track || seen.has(track.path) || row.mtime !== track.mtime) throw Error('歌曲已变更，请重新预览')
          seen.add(track.path)
          const previous = values[track.path] || null
          const next = { ...previous }
          if (row.reset === true) {
            if (!previous) continue
            delete values[track.path]
          } else {
            if (isArtworkId(row.artworkId) && (row.replaceCover || (!previous?.artworkId && !track.hasCover))) {
              next.artworkId = row.artworkId
            }
            for (const key of fields) {
              if (!Object.hasOwn(row, key)) continue
              const value = typeof row[key] === 'string' ? row[key].trim() : ''
              if (!value || value.length > 512 || /[\x00-\x1f]/.test(value)) throw Error('歌曲信息格式无效')
              if (value === track[key]) delete next[key]
              else next[key] = value
            }
            if (JSON.stringify(previous || {}) === JSON.stringify(next)) continue
            if (Object.keys(next).length) values[track.path] = next
            else delete values[track.path]
          }
          undo.push({ path: track.path, previous })
        }
      }
      if (!undo.length && input.undo !== true) return 0
      await writeJsonAtomic(file, { version: randomUUID(), values, undo, covers: data.covers }, { compact: true })
      return input.undo === true ? data.undo.length : undo.length
    })
    pending = task.catch(() => {})
    return task
  }
  return { read, update, idle: () => pending }
}

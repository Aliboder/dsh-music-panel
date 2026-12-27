import { isArtworkId } from '../services/media/library-artwork.js'
/** 用户在库内调整的显示信息不属于可重建索引。保留一批逆操作，重启也能撤销。 */
import { stat } from 'node:fs/promises'
import { buildFileSignature, canFillFromOnlineMetadata, mapWithConcurrency } from '../vendor/local-library-folia/scan.bundle.mjs'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import { readJsonWithBackup, writeJsonAtomic } from './json-store.js'

const fields = ['title', 'artist', 'album', 'albumGroup', 'aliases']
const empty = { version: '', values: {}, undo: [] }
function signature(track) {
  return buildFileSignature(track.path, track.size, track.mtime)
}

// 未记录来源的旧字段按手动编辑保留。撤销和重建索引也通过此处核对文件。
export function labelsForTrack(entry, track) {
  if (!entry?.automatic) return entry
  const { automatic, ...names } = entry
  const fileSignature = signature(track)
  const online = canFillFromOnlineMetadata({ fileSignature, onlineMetadata: automatic, noAutoMatch: track.noAutoMatch })
  const sources = {}
  for (const [field, origin] of Object.entries(automatic.sources)) {
    if (origin === 'online' ? online : automatic.fileSignature === fileSignature) sources[field] = origin
    else delete names[field]
  }
  if (Object.keys(sources).length) names.automatic = { ...automatic, sources }
  return Object.keys(names).length ? names : null
}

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
        // 异步匹配、审核与下载封面期间，文件可能已替换但扫描还没开始。
        await mapWithConcurrency(input.changes, 8, async row => {
          const track = tracks.get(row?.path)
          if (!track || track.size === undefined || row.reset) return
          const info = await stat(track.path).catch(() => null)
          if (!info || info.size !== track.size || info.mtimeMs !== track.mtime ||
              (row.size !== undefined && row.size !== track.size)) throw Error('歌曲已变更，请重新预览')
        })
        const seen = new Set()
        for (const row of input.changes) {
          const track = tracks.get(row?.path)
          if (!track || seen.has(track.path) || row.mtime !== track.mtime) throw Error('歌曲已变更，请重新预览')
          seen.add(track.path)
          const previous = values[track.path] || null
          const next = { ...labelsForTrack(previous, track) }
          const sources = { ...next.automatic?.sources }
          delete next.automatic
          const automatic = row.origin === 'online' || row.origin === 'auto'
          function setField(key, value) {
            if (automatic && Object.hasOwn(next, key) && !sources[key]) return
            if (value === track[key]) delete next[key]
            else next[key] = value
            if (automatic && Object.hasOwn(next, key)) sources[key] = row.origin
            else delete sources[key]
          }
          if (row.reset === true) {
            if (!previous) continue
            delete values[track.path]
          } else {
            if (isArtworkId(row.artworkId) && (row.replaceCover || (!next.artworkId && !track.hasCover))) {
              setField('artworkId', row.artworkId)
            }
            for (const key of fields) {
              if (!Object.hasOwn(row, key)) continue
              const value = typeof row[key] === 'string' ? row[key].trim() : ''
              if (!value || value.length > 512 || /[\x00-\x1f]/.test(value)) throw Error('歌曲信息格式无效')
              setField(key, value)
            }
            if (Object.keys(sources).length) {
              // 在线建议只在严格命中或用户逐行确认后提交。
              next.automatic = { fileSignature: signature(track), sources }
              if (Object.values(sources).includes('online')) next.automatic.matchMode = 'strict'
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

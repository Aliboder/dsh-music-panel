/**
 * Node 文件系统 → Folia 目录句柄。只读目录项和文件属性，解析标签留给差异计划。
 * Folia 用 / 分隔树内路径，DSH 的播放器、收藏与历史仍用完整的本地路径。
 */
import { readFile, readdir, stat } from 'node:fs/promises'
import { basename, dirname, join, relative, sep } from 'node:path'
import { isAllowedName } from '../../stores/config.js'
import {
  isLocalFolderIgnored, createFoliaIgnoreMatcher, isIgnoredByFoliaMatchers, getFolderCoverPriority,
  EMBEDDED_METADATA_VERSION, IMPORT_CONCURRENCY, mapWithConcurrency, planImport,
} from '../../vendor/local-library-folia/scan.bundle.mjs'

const SKIP_DIRS = new Set(['node_modules', 'System Volume Information', '$RECYCLE.BIN', '@eaDir'])

function folderKey(path) {
  const normalized = path.split(sep).join('/')
  return process.platform === 'win32' ? normalized.toLowerCase() : normalized
}

export function folderFilter(settings) {
  const ignored = (settings.ignoredFolders || []).map(folderKey)
  return path => ignored.length > 0 && isLocalFolderIgnored(folderKey(path), ignored)
}

function directory(path, depth, context, matchers = [], prefix = '') {
  return {
    name: basename(path), kind: 'directory',
    async *values() {
      context.signal.throwIfAborted()
      let entries
      try {
        entries = await readdir(path, { withFileTypes: true })
        // 与 Folia 共用规则。先剪枝，避免预读被忽略目录和文件的属性。
        if (entries.some(entry => entry.isFile() && entry.name === '.foliaignore')) {
          const text = await readFile(join(path, '.foliaignore'), { encoding: 'utf8', signal: context.signal })
          matchers = matchers.concat(createFoliaIgnoreMatcher(text, prefix))
        }
      } catch (error) {
        context.unreadable.add(path)
        throw error
      }
      const children = []
      const files = []
      const covers = []
      for (const entry of entries) {
        if (entry.name.startsWith('.')) continue
        const full = join(path, entry.name)
        const local = prefix ? prefix + '/' + entry.name : entry.name
        if (context.ignored(full) || (matchers.length && isIgnoredByFoliaMatchers(matchers, local, entry.isDirectory()))) {
          context.excluded.add(full)
          continue
        }
        if (entry.isFile() && getFolderCoverPriority(entry.name) >= 0) covers.push(entry.name)
        if (entry.isDirectory() && depth > 0 && !SKIP_DIRS.has(entry.name)) {
          children.push(directory(full, depth - 1, context, matchers, local))
        }
        if (!entry.isFile() || context.hidden.has(full) || !isAllowedName(entry.name, context.extensions)) continue
        files.push({ name: entry.name, path: full })
      }
      for (const name of covers.sort((a, b) => getFolderCoverPriority(a) - getFolderCoverPriority(b))) {
        const info = await stat(join(path, name)).catch(() => null)
        if (!info?.size || info.size > 24 * 1024 * 1024) continue
        context.art.set(path, { name, version: info.size + '-' + info.mtimeMs })
        break
      }
      // 预取属性，避免在 Folia 的逐项 getFile 循环中串行等待慢速磁盘。
      const handles = await mapWithConcurrency(files, IMPORT_CONCURRENCY, async file => {
        context.signal.throwIfAborted()
        let value
        let failure
        try {
          const info = await stat(file.path)
          value = { ...file, size: info.size, lastModified: info.mtimeMs }
        } catch (error) {
          context.unreadable.add(file.path)
          failure = error
        }
        return {
          name: file.name, kind: 'file',
          async getFile() {
            if (failure) throw failure
            return value
          },
        }
      })
      yield* children
      yield* handles
    },
  }
}

export async function scanLibraryRoot({ root, settings, previous, rebuild, signal, readTrack, progress }) {
  const unreadable = new Set()
  const excluded = new Set()
  const art = new Map()
  const handle = directory(root, settings.depth, {
    excluded, art,
    signal, unreadable, extensions: settings.extensions, hidden: new Set(settings.hiddenTracks), ignored: folderFilter(settings),
  })
  const songs = (previous?.tracks || []).map(row => ({
    id: row.track.path,
    filePath: 'root/' + relative(root, row.track.path).split(sep).join('/'),
    embeddedMetadataVersion: rebuild || !row.track.positionIndexed ? -1 : row.version,
    row,
  }))
  const plan = await planImport(handle, songs, previous?.snapshot)
  signal.throwIfAborted()
  const reused = plan.reusedSongs.map(song => song.row)
  const removed = plan.removedSongs.map(song => song.id)
  progress.total += plan.changedEntries.length
  progress.reused += reused.length
  progress.removed += removed.length
  const previousRows = new Map(songs.map(song => [song.id, song.row]))
  const changed = await mapWithConcurrency(plan.changedEntries, IMPORT_CONCURRENCY, async ({ file }) => {
    signal.throwIfAborted()
    let retry = false
    const track = await readTrack(root, file, () => { retry = true }, signal)
    progress.processed++
    // 解析器初始化失败或下载器尚未释放文件，下轮即使属性未变也重新读。
    if (retry) return { track: previousRows.get(file.path)?.track || track, version: -1 }
    return { track, version: EMBEDDED_METADATA_VERSION }
  })
  signal.throwIfAborted()
  // 只改变封面的目录也要更新索引，但无需重读音频标签。
  const artworkChanges = []
  const skipped = [...unreadable]
  const tracks = reused.concat(changed).map(row => {
    const current = row.track
    if (!art.size && !current.folderCover) return row
    const folder = dirname(current.path)
    if (unreadable.has(current.path) || skipped.some(p => folder === p || folder.startsWith(p + sep))) return row
    const next = art.get(folder)
    if (current.folderCover === next?.name && current.coverVersion === next?.version) return row
    const embedded = current.embeddedCover ?? current.hasCover
    const track = { ...current, hasCover: !!next || embedded }
    if (next) {
      track.folderCover = next.name
      track.coverVersion = next.version
      track.embeddedCover = embedded
    } else {
      delete track.folderCover
      delete track.coverVersion
      delete track.embeddedCover
    }
    if (previousRows.get(current.path) === row) {
      const updated = { ...row, track }
      artworkChanges.push(updated)
      return updated
    }
    row.track = track
    return row
  }).sort((a, b) => a.track.path.localeCompare(b.track.path, 'zh'))
  return { snapshot: plan.snapshot, tracks, removed, changed: changed.concat(artworkChanges), unreadable, excluded }
}

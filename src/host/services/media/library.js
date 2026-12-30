import { createLibraryArtwork } from './library-artwork.js'
/** DSH 本地曲库，持久化快照与 Folia 增量扫描。 */
import { basename, dirname, relative, resolve, sep } from 'node:path'
import { pinyin } from 'pinyin-pro'
import { extensionOf } from '../../stores/config.js'
import { createLibraryLabels, labelsForTrack } from '../../stores/library-labels.js'
import { createLibraryIndex } from '../../stores/library-index.js'
import { scanLibraryRoot, folderFilter } from './library-scan.js'
import { assignLibraryGroups, reconcileLibraryGroups } from './library-groups.js'
import { readTrackMeta } from './meta.js'

const CACHE_TTL_MS = 30_000

function fallbackTitle(name) {
  const base = basename(name)
  const dot = base.lastIndexOf('.')
  return dot > 0 ? base.slice(0, dot) : base
}

function visibleInConfig(track, view) {
  if (view.ignored(track.path) || view.hiddenTracks.has(track.path) || !view.settings.extensions.includes(track.ext)) return false
  return !track.folder || track.folder.split(sep).length <= view.settings.depth
}

function trackKey(path) {
  return process.platform === 'win32' ? path.toLowerCase() : path
}

function uniqueTracks(tracks) {
  const seen = new Set()
  const out = []
  for (const track of tracks) {
    const key = trackKey(track.path)
    if (seen.has(key)) continue
    seen.add(key)
    out.push(track)
  }
  return out
}

/** Lower-case full pinyin + initials, cached by the joined search text. */
const searchCache = new Map()

function searchKeysOf(text) {
  const key = String(text || '')
  if (key === '') return { py: '', pyf: '' }
  const hit = searchCache.get(key)
  if (hit !== undefined) return hit
  let py = ''
  let pyf = ''
  try {
    py = pinyin(key, { toneType: 'none', type: 'array' }).join('').toLowerCase()
    pyf = pinyin(key, { pattern: 'first', toneType: 'none', type: 'array' }).join('').toLowerCase()
  } catch {
    // Unsupported characters simply stay unmatched.
  }
  const value = { py, pyf }
  if (searchCache.size > 20_000) {
    const oldest = searchCache.keys().next().value
    if (oldest !== undefined) searchCache.delete(oldest)
  }
  searchCache.set(key, value)
  return value
}

/**
 * One active scan per configuration. Disk snapshots give the panel a usable list
 * while the Host checks files. Only complete per-root results replace a snapshot.
 */
export function createLibrary({ getSettings, stats, dir, readMeta = readTrackMeta }) {
  const index = dir ? createLibraryIndex(dir) : null
  const labels = createLibraryLabels(dir)
  const artwork = createLibraryArtwork(dir)
  async function saveArtwork(input) {
    if (paused || closed) throw Error('曲库正在清理')
    return artwork.save(input)
  }
  const catalog = new Map()
  let members
  let configKey = null
  let revision = 0
  let lastCheck = 0
  let task = null
  let progress = {}
  let paused = false
  let closed = false
  const statsWrites = new Set()

  async function readTrack(root, file, retry, signal) {
    const meta = await readMeta(file.path, retry)
    signal.throwIfAborted()
    const title = meta.title || fallbackTitle(file.path)
    const keys = searchKeysOf([title, meta.artist, meta.album].filter(Boolean).join(' '))
    return {
      path: file.path, name: file.name, folder: relative(root, resolve(file.path, '..')),
      ext: extensionOf(file.path), size: file.size, mtime: file.lastModified,
      title, artist: meta.artist || '', album: meta.album || '', year: meta.year || 0, durationSec: meta.durationSec || 0,
      positionIndexed: true, ...(meta.trackNumber ? { trackNumber: meta.trackNumber } : {}),
      ...(meta.discNumber ? { discNumber: meta.discNumber } : {}),
      sampleRate: meta.sampleRate || 0, bitrate: meta.bitrate || 0, codec: meta.codec || '', hasCover: !!meta.hasCover,
      py: keys.py, pyf: keys.pyf,
    }
  }

  function configure(settings) {
    const roots = [...new Set(settings.roots.map(root => resolve(root)))]
    const hidden = new Set((settings.hiddenRoots || []).map(root => resolve(root)))
    const active = roots.filter(root => !hidden.has(root))
    const config = JSON.stringify([settings.depth, settings.extensions, settings.hiddenTracks || [], settings.ignoredFolders || []])
    const key = JSON.stringify([roots, active, config])
    if (!paused && !closed && configKey !== key) {
      task?.controller.abort()
      task = null
      lastCheck = 0
      const missing = active.filter(root => !catalog.has(root))
      if (index && missing.length > 0) {
        for (const [root, state] of index.load(missing)) catalog.set(root, state)
      }
      for (const root of catalog.keys()) if (!roots.includes(root)) catalog.delete(root)
      index?.retain(roots)
      if (members) for (const [path, row] of members) if (!roots.includes(row.root)) members.delete(path)
      configKey = key
    }
    return { roots, active, config, key, settings, ignored: folderFilter(settings), hiddenTracks: new Set(settings.hiddenTracks) }
  }

  function status() {
    let scannedAt = 0
    for (const state of catalog.values()) scannedAt = Math.max(scannedAt, state.snapshot?.scannedAt || 0)
    return { scannedAt, indexBytes: index?.bytes() || 0, revision, scanning: task !== null, progress: { ...progress }, indexError: index?.error() || '' }
  }

  async function updateRoot(view, root, job) {
    const { signal } = job.controller
    const { config, settings } = view
    const previous = catalog.get(root)
    const result = await scanLibraryRoot({
      root, previous, settings, signal, readTrack, progress: job.progress, rebuild: job.rebuild,
    })
    signal.throwIfAborted()
    function explicitlyExcluded(path) {
      for (let at = path; at !== root && at !== dirname(at); at = dirname(at)) {
        if (result.excluded.has(at)) return true
      }
      return false
    }
    // 挂载点突然变空时，只要还有应当显示且未被明确移除的歌曲，就保护旧索引。
    if (!result.tracks.length && previous?.tracks.some(({ track }) =>
      visibleInConfig(track, view) && !job.removedPaths.has(trackKey(track.path)) && !explicitlyExcluded(track.path))) throw Error('empty')
    const { tracks, snapshot, changed, removed, unreadable } = result
    if (stats && changed.length) {
      const write = stats.ensure(changed.map(row => row.track.path))
      statsWrites.add(write)
      try { await write } finally { statsWrites.delete(write) }
      signal.throwIfAborted()
    }
    const state = {
      tracks, snapshot, config, unreadable,
      folders: [...unreadable].map(path => path + sep),
      warnings: [...unreadable].map(path => path + ': unreadable'),
    }
    if (index && (!previous || previous.dirty || previous.config !== config || changed.length || removed.length)) {
      const replace = !previous?.snapshot || previous.dirty
      state.dirty = !index.commit(root, state, replace ? tracks : changed, removed, replace)
    }
    if (!previous || previous.config !== config || previous.offline || changed.length || removed.length ||
      JSON.stringify(previous.warnings || []) !== JSON.stringify(state.warnings)) job.changed = true
    catalog.set(root, state)
  }

  function start(view, options, removedPaths) {
    const job = {
      controller: new AbortController(),
      progress: { total: 0, processed: 0, reused: 0, removed: 0 },
      rebuild: options.rebuild === true, removedPaths,
    }
    task = job
    progress = job.progress
    job.promise = (async () => {
      for (const root of view.active) {
        if (options.roots && !options.roots.includes(root) && catalog.has(root)) continue
        try {
          await updateRoot(view, root, job)
        } catch (error) {
          if (job.controller.signal.aborted) return
          const previous = catalog.get(root)
          const reason = error?.cause?.code || error?.code || error?.message || 'unreadable'
          if (!previous?.offline || previous.warnings?.[0] !== root + ': ' + reason) job.changed = true
          // Never purge songs for an inaccessible root, including disconnected SMB shares.
          catalog.set(root, {
            ...previous, offline: true, warnings: [root + ': ' + reason],
            tracks: previous?.tracks || [], config: previous?.config, checkedConfig: view.config,
          })
        }
      }
    })().finally(() => {
      if (task !== job) return
      task = null
      lastCheck = Date.now()
      if (job.changed) revision++
    })
    return job.promise
  }

  async function organize(input) {
    if (paused || closed) throw Error('曲库正在清理')
    if (input?.collection?.id && !await artwork.read(input.collection.id)) throw Error('封面已不存在')
    if (paused || closed) throw Error('曲库正在清理')
    const count = await labels.update(input, async () => {
      const view = configure(await getSettings())
      const tracks = new Map()
      for (const root of view.active) {
        for (const { track } of catalog.get(root)?.tracks || []) {
          if (visibleInConfig(track, view)) tracks.set(track.path, track)
        }
      }
      if (paused || closed) throw Error('曲库正在清理')
      return tracks
    })
    if (count) revision++
    return count
  }

  async function render(view, cached) {
    // 整理可能与读取统计同时完成，避免对旧名称返回新版本号。
    const snapshot = stats ? await (stats.librarySnapshot?.() ?? stats.snapshot()) : {}
    let overlay, before
    do {
      before = revision
      overlay = await labels.read()
    } while (before !== revision)
    const rows = []
    const warnings = []
    let unavailable = 0
    const offlineRoots = []
    for (const root of view.active) {
      const state = catalog.get(root)
      if (!state) continue
      warnings.push(...(state.warnings || []))
      if (state.offline) offlineRoots.push(root)
      // 配置变动期间按新规则过滤旧快照，其他目录的设置不能让离线歌曲消失。
      const filter = state.config !== view.config || state.unreadable?.size > 0
      for (const { track } of state.tracks) {
        if (filter && !visibleInConfig(track, view)) continue
        const entry = snapshot[track.path]
        const missing = state.offline || state.unreadable?.has(track.path) || state.folders?.some(path => track.path.startsWith(path))
        if (missing) unavailable++
        const names = labelsForTrack(overlay.values[track.path], track)
        let organized
        if (names) {
          const title = names.title || track.title
          const artist = names.artist || track.artist
          const album = names.album || track.album
          organized = { title, artist, album, albumGroup: names.albumGroup, ...searchKeysOf([title, artist, album].filter(Boolean).join(' ')),
            aliases: names.aliases ? names.aliases.split('、') : [],
            ...(names.artworkId ? { artworkId: names.artworkId, hasCover: true } : {}),
            originalTags: { title: track.title, artist: track.artist, album: track.album } }
        }
        rows.push({
          ...track, ...organized, libraryRoot: root, addedAt: entry?.addedAt ?? track.mtime, plays: entry?.plays || 0,
          ...(missing ? { unavailable: true } : {}),
        })
      }
    }
    const tracks = assignLibraryGroups(uniqueTracks(rows))
    let entityRedirects = {}
    if (view.active.length && !paused && !closed && configKey === view.key) {
      members ??= index?.readMembers() ?? new Map()
      const result = reconcileLibraryGroups(tracks, members)
      entityRedirects = result.redirects
      const removed = []
      if (!task) {
        const visible = new Set(tracks.map(track => track.path))
        for (const [path, member] of members) {
          const state = catalog.get(member.root)
          if (!visible.has(path) && state && !state.offline && !state.unreadable?.size &&
              view.active.includes(member.root) && !view.ignored(path) && !view.hiddenTracks.has(path)) {
            removed.push(path)
            members.delete(path)
          }
        }
      }
      index?.saveMembers(result.changes, removed)
    }
    return {
      entityRedirects, collectionCovers: overlay.covers || {}, labelVersion: overlay.version, undoCount: overlay.undo.length,
      tracks, roots: view.roots, warnings, truncated: false,
      empty: view.roots.length === 0, cached, unavailable, offlineRoots, ...status(),
    }
  }

  async function scan(options = {}) {
    const view = configure(await getSettings())
    if (paused || closed || !view.active.length) return render({ ...view, active: [] }, false)
    // 离线检查也算本轮已完成。保留原快照配置，等重连后再提交新配置。
    const ready = view.active.every(root => {
      const state = catalog.get(root)
      return (state?.checkedConfig ?? state?.config) === view.config
    })
    const explicit = options.refresh || options.rebuild
    let removedPaths = new Set(Array.from(options.removedPaths || [], path => trackKey(resolve(path))))
    // 文件监听/手动刷新期间的变动要在本轮结束后再核对，普通读请求复用在途任务。
    while (task && explicit) {
      // 重叠的移除请求共享已确认移入回收站的路径，排队的复查也要认得同一批文件。
      // 集合只属于在途扫描，不会放行后续独立扫描中的空挂载点。
      if (removedPaths !== task.removedPaths) {
        for (const path of removedPaths) task.removedPaths.add(path)
        removedPaths = task.removedPaths
      }
      await task.promise
      if (paused || configKey !== view.key) return render({ ...view, active: [] }, false)
    }
    if (!task && (explicit || !ready || (!options.current && Date.now() - lastCheck >= CACHE_TTL_MS))) start(view, options, removedPaths)
    const wait = !options.background && (explicit || !ready)
    if (wait && task) await task.promise
    if (paused || configKey !== view.key) return render({ ...view, active: [] }, false)
    return render(view, ready && !wait)
  }

  function clear() {
    task?.controller.abort()
    task = null
    configKey = null
    progress = {}
    catalog.clear()
    members = undefined
    searchCache.clear()
    lastCheck = 0
    revision++
  }

  // 不等网络盘返回。中断旧任务后，只需等已经开始的统计文件原子写入。
  async function whileClearing(run) {
    paused = true
    clear()
    try {
      await Promise.allSettled([...statsWrites, labels.idle(), artwork.idle()])
      return await run()
    } finally {
      clear()
      paused = false
    }
  }

  return { scan, status, organize, saveArtwork, readArtwork: artwork.read, configure, clear, invalidate: clear, whileClearing, dispose() { closed = true; clear() } }
}

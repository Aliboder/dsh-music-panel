/**
 * 媒体缓存：写盘、命中查询、清理与 ReplayGain 元数据。
 */

import { mkdir, readdir, readFile, rename, rm, stat, unlink, utimes, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { withJsonLock, writeJsonAtomic } from '../json-store.js'
import { MIN_CACHEABLE_AUDIO_BYTES, VERSION, META_VERSION, KNOWN_EXTS, safeId, extOf, typeOfExt, finite, replayGainOf } from './util.js'
import { assertCacheFolder, checkCacheFolder, CUSTOM_CACHE_FOLDER, prepareCacheFolder } from './directory.js'

// Folia electron/localCoverAssets.cjs 的独立临时名和 finally 清理。
// 先写齐再替换，失败时仍保留上一份可读的文件。
async function replaceBytes(file, bytes) {
  const nonce = `${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2)}`
  const temporaryDataPath = `${file}.${nonce}.tmp`
  try {
    await writeFile(temporaryDataPath, bytes)
    await rename(temporaryDataPath, file)
  } finally {
    await rm(temporaryDataPath, { force: true }).catch(() => {})
  }
}

export function createMediaCache(options) {
  const cache = {
    setDir(dir) {
      const custom = typeof dir === 'string' && dir.trim() !== '' && resolve(dir) !== resolve(options.dir)
      const root = custom ? join(dir, CUSTOM_CACHE_FOLDER) : options.dir
      // 每次切换都使用独立的路径闭包。旧的异步迁移、写入和清理不能落到新目录。
      if (cache.root !== root) Object.assign(cache, cacheAt(root, custom))
    },
  }
  cache.setDir(options.dir)
  return cache
}

function cacheAt(root, custom) {
  const audioRoot = join(root, 'audio')
  const coverRoot = join(root, 'cover')
  const versionFile = join(root, 'version.json')
  let preparing = null
  const active = new Set()
  let maintenance = Promise.resolve()

  // 同一首歌的文件和元数据按调用顺序读写，不同歌曲仍可并行。
  function byEntry(task) {
    return (...args) => {
      const [provider, id] = typeof args[0] === 'object' && args[0] ? [args[0].provider, args[0].id] : args
      const key = audioBase(provider, id) || root
      const ready = maintenance
      const job = withJsonLock(process.platform === 'win32' ? key.toLowerCase() : key, () => ready.then(() => task(...args)))
      active.add(job)
      const done = () => active.delete(job)
      job.then(done, done)
      return job
    }
  }

  // 淘汰和清空只等已经提交的文件操作，不等网络请求。之后的操作等维护完成。
  function exclusive(task) {
    const job = Promise.allSettled([maintenance, ...active]).then(() => task())
    maintenance = job.catch(() => {})
    return job
  }

  function ensure() {
    if (preparing === null) preparing = prepare().catch(error => { preparing = null; throw error })
    return preparing
  }

  async function prepare() {
    if (custom) await prepareCacheFolder(root)
    await mkdir(audioRoot, { recursive: true })
    await mkdir(coverRoot, { recursive: true })
    if (custom) return true
    let version = 0
    try {
      const saved = JSON.parse(await readFile(versionFile, 'utf8'))
      version = finite(saved?.v)
    } catch {
      version = 0
    }
    if (version < VERSION) {
      // The old layout (cache/online) was written while streaming and keyed covers by URL;
      // neither is what this store keeps, so it starts from an empty cache.
      await rm(join(root, 'online'), { recursive: true, force: true })
      await writeJsonAtomic(versionFile, { v: VERSION, at: Date.now() })
    }
    return true
  }

  function audioBase(provider, id) {
    const safeProvider = safeId(provider)
    const safeTrack = safeId(id)
    return safeProvider === '' || safeTrack === '' ? null : join(audioRoot, safeProvider, safeTrack)
  }

  function coverBase(provider, id) {
    const safeProvider = safeId(provider)
    const safeTrack = safeId(id)
    return safeProvider === '' || safeTrack === '' ? null : join(coverRoot, safeProvider, safeTrack)
  }

  async function readMetaFile(file) {
    try {
      const value = JSON.parse(await readFile(file, 'utf8'))
      return value !== null && typeof value === 'object' && value.v === META_VERSION ? value : null
    } catch {
      return null
    }
  }

  /** One song's cached audio, or null. The file must still match its record. */
  async function lookup(provider, id) {
    await ensure()
    if (custom) await assertCacheFolder(root, safeId(provider))
    const base = audioBase(provider, id)
    if (base === null) return null
    const meta = await readMetaFile(base + '.json')
    if (!meta || (meta.id && meta.id !== String(id)) || (meta.provider && meta.provider !== String(provider))) return null
    const file = base + '.' + (KNOWN_EXTS.includes(meta.ext) ? meta.ext : 'audio')
    let info = null
    try {
      info = await stat(file)
    } catch {
      info = null
    }
    if (info === null || !info.isFile()) {
      await unlink(base + '.json').catch(() => {})
      return null
    }
    if (info.size !== meta.size) return null
    return {
      provider: String(provider),
      id: String(id),
      file,
      size: info.size,
      mime: typeof meta.mime === 'string' && meta.mime !== '' ? meta.mime : typeOfExt(meta.ext),
      quality: typeof meta.quality === 'string' ? meta.quality : '',
      replayGain: replayGainOf(meta.replayGain),
      durationSec: finite(meta.durationSec),
      storedAt: finite(meta.storedAt),
      usedAt: finite(meta.usedAt),
    }
  }

  /** Keep an entry alive without changing what it holds: used by the LRU. */
  async function touch(provider, id) {
    if (custom && !await checkCacheFolder(root, safeId(provider)).catch(() => false)) return false
    const base = audioBase(provider, id)
    if (base === null) return false
    const metaFile = base + '.json'
    const meta = await readMetaFile(metaFile)
    if (meta === null) return false
    const now = Date.now()
    meta.usedAt = now
    await writeJsonAtomic(metaFile, meta).catch(() => {})
    const file = base + '.' + (KNOWN_EXTS.includes(meta.ext) ? meta.ext : 'audio')
    await utimes(file, now / 1000, now / 1000).catch(() => {})
    return true
  }

  /**
   * Write one song's audio. The caller has already checked the bytes; this only stores and
   * prunes. Returns the entry, or null when the id/bytes are unusable.
   */
  async function store(entry) {
    await ensure()
    if (custom) await assertCacheFolder(root, safeId(entry.provider))
    const base = audioBase(entry.provider, entry.id)
    if (base === null) return null
    const buffer = entry.buffer
    if (!Buffer.isBuffer(buffer) || buffer.length < MIN_CACHEABLE_AUDIO_BYTES) return null
    const ext = KNOWN_EXTS.includes(entry.ext) ? entry.ext : extOf(entry.mime)
    const dir = join(audioRoot, safeId(entry.provider))
    await mkdir(dir, { recursive: true })
    const file = base + '.' + ext
    await replaceBytes(file, buffer)
    for (const other of KNOWN_EXTS) {
      if (other !== ext) await unlink(base + '.' + other).catch(() => {})
    }
    const now = Date.now()
    const meta = {
      v: META_VERSION,
      provider: String(entry.provider),
      id: String(entry.id),
      quality: typeof entry.quality === 'string' ? entry.quality : '',
      replayGain: replayGainOf(entry.replayGain),
      mime: typeof entry.mime === 'string' && entry.mime !== '' ? entry.mime : typeOfExt(ext),
      ext,
      size: buffer.length,
      durationSec: finite(entry.durationSec),
      storedAt: now,
      usedAt: now,
    }
    await writeJsonAtomic(base + '.json', meta)
    return { ...meta, file }
  }

  async function remove(provider, id) {
    if (custom) await assertCacheFolder(root, safeId(provider))
    const base = audioBase(provider, id)
    let removed = 0
    if (base !== null) {
      for (const ext of KNOWN_EXTS) {
        if (await unlink(base + '.' + ext).then(() => true, () => false)) removed += 1
      }
      if (await unlink(base + '.json').then(() => true, () => false)) removed += 1
    }
    const cover = coverBase(provider, id)
    if (cover !== null) {
      for (const ext of ['jpg', 'jpeg', 'png', 'webp', 'gif']) {
        if (await unlink(cover + '.' + ext).then(() => true, () => false)) removed += 1
      }
      if (await unlink(cover + '.json').then(() => true, () => false)) removed += 1
    }
    return removed
  }

  /** Every audio entry under the store, newest meta first (for stats and pruning). */
  async function entries() {
    await ensure()
    if (custom) await assertCacheFolder(root)
    const list = []
    let providers
    try {
      providers = await readdir(audioRoot, { withFileTypes: true })
    } catch {
      return list
    }
    for (const provider of providers) {
      if (!provider.isDirectory()) continue
      let names
      try {
        names = await readdir(join(audioRoot, provider.name))
      } catch {
        continue
      }
      for (const name of names) {
        if (!name.endsWith('.json')) continue
        const meta = await readMetaFile(join(audioRoot, provider.name, name))
        if (meta === null) continue
        const file = join(audioRoot, provider.name, name.slice(0, -5) + '.' + (KNOWN_EXTS.includes(meta.ext) ? meta.ext : 'audio'))
        let info = null
        try {
          info = await stat(file)
        } catch {
          info = null
        }
        list.push({
          provider: meta.provider || provider.name,
          id: String(meta.id || name.slice(0, -5)),
          file,
          size: info === null ? 0 : info.size,
          quality: typeof meta.quality === 'string' ? meta.quality : '',
          durationSec: finite(meta.durationSec),
          storedAt: finite(meta.storedAt),
          usedAt: finite(meta.usedAt),
          metaFile: join(audioRoot, provider.name, name),
        })
      }
    }
    return list
  }

  /** Every stored cover with its metadata; used by stats and pruning. */
  async function coverEntries() {
    const list = []
    let providers
    try {
      providers = await readdir(coverRoot, { withFileTypes: true })
    } catch {
      return list
    }
    for (const provider of providers) {
      if (!provider.isDirectory()) continue
      let names
      try {
        names = await readdir(join(coverRoot, provider.name))
      } catch {
        continue
      }
      for (const name of names) {
        if (!name.endsWith('.json')) continue
        const metaFile = join(coverRoot, provider.name, name)
        const meta = await readMetaFile(metaFile)
        if (meta === null) continue
        const ext = typeof meta.ext === 'string' && /^(jpg|jpeg|png|webp|gif)$/.test(meta.ext) ? meta.ext : 'jpg'
        const file = join(coverRoot, provider.name, name.slice(0, -5) + '.' + ext)
        let info = null
        try {
          info = await stat(file)
        } catch {
          info = null
        }
        if (info === null || !info.isFile()) continue
        list.push({
          provider: meta.provider || provider.name,
          id: meta.id || name.slice(0, -5),
          file,
          metaFile,
          size: info.size,
          at: finite(meta.at),
        })
      }
    }
    return list
  }

  /**
   * Prune least-recently-used entries until the store fits `limitBytes`.
   * Audio and covers share the one ceiling (Folia resourceCache prunes the two stores
   * separately); removing an audio entry also removes its cover, so audio goes first and
   * covers without audio are removed by age afterwards.
   * 0 (or anything unusable) means no ceiling, as in Folia's setting.
   */
  async function prune(limitBytes) {
    const limit = finite(limitBytes)
    if (limit === 0) return 0
    const audio = await entries()
    const covers = await coverEntries()
    let total = audio.reduce((sum, item) => sum + item.size, 0)
      + covers.reduce((sum, item) => sum + item.size, 0)
    if (total <= limit) return 0
    const coverByKey = new Map(covers.map((cover) => [cover.provider + '\u0000' + cover.id, cover]))
    audio.sort((left, right) => left.usedAt - right.usedAt)
    let removed = 0
    for (const item of audio) {
      if (total <= limit) break
      await remove(item.provider, item.id)
      total -= item.size
      // remove() takes the song's cover too; count that space as freed as well, or a tight
      // ceiling would prune audio it did not need to.
      const key = item.provider + '\u0000' + item.id
      const cover = coverByKey.get(key)
      if (cover !== undefined) {
        total -= cover.size
        coverByKey.delete(key)
      }
      removed += 1
    }
    // remove() already deleted each pruned song's cover; measure what is actually left.
    const leftCovers = await coverEntries()
    total = (await entries()).reduce((sum, item) => sum + item.size, 0)
      + leftCovers.reduce((sum, item) => sum + item.size, 0)
    if (total <= limit) return removed
    leftCovers.sort((left, right) => left.at - right.at)
    for (const cover of leftCovers) {
      if (total <= limit) break
      await unlink(cover.file).catch(() => {})
      await unlink(cover.metaFile).catch(() => {})
      total -= cover.size
      removed += 1
    }
    return removed
  }

  async function coverFile(provider, id) {
    await ensure()
    if (custom) await assertCacheFolder(root, safeId(provider))
    const base = coverBase(provider, id)
    if (base === null) return null
    const meta = await readMetaFile(base + '.json')
    if (!meta || (meta.id && meta.id !== String(id)) || (meta.provider && meta.provider !== String(provider))) return null
    const ext = typeof meta.ext === 'string' && meta.ext !== '' ? meta.ext : 'jpg'
    const file = base + '.' + ext
    try {
      const info = await stat(file)
      if (!info.isFile() || info.size !== meta.size) return null
      return { file, mime: meta.mime || 'image/jpeg', size: meta.size }
    } catch {
      return null
    }
  }

  async function writeCover(entry) {
    await ensure()
    if (custom) await assertCacheFolder(root, safeId(entry.provider))
    const base = coverBase(entry.provider, entry.id)
    if (base === null) return null
    const buffer = entry.buffer
    if (!Buffer.isBuffer(buffer) || buffer.length === 0) return null
    const ext = typeof entry.ext === 'string' && /^(jpg|jpeg|png|webp|gif)$/.test(entry.ext) ? entry.ext : 'jpg'
    const dir = join(coverRoot, safeId(entry.provider))
    await mkdir(dir, { recursive: true })
    const file = base + '.' + ext
    await replaceBytes(file, buffer)
    for (const other of ['jpg', 'jpeg', 'png', 'webp', 'gif']) {
      if (other !== ext) await unlink(base + '.' + other).catch(() => {})
    }
    const meta = { v: META_VERSION, id: String(entry.id), provider: String(entry.provider), mime: entry.mime || 'image/jpeg', ext, size: buffer.length, at: Date.now() }
    await writeJsonAtomic(base + '.json', meta)
    return { file, mime: meta.mime, size: meta.size }
  }

  async function hasCover(provider, id) {
    return (await coverFile(provider, id)) !== null
  }

  async function stats() {
    const entryList = await entries()
    let coverFiles = 0
    let coverBytes = 0
    let providers
    try {
      providers = await readdir(coverRoot, { withFileTypes: true })
    } catch {
      providers = []
    }
    for (const provider of providers) {
      if (!provider.isDirectory()) continue
      let names
      try {
        names = await readdir(join(coverRoot, provider.name))
      } catch {
        continue
      }
      for (const name of names) {
        if (name.endsWith('.json')) continue
        if (!/\.(jpg|jpeg|png|webp|gif)$/.test(name)) continue
        const info = await stat(join(coverRoot, provider.name, name)).catch(() => null)
        if (info === null || !info.isFile()) continue
        coverFiles += 1
        coverBytes += info.size
      }
    }
    const audioBytes = entryList.reduce((sum, item) => sum + item.size, 0)
    return {
      songs: entryList.length,
      files: entryList.length + coverFiles,
      bytes: audioBytes + coverBytes,
      categories: {
        audio: { files: entryList.length, bytes: audioBytes },
        cover: { files: coverFiles, bytes: coverBytes },
      },
    }
  }

  /**
   * Empty one category. `audio` (and `all`) also clears the covers of those same songs:
   * they are that play's assets, as in Folia's media category.
   */
  async function clear(category) {
    // 即便之前已经初始化过，也须重新确认目录归属，避免用户移动或替换目录后误删。
    if (custom && !await checkCacheFolder(root)) return 0
    const which = category === 'cover' ? 'cover' : category === 'audio' ? 'audio' : 'all'
    let removed = 0
    if (which !== 'cover') {
      try {
        removed += (await readdir(audioRoot, { recursive: true })).length
      } catch {
        /* nothing stored */
      }
      await rm(audioRoot, { recursive: true, force: true })
      await mkdir(audioRoot, { recursive: true })
    }
    if (which !== 'audio') {
      try {
        removed += (await readdir(coverRoot, { recursive: true })).length
      } catch {
        /* nothing stored */
      }
      await rm(coverRoot, { recursive: true, force: true })
      await mkdir(coverRoot, { recursive: true })
    }
    return removed
  }

  return {
    ensure,
    // 分类清空还会删除默认缓存目录和版本记录。自选目录只清理插件专属子目录。
    whileClearing: removeFiles => exclusive(async () => {
      if (custom) await clear('all')
      const result = await removeFiles()
      preparing = null
      return result
    }),
    /** The cache root on disk, for the settings page's 缓存目录 row. */
    dir() {
      return root
    },
    lookup: byEntry(lookup),
    touch: byEntry(touch),
    store: byEntry(store),
    remove: byEntry(remove),
    entries,
    prune: limit => exclusive(() => prune(limit)),
    coverFile: byEntry(coverFile),
    writeCover: byEntry(writeCover),
    hasCover: byEntry(hasCover),
    stats,
    clear: category => exclusive(() => clear(category)),
    root,
  }
}


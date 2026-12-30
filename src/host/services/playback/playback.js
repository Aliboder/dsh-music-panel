/**
 * Last playback state for dsh-music-panel.
 *
 * Mirrors the resume behaviour of mainstream players (NetEase "remember the
 * last playback position on start", Spotify/YouTube Music restoring the queue):
 * the queue, the current index, the position and loop/order are written while
 * playing and read once when the plugin starts again.
 *
 * Stored as `<DSH_HOME>/music/playback.json`. Pure Node.
 *
 * @module dsh-music-panel/playback
 */

import { readJsonWithBackup, writeJsonAtomic } from '../../stores/json-store.js'
import { randomUUID } from 'node:crypto'
import { join } from 'node:path'

const MAX_QUEUE = 500
const LOOPS = new Set(['all', 'one', 'none'])
const ORDERS = new Set(['list', 'random'])
// 播放模式（顺序 / 单曲 / 随机）。随机时 queue 是随机表、baseQueue 是原顺序。
const PLAY_MODES = new Set(['sequence', 'one', 'random'])

/** 旧存档只有 loop/order：迁移到播放模式。 */
function playModeOf(raw) {
  if (PLAY_MODES.has(raw.playMode)) return raw.playMode
  if (raw.order === 'random') return 'random'
  return raw.loop === 'one' ? 'one' : 'sequence'
}

function finiteOr(value, fallback) {
  const number = Number(value)
  return Number.isFinite(number) ? number : fallback
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

function textField(value, max = 2048) {
  return typeof value === 'string' ? value.slice(0, max) : ''
}

function mediaId(value) {
  return Number.isSafeInteger(value) ? String(value) : textField(value, 256)
}

function numberField(value) {
  const number = Number(value)
  return Number.isFinite(number) ? number : 0
}

function sanitizeSourcePlaylist(value, fallbackProvider) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return null
  if (value.type && value.type !== 'playlist') return null
  const provider = textField(value.provider || value.onlineProvider || fallbackProvider, 32)
  const id = mediaId(value.id) || mediaId(value.param)
  if (id === '') return null
  const online = value.source === 'online' || provider !== ''
  const playlist = {
    type: 'playlist',
    source: online ? 'online' : 'local',
    id,
    param: mediaId(value.param) || id,
    name: textField(value.name, 512),
  }
  if (online && provider !== '') {
    playlist.provider = provider
    playlist.onlineProvider = provider
  }
  const cover = textField(value.cover, 2048) || textField(value.coverUrl, 2048)
  if (cover !== '') playlist.cover = cover
  playlist.trackCount = Math.max(0, numberField(value.trackCount))
  if (value.isOwned === true) playlist.isOwned = true
  const kind = textField(value.kind, 32)
  if (kind !== '') playlist.kind = kind
  return playlist
}

function sanitizeQueueEntry(value) {
  // Legacy states stored only paths. New states store enough metadata to
  // rehydrate online tracks after a restart.
  if (typeof value === 'string') return value === '' ? null : value.slice(0, 4096)
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return null
  const path = textField(value.path, 4096)
  if (path === '') return null
  const entry = {
    path,
    title: textField(value.title, 512),
    artist: textField(value.artist, 512),
    album: textField(value.album, 512),
    durationSec: Math.max(0, numberField(value.durationSec)),
    coverUrl: textField(value.coverUrl, 2048),
    ...(value.statsCover === 'cache' || value.statsCover === 'song' ? { statsCover: value.statsCover } : {}),
    hasCover: value.hasCover === true,
    // Artwork for a self-hosted provider is addressed by id, not URL; without
    // it a restored queue shows blank covers.
    coverArtId: mediaId(value.coverArtId),
    onlineProvider: textField(value.onlineProvider, 32),
    onlineId: mediaId(value.onlineId),
    ...(value.variant === 'cloud' ? { variant: 'cloud', cloudOwner: /^[a-f0-9]{64}$/.test(value.cloudOwner) ? value.cloudOwner : '' } : {}),
    ...(value.unavailable === true ? { unavailable: true, unavailableReason: value.unavailableReason === 'taken-down' ? 'taken-down' : 'unavailable' } : {}),
    ...(/^[a-f0-9]{64}$/.test(value.libraryScope) ? { libraryScope: value.libraryScope } : {}),
    qualityHint: textField(value.qualityHint, 32),
  }
  // Locate-in-source-playlist provenance must survive a plugin restart; the host
  // used to drop this before writing playback.json.
  if (value.albumId) entry.albumId = textField(String(value.albumId), 256)
  if (Array.isArray(value.artistsDetail)) entry.artistsDetail = value.artistsDetail.slice(0, 64)
    .filter(a => a && a.name).map(a => ({ id: textField(String(a.id ?? ''), 256), name: textField(a.name, 512) }))
  if (value.kind === 'podcast') {
    entry.kind = 'podcast'
    entry.podcastProgramId = mediaId(value.podcastProgramId)
    entry.podcastChannelId = mediaId(value.podcastChannelId)
    entry.podcastChannelName = textField(value.podcastChannelName, 512)
    entry.podcastPaid = value.podcastPaid === true
  }
  const sourcePlaylist = sanitizeSourcePlaylist(value.sourcePlaylist, value.onlineProvider)
  if (sourcePlaylist !== null) entry.sourcePlaylist = sourcePlaylist
  return entry
}

/**
 * Coerce an arbitrary payload into a state the client can trust, or null.
 *
 * @param {unknown} raw
 * @returns {{queue: (string | object)[], baseQueue: (string | object)[], index: number, positionSec: number, durationSec: number, loop: string, order: string, playMode: string, updatedAt: number} | null}
 */
export function sanitizePlayback(raw, nested = false) {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return null
  const compact = raw.format === 2
  const limit = compact ? 50000 : MAX_QUEUE
  if (compact && (!Array.isArray(raw.queue) || raw.queue.length > limit)) return null
  const rows = (list) => list.slice(0, limit).map(sanitizeQueueEntry).filter(Boolean)
  const queue = Array.isArray(raw.queue) ? rows(raw.queue) : []
  if (compact && queue.length !== raw.queue.length) return null
  const baseQueue = !compact && Array.isArray(raw.baseQueue) ? rows(raw.baseQueue) : []
  const permutation = raw.baseOrder
  const arrangement = compact ? {
    format: 2,
    ...(Array.isArray(permutation) && permutation.length === queue.length && new Set(permutation).size === queue.length &&
      permutation.every(i => Number.isInteger(i) && i >= 0 && i < queue.length) ? { baseOrder: permutation } : {}),
    podcastMode: !nested && raw.podcastMode === true,
    ...(!nested && raw.podcastMode && raw.music ? { music: sanitizePlayback(raw.music, true) } : {}),
  } : { baseQueue: baseQueue.length ? baseQueue : queue.slice() }
  const durationSec = Math.max(0, finiteOr(raw.durationSec, 0))
  const positionSec = clamp(Math.max(0, finiteOr(raw.positionSec, 0)), 0, durationSec > 0 ? durationSec : Number.MAX_SAFE_INTEGER)
  const index = queue.length === 0 || raw.index === -1
    ? -1
    : clamp(Math.floor(finiteOr(raw.index, 0)), 0, queue.length - 1)
  const playMode = playModeOf(raw)
  const loop = LOOPS.has(raw.loop) ? raw.loop : playMode === 'sequence' ? 'none' : playMode === 'random' ? 'all' : 'one'
  const order = ORDERS.has(raw.order) ? raw.order : 'list'
  return {
    queue,
    ...arrangement,
    index,
    positionSec: Math.round(positionSec * 10) / 10,
    durationSec,
    loop,
    order,
    playMode,
    updatedAt: Math.max(0, Math.round(finiteOr(raw.updatedAt, 0))),
  }
}

// 退出账号时窗口可能没开启恢复，磁盘队列也要像 Folia dropProviderSongs 一样移除旧来源。
// 用行号重排随机表，重复路径仍各自保留原位置。未涉及该来源时不换版本。
function withoutProvider(state, provider) {
  if (!state || !provider) return state
  const prefix = 'online:' + provider + ':'
  const keep = row => row.onlineProvider ? row.onlineProvider !== provider
    : !(typeof row === 'string' ? row : row.path).startsWith(prefix)
  const remap = []
  const queue = []
  state.queue.forEach((row, i) => {
    if (!keep(row)) return
    remap[i] = queue.length
    queue.push(row)
  })
  const baseQueue = state.baseQueue?.filter(keep)
  const music = withoutProvider(state.music, provider)
  if (queue.length === state.queue.length && baseQueue?.length === state.baseQueue?.length && music === state.music) return state
  if (state.podcastMode && !queue.length && music) return music
  const index = remap[state.index] ?? -1
  const next = { ...state, queue, index }
  if (index < 0) next.positionSec = next.durationSec = 0
  if (baseQueue) next.baseQueue = baseQueue
  if (state.baseOrder) next.baseOrder = state.baseOrder.map(i => remap[i]).filter(Number.isInteger)
  if (music) next.music = music
  if (!queue.length) next.podcastMode = false
  return next
}

/**
 * @param {{ dir: string }} options `dir` is `<DSH_HOME>/music`
 */
export function createPlayback({ dir }) {
  const file = join(dir, 'playback.json')
  const progressFile = join(dir, 'playback-progress.json')
  let revision = ''
  // 同一窗口的两个请求可能倒序到达，旧快照不能在清空之后写回。
  const writers = new Map()
  let pending = Promise.resolve()
  /** `undefined` = not read yet, `null` = no usable file. */
  let cache

  async function read() {
    if (cache !== undefined) return cache
    const parsed = await readJsonWithBackup(file)
    const state = sanitizePlayback(parsed)
    revision = typeof parsed?.revision === 'string' ? parsed.revision : ''
    const progress = revision ? await readJsonWithBackup(progressFile) : null
    cache = progress?.revision === revision && revision && state
      ? sanitizePlayback({ ...state, index: progress.index ?? state.index, positionSec: progress.positionSec, durationSec: progress.durationSec, updatedAt: progress.updatedAt })
      : state
    return cache
  }

  function enqueue(task) {
    const run = pending.then(task, task)
    pending = run.catch(() => {})
    return run
  }

  async function write(raw) {
    const next = sanitizePlayback(raw)
    if (next === null) return null
    next.updatedAt = Date.now()
    const token = randomUUID()
    await writeJsonAtomic(file, { ...next, revision: token })
    revision = token
    cache = next
    return next
  }

  return {
    file,
    read: () => enqueue(read),
    write: raw => enqueue(() => write(raw)),
    dropProviderSongs: provider => enqueue(async () => {
      const current = await read()
      const next = withoutProvider(current, provider)
      if (next !== current) await write(next)
    }),
    // 同一版本可只写索引与进度，清空或换队列会让旧版本失效。
    sync: raw => enqueue(async () => {
      if (typeof raw.writer === 'string' && raw.writer.length <= 80 && Number.isSafeInteger(raw.serial)) {
        if ((writers.get(raw.writer) || 0) >= raw.serial) return { stale: true }
        writers.set(raw.writer, raw.serial)
        if (writers.size > 32) writers.delete(writers.keys().next().value)
      }
      if (raw.progressOnly === true) {
        const current = await read()
        if (!current || !revision || raw.revision !== revision) return { needsSnapshot: true }
        const durationSec = Math.max(0, finiteOr(raw.durationSec, 0))
        const positionSec = clamp(finiteOr(raw.positionSec, 0), 0, durationSec || Number.MAX_SAFE_INTEGER)
        const index = Number.isInteger(raw.index) && raw.index >= 0 && raw.index < current.queue.length ? raw.index : current.index
        const patch = { index, positionSec: Math.round(positionSec * 10) / 10, durationSec, updatedAt: Date.now() }
        await writeJsonAtomic(progressFile, { revision, ...patch })
        cache = { ...current, ...patch }
      } else {
        if (!Array.isArray(raw.queue)) return null
        if (!await write(raw)) return null
      }
      return { revision }
    }),
    invalidate() {
      writers.clear()
      revision = ''
      cache = undefined
    },
  }
}

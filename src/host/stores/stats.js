/**
 * Per-track statistics for dsh-music-panel: when a file first entered the
 * library, how many times it was played, how many seconds it was actually
 * played, and (optionally) the last position inside the track.
 *
 * Counting follows the Last.fm / MusicBee convention: a play only counts when
 * the track is longer than 30 seconds and has been played for at least half
 * its duration or 4 minutes (whichever comes first). The caller decides when
 * that threshold is reached; this module only records.
 *
 * Stored next to the settings in `<DSH_HOME>/music/stats.db`. Legacy JSON remains intact.
 *
 * @module dsh-music-panel/stats
 */

import { writeJsonAtomic } from './json-store.js'
import { readFile } from 'node:fs/promises'
import { isAllowedCoverUrl } from '../http/url-safety.js'
import { pathScope } from './stats-scope.js'
import { statsDatabase } from './stats-db.js'
import { join } from 'node:path'

/** Daily buckets older than this many days are dropped. */
const KEEP_DAYS = 365
const KEEP_SESSIONS = 10_000
const PAGE_SIZE = 30

const MIN_PLAY_SECONDS = 30
const FOUR_MINUTES = 240

function pad2(value) {
  return value < 10 ? `0${value}` : String(value)
}

/** Local calendar day, so "last week" matches what the user sees. */
export function dayKey(ts = Date.now()) {
  const date = new Date(ts)
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`
}

function finiteOr(value, fallback) {
  const number = Number(value)
  return Number.isFinite(number) ? number : fallback
}

// 按本地日历计算，夏令时切换时一天未必有 24 小时。
function rangeStart(range, now) {
  const days = range === 'week' ? 7 : range === 'month' ? 30 : range === 'year' ? KEEP_DAYS : 0
  if (!days) return null
  const date = new Date(now)
  date.setDate(date.getDate() - days + 1)
  return dayKey(date)
}

// 只接受已确定来源的曲目。封面随歌曲保存一次，不写入每条播放日志。
function listeningArtwork(path, raw) {
  const provider = /^@stats\/[^/]+\/online:([^:]+):/.exec(path)?.[1]
  if (!provider) return {}
  const validId = id => typeof id === 'string' && /^[\w.:-]{1,512}$/.test(id)
  if (provider === 'navidrome') return validId(raw.coverArtId) ? { coverArtId: raw.coverArtId } : {}
  const url = raw.coverUrl
  if (typeof url !== 'string' || !url || url.length > 2048) return {}
  if (provider === 'fnmusic') {
    const prefix = 'folia-mod://fnmusic/_media/cover?'
    if (!url.startsWith(prefix)) return {}
    const id = new URLSearchParams(url.slice(prefix.length)).get('coverId')
    return validId(id) ? { coverUrl: prefix + 'coverId=' + encodeURIComponent(id) } : {}
  }
  if (!isAllowedCoverUrl(url)) return {}
  // 不保存签名、令牌或片段。网易云的缩略图尺寸可以保留。
  const parsed = new URL(url)
  const size = parsed.searchParams.get('param')
  parsed.search = /^\d{1,4}y\d{1,4}$/.test(size) ? '?param=' + size : ''
  parsed.hash = ''
  return { coverUrl: parsed.href }
}

function labels(raw) {
  const values = {}
  for (const key of ['title', 'artist']) {
    if (typeof raw[key] === 'string' && raw[key].trim()) values[key] = raw[key].trim().slice(0, 300)
  }
  if (raw.durationSec > 0) values.durationSec = finiteOr(raw.durationSec, 0)
  return values
}

function summary(entry, plays, playSeconds, lastPlayedAt) {
  const values = labels(entry)
  if (entry.coverUrl) values.coverUrl = entry.coverUrl
  if (entry.coverArtId) values.coverArtId = entry.coverArtId
  return { ...values, plays, playSeconds, lastPlayedAt }
}

function hoursOf(raw) {
  return Array.from({ length: 24 }, (_, i) => Math.max(0, finiteOr(raw?.[i], 0)))
}

function rounded(value) {
  return Math.round(value * 10) / 10
}

export function validListeningSample(row) {
  return typeof row?.id === 'string' && /^[a-zA-Z0-9_-]{1,90}$/.test(row.id)
    && Number.isFinite(row.seconds) && row.seconds >= 5 && row.seconds <= 86400
}

function sanitizeBucket(raw) {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return null
  const plays = Math.max(0, Math.floor(finiteOr(raw.plays, 0)))
  const seconds = Math.max(0, Math.round(finiteOr(raw.seconds, 0) * 10) / 10)
  const lastAt = Math.max(0, Math.round(finiteOr(raw.lastAt, 0)))
  return { plays, seconds, lastAt }
}

function sanitizeEntry(raw, path) {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return null
  const addedAt = finiteOr(raw.addedAt, 0)
  const plays = Math.max(0, Math.floor(finiteOr(raw.plays, 0)))
  const playSeconds = Math.max(0, Math.round(finiteOr(raw.playSeconds, 0) * 10) / 10)
  const lastPlayedAt = raw.lastPlayedAt === null || raw.lastPlayedAt === undefined
    ? null
    : Math.max(0, Math.round(finiteOr(raw.lastPlayedAt, 0))) || null
  const lastPositionSec = raw.lastPositionSec === null || raw.lastPositionSec === undefined
    ? null
    : Math.max(0, Math.round(finiteOr(raw.lastPositionSec, 0) * 10) / 10)
  const days = {}
  if (raw.days !== null && typeof raw.days === 'object' && !Array.isArray(raw.days)) {
    for (const [key, value] of Object.entries(raw.days)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) continue
      const bucket = sanitizeBucket(value)
      if (bucket !== null) days[key] = bucket
    }
  }
  return {
    ...labels(raw),
    ...listeningArtwork(path, raw),
    addedAt: addedAt > 0 ? addedAt : Date.now(),
    plays,
    playSeconds,
    lastPlayedAt,
    lastPositionSec,
    lyricOffsetMs: Math.max(-60_000, Math.min(60_000, Math.round(finiteOr(raw.lyricOffsetMs, 0)))),
    days,
  }
}

function pruneDays(entry, now = Date.now()) {
  const cutoff = rangeStart('year', now)
  for (const key of Object.keys(entry.days)) {
    if (key < cutoff) delete entry.days[key]
  }
}

function emptyEntry(now = Date.now()) {
  return {
    addedAt: now,
    plays: 0,
    playSeconds: 0,
    lastPlayedAt: null,
    lastPositionSec: null,
    lyricOffsetMs: 0,
    days: {},
  }
}

/**
 * Threshold after which one play is counted (Last.fm / MusicBee default).
 * `durationSec <= 0` means "unknown": the caller should wait for 4 minutes.
 *
 * @param {number} durationSec
 * @returns {number}
 */
export function playThreshold(durationSec) {
  const duration = finiteOr(durationSec, 0)
  if (duration <= 0) return FOUR_MINUTES
  if (duration <= MIN_PLAY_SECONDS) return duration + 0.5
  return Math.min(duration / 2, FOUR_MINUTES)
}

/**
 * @param {{ dir: string }} options `dir` is `<DSH_HOME>/music`
 */
export function createStats({ dir }) {
  const file = join(dir, 'stats.json')
  const database = statsDatabase(dir, KEEP_SESSIONS, dayKey)
  let cache = null
  let loading = null

  async function readLegacy() {
    let unreadable = false
    for (const candidate of [file, file + '.bak']) {
      try {
        const data = JSON.parse(await readFile(candidate, 'utf8'))
        if (data?.tracks && typeof data.tracks === 'object' && !Array.isArray(data.tracks)) return data
        unreadable = true
      } catch (error) {
        if (error.code !== 'ENOENT') unreadable = true
      }
    }
    if (unreadable) throw new Error('无法读取旧收听记录，已停止迁移')
    return null
  }

  async function readStats() {
    const parsed = database?.read() ?? await readLegacy()
    const tracks = Object.create(null)
    const cutoff = rangeStart('year', Date.now())
    // 入库时所有歌曲都占一条。截断会让下一次保存永久丢弃后面的歌曲与会话。
    for (const [path, raw] of Object.entries(parsed?.tracks || {})) {
      const entry = sanitizeEntry(raw, path)
      if (!entry) continue
      pruneDays(entry)
      tracks[path] = entry
    }
    const hourly = {}
    for (const [key, hours] of Object.entries(parsed?.hourly || {})) {
      const [day, scope] = key.split('|')
      if ((day === 'total' && scope) || (/^\d{4}-\d{2}-\d{2}$/.test(day) && day >= cutoff)) hourly[key] = hoursOf(hours)
    }
    const history = []
    for (const row of Array.isArray(parsed?.history) ? parsed.history.slice(-KEEP_SESSIONS) : []) {
      if (!validListeningSample(row) || !tracks[row.path] || !Number.isFinite(row.endedAt)
        || dayKey(row.endedAt) < cutoff) continue
      history.push({
        id: row.id, path: row.path, seconds: row.seconds, counted: row.counted === true,
        startedAt: finiteOr(row.startedAt, row.endedAt), endedAt: row.endedAt,
      })
    }
    return { version: 3, tracks, hourly, hourTotals: hoursOf(parsed?.hourTotals), history }
  }

  async function load() {
    if (!cache) {
      const request = loading ??= readStats()
      const data = await request
      if (loading !== request) return load()
      cache = data
    }
    return cache.tracks
  }

  async function save(paths, session, days) {
    try {
      if (database) database.write(cache, paths, session, days, rangeStart('year', Date.now()))
      else await writeJsonAtomic(file, cache, { compact: true })
    } catch (error) {
      cache = loading = null
      throw error
    }
  }

  function bucketOf(entry, now) {
    const key = dayKey(now)
    if (entry.days[key] === undefined) entry.days[key] = { plays: 0, seconds: 0, lastAt: 0 }
    return entry.days[key]
  }

  // 将本次新增的实际收听秒数按整点切开，避免把跨午夜的进度全算给第二天。
  function addInterval(entry, end, seconds, days, scope) {
    end = Math.round(end / 100) * 100
    let cursor = end - Math.round(seconds * 1000)
    while (cursor < end) {
      const date = new Date(cursor)
      const hour = date.getHours()
      const next = Math.min(end, date.setHours(hour + 1, 0, 0, 0))
      const delta = (next - cursor) / 1000
      const bucket = bucketOf(entry, cursor)
      bucket.seconds = rounded(bucket.seconds + delta)
      bucket.lastAt = next - 1
      // 同一事务写旧版总表和分来源的日/累计时段。历史总表没有来源，不反推旧明细。
      const day = dayKey(cursor)
      for (const key of [day, day + '|' + scope, 'total|' + scope]) {
        days.add(key)
        const hours = cache.hourly[key] ??= hoursOf()
        hours[hour] = rounded(hours[hour] + delta)
      }
      cache.hourTotals[hour] = rounded(cache.hourTotals[hour] + delta)
      cursor = next
    }
  }

  return {
    /** Register every path the library scan just saw; returns the map. */
    async ensure(paths) {
      const tracks = await load()
      const now = Date.now()
      const dirty = []
      for (const path of paths) {
        if (tracks[path] === undefined) {
          tracks[path] = emptyEntry(now)
          dirty.push(path)
        }
      }
      if (dirty.length) await save(dirty)
      return tracks
    },

    async get(path) {
      const tracks = await load()
      return tracks[path] ?? null
    },

    /** Count one qualifying play (the caller applies the Last.fm threshold). */
    async recordPlay(path) {
      const tracks = await load()
      const entry = tracks[path] ?? emptyEntry()
      const now = Date.now()
      entry.plays = (Number(entry.plays) || 0) + 1
      entry.lastPlayedAt = now
      const bucket = bucketOf(entry, now)
      bucket.plays += 1
      bucket.lastAt = now
      pruneDays(entry, now)
      tracks[path] = entry
      await save([path])
      return { ...entry }
    },

    /** Add actually-listened seconds (never seeks or paused time). */
    async addPlayTime(path, seconds) {
      const value = finiteOr(seconds, 0)
      if (value <= 0) return null
      const tracks = await load()
      const entry = tracks[path] ?? emptyEntry()
      const now = Date.now()
      entry.playSeconds = Math.round((entry.playSeconds + value) * 10) / 10
      entry.lastPlayedAt = now
      const bucket = bucketOf(entry, now)
      bucket.seconds = Math.round((bucket.seconds + value) * 10) / 10
      bucket.lastAt = now
      pruneDays(entry, now)
      tracks[path] = entry
      await save([path])
      return { ...entry }
    },

    // 进度是这个会话的累计值。暂停、重试与乱序到达都只增加尚未记过的部分。
    async listen(path, sample) {
      if (!validListeningSample(sample)) return false
      const tracks = await load()
      const now = Date.now()
      const seconds = rounded(sample.seconds)
      const { history } = cache
      const previous = history.findLast(row => row.id === sample.id)
      if (previous && previous.path !== path) return false
      const delta = rounded(seconds - (previous?.seconds || 0))
      const count = !previous?.counted && sample.counted === true
      if (delta < 0 || (delta === 0 && !count)) return true
      const entry = tracks[path] ??= emptyEntry(now)
      Object.assign(entry, labels(sample), listeningArtwork(path, sample))
      entry.playSeconds = rounded(entry.playSeconds + delta)
      entry.lastPlayedAt = now
      const days = new Set()
      addInterval(entry, now, delta, days, pathScope(path))
      if (count) {
        entry.plays++
        const bucket = bucketOf(entry, now)
        bucket.plays++
        bucket.lastAt = now
      }
      pruneDays(entry, now)
      if (previous) {
        previous.seconds = seconds
        previous.endedAt = now
        previous.counted ||= count
      } else {
        const cutoff = rangeStart('year', now)
        for (const key of Object.keys(cache.hourly)) {
          if (key < cutoff) delete cache.hourly[key]
        }
        history.push({ id: sample.id, path, startedAt: now - seconds * 1000, endedAt: now, seconds, counted: count })
        cache.history = history.filter(row => dayKey(row.endedAt) >= cutoff).slice(-KEEP_SESSIONS)
      }
      await save([path], previous || history.at(-1), days)
      return true
    },

    async activity(range = 'all', offset = 0, view) {
      await load()
      const now = Date.now()
      const today = dayKey(now)
      const cutoff = rangeStart(range, now)
      // 全部音乐沿用原始总数，仅扣除当前不可见的账号。单一来源只使用可归属时段。
      const all = !view || view.all
      const hours = all && !cutoff ? cache.hourTotals.slice() : hoursOf()
      for (const [key, row] of Object.entries(cache.hourly)) {
        const [day, scope] = key.split('|')
        if (cutoff ? (day < cutoff || day > today) : day !== 'total') continue
        if (!scope && !all) continue
        if (scope && (!view || view.includes(scope) === all)) continue
        const sign = scope && all ? -1 : 1
        for (let i = 0; i < 24; i++) hours[i] += sign * row[i]
      }
      const since = cutoff || rangeStart('year', now)
      const rows = cache.history.filter(row => {
        const day = dayKey(row.endedAt)
        return day >= since && day <= today && (!view || view.project(row.path) !== null)
      }).sort((a, b) => b.endedAt - a.endedAt)
      const start = Math.max(0, Math.trunc(finiteOr(offset, 0)))
      const history = rows.slice(start, start + PAGE_SIZE).map(({ path, startedAt, endedAt, seconds }) => (
        { path: view ? view.project(path) : path, startedAt, endedAt, seconds }
      ))
      return { hours: hours.map(value => Math.max(0, rounded(value))), history, historyTotal: rows.length, offset: start, pageSize: PAGE_SIZE }
    },

    /** Per-track resume point, used when "remember per track" is enabled. */
    async setPosition(path, seconds) {
      const value = finiteOr(seconds, -1)
      if (value < 0) return null
      const tracks = await load()
      const entry = tracks[path] ?? emptyEntry()
      entry.lastPositionSec = Math.round(value * 10) / 10
      tracks[path] = entry
      await save([path])
      return { ...entry }
    },

    /** Lyrics timing offset in milliseconds (positive = lyrics appear later). */
    async setLyricOffset(path, offsetMs) {
      const value = Math.round(finiteOr(offsetMs, 0))
      const clamped = Math.max(-60_000, Math.min(60_000, value))
      const tracks = await load()
      const entry = tracks[path] ?? emptyEntry()
      entry.lyricOffsetMs = clamped
      tracks[path] = entry
      await save([path])
      return { ...entry }
    },

    /** Aggregate active tracks over 7/30/365 local calendar days or all time. */
    async summarize(range = 'all', view) {
      const tracks = await load()
      const now = Date.now()
      const since = rangeStart(range, now)
      const today = dayKey(now)
      const out = {}
      for (const [key, entry] of Object.entries(tracks)) {
        if (!entry.plays && !entry.playSeconds) continue
        const path = view ? view.project(key) : key
        if (path === null) continue
        if (since === null) {
          out[path] = summary(entry, entry.plays, entry.playSeconds, entry.lastPlayedAt)
          continue
        }
        let plays = 0
        let seconds = 0
        let lastAt = 0
        for (const [day, bucket] of Object.entries(entry.days)) {
          if (day < since || day > today) continue
          plays += bucket.plays
          seconds += bucket.seconds
          if (bucket.lastAt > lastAt) lastAt = bucket.lastAt
        }
        if (plays > 0 || seconds > 0) {
          out[path] = summary(entry, plays, rounded(seconds), lastAt || entry.lastPlayedAt)
        }
      }
      return out
    },

    // 热启动仅取曲库所需的两个字段。已装载的实例直接复用内存，旧 JSON 仍走统一的校验。
    async librarySnapshot() {
      if (!cache && !loading) {
        const summary = database?.read(true)
        if (summary) return summary
      }
      return load()
    },

    /** In-memory view; the file is read once per process. */
    async snapshot() {
      return { ...(await load()) }
    },

    invalidate() {
      loading = null
      cache = null
    },
  }
}

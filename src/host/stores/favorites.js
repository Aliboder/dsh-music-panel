/**
 * Favourite tracks ("我喜欢") for dsh-music-panel.
 *
 * A tiny ordered map path → addedAt, stored in
 * `<DSH_HOME>/music/favorites.json`. Keeping it separate from playlists means
 * the heart button never creates or mutates a user playlist, matching how
 * NetEase/Spotify treat "liked songs" as a first-class collection.
 *
 * @module dsh-music-panel/favorites
 */

import { readJsonWithBackup, writeJsonAtomic } from './json-store.js'
import { join } from 'node:path'

const MAX_FAVORITES = 20_000

function finiteOr(value, fallback) {
  const number = Number(value)
  return Number.isFinite(number) ? number : fallback
}

/**
 * @param {unknown} raw
 * @returns {Record<string, number>}
 */
export function sanitizeFavorites(raw) {
  const source = raw !== null && typeof raw === 'object' && !Array.isArray(raw)
    ? raw.favorites !== undefined && typeof raw.favorites === 'object' ? raw.favorites : raw
    : {}
  const out = {}
  let size = 0
  for (const [path, value] of Object.entries(source ?? {})) {
    if (typeof path !== 'string' || path === '') continue
    const addedAt = finiteOr(value, 0)
    out[path] = addedAt > 0 ? addedAt : Date.now()
    if (++size >= MAX_FAVORITES) break
  }
  return out
}

/**
 * @param {{ dir: string }} options `dir` is `<DSH_HOME>/music`
 */
export function createFavorites({ dir }) {
  const file = join(dir, 'favorites.json')
  /** `undefined` = not read yet. */
  let cache

  async function load() {
    if (cache !== undefined) return cache
    const data = await readJsonWithBackup(file)
    if (cache === undefined) cache = sanitizeFavorites(data)
    return cache
  }

  // 与歌单一样，串行执行整个读改写过程。保存失败时不能污染内存。
  let tail = Promise.resolve()
  function change(paths, target) {
    const result = tail.then(async () => {
      const previous = await load()
      const next = { ...previous }
      const favorite = target ?? !Object.hasOwn(previous, paths[0])
      const now = Date.now()
      let changed = 0
      for (const path of paths) {
        if (Object.hasOwn(next, path) === favorite) continue
        if (favorite) next[path] = now
        else delete next[path]
        changed++
      }
      if (changed) {
        if (Object.keys(next).length > MAX_FAVORITES) throw new RangeError('FAVORITES_LIMIT')
        await writeJsonAtomic(file, { version: 1, favorites: next })
        if (cache === previous) cache = next
      }
      return { favorite, changed, favorites: list() }
    })
    tail = result.catch(() => {})
    return result
  }

  function list() {
    return Object.entries(cache ?? {})
      .map(([path, addedAt]) => ({ path, addedAt }))
      .sort((left, right) => right.addedAt - left.addedAt)
  }

  return {
    file,
    /** Newest first. */
    async list() {
      await load()
      return list()
    },
    async has(path) {
      await load()
      return cache[path] !== undefined
    },
    /** Toggle one track; returns the new state and the full list. */
    toggle(path) {
      return change([path])
    },
    setMany(paths, favorite) {
      if (typeof favorite !== 'boolean') throw new TypeError('favorite must be a boolean')
      return change(paths, favorite)
    },
    async snapshot() {
      await load()
      return { ...cache }
    },
    invalidate() {
      cache = undefined
    },
  }
}

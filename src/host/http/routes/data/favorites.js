/**
 * 收藏：列表与切换。
 *
 * 一个域一个叶，沿用既有约定——
 * handleXxxRoutes(ctx, req, res, route)，命中返回 true，用 ok/err 包装响应。
 */
import { fail, readJson, sendJson } from '../../http.js'

function ok(res, ...args) { sendJson(res, ...args); return true }
function err(res, ...args) { fail(res, ...args); return true }

export async function handleDataFavoritesRoutes(ctx, req, res, route) {
  const { settings, resolveTrack, favorites } = ctx
  const { pathname, method } = route

  if (pathname === '/favorites' && method === 'GET') {
    const list = favorites === undefined ? [] : await favorites.list()
    return ok(res, 200, { ok: true, favorites: list })
  }

  if ((pathname === '/favorites' || pathname === '/favorites/set') && method === 'POST') {
    const batch = pathname === '/favorites/set'
    if (favorites === undefined) return err(res, 503, 'UNAVAILABLE', '收藏未启用')
    let body
    try {
      body = await readJson(req, batch ? 4 * 1024 * 1024 : undefined)
    } catch {
      return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
    }
    const { roots } = await settings.read()
    try {
      if (!batch) {
        const file = await resolveTrack(body?.path, roots)
        if (file === null) return err(res, 404, 'NOT_FOUND', '文件不在已配置的音乐目录内')
        const { favorite, favorites: list } = await favorites.toggle(file)
        return ok(res, 200, { ok: true, favorite, favorites: list })
      }
      const { paths, favorite } = body ?? {}
      if (!Array.isArray(paths) || !paths.length || paths.length > 256 || typeof favorite !== 'boolean' ||
          paths.some(path => typeof path !== 'string' || !path || path.length > 4096)) {
        return err(res, 400, 'BAD_FAVORITES', '请指定歌曲和收藏状态')
      }
      const distinct = [...new Set(paths)]
      const files = new Set()
      let skipped = 0
      for (let i = 0; i < distinct.length; i += 8) {
        const resolved = await Promise.all(distinct.slice(i, i + 8).map(path => resolveTrack(path, roots)))
        for (const file of resolved) {
          if (file) files.add(file)
          else skipped++
        }
      }
      const result = await favorites.setMany([...files], favorite)
      return ok(res, 200, { ok: true, ...result, skipped })
    } catch (error) {
      if (error?.message === 'FAVORITES_LIMIT') return err(res, 409, 'FAVORITES_LIMIT', '已达收藏数量上限')
      throw error
    }
  }

  return false
}

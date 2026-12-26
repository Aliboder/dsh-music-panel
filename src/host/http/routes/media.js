/**
 * 媒体库路由：列表、版本号、音频流与内嵌封面。
 *
 * 命中返回 true；resolveTrack/sendStream/sendCover 由 ctx 注入。
 */
import { fail, sendJson, readJson } from '../http.js'

function ok(res, ...args) { sendJson(res, ...args); return true }
function err(res, ...args) { fail(res, ...args); return true }

export async function handleMediaRoutes(ctx, req, res, route) {
  const { settings, library, libraryRevisionOf, resolveTrack, sendStream, sendCover } = ctx
  const { pathname, method, params } = route
    if (pathname === '/library' && (method === 'GET' || method === 'HEAD')) {
      const config = await settings.read()
      const root = params.get('root')
      if (root && !config.roots.includes(root)) return err(res, 400, 'BAD_ROOT', '音乐目录已变更')
      const result = await library.scan({
        ...(root ? { roots: [root] } : {}),
        refresh: params.get('refresh') === '1',
        background: params.get('background') === '1',
        current: params.get('current') === '1',
      })
      return ok(res, 200, { ok: true, config, ...result })
    }

    if (pathname === '/library/artwork' && method === 'POST') {
      try {
        const input = await readJson(req, 12 * 1024 * 1024)
        return ok(res, 200, { ok: true, id: await library.saveArtwork(input) })
      } catch (error) { return err(res, 400, 'BAD_ARTWORK', error.message) }
    }
    if (pathname === '/library/artwork' && method === 'GET') {
      const data = await library.readArtwork(params.get('id'))
      if (!data) return err(res, 404, 'NO_ARTWORK', '未找到封面')
      res.writeHead(200, { 'content-type': 'image/webp', 'content-length': data.length,
        'cache-control': 'private, no-cache', 'x-content-type-options': 'nosniff' })
      res.end(data)
      return true
    }
    if (pathname === '/library/organize' && method === 'POST') {
      let input
      try { input = await readJson(req, 16 * 1024 * 1024) }
      catch { return err(res, 400, 'BAD_JSON', '整理内容无效或过大，请分批处理') }
      try { return ok(res, 200, { ok: true, count: await library.organize(input) }) }
      catch (error) { return err(res, 409, 'LIBRARY_CHANGED', error.message) }
    }

    if (pathname === '/library/rebuild' && method === 'POST') {
      const result = await library.scan({ rebuild: true, background: true })
      return ok(res, 200, { ok: true, config: await settings.read(), ...result })
    }

    // 首次索引、启动校验以及目录变化共用同一个进度/版本号。
    if (pathname === '/library/revision' && method === 'GET') {
      const state = library?.status?.() || { revision: Number(libraryRevisionOf()) || 0 }
      return ok(res, 200, { ok: true, ...state })
    }

    if (pathname === '/stream' && (method === 'GET' || method === 'HEAD')) {
      const config = await settings.read()
      const file = await resolveTrack(params.get('path'), config.roots)
      if (file === null) return err(res, 404, 'NOT_FOUND', '文件不在已配置的音乐目录内')
      return await sendStream(req, res, file)
    }

    if (pathname === '/cover' && method === 'GET') {
      const config = await settings.read()
      const file = await resolveTrack(params.get('path'), config.roots)
      if (file === null) return err(res, 404, 'NOT_FOUND', '文件不在已配置的音乐目录内')
      return await sendCover(res, file, params)
    }
  return false
}

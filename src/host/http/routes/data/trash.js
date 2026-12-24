/**
 * 回收站：移入、列表、恢复（文件进插件自己的 trash 目录，不直接删）。
 *
 * 一个域一个叶，沿用既有约定——
 * handleXxxRoutes(ctx, req, res, route)，命中返回 true，用 ok/err 包装响应。
 */
import { stat } from 'node:fs/promises'
import { fail, readJson, sendJson } from '../../http.js'
import { trashSummary } from '../../../services/media/trash.js'

function ok(res, ...args) { sendJson(res, ...args); return true }
function err(res, ...args) { fail(res, ...args); return true }

export async function handleDataTrashRoutes(ctx, req, res, route) {
  const { settings, resolveTrack, trash } = ctx
  const { pathname, method } = route

  // Move files into the plugin trash instead of deleting them, so duplicate
  // cleanup stays recoverable.
  if (pathname === '/remove' && method === 'POST') {
    let body
    try {
      body = await readJson(req, 8 * 1024 * 1024)
    } catch {
      return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
    }
    if (body?.confirm !== 'move-to-trash') return err(res, 400, 'CONFIRM_REQUIRED', '请明确确认将磁盘文件移到插件回收站')
    const config = await settings.read()
    const list = Array.isArray(body.paths) ? [...new Set(body.paths)] : []
    if (list.length === 0) return err(res, 400, 'NO_PATHS', '没有要删除的文件')
    const moved = []
    const failed = []
    for (const raw of list) {
      if (typeof raw !== 'string') continue
      const file = await resolveTrack(raw, config.roots)
      if (file === null) {
        failed.push({ path: raw, error: '不在音乐目录内' })
        continue
      }
      let info
      try {
        info = await stat(file)
      } catch {
        failed.push({ path: raw, error: '文件不存在' })
        continue
      }
      if (!info.isFile()) {
        failed.push({ path: raw, error: '不是文件' })
        continue
      }
      try {
        await trash.moveIn(file, raw)
        moved.push(raw)
      } catch (error) {
        failed.push({
          path: raw,
          error: error instanceof Error ? error.message : '移动失败',
        })
      }
    }
    if (moved.length && ctx.library?.scan) await ctx.library.scan({ refresh: true, removedPaths: moved })
    return ok(res, 200, { ok: true, moved, failed, trash: trash.dir })
  }

  if (pathname === '/trash' && method === 'GET') {
    try {
      if (route.params.get('summary') === '1') {
        const { count, revision } = await trashSummary(trash.dir)
        return ok(res, 200, { ok: true, count, revision })
      }
      return ok(res, 200, { ok: true, entries: await trash.list() })
    } catch (error) {
      return err(res, 500, 'TRASH_FAILED', String(error?.message ?? error))
    }
  }

  if (pathname === '/trash/restore' && method === 'POST') {
    let body
    try {
      body = await readJson(req, 8 * 1024 * 1024)
    } catch {
      return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
    }
    if (Array.isArray(body?.ids)) {
      const restored = []
      const failed = []
      for (const id of new Set(body.ids)) {
        try {
          const { path } = await trash.restore(id)
          restored.push({ id, path })
        } catch (error) {
          failed.push({ id, error: String(error?.message ?? error) })
        }
      }
      return ok(res, 200, { ok: true, restored, failed })
    }
    try {
      const result = await trash.restore(typeof body?.id === 'string' ? body.id : '')
      return ok(res, 200, { ok: true, path: result.path })
    } catch (error) {
      const code = error?.code === 'BAD_ID' ? 400 : error?.code === 'NOT_FOUND' ? 404 : error?.code === 'NO_PATH' ? 409 : 500
      return err(res, code, String(error?.code ?? 'RESTORE_FAILED'), String(error?.message ?? error))
    }
  }

  return false
}

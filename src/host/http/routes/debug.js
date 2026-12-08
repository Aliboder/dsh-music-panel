/**
 * 客户端歌词管线的诊断报告（内存里保留最近 40 条）。
 */
import { fail, readJson, sendJson } from '../http.js'

function ok(res, ...args) { sendJson(res, ...args); return true }
function err(res, ...args) { fail(res, ...args); return true }

export async function handleDebugRoutes(ctx, req, res, route) {
  const { debugReports } = ctx
  const { pathname, method } = route
    if (pathname === '/debug/report' && method === 'POST') {
      let body
      try {
        body = await readJson(req)
      } catch {
        return err(res, 400, 'BAD_JSON', '请求体不是合法 JSON')
      }
      debugReports.push({ at: Date.now(), report: body })
      while (debugReports.length > 40) debugReports.shift()
      return ok(res, 200, { ok: true })
    }

    if (pathname === '/debug/report' && method === 'GET') {
      return ok(res, 200, { ok: true, reports: debugReports })
    }

  return false
}

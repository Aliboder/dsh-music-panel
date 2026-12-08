/**
 * 模型工具的控制队列：面板轮询它，取走并执行。
 *
 * 从 routes.js 的内联路由拆出（批次 4）。这条路由只做「取走」，真正的执行在客户端。
 */
import { sendJson } from '../http.js'

export async function handleControlRoutes(ctx, req, res, route) {
  const { pathname, method } = route
  if (pathname === '/control/pending' && method === 'GET') {
    return sendJson(res, 200, { ok: true, actions: takeControls() })
  }
  return false
}

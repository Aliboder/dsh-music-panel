/** 本机选中文件的内容随请求交给 Host。不接受路径、下载链接或任意 RPC。 */
import { fail, readJson, sendJson } from '../../http.js'

const reasons = new Set(['browser', 'too-large', 'too-many', 'not-a-script', 'no-platform', 'load-failed', 'unreadable', 'disabled', 'invalid'])

export async function handleLxMusic(lxmusic, req, res, method) {
  if (!lxmusic) return fail(res, 503, 'LX_UNAVAILABLE', '洛雪音源未加载')
  if (method === 'GET') return sendJson(res, 200, { ok: true, ...lxmusic.state() })
  if (method !== 'POST') return fail(res, 405, 'BAD_METHOD', '此操作需要 POST')
  if (req.headers['content-type']?.split(';')[0].trim() !== 'application/json') {
    return fail(res, 415, 'BAD_TYPE', '需要 JSON 请求')
  }
  let body
  try {
    // 原文上限由 Folia 按 UTF-8 检查。为 JSON 转义留出空间。
    body = await readJson(req, 8 * 1024 * 1024)
  } catch {
    return fail(res, 400, 'BAD_JSON', '无法读取脚本请求')
  }
  try {
    const state = await lxmusic.command(body?.action, body)
    return sendJson(res, 200, { ok: true, ...state })
  } catch (error) {
    const reason = reasons.has(error?.reason) ? error.reason : 'failed'
    return fail(res, 400, 'LX_' + reason, '洛雪音源操作失败')
  }
}

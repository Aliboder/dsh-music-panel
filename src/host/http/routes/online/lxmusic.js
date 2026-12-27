/** 本机选中文件的内容随请求交给 Host。不接受路径、下载链接或任意 RPC。 */
import { fail, readJson, sendJson } from '../../http.js'
import { sniffAudioMime } from './stream.js'

const reasons = new Set(['browser', 'too-large', 'too-many', 'not-a-script', 'no-platform', 'load-failed', 'unreadable', 'disabled', 'invalid', 'busy'])

// 只查音响校准信号。找不到已知测试音时报告未测到，不能随意取第一条搜索结果。
const signals = {
  kw: ['1khz', /^(?:1khz UL实验室专用|Sinuston 1kHz 0dB Links)$/i],
  kg: ['1khz 正弦波', /^1khz正弦波\s*0db$/i],
  tx: ['1khz 正弦波', /^1khz正弦波\s*0db$/i],
  wy: ['1000Hz', /^1 000 hz$/i],
}

export async function inspectLxPlatform(runtime, platform, signal) {
  const { capabilities, describeFailure } = runtime.definition
  const [query, title] = signals[platform]
  let stage = 'search'
  try {
    const page = await capabilities['search@1'].searchSongs(query, 20, 0)
    const song = page.items.find(row => row.id.startsWith(platform + ':') && title.test(row.title.trim()))
    if (!song) return { stage, case: 'no-sample' }
    signal.throwIfAborted()
    stage = 'resolve'
    const stream = await capabilities['playback.audio@1'].getAudioSource(song, 'standard')
    signal.throwIfAborted()
    stage = 'stream'
    const response = await runtime.open(stream.url, { headers: { Range: 'bytes=0-4095' }, signal })
    if (!response.ok || !response.body) {
      await response.body?.cancel()
      return { stage, case: response.status === 429 ? 'retry-later' : 'lx-upstream' }
    }
    // 服务器可能忽略 Range。只读容器标识，拿齐即断开，不交给播放器或音频缓存。
    const reader = response.body.getReader()
    const head = Buffer.alloc(16)
    let size = 0
    try {
      while (size < head.length) {
        const { done, value } = await reader.read()
        if (done) break
        const part = value.subarray(0, head.length - size)
        head.set(part, size)
        size += part.length
      }
    } finally { await reader.cancel().catch(() => {}) }
    if (!sniffAudioMime(head.subarray(0, size))) return { stage, case: 'lx-non-audio' }
    return { stage: 'ready', quality: stream.quality }
  } catch (error) {
    const detail = stage === 'resolve' && describeFailure('audio', error)
    if (detail?.case) return { stage, case: detail.case }
    if (signal.aborted || error?.name === 'TimeoutError') return { stage, case: 'lx-timeout' }
    if (error?.code === 'rate-limited' || error?.httpStatus === 429) return { stage, case: 'retry-later' }
    return { stage, case: stage === 'search' ? 'catalog-error' : 'unreachable' }
  }
}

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
    if (body?.action === 'probe') {
      const controller = new AbortController()
      const stop = () => controller.abort()
      const start = performance.now()
      res.once?.('close', stop)
      try {
        const result = await lxmusic.withProbe(body.scriptId, body.platform, controller.signal, inspectLxPlatform)
        if (!res.destroyed) sendJson(res, 200, { ok: true, result: { ...result, elapsedMs: Math.round(performance.now() - start) } })
        return
      } finally { res.removeListener?.('close', stop) }
    }
    const state = await lxmusic.command(body?.action, body)
    return sendJson(res, 200, { ok: true, ...state })
  } catch (error) {
    if (res.destroyed) return
    const reason = reasons.has(error?.reason) ? error.reason : 'failed'
    return fail(res, 400, 'LX_' + reason, '洛雪音源操作失败')
  }
}

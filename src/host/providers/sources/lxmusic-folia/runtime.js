/**
 * Folia lxmusic 的 main / client 接线。RPC 名只在 Host 内使用，浏览器拿不到脚本原文、
 * 脚本返回的原始 URL 或任意调用 RPC 的能力。
 */
import { Readable } from 'node:stream'
import {
  activate, createLxSource, createLxTransport, createLxWindows, createSourceError, withUpload,
} from '../../../vendor/lxmusic-folia/source.bundle.mjs'

const MEDIA = 'folia-mod://lxmusic/_media/stream/'
const platformLabels = { kw: '酷我', kg: '酷狗', tx: 'QQ 音乐', wy: '网易云' }

export function createLxRuntime({ storage, fetchCatalog = fetch, windows = createLxWindows() }) {
  const handlers = new Map()
  const unload = []
  let state = null
  let readStream
  let picked = null
  let closed = false
  activate({
    storage, windows,
    net: { session: windows.session, fetch: fetchCatalog },
    rpc: { handle: (name, fn) => handlers.set(name, fn) },
    dialog: { pickFile: async () => picked },
    media: {
      url: (_kind, path) => MEDIA + path,
      serve: (_kind, fn) => { readStream = fn },
    },
    // 上游错误可能含第三方脚本输出和带签名的地址，不进入插件日志。
    log: { warn() {} },
    onBeforeUnload(fn) { unload.push(fn) },
  })

  const transport = createLxTransport({
    async call(name, ...args) {
      if (closed) throw new Error('LX closed')
      const result = await handlers.get(name)(...args)
      if (closed) throw new Error('LX closed')
      if (!result.ok) {
        if (result.message.includes('LX_BROWSER_UNAVAILABLE')) result.code = 'import:browser'
        result.message = 'LX Music: ' + result.code
      }
      return result
    },
    error: createSourceError,
  })
  const definition = createLxSource({
    transport,
    text: key => key.startsWith('explore.charts.') ? (platformLabels[state?.platform] || '') + '榜单' : '洛雪音源',
    isConfigured: () => Boolean(state?.activeId && !closed),
    platform: () => state?.platform,
    platforms: () => state?.platforms ?? [],
  })

  return {
    definition,
    async read() {
      state = await transport.request('state')
      return state
    },
    async importScript(fileName, code) {
      return withUpload(fileName, code, async file => {
        picked = file
        try {
          state = await transport.request('importScript')
          return state
        } finally { picked = null }
      })
    },
    async command(name, value) {
      if (!['selectScript', 'removeScript', 'setPlatform'].includes(name)) throw new Error('Unknown LX command')
      state = await transport.request(name, value)
      return state
    },
    async open(url, { headers, signal } = {}) {
      if (closed || !url.startsWith(MEDIA)) return new Response(null, { status: 410 })
      const query = { once: new URL(url).searchParams.get('once') }
      const answer = await readStream({ query, range: new Headers(headers).get('range') })
      if (!answer.body) return new Response(null, { status: answer.status })
      const body = answer.body
      const abort = () => body.destroy()
      if (closed || signal?.aborted) {
        abort()
        return new Response(null, { status: 410 })
      }
      signal?.addEventListener('abort', abort, { once: true })
      body.once('close', () => signal?.removeEventListener('abort', abort))
      return new Response(Readable.toWeb(body), { status: answer.status, headers: answer.headers })
    },
    async dispose() {
      closed = true
      for (const fn of unload.splice(0)) fn()
      await windows.dispose()
    },
  }
}

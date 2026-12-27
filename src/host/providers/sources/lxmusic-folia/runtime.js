/**
 * Folia lxmusic 的 main / client 接线。RPC 名只在 Host 内使用，浏览器拿不到脚本原文、
 * 脚本返回的原始 URL 或任意调用 RPC 的能力。
 */
import { Readable } from 'node:stream'
import {
  activate, createLxSource, createLxTransport, createLxWindows, createSourceError, searchQQSongs, withUpload,
  createScriptLibrary, parseSongId, pickLxQuality, QUALITY_TO_LX, LX_TO_QUALITY,
} from '../../../vendor/lxmusic-folia/source.bundle.mjs'

const MEDIA = 'folia-mod://lxmusic/_media/stream/'
const platformLabels = { kw: '酷我', kg: '酷狗', tx: 'QQ 音乐', wy: '网易云' }
const AUDIO_ERROR = 'LX Music audio: '

// Folia 把脚本异常及出口拒绝都翻译为 not-playable。在丢弃原文之前只保留固定分类，
// 不把第三方脚本的输出、地址或调用栈传到客户端和诊断日志。
function audioFailure(result) {
  const line = result.message.slice(0, 2048).split('\n', 1)[0].replace(/^(?:page\.evaluate: )?(?:Error: )?/, '').trim()
  if (result.code === 'blocked' || line.includes('egress blocked (')) return 'lx-blocked'
  if (result.code === 'unsupported') return 'lx-platform'
  if (result.code === 'invalid-response') return 'lx-address'
  if (line.includes('LX_BROWSER_UNAVAILABLE') || line.startsWith('browserType.launch:')) return 'lx-browser'
  if (result.code === 'unavailable') return 'not-configured'
  // 多个候选的错误会合成一行。优先报告已经拿到地址后发生的校验失败，
  // 否则同一行里某个备用接口的超时或 403 会盖过真正的媒体问题。
  if (line.includes('返回的是短片段或提示音')) return 'lx-short'
  if (line.includes('返回的不是音频')) return 'lx-non-audio'
  if (/rate limited \(|\btoo many requests\b|HTTP 429\b|接口限流|冷却中/i.test(line)) return 'retry-later'
  if (/timed out|did not answer|ETIMEDOUT|超时|取链超过|总等待时间已用完/i.test(line)) return 'lx-timeout'
  if (/HTTP 40[13]\b|^block ip$/i.test(line)) return 'lx-refused'
  // 星海等脚本会用自己的错误替换底层网络错误。这里描述的是脚本的服务，不涉及平台账号登录。
  if (/HTTP 5\d\d\b|接口未返回 JSON|接口返回空数据|获取服务器令牌失败|^internal server error$/i.test(line)) return 'lx-upstream'
  if (/\b(?:ENOTFOUND|EAI_AGAIN|ECONNREFUSED|ECONNRESET|ENETUNREACH)\b/.test(line)) return 'unreachable'
  // 限定完整错误，避免把包含音质字样的鉴权、权限或限流拒绝当成换档信号。
  if (/^(?:unsupported (?:audio )?quality|quality (?:not (?:available|supported)|unavailable))[.!]?$/i.test(line) ||
      /^(?:(?:该|当前|此)?音质(?:暂时?)?(?:不可用|不支持|不存在)|不支持(?:该|当前|此|的)?音质)[。！!.]?$/.test(line)) return 'lx-quality'
  return 'lx-script'
}

async function alternateQuality(storage, activeId, song, quality) {
  // 正在浏览的平台可能不是队列里这首歌的平台。只从原脚本对该曲所属平台的声明挑选。
  const parsed = parseSongId(song.id)
  if (!parsed || !activeId) return
  const { active } = await createScriptLibrary(storage).state()
  if (active?.id !== activeId) return
  const levels = active.sources[parsed.platform]?.qualities ?? []
  const current = pickLxQuality(QUALITY_TO_LX[quality] ?? '320k', levels)
  const other = pickLxQuality('128k', levels.filter(level => level !== current))
  return other ? LX_TO_QUALITY[other] : undefined
}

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
      const snapshot = state
      const handler = handlers.get(name)
      let result = await handler(...args)
      // 脚本声明的是平台支持的档位，单曲仍可能缺档。只补一次，且不跨脚本或平台重试。
      if (name === 'audio' && !result.ok && !closed && state === snapshot && audioFailure(result) === 'lx-quality') {
        const fallback = await alternateQuality(storage, snapshot?.activeId, args[0], args[1])
        if (fallback && !closed && state === snapshot) result = await handler(args[0], fallback)
      }
      if (closed) throw new Error('LX closed')
      if (!result.ok) {
        if (name === 'audio') return { ...result, message: AUDIO_ERROR + audioFailure(result) }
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
  definition.describeFailure = (operation, error) =>
    operation === 'audio' && error?.message?.startsWith(AUDIO_ERROR)
      ? { case: error.message.slice(AUDIO_ERROR.length) } : null

  // 旧的 client_search_cp 已实测返回 HTTP 500。沿用 Folia QQ 的匿名搜歌，
  // 再经洛雪 songs@1 按 songmid 严格映射；绝不借用 QQ 音源的登录态。
  const search = definition.capabilities['search@1']
  const songs = definition.capabilities['songs@1']
  const primary = search.searchSongs
  search.searchSongs = async (query, limit, offset) => {
    const active = state?.activeId
    const platform = state?.platform
    try {
      return await primary(query, limit, offset)
    } catch (error) {
      if (closed || !active || platform !== 'tx' || state.activeId !== active || state.platform !== platform ||
          !['network', 'unavailable', 'invalid-response'].includes(error.code)) throw error
      const rows = await searchQQSongs(query, Math.floor(offset / limit) + 1, limit)
      if (closed || state.activeId !== active || state.platform !== platform) throw error
      const converted = await songs.getCounterparts(rows.map(row => ({
        sourceId: 'qq', id: row.id, publicId: row.publicId, title: row.title, durationMs: row.durationMs,
        artists: row.artists.map(artist => artist.name), album: row.album?.name, coverUrl: row.coverUrl || row.album?.coverUrl,
      })))
      const items = converted.flatMap((song, index) => {
        if (!song) return []
        const { albumMid, mediaMid } = rows[index].data ?? {}
        return [{ ...song, data: { ...song.data, albumMid, mediaMid } }]
      })
      return { items, hasMore: rows.length === limit }
    }
  }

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

/** 飞牛音乐的 RPC、会话和媒体均留在 Host。DSH 只收曲目、封面标识和账号摘要。 */
import { createFoliaFnmusic, fnmusicRequest, normalizeFnMusicSong } from '../../../vendor/fnmusic-folia/source.bundle.mjs'
import { createFoliaSource } from '../folia-bridge/bridge.js'
import { songOf } from '../folia-bridge/dto.js'

const id = 'fnmusic'
export const sourceModule = {
  id,
  activate({ dir, language, sources, onDispose }) {
    let runtime, stopped = false, epoch = 0
    let pending = Promise.resolve()
    function serialize(fn) {
      const task = pending.then(fn)
      pending = task.catch(() => {})
      return task
    }
    function start() {
      const instance = createFoliaFnmusic({ dir, language: language || 'zh-CN' })
      runtime = instance
      const { definition, handlers, host } = instance
      const source = createFoliaSource({ sourceId: id, definition, texts: host.texts,
        displayName: 'FnMusic', qualityLevels: ['standard'] })
      const auth = definition.capabilities['auth@1']
      source.requiresAccount = true
      source.loginMethods = ['password']
      source.capabilities = { ...source.capabilities, loginQr: false, loginPassword: true, vip: false, auth: true }
      source.configured = row => row?.loggedIn === true
      source.loginPassword = body => serialize(async () => {
        if (stopped || instance !== runtime) throw Error('连接已关闭')
        const base = String(body?.server || '').trim()
        const username = String(body?.username || '').trim()
        const password = String(body?.password || '')
        if (!base || !username || !password) throw Error('请填写地址和账号密码')
        if (!/^[\w-]+$/.test(base)) {
          const target = new URL(base)
          if (!['http:', 'https:'].includes(target.protocol) || target.username || target.password ||
            target.search || target.hash) throw Error('服务器地址无效')
        }
        await auth.submitLoginForm({ base, username, password })
        epoch++
        const user = await source.profile()
        if (!user) throw Error('未取得飞牛音乐账号')
        return { session: { nickname: user.nickname, accountId: user.accountId, server: base, nativeSongs: true },
          info: { nickname: user.nickname, nativeSongs: true } }
      })
      const logout = source.logout
      source.logout = () => serialize(async () => {
        if (instance !== runtime || stopped) return
        epoch++
        return logout()
      })
      source.useNativeSongs = () => true
      source.nativeSongs = async (_ctx, { offset, limit }) => {
        const size = Math.min(200, Math.max(1, Math.trunc(limit) || 100))
        const first = Math.max(0, Math.trunc(offset) || 0)
        const page = Math.floor(first / size) + 1
        const data = await fnmusicRequest('/music/api/v1/track/list', { page, size })
        if (!Array.isArray(data?.list)) throw Error('飞牛曲库响应无效')
        const songs = data.list.slice(first % size).map(item => songOf(normalizeFnMusicSong(item), id, host.texts))
        return { songs, total: Number(data.total ?? songs.length), offset: first }
      }
      source.openCover = coverId => handlers.get('cover')({ query: { coverId, size: 600 } })
      const stream = source.stream
      source.stream = async (...args) => {
        const owner = epoch
        const result = await stream(...args)
        const guid = new URL(result.url).searchParams.get('guid')
        return { ...result, open(_url, options) {
          if (stopped || instance !== runtime || owner !== epoch) return Promise.resolve(new Response(null, { status: 410 }))
          return handlers.get('stream')({ query: { guid }, range: new Headers(options?.headers).get('range') })
        } }
      }
      sources.register(source)
    }
    onDispose(() => { stopped = true; return serialize(() => runtime?.dispose()) })
    start()
    return {
      resetWith: clear => serialize(async () => {
        const result = await clear()
        epoch++
        sources.unregister()
        await runtime.dispose()
        if (!stopped) start()
        return result
      }),
    }
  },
}

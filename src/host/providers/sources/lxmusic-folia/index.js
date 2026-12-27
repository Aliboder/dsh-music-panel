/**
 * 洛雪是一家独立的、用户显式启用的在线音源。脚本自报的平台只决定曲库和可取流的歌曲，
 * 与内置的 QQ / 网易云 / 酷狗登录、凭据、队列没有关系。
 */
import { join } from 'node:path'
import { rm } from 'node:fs/promises'
import { readJsonWithBackup, writeJsonAtomic, withJsonLock } from '../../../stores/json-store.js'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const ID = 'lxmusic'
function createLxRuntime(options) {
  const { manifest } = require('../../../vendor/lxmusic-folia/source.bundle.mjs')
  if (manifest.sources[0].id !== ID || !manifest.sources[0].offByDefault) throw Error('洛雪模组声明不匹配')
  return require('./runtime.js').createLxRuntime(options)
}
const empty = () => ({ enabled: false, scripts: [], activeId: null, platform: null, platforms: [] })

function createLxMusic({ dir, sources, fetchCatalog, windows }) {
  const folder = join(dir, ID)
  const file = join(folder, 'state.json')
  let runtime
  let storage
  let state = empty()
  let source
  let disposed = false
  let probe

  function publish() {
    probe?.abort()
    if (source) sources.unregister()
    source = null
    if (disposed || !state.enabled || !state.activeId) return
    // 按正在搜索的平台声明能力。酷我没有歌单搜索；QQ 的匿名歌单接口
    // client_search_cp 返回 500，Folia QQ 的另一路需要账号后端，不能借用。
    const capabilities = runtime.definition.capabilities
    const search = { ...capabilities['search@1'] }
    if (!['kg', 'wy'].includes(state.platform)) delete search.searchPlaylists
    if (state.platform !== 'wy') delete search.searchAlbums
    const definition = { ...runtime.definition, capabilities: { ...capabilities, 'search@1': search } }
    source = require('../folia-bridge/bridge.js').createFoliaSource({
      definition, sourceId: ID, displayName: '洛雪音源',
      texts: { resolveText: value => typeof value === 'string' ? value : '' },
      // QQ 的匿名搜歌用 Folia 默认的每页 20 首，传 100 会得到空页。
      searchPageSize: 20,
      qualityLevels: definition.capabilities['playback.audio@1'].audioQualityLevels,
    })
    // 取流结果只在 Host 内部传递。播放和完整播放后的缓存写入都通过 Folia 的令牌读口。
    const resolve = source.stream
    const owner = source
    const open = (url, options) => source === owner ? runtime.open(url, options) : Promise.resolve(new Response(null, { status: 410 }))
    source.stream = async (...args) => {
      const stream = await resolve(...args)
      if (source !== owner) throw new Error('LX source changed')
      return { ...stream, open }
    }
    source.platform = state.platform
    source.platforms = state.platforms
    sources.register(source)
  }

  async function stop() {
    const previous = runtime
    runtime = null
    storage = null
    state = empty()
    publish()
    await previous?.dispose()
  }

  // 一次修改可能涉及脚本原文、清单、当前选择三个键。只在命令完成后原子提交整组键。
  async function load() {
    const saved = await readJsonWithBackup(file)
    if (!saved || disposed) return
    storage = new Map(Object.entries(saved.values ?? {}))
    runtime = createLxRuntime({ storage, fetchCatalog, windows })
    state = { enabled: saved.enabled === true, ...await runtime.read() }
    publish()
  }

  const ready = withJsonLock(folder, load).catch(() => stop())
  function invalid(reason) {
    throw Object.assign(new Error('Invalid LX setting'), { reason })
  }

  // 不通过 command 改正在播放的脚本。检测独占一份临时清单和浏览器，切换脚本、
  // 停用或清空时销毁，不能签发主播放器可用的地址，也不能写回用户的平台选择。
  async function withProbe(scriptId, platform, signal, inspect) {
    await ready
    if (disposed || !source || !state.enabled || state.activeId !== scriptId) invalid('disabled')
    if (!state.platforms.includes(platform)) invalid('invalid')
    if (probe) invalid('busy')
    const isolated = createLxRuntime({ storage: new Map(storage), fetchCatalog })
    const controller = new AbortController()
    probe = controller
    const cancel = AbortSignal.any([signal, controller.signal, AbortSignal.timeout(30000)])
    let finish
    const abort = new Promise(resolve => { finish = () => resolve({ stage: 'timeout', case: 'lx-timeout' }) })
    cancel.addEventListener('abort', finish, { once: true })
    try {
      cancel.throwIfAborted()
      await isolated.read()
      await isolated.command('setPlatform', platform)
      cancel.throwIfAborted()
      const result = await Promise.race([inspect(isolated, platform, cancel), abort])
      if (controller.signal.aborted || signal.aborted) invalid('disabled')
      return result
    } finally {
      cancel.removeEventListener('abort', finish)
      try { await isolated.dispose() } finally { probe = null }
    }
  }

  async function command(action, body) {
    if (disposed) invalid('disabled')
    if (action === 'enable') {
      if (typeof body.enabled !== 'boolean') invalid('invalid')
      if (state.enabled === body.enabled) return state
    } else {
      if (!state.enabled || !runtime) invalid('disabled')
      if (action === 'importScript') {
        if (typeof body.fileName !== 'string' || !/\.(js|json|txt)$/i.test(body.fileName) || typeof body.content !== 'string') invalid('not-a-script')
      } else if (action === 'setPlatform') {
        if (!state.platforms.includes(body.value)) invalid('invalid')
      } else if (!['selectScript', 'removeScript'].includes(action) || !state.scripts.some(row => row.id === body.value)) {
        invalid('invalid')
      }
    }

    try {
      if (!runtime) {
        storage = new Map()
        runtime = createLxRuntime({ storage, fetchCatalog, windows })
      }
      const next = action === 'enable' ? await runtime.read()
        : action === 'importScript' ? await runtime.importScript(body.fileName, body.content)
          : await runtime.command(action, body.value)
      const enabled = action === 'enable' ? body.enabled : state.enabled
      await writeJsonAtomic(file, { enabled, values: Object.fromEntries(storage) })
      // 删除脚本时也移除旧备份，避免原文残留或在主文件损坏后重新出现。
      if (!enabled || action === 'removeScript') await rm(file + '.bak', { force: true })
      state = { enabled, ...next }
      // 换源后废弃旧会话、签发的所有流地址以及客户端复用的 URL 缓存。
      if (!enabled || action === 'selectScript' || action === 'removeScript') {
        await stop()
        await load()
      } else {
        publish()
      }
      return state
    } catch (error) {
      await stop()
      await load()
      throw error
    }
  }

  return {
    ready,
    withProbe,
    state: () => state,
    command: (action, body) => withJsonLock(folder, () => command(action, body)),
    // 与导入/切换串行，防止清空期间迟到的导入把原文写回磁盘。
    resetWith(clear) {
      return withJsonLock(folder, async () => {
        const result = await clear()
        await stop()
        return result
      })
    },
    dispose() {
      disposed = true
      return withJsonLock(folder, stop)
    },
  }
}

export const sourceModule = {
  id: ID,
  offByDefault: true,
  activate: createLxMusic,
}

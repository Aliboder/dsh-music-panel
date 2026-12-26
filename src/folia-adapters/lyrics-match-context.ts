// DSH Host 同时处理多个窗口的歌词预取。每次匹配独立保存本轮可用来源与调用方，
// 保持 Folia 的注册/读取接口，避免另一个账号或预取请求覆盖进行中的调用。
import { AsyncLocalStorage } from 'node:async_hooks'
import type { LyricsMatchProvider } from './services/onlineMusic/providerRegistry'
import type { AmllDbHooks } from './utils/lyrics/providers/amllDbProvider'

function newContext() {
  return { providers: new Map<string, LyricsMatchProvider>(), readyIds: [] as string[], hooks: {} as AmllDbHooks }
}

const shared = newContext()
const contexts = new AsyncLocalStorage<ReturnType<typeof newContext>>()
export const lyricContext = () => contexts.getStore() ?? shared
export const withLyricContext = <T>(run: () => T): T => contexts.run(newContext(), run)

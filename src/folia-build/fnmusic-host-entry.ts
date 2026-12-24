import activateMain from '../../folia/sources/fnmusic/main/index'
import activateClient from '../../folia/sources/fnmusic/client/index'
import zhCN from '../../folia/sources/fnmusic/locales/zh-CN.json'
import en from '../../folia/sources/fnmusic/locales/en.json'
import inLocale from '../../folia/sources/fnmusic/locales/in.json'
import vi from '../../folia/sources/fnmusic/locales/vi.json'
import manifest from '../../folia/sources/fnmusic/mod.json'
import { defineSourceModule } from '../folia-adapters/source-host/module'

export { manifest }
export { normalizeFnMusicSong } from '../../folia/sources/fnmusic/client/fnmusicProvider'
export { fnmusicRequest } from '../../folia/sources/fnmusic/client/fnmusicTransport'

// 保留上游两端的注册及鉴权，媒体请求只接受这两个已注册的处理函数。
export function createFoliaFnmusic(options: { dir: string; language?: string }) {
  const handlers = new Map<string, (request: unknown) => Promise<Response>>()
  const create = defineSourceModule({
    manifest, activateClient,
    activateMain(api) {
      activateMain({ ...(api as object), media: {
        serve(name: string, handler: (request: unknown) => Promise<Response>) { handlers.set(name, handler) },
        url(name: string) { return 'folia-mod://fnmusic/_media/' + name },
      } } as never)
    },
    locales: { 'zh-CN': zhCN, en, id: inLocale, in: inLocale, vi },
  })
  return { ...create(options), handlers }
}

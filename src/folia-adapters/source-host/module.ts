/** 运行使用通用 DSH 宿主面的 Folia 内置模组。main 提供 RPC，client 同步注册音源。 */
import { isPureMusicLyricText } from '../../../folia/src/utils/lyrics/pureMusic'
import { createSourceRegistration, type SourceManifest } from '../mods/folium/registries/sources'
import { createSourceHost, type SourceHostOptions } from './host'

interface SourceEntry {
  manifest: SourceManifest
  locales: SourceHostOptions['locales']
  activateMain(api: never): void
  activateClient(api: never): void | (() => void)
}

export function defineSourceModule({ manifest, locales, activateMain, activateClient }: SourceEntry) {
  return (options: Pick<SourceHostOptions, 'dir' | 'language' | 'fetchImpl'>) => {
    const registration = createSourceRegistration(manifest)
    const host = createSourceHost({ ...options, modId: manifest.id, locales })
    let disposeClient: void | (() => void)
    let disposed = false
    async function dispose() {
      if (disposed) return
      disposed = true
      try {
        if (typeof disposeClient === 'function') disposeClient()
      } finally {
        await host.dispose()
      }
    }
    try {
      activateMain(host.api as never)
      const facade = host.clientFacade({
        isPureMusicText: text => isPureMusicLyricText(text ?? null),
        onRegister: registration.register,
      })
      disposeClient = activateClient(facade as never)
      return { definition: registration.registered(), call: host.rpc.call, host, dispose }
    } catch (error) {
      // main 可能已经拉起工作线程。即使 client 注册失败也必须跑卸载回调。
      void dispose().catch(() => {})
      throw error
    }
  }
}

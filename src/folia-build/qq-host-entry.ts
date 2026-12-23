/**
 * QQ 音乐音源 Host bundle 的入口。
 *
 * 上游两个入口原样 import（sources/qq/main/index.ts 与 client/index.ts）；宿主面除了四平台共用的
 * source-host，还用到它的 rpc.send、paths.legacy、diagnostics 与 onBeforeUnload/onBeforeQuit。
 * qq-music-api 由上游在第一次 `status` 时动态加载（包在加载时就监听端口），所以这里不预热。
 *
 * 产物：src/host/vendor/qq-folia/source.bundle.mjs。
 *
 * @module dsh-music-panel/folia-build/qq-host-entry
 */
import activateMain from '../../folia/sources/qq/main/index'
import activateClient from '../../folia/sources/qq/client/index'
import zhCN from '../../folia/sources/qq/locales/zh-CN.json'
import en from '../../folia/sources/qq/locales/en.json'
import inLocale from '../../folia/sources/qq/locales/in.json'
import vi from '../../folia/sources/qq/locales/vi.json'
import manifest from '../../folia/sources/qq/mod.json'
import { defineSourceModule } from '../folia-adapters/source-host/module'

export { manifest }
export const createFoliaQq = defineSourceModule({
  manifest, activateMain, activateClient,
  locales: { 'zh-CN': zhCN, en, id: inLocale, in: inLocale, vi },
})

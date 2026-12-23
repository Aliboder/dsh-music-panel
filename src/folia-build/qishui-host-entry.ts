/**
 * 汽水音源 Host bundle 的入口。
 *
 * 上游两个入口原样 import（sources/qishui/main/index.ts 与 client/index.ts），宿主面用四平台共用的
 * src/folia-adapters/source-host。产物：src/host/vendor/qishui-folia/source.bundle.mjs。
 *
 * @module dsh-music-panel/folia-build/qishui-host-entry
 */
import activateMain from '../../folia/sources/qishui/main/index'
import activateClient from '../../folia/sources/qishui/client/index'
import zhCN from '../../folia/sources/qishui/locales/zh-CN.json'
import en from '../../folia/sources/qishui/locales/en.json'
import inLocale from '../../folia/sources/qishui/locales/in.json'
import vi from '../../folia/sources/qishui/locales/vi.json'
import manifest from '../../folia/sources/qishui/mod.json'
import { defineSourceModule } from '../folia-adapters/source-host/module'

export { manifest }
export const createFoliaQishui = defineSourceModule({
  manifest, activateMain, activateClient,
  locales: { 'zh-CN': zhCN, en, id: inLocale, in: inLocale, vi },
})

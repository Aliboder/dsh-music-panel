/**
 * 波点音源 Host bundle 的入口。
 *
 * 上游两个入口原样 import（sources/bodian/main/index.ts 与 client/index.ts），中间只换宿主面：
 * 它们拿到的 api / folium 由 src/folia-adapters/source-host 提供（四个平台共用）。
 *
 * 产物：src/host/vendor/bodian-folia/source.bundle.mjs。
 *
 * @module dsh-music-panel/folia-build/bodian-host-entry
 */
import activateMain from '../../folia/sources/bodian/main/index'
import activateClient from '../../folia/sources/bodian/client/index'
import zhCN from '../../folia/sources/bodian/locales/zh-CN.json'
import en from '../../folia/sources/bodian/locales/en.json'
import inLocale from '../../folia/sources/bodian/locales/in.json'
import vi from '../../folia/sources/bodian/locales/vi.json'
import manifest from '../../folia/sources/bodian/mod.json'
import { defineSourceModule } from '../folia-adapters/source-host/module'

export { manifest }
export const createFoliaBodian = defineSourceModule({
  manifest, activateMain, activateClient,
  locales: { 'zh-CN': zhCN, en, id: inLocale, in: inLocale, vi },
})

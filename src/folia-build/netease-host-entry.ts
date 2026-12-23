/**
 * 网易云音源 Host bundle 的入口。
 *
 * 上游两个入口原样 import；宿主面除了四平台共用的 source-host，还用到 rpc.send、diagnostics、
 * reportError、onBeforeUnload/onBeforeQuit 与 @folia/source-deps（构建时别名到 source-host/source-deps.ts）。
 * main 入口一加载就开工作线程并拉起网易云 API，由宿主在激活此模组时启动。
 *
 * 产物：src/host/vendor/netease-folia/source.bundle.mjs，外加同目录的 worker.cjs 与它 require 的兄弟文件
 * （由 scripts/build-folia-source.mjs 从镜像复制）。
 *
 * @module dsh-music-panel/folia-build/netease-host-entry
 */
import activateMain from '../../folia/sources/netease/main/index'
import activateClient from '../../folia/sources/netease/client/index'
import zhCN from '../../folia/sources/netease/locales/zh-CN.json'
import en from '../../folia/sources/netease/locales/en.json'
import inLocale from '../../folia/sources/netease/locales/in.json'
import vi from '../../folia/sources/netease/locales/vi.json'
import manifest from '../../folia/sources/netease/mod.json'
import { defineSourceModule } from '../folia-adapters/source-host/module'

export { manifest }
export const createFoliaNetease = defineSourceModule({
  manifest, activateMain, activateClient,
  locales: { 'zh-CN': zhCN, en, id: inLocale, in: inLocale, vi },
})

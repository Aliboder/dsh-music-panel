/** 音源目录只加载随插件发布的入口。用户目录和在线脚本都不能提供 Node 模组。 */
import { createRequire } from 'node:module'
import { activateSourceModules } from './modules.js'
import { createOmni } from './omni.js'
import { deferredSource } from './lazy.js'
import { createRegistry } from './registry.js'

const require = createRequire(import.meta.url)

// 保持既有顺序和持久化 id。每个入口都在自己的激活边界内同步加载。
export const builtinSources = Object.freeze({
  kugouLite: deferredSource('kugouLite', () => require('./kugou-folia/module.js').sourceModule),
  navidrome: () => require('./navidrome/module.js').sourceModule,
  fnmusic: deferredSource('fnmusic', () => require('./fnmusic-folia/index.js').sourceModule, {
    configured: row => row?.loggedIn === true, resettable: true,
  }),
  netease: deferredSource('netease', () => require('./netease-folia/index.js').sourceModule),
  bodian: deferredSource('bodian', () => require('./bodian-folia/index.js').sourceModule),
  qishui: deferredSource('qishui', () => require('./qishui-folia/index.js').sourceModule),
  qq: deferredSource('qq', () => require('./qq-folia/index.js').sourceModule),
  lxmusic: () => require('./lxmusic-folia/index.js').sourceModule,
  local: () => require('./local.js').sourceModule,
})

export const registry = createRegistry()
export const omni = createOmni(registry)

export function activateSources(options) {
  return activateSourceModules({ ...options, modules: builtinSources, registry })
}

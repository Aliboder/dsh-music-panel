/** 单独构造 HTTP 路由的测试只需适配器，不必启动真实后端或读写用户账号。 */
import { registry } from '../../src/host/providers/sources/index.js'
import { createOnlineAdapter } from '../../src/host/providers/sources/adapter.js'
import { spec as kugou } from '../../src/host/providers/sources/kugou-folia/module.js'
import { spec as navidrome } from '../../src/host/providers/sources/navidrome/module.js'

export const adapterSpecs = [kugou, navidrome]

export function registerAdapters() {
  const sources = adapterSpecs.map(createOnlineAdapter)
  for (const source of sources) registry.register(source)
  return sources
}

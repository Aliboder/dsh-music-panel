/**
 * 测试里的 chunk 加载器。
 *
 * client.js 的视觉包现在在包根 `client.visual.js`，生产环境由 DSH 的
 * `require.async('./client.visual.js')` 按需加载。测试给 factory 的 require 补一个
 * 同名实现：读仓库根的同名 chunk、按浏览器的方式执行注册、返回 exports。
 * 只接受 `./client.<name>.js`，与 DSH 的 chunk 命名规则一致。
 */

import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const CACHE = new Map()

export function chunkRequire(baseRequire) {
  const require = (specifier) => baseRequire(specifier)
  require.async = async (specifier) => {
    if (typeof specifier !== 'string' || !/^\.\/client\.[A-Za-z0-9][A-Za-z0-9._-]*\.js$/.test(specifier)) {
      throw new Error('chunk-require: unexpected chunk request ' + JSON.stringify(specifier))
    }
    const file = specifier.slice(2)
    if (CACHE.has(file)) return CACHE.get(file)
    const source = readFileSync(join(ROOT, file), 'utf8')
    let definition = null
    const host = globalThis.window
    const previous = host.__ModuleLoader__
    host.__ModuleLoader__ = {
      load(value) {
        definition = value
      },
    }
    try {
      // 浏览器里 chunk 是普通脚本；用同一种求值方式，避免 ESM 语义差异。
      new Function('window', source)(host)
    } finally {
      host.__ModuleLoader__ = previous
    }
    if (definition === null) throw new Error('chunk-require: ' + file + ' registered no module')
    if (definition.chunk !== file) {
      throw new Error('chunk-require: ' + file + ' registered chunk ' + JSON.stringify(definition.chunk))
    }
    if (definition.id !== 'dsh-music-panel') {
      throw new Error('chunk-require: ' + file + ' registered id ' + JSON.stringify(definition.id))
    }
    const exports = definition.factory(require)
    CACHE.set(file, exports)
    return exports
  }
  return require
}

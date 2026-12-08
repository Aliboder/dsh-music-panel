#!/usr/bin/env node
/**
 * 客户端片段登记检查：src/client 下的每个 .js 片段都必须出现在 manifest.json。
 *
 * 为什么需要它：build-client 只遍历 manifest，从不反向扫描目录。搬文件时漏改
 * manifest，代码会静默从产物里消失而所有检查仍全绿（第二轮之前有三个样式文件
 * 就是这样沉下去的）。这里把「漏登记」从静默变成构建期失败。
 *
 * 白名单只放 src/client/vendor：那些是 esbuild 的构建输入（react/framer/three/pixi
 * 的入口与 shim），打包后以 *.bundle.js 片段的形式登记，本身不该进 manifest。
 *
 *   node scripts/check-manifest.mjs
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const CLIENT = join(ROOT, 'src/client')
const MANIFEST = join(CLIENT, 'manifest.json')

const fragments = JSON.parse(readFileSync(MANIFEST, 'utf8')).fragments
if (!Array.isArray(fragments)) throw new Error('manifest.json must hold { fragments: [] }')
const registered = new Set(fragments)

/** 目录里所有 build-client 会静默忽略的片段。 */
function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'vendor') continue
      walk(path, out)
      continue
    }
    if (entry.name.endsWith('.js')) out.push(relative(ROOT, path).split('\\').join('/'))
  }
  return out
}

const files = walk(CLIENT)
const unregistered = files.filter((file) => !registered.has(file))
const missing = fragments.filter((file) => {
  try {
    return !statSync(join(ROOT, file)).isFile()
  } catch (error) {
    return true
  }
})

if (missing.length > 0) {
  console.error('manifest.json 登记了不存在的片段：')
  for (const file of missing) console.error('  ' + file)
  process.exit(1)
}
if (unregistered.length > 0) {
  console.error('这些片段没有登记进 manifest.json，不会进任何产物：')
  for (const file of unregistered) console.error('  ' + file)
  console.error('要么登记进 src/client/manifest.json，要么删掉（确实不用了）。')
  process.exit(1)
}

console.log('manifest ok: ' + fragments.length + ' fragments, ' + files.length + ' files, 0 unregistered')
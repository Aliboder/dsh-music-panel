#!/usr/bin/env node
/**
 * 把镜像的 Folia `src/utils/consoleLogBuffer.ts` 编成一个客户端片段。
 *
 * 镜像保持逐字节一致（改不了），所以「只抓我们自己前缀的行」这一层适配放在消费它的
 * 片段 `src/client/services/diagnostics/console-capture.js` 里，用 sink 过滤。
 *
 *   node scripts/build-console-log.mjs            # 重建 bundle
 *   node scripts/build-console-log.mjs --check    # 只检查是否最新（并入 npm run check）
 */
import { build } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const ENTRY = join(ROOT, 'folia/src/utils/consoleLogBuffer.ts')
const OUT = join(ROOT, 'src/folia-build/console-log.bundle.js')
const CHECK = process.argv.includes('--check')

const result = await build({
  entryPoints: [ENTRY],
  write: false,
  bundle: true,
  format: 'iife',
  globalName: 'MPConsoleLog',
  platform: 'browser',
  target: ['chrome120'],
  minify: false,
  logLevel: 'silent',
  loader: { '.ts': 'ts' },
})

const text = result.outputFiles[0].text
// 两空格缩进：客户端拼装脚本的重复声明扫描只读第 0 列。
const indented = text.replace(/\n/g, '\n  ')
const wrapped = 'function __mpConsoleLogBundle() {\n  ' + indented + '\n  return typeof MPConsoleLog === "undefined" ? null : MPConsoleLog\n}\n'

let current = ''
try { current = readFileSync(OUT, 'utf8') } catch { current = '' }

if (CHECK) {
  if (current !== wrapped) {
    console.error('[console-log] bundle 已过期：npm run build:console-log')
    process.exit(1)
  }
  console.log('[console-log] ok')
} else {
  writeFileSync(OUT, wrapped, 'utf8')
  console.log('CONSOLE LOG BUNDLE OK bytes=' + wrapped.length)
}

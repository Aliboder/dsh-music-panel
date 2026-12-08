#!/usr/bin/env node
/**
 * 客户端端点检查：片段里请求的 music/xxx 必须在 Host 侧存在。
 *
 * 起因：上一轮拆分把 state 替换成 deps.getState() 时连字符串一起换，客户端开始请求
 * music/deps.getState()，而 Host 只有 music/state —— 404 被 catch 吞掉，位置保存与
 * 启动恢复静默失效。这类错误语法检查和单元测试都看不见。
 *
 * 判定：把片段里的 API + '...' 与 getJson/postJson('...') 字面量收集起来，逐个在
 * src/host 源码里找得到才算通过；找不到先按去掉尾部斜杠、再按第一段路径重试（静态
 * 资源与动态前缀走这两种）。
 *
 *   node scripts/check-endpoints.mjs
 */
import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const fragments = JSON.parse(readFileSync(join(ROOT, 'src/client/manifest.json'), 'utf8')).fragments

const segments = new Set()
function add(raw) {
  const cut = raw.split('?')[0].trim()
  if (cut === '') return
  if (cut.includes('$') || cut.includes('\\')) return
  segments.add(cut)
}

for (const file of fragments) {
  if (!file.endsWith('.js')) continue
  const text = readFileSync(join(ROOT, file), 'utf8')
  for (const match of text.matchAll(/API \+ '([^']+)'/g)) add(match[1])
  for (const match of text.matchAll(/(?:getJson|postJson|sendJson)\(\s*'([^']+)'/g)) add(match[1])
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'vendor' || entry.name === 'node_modules' || entry.name === 'assets') continue
      walk(path, out)
      continue
    }
    if (entry.name.endsWith('.js') || entry.name.endsWith('.mjs')) out.push(path)
  }
  return out
}

const hostSource = walk(join(ROOT, 'src/host'))
  .map((file) => readFileSync(file, 'utf8'))
  .join('\n') + readFileSync(join(ROOT, 'index.js'), 'utf8')

const known = (segment) =>
  hostSource.includes("'" + segment + "'") ||
  hostSource.includes('"' + segment + '"') ||
  hostSource.includes('/' + segment)

const missing = []
for (const segment of [...segments].sort()) {
  if (known(segment)) continue
  if (known(segment.replace(/\/+$/, ''))) continue
  const head = segment.split('/')[0]
  if (head !== segment && known(head)) continue
  missing.push(segment)
}

if (missing.length > 0) {
  console.error('这些端点客户端在请求，但 src/host 里找不到对应的路由字面量：')
  for (const segment of missing) console.error('  music/' + segment)
  process.exit(1)
}
console.log('endpoints ok: ' + segments.size + ' literal endpoint(s) all present on the Host side')
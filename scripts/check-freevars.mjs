#!/usr/bin/env node
/**
 * 跨片段自由变量检查：一个片段里的局部变量，不能被另一个片段直接引用。
 *
 * 客户端所有片段共享同一个 factory 作用域，但每个片段的 var/let/const 仍然只属于
 * 自己。上一轮把 pendingResumeSeconds 的声明留在 session.js、读取留在 core.js，于是
 * 严格的运行时在本地曲目每次装载时抛 ReferenceError（被 catch 交给 onError，表现为
 * 连跳几首后停播）。语法检查、构建、单测都不会报。
 *
 * 判定规则（刻意保守，只抓这一类）：
 *   某个名字在某片段被使用，但该片段没有声明它、它也不是任何片段的顶层名字，
 *   而它在**恰好一个**其它片段里作为局部变量/参数声明过 —— 视为跨片段泄漏。
 * 只在十几个片段里都出现过的常见局部名（item、value、index…）不在此列，避免噪音。
 *
 *   node scripts/check-freevars.mjs
 */
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const FRAGMENTS = JSON.parse(readFileSync(join(ROOT, 'src/client/manifest.json'), 'utf8')).fragments
  .filter((file) => file.endsWith('.js') && !file.endsWith('.bundle.js'))

const IDENT = /[A-Za-z_$][\w$]*/g
// 顶层名字也要认 `async function` 与 `class`：build-client 的正则只认四个关键字，
// 这里放宽一点，免得把顶层 async 函数误判成别人的局部变量。
const TOP = /^(?:async\s+)?(?:function\s*\*?\s*([A-Za-z_$][\w$]*)\s*\(|class\s+([A-Za-z_$][\w$]*)|var\s+([A-Za-z_$][\w$]*)|const\s+([A-Za-z_$][\w$]*)|let\s+([A-Za-z_$][\w$]*))/gm

const GLOBALS = new Set((
  'window document navigator console localStorage sessionStorage fetch setTimeout clearTimeout ' +
  'setInterval clearInterval requestAnimationFrame cancelAnimationFrame queueMicrotask Promise Object ' +
  'Array JSON Math Date Number String Boolean RegExp Error TypeError RangeError Map Set WeakMap WeakSet ' +
  'URL URLSearchParams Blob File FileReader Audio AudioContext MediaSource MediaMetadata MediaSession ' +
  'performance arguments Intl Uint8Array Uint16Array Uint32Array Int8Array Int16Array Int32Array ' +
  'Float32Array Float64Array ArrayBuffer DataView OffscreenCanvas Image Event CustomEvent ' +
  'MutationObserver IntersectionObserver ResizeObserver DOMParser XMLHttpRequest WebSocket indexedDB ' +
  'caches matchMedia getComputedStyle devicePixelRatio innerWidth innerHeight scrollY scrollTo location ' +
  'history require React Symbol Proxy Reflect BigInt btoa atob encodeURIComponent decodeURIComponent ' +
  'parseInt parseFloat isFinite isNaN structuredClone CSS globalThis module exports process ' +
  'undefined null true false this void typeof function return if else for while do switch case break ' +
  'continue new delete in of instanceof yield await async class extends super static get set try catch ' +
  'finally throw default KeyframeEffect HTMLElement SVGElement Element Animation AbortController TextDecoder'
).split(/\s+/))

const stripComments = (text) => text.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/\/\/[^\n]*/g, ' ')
const stripStrings = (text) => text
  .replace(/'(?:\\.|[^'\\\n])*'/g, " ' ' ")
  .replace(/"(?:\\.|[^"\\\n])*"/g, ' " " ')
  .replace(/`(?:\\.|[^`\\])*`/g, ' ` ` ')

// 只在表达式起点跳过正则字面量，避免把路由里的 playlist-(add|create|remove)
// 当成变量引用。保留前面的运算符，不吞掉 total / count / scale 里的除数。
const stripRegExp = (text) => text.replace(
  /(^|[=(:,!&|?]|\breturn)[ \t]*\/(?:\\.|[^/\\[\r\n]|\[(?:\\.|[^\]\\\r\n])*\])+\/[dgimsuvy]*/gm, '$1 ',
)

const texts = new Map()
const tops = new Set()
for (const file of FRAGMENTS) {
  const raw = readFileSync(join(ROOT, file), 'utf8')
  texts.set(file, stripRegExp(stripStrings(stripComments(raw))))
  TOP.lastIndex = 0
  let match
  while ((match = TOP.exec(raw)) !== null) tops.add(match[1] || match[2] || match[3] || match[4] || match[5])
}

/** 片段内声明过的名字：变量、函数、类、参数、catch 参数、箭头参数。 */
function declarationsIn(text) {
  const names = new Set()
  const add = (chunk) => {
    for (const match of chunk.matchAll(IDENT)) names.add(match[0])
  }
  for (const match of text.matchAll(/\b(?:var|let|const)\s+([^;=\n]{1,240})/g)) add(match[1])
  // 函数/类名本身也是声明（嵌套函数同样只属于本片段），漏掉它们会造成大量误报。
  for (const match of text.matchAll(/\b(?:function|class)\s+([A-Za-z_$][\w$]*)/g)) names.add(match[1])
  for (const match of text.matchAll(/\bfunction\s*[A-Za-z_$][\w$]*\s*\(([^)]*)\)/g)) add(match[1])
  // 匿名回调参数（`function (one, other)` / `function (chunk, index)`）同样是局部声明。
  for (const match of text.matchAll(/\bfunction\s*\(([^)]*)\)/g)) add(match[1])
  for (const match of text.matchAll(/\bcatch\s*\(([^)]*)\)/g)) add(match[1])
  for (const match of text.matchAll(/\(([^()]{0,160})\)\s*=>/g)) add(match[1])
  for (const match of text.matchAll(/(?:^|[^\w$.])([A-Za-z_$][\w$]*)\s*=>/g)) names.add(match[1])
  return names
}

const declaredBy = new Map()
for (const [file, text] of texts) {
  const own = declarationsIn(text)
  for (const name of own) {
    if (tops.has(name) || GLOBALS.has(name)) continue
    const list = declaredBy.get(name) || []
    list.push(file)
    declaredBy.set(name, list)
  }
  texts.set(file, { text, own })
}

// 对象字面量的键在整棵树里都是同一个名字（`device:`、`output:` …）。把这类名字整体
// 排除，否则每个键都会被当成「别人家的局部变量」误报。
const KEY_NAMES = new Set()
for (const [, entry] of texts) {
  for (const match of entry.text.matchAll(/([A-Za-z_$][\w$]{3,})\s*:/g)) KEY_NAMES.add(match[1])
}

const problems = []
for (const [file, { text, own }] of texts) {
  const seen = new Set()
  for (const match of text.matchAll(/(?:^|[^\w$.])([A-Za-z_$][\w$]{4,})/g)) {
    const name = match[1]
    if (seen.has(name)) continue
    seen.add(name)
    // 对象字面量的键（`variant: 'ghost'`）不是引用，跳过；否则噪音压倒信号。
    const after = text.slice(match.index + match[0].length).replace(/^\s+/, '')
    if (after.startsWith(': ')) continue
    if (own.has(name) || tops.has(name) || GLOBALS.has(name) || KEY_NAMES.has(name)) continue
    const owners = declaredBy.get(name)
    if (!owners || owners.length !== 1) continue
    if (owners[0] === file) continue
    problems.push(name + '  ->  在 ' + owners[0] + ' 里声明，被 ' + file + ' 引用')
  }
}

if (problems.length > 0) {
  console.error('跨片段引用了别的片段的局部变量（运行时必抛 ReferenceError）：')
  for (const line of problems) console.error('  ' + line)
  process.exit(1)
}
console.log('freevars ok: ' + texts.size + ' fragments, no cross-fragment local leaks')

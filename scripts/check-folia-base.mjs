#!/usr/bin/env node
/**
 * Guard the host layer Folia's components assume exists.
 *
 *   node scripts/check-folia-base.mjs
 *
 * Folia renders inside its own app, which provides Tailwind preflight, a full theme and
 * the utilities its sources use. The plugin reproduces that environment for the ported
 * subtree (`folia/`) and the adapter layer. This check fails when a mirrored style starts
 * relying on something the environment no longer provides, so a new port cannot silently
 * render with a missing rule — which is how the cappella bubbles lost their bottom padding
 * (see A_other/docs/踩坑记录.md #138).
 */
import sharp from 'sharp'
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, '..')
const problems = []
const read = (path) => readFileSync(join(ROOT, path), 'utf8')

function evalVar(path, name) {
  const fn = new Function(read(path) + '\nreturn typeof ' + name + ' !== "undefined" ? ' + name + ' : "";')
  return String(fn())
}

const BASE = evalVar('src/folia-build/folia-base.js', 'FOLIA_BASE_CSS')
const HAND = evalVar('src/folia-build/folia-css.js', 'FOLIA_CSS')
const GENERATED = evalVar('src/folia-build/folia-tailwind.js', 'FOLIA_TAILWIND')
const SHEETS = [BASE, HAND, GENERATED].join('\n')
/** CSS escapes to the literal text Tailwind writes in source files (\32 xl -> 2xl). */
const unescapeCss = (text) => text
  .replace(/\\([0-9a-fA-F]{1,6})[ \t]?/g, (_, hex) => {
    const code = Number.parseInt(hex, 16)
    return code >= 0x20 && code < 0x7f ? String.fromCharCode(code) : ''
  })
  .replace(/\\/g, '')
const FLAT = unescapeCss(SHEETS)

const THEME_TOKENS = /^--(st|dsw|dsh|mp)-/
const NON_UTILITY = new Set(['group', 'peer', 'visualizer-still', 'contents', 'isolate', 'sr-only'])
/** Folia's settings kit classes (.st-*) belong to panels the plugin stubs out. */
const SETTINGS_CLASS = /^st-/
const STYLE_SETTING_FILES = /(settings|Settings|preview|Preview|Panel|Dialog|Menu|FoldRow)/

/** Base rules a ported component may assume. Each name maps to a marker in folia-base.js. */
const REQUIRED_BASE = [
  ['box-sizing:border-box', 'border-box sizing for the visualizer subtree'],
  ['margin:0;padding:0', 'preflight margin/padding reset'],
  ['border:0 solid', 'preflight border reset (Tailwind utilities only set the width)'],
  ['line-height:1.5', 'preflight line box'],
  ['font:inherit', 'form controls inherit the theme font'],
  ['display:block;vertical-align:middle', 'block-level media (no inline baseline gap)'],
  ['letter-spacing:normal', 'text metrics reset (pretext measures without host spacing)'],
  ['word-spacing:normal', 'text metrics reset'],
  ['font-size-adjust:none', 'text metrics reset'],
  ['font-feature-settings:normal', 'text metrics reset'],
]
for (const [marker, what] of REQUIRED_BASE) {
  if (!BASE.includes(marker)) problems.push('folia-base.js 缺少 preflight 规则：' + what)
}

const shell = read('folia/src/components/visualizer/VisualizerShell.tsx')
if (!shell.includes('mp-folia-visualizer')) {
  problems.push('VisualizerShell 没有 .mp-folia-visualizer：基座规则会失去作用域')
}
// The host runs React 19. A bundle still reaching for React 18's internals object
// (or the reconciler built around it) throws before its first render — that is how
// the three-based styles died with "ReactCurrentBatchConfig" on the release build.
const stylesBundle = read('src/folia-build/styles.bundle.js')

// Cappella measures each bubble with pretext and sizes the box from that result. If the
// adapter copy stops flooring the frame at the browser's own layout, any measurement /
// rendering difference (host spacing, sub-pixel rounding, width animation lag) wraps the
// last glyph and the fixed height clips it (踩坑记录 #142).
const bubbleParts = read('src/folia-adapters/components/visualizer/cappella/CappellaBubbleParts.tsx')
if (!bubbleParts.includes("minWidth: 'fit-content'")) {
  problems.push('cappella 气泡外框缺少 minWidth: fit-content：预量宽度比实际排版小时会折行并被裁掉')
}
if (!stylesBundle.includes('minWidth: "fit-content"') && !stylesBundle.includes("minWidth: 'fit-content'")) {
  problems.push('styles.bundle.js 没有带上 cappella 气泡的 fit-content 兜底（重跑 build-styles）')
}
if (stylesBundle.includes('__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED')) {
  problems.push('styles.bundle.js 仍引用 React 18 的 __SECRET_INTERNALS…：宿主是 React 19，模块一初始化就会抛错')
}
if (stylesBundle.includes('ReactCurrentBatchConfig')) {
  problems.push('styles.bundle.js 仍使用 ReactCurrentBatchConfig：React 19 已移除该内部字段')
}
if (!GENERATED.includes('.mp-np, .mp-folia-visualizer {')) {
  problems.push('folia-tailwind.js 未按 .mp-np, .mp-folia-visualizer 作用域生成')
}

// The visual bundles load from `client.visual.js`, a separate module factory: any bare
// identifier they read has to be published on globalThis. framer-motion is shared this
// way; losing it silently swaps every style's `motion` for plain DOM elements (no
// transforms / opacity / filter / word timing), which is how 流光、云阶、时计、莫奈
// rendered without their motion after the chunk split.
const framerAliases = read('src/client/vendor/framer-aliases.js')
const framerShim = read('src/folia-adapters/shims/framer-motion.js')
if (!framerAliases.includes('globalThis.MPFramer = MPFramer')) {
  problems.push('framer-aliases.js 没有把 MPFramer 发布到 globalThis：client.visual.js 读不到')
}
if (!framerShim.includes('globalThis.MPFramer')) {
  problems.push('framer-motion shim 没有从 globalThis 取 MPFramer：分包后样式会静默降级为无动画')
}
if (!existsSync(join(ROOT, 'client.visual.js'))) {
  problems.push('client.visual.js 不存在：视觉包没有打进 chunk')
} else {
  const visualChunk = read('client.visual.js')
  if (!visualChunk.includes('MPFramer')) {
    problems.push('client.visual.js 里没有 MPFramer：视觉包的 framer 绑定丢了')
  }
  if (/var\s+MPFramer\s*=/.test(visualChunk)) {
    problems.push('client.visual.js 自己声明了 MPFramer：chunk 只应读全局，由 client.js 发布')
  }
}

const VISUALS = join(ROOT, 'folia/src/components/visualizer')

// 对照镜像原图检查每个内置资源，防止打包时漏图、串图或损失透明通道。
const images = new Map()
for (const match of stylesBundle.matchAll(/(cappella\/(?:avatar|emo)\/[^"/]+\.png)"\(\) \{\s*\w+ = "(data:image\/(?:webp|png);base64,[^"]+)"/g)) {
  images.set(match[1], match[2])
}
const visualChunk = read('client.visual.js')
const imagePixels = image => sharp(image).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
for (const group of ['avatar', 'emo']) {
  const dir = join(VISUALS, 'cappella', group)
  for (const name of readdirSync(dir).filter(file => file.endsWith('.png'))) {
    const key = 'cappella/' + group + '/' + name
    const encoded = images.get(key)
    if (!encoded || !visualChunk.includes(encoded)) {
      problems.push('未打包群唱资源 ' + key)
      continue
    }
    const original = await imagePixels(join(dir, name))
    const packed = await imagePixels(Buffer.from(encoded.split(',')[1], 'base64'))
    if (original.info.width !== packed.info.width || original.info.height !== packed.info.height || !original.data.equals(packed.data)) {
      problems.push('群唱资源尺寸或 RGBA 像素发生变化 ' + key)
    }
  }
}
const styles = readdirSync(VISUALS, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .filter((name) => existsSync(join(VISUALS, name, 'entry.tsx')))

const resolves = (token) => {
  const needle = '.' + token
  return FLAT.includes(needle + '{') || FLAT.includes(needle + ' ') || FLAT.includes(needle + ',')
    || FLAT.includes(needle + ':') || FLAT.includes(needle + ')') || FLAT.includes(needle + '>')
    || FLAT.includes(needle + '[')
}

for (const style of styles) {
  const dir = join(VISUALS, style)
  const files = readdirSync(dir).filter((name) => /\.tsx$/.test(name) && !STYLE_SETTING_FILES.test(name))
  const tokens = new Set()
  const vars = new Set()
  const animations = new Set()
  for (const file of files) {
    const text = readFileSync(join(dir, file), 'utf8')
    for (const match of text.matchAll(/className\s*=\s*(?:\{`([^`]*)`\}|'([^']*)'|"([^"]*)")/g)) {
      const raw = match[1] ?? match[2] ?? match[3] ?? ''
      for (const token of raw.replace(/\$\{[^}]*\}/g, ' ').split(/\s+/)) {
        if (token === '' || token.includes('${') || token.startsWith('{')) continue
        tokens.add(token)
      }
    }
    for (const match of text.matchAll(/var\(\s*(--[A-Za-z0-9_-]+)/g)) vars.add(match[1])
    // Only a declaration that actually carries a duration is an animation reference;
    // prose like "lyric animation: the lyrics ..." must not read as one.
    for (const match of text.matchAll(/animation(?:Name|-name)?\s*:\s*([^;{}\n]+)/g)) {
      const value = match[1]
      if (!/\d+(\.\d+)?\s*m?s\b/.test(value)) continue
      const name = value.trim().match(/^['"`]?([A-Za-z][A-Za-z0-9_-]*)/)
      if (name) animations.add(name[1])
    }
  }
  for (const token of tokens) {
    if (NON_UTILITY.has(token) || SETTINGS_CLASS.test(token) || token.startsWith('group/') || token.startsWith('peer/')) continue
    if (token.includes('/') && /^(group|peer)\//.test(token)) continue
    if (resolves(token)) continue
    problems.push(style + ': 类名 ' + token + ' 在发行表里没有对应选择器')
  }
  for (const name of vars) {
    if (THEME_TOKENS.test(name)) continue
    if (name.endsWith('-') || !SHEETS.includes(name + ':')) problems.push(style + ': 变量 ' + name + ' 没有定义')
  }
  for (const name of animations) {
    if (name === 'none' || name === 'inherit' || name === 'initial') continue
    const inline = files.some((file) => readFileSync(join(dir, file), 'utf8').includes('@keyframes ' + name))
    if (!inline && !SHEETS.includes('@keyframes ' + name)) problems.push(style + ': 动画 ' + name + ' 没有 @keyframes')
  }
}

if (problems.length > 0) {
  console.log('FOLIA BASE 检查失败（' + problems.length + '）：')
  for (const problem of problems) console.log('  - ' + problem)
  process.exitCode = 1
} else {
  console.log('OK folia-base (' + styles.length + ' 个歌词样式，基座与发行表齐全)')
}

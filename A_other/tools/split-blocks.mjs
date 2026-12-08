#!/usr/bin/env node
/**
 * 顶层代码块拆分工具（开发期用，不进包）。
 *
 *   node A_other/tools/split-blocks.mjs --list src/client/components/ui/dialogs.js
 *   node A_other/tools/split-blocks.mjs plan.json
 *
 * plan.json 形如：
 *   { "src/client/components/ui/dialogs/context-menu.js": ["ContextMenu"], ... }
 * 每个块（函数/顶层 var/class，含紧贴其上的注释）原样搬到目标文件，
 * 原文件保留没被列出的块；被搬空的原文件只留文件头注释。
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'

const ROOT = resolve(dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', '..')

function classify(line) {
  const match = /^(async\s+function|function|var|const|let|class)\s+([A-Za-z_$][\w$]*)/.exec(line)
  return match ? { keyword: match[1], name: match[2] } : null
}

/** 从索引处扫描一个表达式/语句的结束位置（跳过字符串、注释、模板）。 */
function statementEnd(text, start) {
  let index = start
  const stack = []
  let lastSignificant = ''
  while (index < text.length) {
    const ch = text[index]
    const next = text[index + 1]
    if (ch === '/' && next === '/') { const nl = text.indexOf('\n', index); index = nl < 0 ? text.length : nl; continue }
    if (ch === '/' && next === '*') { const close = text.indexOf('*/', index + 2); index = close < 0 ? text.length : close + 2; continue }
    if (ch === "'" || ch === '"') { index += 1; while (index < text.length) { if (text[index] === '\\') { index += 2; continue } if (text[index] === ch) { index += 1; break } index += 1 } lastSignificant = 'x'; continue }
    if (ch === '`') { index += 1; while (index < text.length) { if (text[index] === '\\') { index += 2; continue } if (text[index] === '`') { index += 1; break } if (text[index] === '$' && text[index + 1] === '{') { index += 2; let depth = 1; while (index < text.length && depth > 0) { const c = text[index]; if (c === '{') depth += 1; else if (c === '}') depth -= 1; index += 1 } continue } index += 1 } lastSignificant = 'x'; continue }
    if (ch === '/' && /[=(:,!&|?{};[\n]/.test(lastSignificant || '\n') && next !== '/' && next !== '*') {
      index += 1; let inClass = false; let closed = false
      while (index < text.length) { const c = text[index]; if (c === '\\') { index += 2; continue } if (c === '[') inClass = true; else if (c === ']') inClass = false; else if (c === '/' && !inClass) { index += 1; closed = true; break } else if (c === '\n') break; index += 1 }
      if (!closed) { index += 1 }
      lastSignificant = 'x'; continue
    }
    if (ch === '(' || ch === '[' || ch === '{') { stack.push(ch); lastSignificant = ch; index += 1; continue }
    if (ch === ')' || ch === ']' || ch === '}') { stack.pop(); lastSignificant = ch; index += 1; if (stack.length === 0 && ch === '}') { return index } continue }
    if (stack.length === 0) {
      if (ch === ';') return index + 1
      if (ch === '\n') {
        let look = index + 1
        while (look < text.length && /[ \t\r\n]/.test(text[look])) look += 1
        const lineStart = text.lastIndexOf('\n', index) + 1
        const currentLine = text.slice(lineStart, index).trimEnd()
        const nextNonSpace = text.slice(look, look + 1)
        if (/[?:.,)\]}+\-*/=<>|&]/.test(nextNonSpace)) { index = look; continue }
        if (!/[,\\+\-*/=<>?:&|(\[{.]$/.test(currentLine)) return index
      }
    }
    if (!/\s/.test(ch)) lastSignificant = ch
    index += 1
  }
  return text.length
}

function lineOf(text, index) { return text.slice(0, index).split('\n').length }

function collectBlocks(text) {
  const lines = text.split('\n')
  const lineStartIndex = []
  let acc = 0
  for (const line of lines) { lineStartIndex.push(acc); acc += line.length + 1 }
  // 行首深度：用 statementEnd 太贵，这里用简化的花括号计数（忽略字符串内的括号）。
  const blocks = []
  let depth = 0
  let inBlockComment = false
  let inTemplate = false
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]
    const startDepth = depth
    const decl = startDepth === 0 && !inBlockComment && !inTemplate ? classify(line) : null
    if (decl) {
      const start = lineStartIndex[i]
      let endIndex = statementEnd(text, start)
      if (endIndex <= start) endIndex = start + line.length
      let endLine = lineOf(text, endIndex) - 1
      if (endLine < i) endLine = i
      // 紧贴其上的注释行一起搬走；文件头注释留在原文件。
      let commentStart = i
      while (commentStart > 0) {
        const prev = lines[commentStart - 1].trim()
        if (prev === '') break
        if (prev.startsWith('//') || prev.startsWith('/*') || prev.startsWith('*') || prev.endsWith('*/')) {
          commentStart -= 1
          continue
        }
        break
      }
      if (commentStart === 0) commentStart = i
      blocks.push({ name: decl.name, keyword: decl.keyword, startLine: commentStart, endLine, start, end: lineStartIndex[endLine] + lines[endLine].length })
      i = endLine
      continue
    }
    // 更新粗略深度（跳过行注释）
    const code = line.replace(/\/\/.*$/, '')
    for (const ch of code) {
      if (ch === '{') depth += 1
      else if (ch === '}') depth = Math.max(0, depth - 1)
    }
    if (line.includes('/*') && !line.includes('*/')) inBlockComment = true
    else if (line.includes('*/')) inBlockComment = false
  }
  return { lines, lineStartIndex, blocks }
}

function list(file) {
  const text = readFileSync(file, 'utf8')
  const { blocks } = collectBlocks(text)
  for (const block of blocks) console.log(block.keyword + ' ' + block.name + '  lines ' + (block.startLine + 1) + '-' + (block.endLine + 1))
}

function apply(planPath) {
  const plan = JSON.parse(readFileSync(planPath, 'utf8'))
  const bySource = new Map()
  for (const [target, names] of Object.entries(plan)) {
    if (!Array.isArray(names) || names.length === 0) throw new Error('empty target ' + target)
    for (const entry of names) {
      const [source, name] = entry.split('::')
      if (!bySource.has(source)) bySource.set(source, new Map())
      bySource.get(source).set(name, target)
    }
  }
  for (const [source, mapping] of bySource) {
    const text = readFileSync(join(ROOT, source), 'utf8')
    const { lines, blocks } = collectBlocks(text)
    const existingNames = new Set(blocks.map((block) => block.name))
    for (const name of mapping.keys()) {
      if (!existingNames.has(name)) throw new Error(source + ' missing block ' + name)
    }
    const targets = new Map()
    for (const block of blocks) {
      const target = mapping.get(block.name)
      if (!target) continue
      if (!targets.has(target)) targets.set(target, [])
      targets.get(target).push(block)
    }
    for (const [target, list] of targets) {
      if (target === source) continue
      const header = ['/**', ' * Split from ' + source + '.', ' */', ''].join('\n')
      const body = list.map((block) => lines.slice(block.startLine, block.endLine + 1).join('\n')).join('\n\n')
      const absolute = join(ROOT, target)
      mkdirSync(dirname(absolute), { recursive: true })
      writeFileSync(absolute, header + body + '\n', 'utf8')
      console.log('wrote ' + target + ' <- ' + list.map((block) => block.name).join(', '))
    }
    const moved = new Set()
    for (const [target, list] of targets) { if (target === source) continue; for (const block of list) moved.add(block.name) }
    const kept = []
    for (let i = 0; i < lines.length; i += 1) {
      const block = blocks.find((candidate) => candidate.startLine === i)
      if (block && moved.has(block.name)) { i = block.endLine; continue }
      kept.push(lines[i])
    }
    const header = lines.slice(0, 5).filter((line) => line.startsWith('/**') || line.startsWith(' *') || line.startsWith(' */')).join('\n')
    writeFileSync(join(ROOT, source), (header ? header + '\n\n' : '') + kept.join('\n').replace(/^\n+/, ''), 'utf8')
    console.log('kept ' + source)
  }
}

const argv = process.argv.slice(2)
if (argv[0] === '--list') list(argv[1])
else apply(argv[0])
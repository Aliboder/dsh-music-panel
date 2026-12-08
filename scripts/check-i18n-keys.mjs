// 词典一致性检查：zh/en 键集合相等、每个 key 只定义一次，并覆盖 navidrome 那一段。
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

// 词典按职责拆在 dicts/{zh,en}/*.js，i18n.js 只负责组装；两份字典都要读。
const LANGUAGES = ['zh', 'en']
const KEY = /^\s*'([A-Za-z0-9_.]+)':/gm

/** key -> 定义它的文件列表（同一个 key 出现两次就是漂移的开始）。 */
function keysOf(lang) {
  const dir = join('src/client/i18n/dicts', lang)
  const map = new Map()
  for (const name of readdirSync(dir)) {
    if (!name.endsWith('.js')) continue
    const text = readFileSync(join(dir, name), 'utf8')
    KEY.lastIndex = 0
    let match
    while ((match = KEY.exec(text)) !== null) {
      const list = map.get(match[1]) || []
      list.push(name)
      map.set(match[1], list)
    }
  }
  return map
}

const dictFiles = []
for (const lang of LANGUAGES) {
  for (const name of readdirSync(join('src/client/i18n/dicts', lang))) {
    if (name.endsWith('.js')) dictFiles.push(join('src/client/i18n/dicts', lang, name))
  }
}
const src = [readFileSync('src/client/i18n/i18n.js', 'utf8')]
  .concat(dictFiles.map((file) => readFileSync(file, 'utf8')))
  .join('\n')

let bad = 0

// ── 1. zh / en 键集合必须完全相等 ──────────────────────────────────────
const byLang = { zh: keysOf('zh'), en: keysOf('en') }
for (const lang of LANGUAGES) {
  console.log(`${lang}: ${byLang[lang].size} key(s)`)
}
for (const lang of LANGUAGES) {
  const other = lang === 'zh' ? 'en' : 'zh'
  const missing = [...byLang[lang].keys()].filter((key) => !byLang[other].has(key))
  if (missing.length > 0) {
    bad += missing.length
    console.log(`\n${lang} 有、${other} 没有的 key：`)
    for (const key of missing) console.log(`  MISSING ${key}  (${byLang[lang].get(key).join(', ')})`)
  }
}

// ── 2. 同一个 key 不许定义两次（后加载的会静默覆盖前一个）──────────────
for (const lang of LANGUAGES) {
  for (const [key, files] of byLang[lang]) {
    if (files.length > 1) {
      bad += 1
      console.log(`DUPLICATE ${lang} ${key}  -> ${files.join(', ')}`)
    }
  }
}

// ── 3. navidrome 那一段：代码用到的 key 必须在词典里 ──────────────────
const keys = [...new Set([...src.matchAll(/'(online\.navidrome[A-Za-z]*)'/g)].map((m) => m[1]))]
console.log(`\nnavidrome keys: ${keys.length}`)
for (const key of keys) {
  const defs = (byLang.zh.get(key) || []).length + (byLang.en.get(key) || []).length
  const ok = defs >= 2
  if (!ok) bad += 1
  console.log(`${ok ? 'OK  ' : 'MISS'} ${key.padEnd(34)} ${defs} def(s)`)
}

const settingsDir = 'src/client/components/ui/settings'
const settingsSource = readdirSync(settingsDir).map((name) => readFileSync(join(settingsDir, name), 'utf8')).join('\n')
const onlineDir = 'src/client/components/online'
const onlineSource = readdirSync(onlineDir)
  .filter((name) => name.endsWith('.js'))
  .map((name) => readFileSync(join(onlineDir, name), 'utf8'))
  .join('\n')
const ui = settingsSource + onlineSource
const used = [...new Set([...ui.matchAll(/t\('(online\.navidrome[A-Za-z]*)'/g)].map((m) => m[1]))]
console.log('\nkeys used by code:')
for (const key of used) {
  const ok = byLang.zh.has(key) && byLang.en.has(key)
  if (!ok) bad += 1
  console.log(`${ok ? 'OK  ' : 'MISS'} ${key}`)
}

console.log(bad === 0 ? '\nall good' : `\n${bad} problem(s)`)
process.exit(bad === 0 ? 0 : 1)
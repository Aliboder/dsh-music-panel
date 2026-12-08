// Verify every online.navidrome* key exists in both the zh and en dictionaries.
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

// 词典按职责拆在 dicts/{zh,en}/*.js，i18n.js 只负责组装；两份字典都要读。
const dictFiles = []
for (const lang of readdirSync('src/client/i18n/dicts')) {
  for (const name of readdirSync(join('src/client/i18n/dicts', lang))) {
    if (name.endsWith('.js')) dictFiles.push(join('src/client/i18n/dicts', lang, name))
  }
}
const src = [readFileSync('src/client/i18n/i18n.js', 'utf8')]
  .concat(dictFiles.map((file) => readFileSync(file, 'utf8')))
  .join('\n')
const keys = [...new Set([...src.matchAll(/'(online\.navidrome[A-Za-z]*)'/g)].map((m) => m[1]))]

console.log(`navidrome keys: ${keys.length}\n`)
let bad = 0
for (const key of keys) {
  const needle = `'${key}'`
  let count = 0
  let at = src.indexOf(needle)
  while (at !== -1) {
    count += 1
    at = src.indexOf(needle, at + 1)
  }
  const ok = count >= 2
  if (!ok) bad += 1
  console.log(`${ok ? 'OK  ' : 'MISS'} ${key.padEnd(34)} ${count} def(s)`)
}

// Also confirm the keys the component actually calls are all defined.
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
  const ok = src.includes(`'${key}'`)
  if (!ok) bad += 1
  console.log(`${ok ? 'OK  ' : 'MISS'} ${key}`)
}

console.log(bad === 0 ? '\nall good' : `\n${bad} problem(s)`)
process.exit(bad === 0 ? 0 : 1)

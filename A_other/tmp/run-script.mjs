import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const which = process.argv[2] || 'test'
const steps = pkg.scripts[which].split('&&').map((part) => part.trim()).filter(Boolean)
let failed = 0
for (const step of steps) {
  const match = /^node\s+(.+)$/.exec(step)
  const args = match ? match[1].split(/\s+/) : null
  const res = args ? spawnSync(process.execPath, args, { stdio: 'inherit' }) : spawnSync(step, { shell: true, stdio: 'inherit' })
  if (res.status !== 0) { failed += 1; console.log('[runner] FAILED: ' + step) }
}
console.log('[runner] ' + (steps.length - failed) + '/' + steps.length + ' ok')
if (failed > 0) process.exit(1)
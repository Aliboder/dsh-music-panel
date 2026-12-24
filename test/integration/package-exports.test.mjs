import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
assert.equal(pkg.exports['./package.json'], './package.json', 'package.json must be exported')

// pnpm 会自动带上子目录的许可和说明，npm 发布时需在 files 中显式列出。
for (const file of ['src/host/providers/LICENSE', 'src/host/providers/README.md']) {
  assert.ok(pkg.files.includes(file), 'missing npm package entry for ' + file)
  assert.ok(readFileSync(join(root, file), 'utf8').includes('kendu76'), 'missing provider credit in ' + file)
}

// This is the lookup DSH uses to decide whether a package is a web client.
const requireFromProfile = createRequire(join(root, 'profile-noop.cjs'))
const resolved = requireFromProfile.resolve('dsh-music-panel/package.json')
assert.equal(resolved, join(root, 'package.json'))

console.log('package-exports.test.mjs ok')


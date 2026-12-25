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

// DSH 的新 profile 没有安装脚本授权。即使原生包已有预编译文件，
// 声明了 install 也会让严格模式的 pnpm 中断安装并回滚插件。
for (const name of Object.keys(pkg.dependencies)) {
  const manifest = JSON.parse(readFileSync(join(root, 'node_modules', name, 'package.json'), 'utf8'))
  for (const hook of ['preinstall', 'install', 'postinstall']) {
    assert.ok(!manifest.scripts?.[hook], `${name}@${manifest.version} declares ${hook}, blocked by DSH`)
  }
}

console.log('package-exports.test.mjs ok')


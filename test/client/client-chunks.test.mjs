/**
 * 客户端分包守卫（issue #39）。
 *
 * 视觉包（styles / backgrounds / pendolo）曾让 client.js 达到 17.9MB，并在每次启动时
 * 全量解析执行。这里钉住分包后的契约：入口不含这些 bundle、chunk 注册格式正确、
 * 入口体积在预算内、chunk 会随包发布。见 A_other/docs/客户端分包方案.md。
 */

import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkFoliaRenderers } from '../../scripts/check-folia-renderers.mjs'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
const entry = readFileSync(join(ROOT, 'client.js'), 'utf8')
const chunkFile = 'client.visual.js'
const chunk = readFileSync(join(ROOT, chunkFile), 'utf8')
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'))
assert.ok(pkg.devDependencies['framer-motion'], '动画库只在重建 vendor 时安装')
assert.ok(!pkg.dependencies['framer-motion'], '入口已经内联动画库，用户安装不再拉取第二份')
assert.doesNotMatch(entry, /\brequire\(['"]framer-motion['"]\)/)
const manifest = JSON.parse(readFileSync(join(ROOT, 'src/client/manifest.json'), 'utf8'))
const chunks = JSON.parse(readFileSync(join(ROOT, 'src/client/chunks.json'), 'utf8'))

// 1) 视觉 bundle 不在入口，只在 chunk 里。
// Chunk 是压缩产物，用各 bundle 的导出名做标记（属性名不会被压缩）。
const bundleMarkers = [
  ['styles', 'DEFAULT_METAPHOR_TUNING'],
  ['styles', 'DEFAULT_TUNE_TUNING'],
  ['backgrounds', 'VISUALIZER_BACKGROUND_REGISTRY'],
  ['pendolo', 'VisualizerPendolo'],
  ['studio', 'VisPlayground'],
]
for (const [label, marker] of bundleMarkers) {
  const name = label === 'styles' ? chunkFile : 'client.' + label + '.js'
  const content = readFileSync(join(ROOT, name), 'utf8')
  assert.ok(pkg.files.includes(name))
  if (name !== chunkFile) assert.ok(!content.includes('DEFAULT_TUNE_TUNING'))
  assert.ok(content.includes(marker), `${label} bundle must live in ${chunkFile}`)
}
// 入口不能残留四个 bundle 的定义或调用（属性名会出现在入口，所以按 bundle 包装名判断）。
for (const name of ['__mpStylesBundle', '__mpBackgroundsBundle', '__mpPendoloBundle', '__mpStudioBundle']) {
  assert.ok(!entry.includes(name), `${name} must not appear in client.js`)
}
assert.ok(entry.includes("require.async('./' + file)"), 'the entry must load chunks through require.async')

// 2) chunk 用 DSH 的包内 chunk 注册格式：id + chunk + factory。
assert.match(chunk, /id\s*:\s*["']dsh-music-panel["']/)
assert.match(chunk, /chunk\s*:\s*["']client\.visual\.js["']/)
assert.match(chunk, /factory\s*:\s*function/)
assert.match(chunk, /deps\s*:\s*\[/)

// 3) 启动预算：入口 ≤ 4.5MB（分包前 17.9MB）。
const entryBytes = statSync(join(ROOT, 'client.js')).size
assert.ok(entryBytes <= 4.5 * 1024 * 1024, `client.js must stay under 4.5MB, got ${entryBytes}`)

// 4) chunk 片段仍登记在 manifest，构建脚本据此把它们从入口移出。
for (const files of Object.values(chunks.chunks)) {
  for (const file of files) {
    assert.ok(manifest.fragments.includes(file), `${file} must stay listed in src/client/manifest.json`)
  }
}
assert.deepEqual(chunks.chunks, {"visual":["src/folia-build/styles.bundle.js"],"backgrounds":["src/folia-build/backgrounds.bundle.js"],"pendolo":["src/folia-build/pendolo.bundle.js"],"studio":["src/folia-build/studio.bundle.js"]})

// 5) 打包与加载方式。
assert.ok(pkg.files.includes(chunkFile), `${chunkFile} must ship in package.json files`)
assert.equal(pkg.dsh.client.immediately, undefined, 'no stage-one prefetch: the bundle no longer needs it')
assert.equal(pkg.dsh.client.platform, 'web')

// 6) chunk 是独立模块工厂：它读的启动期单例必须由入口发布到 globalThis。
// 0.50.8 丢了 framer-motion 实例，所有依赖 motion 的样式静默退化成静态 DOM。
const framerAliases = readFileSync(join(ROOT, 'src/client/vendor/framer-aliases.js'), 'utf8')
assert.ok(
  framerAliases.includes('globalThis.MPFramer = MPFramer'),
  'framer-aliases.js must publish MPFramer on globalThis for the chunk factory',
)
assert.ok(entry.includes('globalThis.MPFramer'), 'client.js must carry the global publication')
assert.ok(chunk.includes('MPFramer'), 'the visual chunk must bind to the shared framer')
assert.ok(!/var\s+MPFramer\s*=/.test(chunk), 'the visual chunk must not declare its own MPFramer')

await checkFoliaRenderers(chunk)
console.log('client-chunks.test.mjs ok')

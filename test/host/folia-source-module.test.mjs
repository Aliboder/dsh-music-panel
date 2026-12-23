import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { build } from 'esbuild'

// 发布包只带 bundle，运行时不能依赖工程里的 folia/ 目录。
for (const id of ['netease', 'qq', 'bodian', 'qishui', 'kugou', 'lxmusic']) {
  const { manifest } = await import(`../../src/host/vendor/${id}-folia/source.bundle.mjs`)
  const file = new URL(`../../folia/sources/${id}/mod.json`, import.meta.url)
  assert.deepEqual(manifest, JSON.parse(await readFile(file, 'utf8')))
  assert.equal(manifest.sources[0].id, id)
}

// 用同一套宿主面加载一个极小的 main/client，在各阶段故意失败。
const { outputFiles } = await build({
  entryPoints: ['src/folia-adapters/source-host/module.ts'],
  bundle: true, format: 'esm', platform: 'node', write: false,
})
const { defineSourceModule } = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'))
const manifest = { folium: 2, id: 'test', sources: [{ id: 'test' }] }
const def = { id: 'test', displayName: 'Test', capabilities: { 'search@1': {} } }
const dir = await mkdtemp(join(tmpdir(), 'folia-source-module-'))
const calls = []
const start = (activateClient) => defineSourceModule({
  manifest, locales: {}, activateClient,
  activateMain(api) {
    api.onBeforeUnload(() => calls.push('unload'))
    api.onBeforeQuit(() => calls.push('quit'))
  },
})({ dir })
try {
  const instance = start(({ sources }) => {
    sources.register(def)
    return () => calls.push('client')
  })
  assert.equal(instance.definition, def)
  await instance.dispose()
  await instance.dispose()
  assert.deepEqual(calls, ['client', 'unload', 'quit'])

  for (const [definitions, error] of [
    [[], /No source registered/],
    [[def, def], /exactly one registration/],
    [[{ ...def, id: 'qq' }], /does not match/],
    [[{ ...def, displayName: 12 }], /displayName/],
    [[{ ...def, capabilities: {} }], /No capabilities/],
  ]) {
    calls.length = 0
    assert.throws(() => start(({ sources }) => {
      for (const entry of definitions) sources.register(entry)
    }), error)
    await new Promise(resolve => setImmediate(resolve))
    assert.deepEqual(calls, ['unload', 'quit'])
  }
} finally {
  await rm(dir, { recursive: true, force: true })
}
console.log('folia-source-module.test ok')

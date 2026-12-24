import assert from 'node:assert/strict'
import { mkdtemp } from 'node:fs/promises'
import { rmSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { activateSourceModules } from '../../src/host/providers/sources/modules.js'
import { createRegistry } from '../../src/host/providers/sources/registry.js'
import { createOmni } from '../../src/host/providers/sources/omni.js'
import { builtinSources, registry as hostRegistry } from '../../src/host/providers/sources/index.js'
import { fakeReq, fakeRes } from '../helpers.mjs'

test('加载、注册、异步恢复、清理的失败只影响本模组', async () => {
  const registry = createRegistry()
  const disposed = []
  const warnings = []
  const modules = {
    absent() { throw new Error('missing bundle') },
    empty: () => ({ id: 'empty', activate() {} }),
    wrong: () => ({ id: 'wrong', activate({ sources }) { sources.register({ id: 'other' }) } }),
    twice: () => ({
      id: 'twice',
      activate({ sources, onDispose }) {
        onDispose(() => disposed.push('twice'))
        sources.register({ id: 'twice' })
        sources.register({ id: 'twice' })
      },
    }),
    asyncFailure: () => ({
      id: 'asyncFailure', offByDefault: true,
      activate() {
        return { ready: Promise.reject(new Error('failed to restore')), dispose() { disposed.push('asyncFailure') } }
      },
    }),
    healthy: () => ({
      id: 'healthy',
      activate({ sources, onDispose }) {
        onDispose(() => disposed.push('healthy'))
        onDispose(async () => { throw new Error('cleanup') })
        sources.register({
          id: 'healthy', kind: 'online', capabilities: { search: true },
          search: async query => [{ title: query }],
        })
      },
    }),
  }
  const app = activateSourceModules({
    modules, registry,
    log: { warn: (_, fields) => warnings.push(fields.sourceId) },
  })
  await app.ready
  assert.deepEqual(app.ids(), ['healthy'])
  assert.deepEqual(registry.list().map(row => row.id), ['healthy'])
  assert.deepEqual(await createOmni(registry).search('healthy', 'test'), [{ title: 'test' }])
  await app.dispose()
  await app.dispose()
  assert.deepEqual(disposed, ['twice', 'asyncFailure', 'healthy'])
  assert.deepEqual(warnings, Object.keys(modules))
  assert.deepEqual(registry.list(), [])
})

test('清理只作用于本次激活持有的源，卸载后晚到的注册无效', async () => {
  const registry = createRegistry()
  const first = { id: 'demo' }
  const second = { id: 'demo' }
  let api
  const modules = {
    demo: () => ({
      id: 'demo', offByDefault: true,
      activate({ sources }) { api = sources },
    }),
  }
  const changes = []
  const app = activateSourceModules({ modules, registry })
  app.onChange(id => changes.push(id))
  api.register(first)
  api.unregister()
  api.register(first)
  assert.deepEqual(changes, ['demo', 'demo', 'demo'])
  registry.register(second)
  const done = app.dispose()
  assert.equal(registry.get('demo'), second)
  api.unregister()
  api.register(first)
  await done
  assert.equal(registry.get('demo'), second)
  const duplicate = activateSourceModules({ modules, registry })
  assert.deepEqual(duplicate.ids(), [])
  await duplicate.dispose()
  assert.equal(registry.get('demo'), second)
})

test('加载宿主和 HTTP 路由时不提前导入任何音源实现', async () => {
  const imported = []
  const hook = registerHooks({
    resolve(specifier, context, resolve) {
      const result = resolve(specifier, context)
      if (/\/providers\/(?:navidrome[./]|sources\/(?:[a-z]+-folia\/|navidrome\/|local\.js))/.test(result.url)) {
        imported.push(result.url)
      }
      return result
    },
  })
  try {
    await import('../../index.js')
    assert.deepEqual(imported, [])
  } finally {
    hook.deregister()
  }
})

test('真实宿主在 HTTP 开放前完成注册，卸载后可从空表再启动', async () => {
  const { apply } = await import('../../index.js')
  const home = await mkdtemp(join(tmpdir(), 'dsh-modules-'))
  const expected = ['kugouLite', 'navidrome', 'fnmusic', 'netease', 'bodian', 'qishui', 'qq']
  const ids = () => hostRegistry.list().map(source => source.id)
  assert.deepEqual(ids(), [], 'importing source modules must have no registration side effects')
  // apply() 的默认缓存目录在后台初始化。等所有后台写入退出后再清理。
  process.once('exit', () => rmSync(home, { recursive: true, force: true }))
  for (let pass = 0; pass < 2; pass++) {
    const loaded = []
    const hook = registerHooks({
      resolve(specifier, context, resolve) {
        const resolved = resolve(specifier, context)
        if (/\/(?:sources\/(?:netease|qq|bodian|qishui|kugou|fnmusic)-folia\/|vendor\/lxmusic-folia\/)/.test(resolved.url)) loaded.push(resolved.url)
        return resolved
      },
    })
    const cleanup = []
    const tools = new Map()
    let handler
    let atRegister
    try {
      apply({
        effect(fn) { cleanup.push(fn()) },
        webServer: {
          register(route) {
            atRegister = ids()
            handler = route.handler
          },
        },
        get(key) {
          if (key === 'tools') return { register(tool) { tools.set(tool.name, tool) } }
        },
      }, { dshHome: home })
      assert.deepEqual(atRegister, [...expected, 'local'])
      const control = tools.get('music_control')
      assert.deepEqual(control.parameters.properties.source.enum, Object.keys(builtinSources))
      assert.equal((await control.execute({ action: 'play', source: 'lxmusic' })).queued, false)
      const response = fakeRes()
      await handler(fakeReq('/music/online/providers'), response)
      const { providers } = response.json()
      assert.deepEqual(Object.keys(providers), expected)
      assert.deepEqual(providers.kugouLite.qualityLevels, ['standard', 'high', 'lossless'])
      assert.equal(providers.navidrome.configured, false)
      assert.equal(providers.qq.capabilities.search, true)
      assert.equal(hostRegistry.get('local').kind, 'local')
      assert.deepEqual(loaded, [], '匿名查看平台能力无需初始化源')
      const qq = hostRegistry.get('qq')
      assert.equal(qq.ensureLoaded().id, 'qq')
      assert.equal(qq.ensureLoaded(), qq.ensureLoaded())
      assert.ok(loaded.every(url => url.includes('/qq-folia/')))
    } finally {
      hook.deregister()
      await Promise.all(cleanup.reverse().map(dispose => dispose?.()))
    }
    assert.deepEqual(ids(), [])
  }
})

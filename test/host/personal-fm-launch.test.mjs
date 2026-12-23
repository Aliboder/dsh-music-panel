/**
 * `/online/personal-fm` 的电台参数：面板的 scene 要映射成上游的 submode，
 * 直接传 submode 也保持兼容。
 */

import assert from 'node:assert/strict'
import { createOnlineRoutes } from '../../src/host/http/routes/online.js'
import { registry } from '../../src/host/providers/sources/index.js'
import { fakeReq, fakeRes } from '../helpers.mjs'

const calls = []
const fixture = {
  id: 'personal-fm-fixture',
  kind: 'online',
  displayName: 'Personal FM Fixture',
  capabilities: { recommendations: true },
  async personalFm(ctx, launch) {
    calls.push(launch)
    return [{ id: 's1', title: 'Song', artists: ['Artist'] }]
  },
}
registry.register(fixture)

const routes = createOnlineRoutes({
  settings: { get: () => ({}), read: async () => ({ roots: [] }) },
  providerStore: {
    summary: async () => ({}),
    cookie: async () => '',
    session: async () => ({}),
    setSession: async () => {},
  },
  accountStore: { summary: async () => ({}) },
  profileState: async () => null,
  vipInfoState: async () => ({ vip: null, expiresAt: '' }),
  vipState: async () => null,
  invalidateProviderCaches: () => {},
})

async function personalFm(query) {
  const res = fakeRes()
  const url = new URL('http://127.0.0.1/music/online/personal-fm?' + query)
  await routes(fakeReq(url.pathname + url.search, 'GET', { host: '127.0.0.1:1' }), res, {
    url,
    pathname: '/online/personal-fm',
    method: 'GET',
    params: url.searchParams,
  })
  assert.equal(res.status, 200, res.body)
  return res.json()
}

// 1) 面板传 scene：映射为上游认的 submode，station/mode 原样透传
calls.length = 0
let body = await personalFm('provider=personal-fm-fixture&station=guess-you-like&mode=SCENE_RCMD&scene=12345')
assert.equal(body.ok, true)
assert.equal(body.provider, 'personal-fm-fixture')
assert.deepEqual(calls[0], { station: 'guess-you-like', mode: 'SCENE_RCMD', scene: '12345', submode: '12345' })

// 2) 直接传 submode：保留调用方的值，不被 scene 覆盖
calls.length = 0
await personalFm('provider=personal-fm-fixture&mode=SCENE_RCMD&scene=12345&submode=67890')
assert.deepEqual(calls[0], { mode: 'SCENE_RCMD', scene: '12345', submode: '67890' })

// 3) 只有 submode 也能用
calls.length = 0
await personalFm('provider=personal-fm-fixture&mode=SCENE_RCMD&submode=2468')
assert.deepEqual(calls[0], { mode: 'SCENE_RCMD', submode: '2468' })

// 4) 普通私人 FM 不带 launch 参数
calls.length = 0
await personalFm('provider=personal-fm-fixture')
assert.deepEqual(calls[0], {})

// 5) 参数裁剪与空值：空白串不进入 launch
calls.length = 0
await personalFm('provider=personal-fm-fixture&mode=%20&scene=')
assert.deepEqual(calls[0], {})

registry.unregister(fixture.id)
console.log('personal-fm-launch.test.mjs ok')

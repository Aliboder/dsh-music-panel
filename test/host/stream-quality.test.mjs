/** 音质档位解析（host/providers/sources/quality.js 与 omni 的夹取）的单测：对齐 Folia audioQualityFor。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { audioQualityLevelsOf, resolveAudioQuality } from '../../src/host/providers/sources/quality.js'
import { createOmni } from '../../src/host/providers/sources/omni.js'
import { registry } from '../../src/host/providers/sources/index.js'
import { createOnlineRoutes } from '../../src/host/http/routes/online.js'
import { nextLowerOnlineQuality } from '../../src/host/http/routes/online/stream.js'
import { fakeReq, fakeRes } from '../helpers.mjs'

test('平台列出的档位保持从低到高的顺序；列出的都不是已知档位时按未列出四档', () => {
  assert.deepEqual(audioQualityLevelsOf(['lossless', 'standard', 'high']), ['standard', 'high', 'lossless'])
  assert.deepEqual(audioQualityLevelsOf(['standard', 'high', 'lossless', 'hires']), ['standard', 'high', 'lossless', 'hires'])
  assert.deepEqual(audioQualityLevelsOf(['original']), ['standard', 'high', 'lossless', 'hires'])
  assert.deepEqual(audioQualityLevelsOf(undefined), ['standard', 'high', 'lossless', 'hires'])
  assert.deepEqual(audioQualityLevelsOf([]), ['standard', 'high', 'lossless', 'hires'])
})

test('偏好夹到平台列出的、不超过偏好的最高档', () => {
  const qishui = ['standard', 'high', 'lossless']
  assert.equal(resolveAudioQuality('hires', qishui), 'lossless', '汽水没有 hires，按 lossless 问')
  assert.equal(resolveAudioQuality('lossless', qishui), 'lossless')
  assert.equal(resolveAudioQuality('high', qishui), 'high')
  assert.equal(resolveAudioQuality('standard', qishui), 'standard')
  const qq = ['standard', 'high', 'lossless', 'hires']
  assert.equal(resolveAudioQuality('hires', qq), 'hires')
  assert.equal(resolveAudioQuality('ultra', qq), 'high', '没列出 ultra 的平台只能退到 high')
})

test('未知或空的偏好取平台列出的最低档', () => {
  assert.equal(resolveAudioQuality('bogus', ['standard', 'high', 'lossless']), 'standard')
  assert.equal(resolveAudioQuality('', ['high', 'lossless']), 'high')
})

test('omni.qualityFor 读注册表的 qualityLevels，omni.stream 用夹取后的档位问音源', async () => {
  const asked = []
  const sources = {
    qishui: {
      id: 'qishui', displayName: 'Qishui', qualityLevels: ['standard', 'high', 'lossless'],
      stream: async (id, ctx, quality) => { asked.push(quality); return { url: 'https://cdn/x', quality } },
    },
  }
  const omni = createOmni({ get: (id) => sources[id] ?? null })
  assert.equal(omni.qualityFor('qishui', 'hires'), 'lossless')
  const stream = await omni.stream('qishui', 's1', {}, 'hires')
  assert.equal(stream.quality, 'lossless')
  assert.deepEqual(asked, ['lossless'])
  // 不传档位时保留音源自己的默认，不拿夹取结果覆盖它。
  asked.length = 0
  await omni.stream('qishui', 's1', {})
  assert.deepEqual(asked, [undefined])
})

test('未注册的音源原样返回偏好（错误留给 dispatch 报）', () => {
  const omni = createOmni({ get: () => null })
  assert.equal(omni.qualityFor('nope', 'hires'), 'hires')
})

test('取流、预检与写入缓存三处都用同一个夹取后的档位', async () => {
  const { readFileSync } = await import('node:fs')
  const read = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8')
  assert.match(read('src/host/http/routes/online/streaming.js'), /const quality = omni\.qualityFor\(provider, preferred\)/)
  assert.match(read('src/host/http/routes/online.js'), /const level = omni\.qualityFor\(provider, quality\)/)
  assert.match(read('src/host/http/routes/online/cache.js'), /const quality = omni\.qualityFor\(provider, preferred\)/)
})

test('失效地址只降到音源实际提供的下一档，最低档不重复请求', () => {
  assert.equal(nextLowerOnlineQuality('lossless'), 'high')
  assert.equal(nextLowerOnlineQuality('lossless', ['ultra', 'high', 'lossless']), 'ultra')
  assert.equal(nextLowerOnlineQuality('ultra', ['ultra', 'standard']), 'standard')
  assert.equal(nextLowerOnlineQuality('high', ['high', 'lossless']), null)
})

test('已有字节范围或直连地址遇到 404 时只重取同档位，旧接口不能替换原编码', async t => {
  const provider = 'quality-legacy'
  const requests = []
  registry.register({
    id: provider, kind: 'online', displayName: 'Range Test', qualityLevels: ['standard', 'high'],
    async stream(id, ctx, quality) {
      requests.push(quality)
      return { url: 'https://fixture.invalid/' + id, quality }
    },
    async legacyStream() { requests.push('legacy'); return null },
  })
  t.after(() => registry.unregister(provider))
  t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 404 }))
  const routes = createOnlineRoutes({
    settings: { read: async () => ({}) }, profileState() {}, vipInfoState() {}, vipState() {}, invalidateProviderCaches() {},
  })
  t.after(routes.clearDesktopMedia)
  for (const direct of [false, true]) {
    const url = new URL('http://localhost/music/online/stream?provider=' + provider + '&id=' + direct + '&quality=high')
    if (direct) url.searchParams.set('direct', '1')
    const res = fakeRes()
    requests.length = 0
    await routes(fakeReq(url.pathname + url.search, 'GET', direct ? {} : { range: 'bytes=4096-' }), res,
      { url, pathname: '/online/stream', method: 'GET', params: url.searchParams })
    assert.equal(res.status, 502)
    assert.deepEqual(requests, ['high', 'high', 'high'])
  }
})

test('三个 HTTP 入口按音源声明处理 ultra，不支持时退到 high', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response(new Uint8Array([73, 68, 51, 3]), {
    headers: { 'content-type': 'audio/mpeg', 'content-length': '4' },
  }))
  const routes = createOnlineRoutes({
    settings: { read: async () => ({ onlineQuality: 'standard' }) },
    profileState() {}, vipInfoState() {}, vipState() {}, invalidateProviderCaches() {},
    mediaCache: { lookup: async () => null },
  })
  t.after(routes.clearDesktopMedia)
  for (const expected of ['ultra', 'high']) {
    const provider = 'quality-' + expected
    const requests = []
    registry.register({
      id: provider, kind: 'online', displayName: 'Quality Test',
      qualityLevels: ['standard', 'high', ...(expected === 'ultra' ? ['ultra'] : []), 'lossless'],
      async stream(id, ctx, quality) {
        requests.push([id, quality])
        return { url: 'https://fixture.invalid/' + id, quality }
      },
    })
    t.after(() => registry.unregister(provider))
    for (const id of ['stream-info', 'stream', 'played']) {
      const method = id === 'played' ? 'POST' : 'GET'
      const params = { provider, id, quality: 'ultra' }
      const url = new URL('http://localhost/music/online/' + id + '?' + new URLSearchParams(params))
      const res = fakeRes()
      await routes(fakeReq(url.pathname + url.search, method, {}, method === 'POST' ? JSON.stringify(params) : ''), res,
        { url, pathname: '/online/' + id, method, params: url.searchParams })
      assert.equal(res.status, 200, res.body)
    }
    assert.deepEqual(requests, ['stream-info', 'stream', 'played'].map(id => [id, expected]))
  }
})

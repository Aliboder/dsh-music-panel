/** 音质档位解析（host/providers/sources/quality.js 与 omni 的夹取）的单测：对齐 Folia audioQualityFor。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { audioQualityLevelsOf, resolveAudioQuality } from '../../src/host/providers/sources/quality.js'
import { createOmni } from '../../src/host/providers/sources/omni.js'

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

/** 取流 CDN 地址缓存（online/stream-cache.js）的单测：时间源注入，不真的等几分钟。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { createStreamUrlCache } from '../../src/host/http/routes/online/stream-cache.js'

function clock() {
  let at = 1_000_000
  return {
    now: () => at,
    advance: (ms) => {
      at += ms
    },
  }
}

test('命中的地址在有效期内原样返回', () => {
  const time = clock()
  const cache = createStreamUrlCache({ now: time.now })
  const stream = { url: 'https://cdn/1.mp3', quality: 'high' }
  cache.remember('qq', 'abc', 'high', stream)
  assert.equal(cache.get('qq', 'abc', 'high'), stream)
  time.advance(60 * 1000)
  assert.equal(cache.get('qq', 'abc', 'high'), stream, '一分钟还在有效期内')
})

test('按 provider / id / 音质分别缓存', () => {
  const cache = createStreamUrlCache()
  cache.remember('qq', 'abc', 'high', { url: 'a' })
  assert.equal(cache.get('qq', 'abc', 'lossless'), null, '不同音质不串味')
  assert.equal(cache.get('netease', 'abc', 'high'), null, '不同平台不串味')
  assert.equal(cache.size(), 1)
})

test('过期即失效，并顺手把条目删掉', () => {
  const time = clock()
  const cache = createStreamUrlCache({ now: time.now, ttlMs: 1000 })
  cache.remember('qq', 'abc', 'high', { url: 'a' })
  time.advance(1000)
  assert.equal(cache.get('qq', 'abc', 'high'), null)
  assert.equal(cache.size(), 0, '过期条目不该留在表里')
})

test('空地址不缓存：一次失败不该把后面几分钟钉死', () => {
  const cache = createStreamUrlCache()
  cache.remember('qq', 'abc', 'high', { url: '' })
  cache.remember('qq', 'abc', 'high', null)
  assert.equal(cache.size(), 0)
  cache.remember('qq', 'abc', 'high', { url: 'a' })
  cache.drop('qq', 'abc', 'high')
  assert.equal(cache.get('qq', 'abc', 'high'), null)
})
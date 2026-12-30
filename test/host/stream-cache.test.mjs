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
test('预取和点播合并请求，清理和注销不会被迟到的凭据覆盖', async () => {
  for (const reset of [cache => cache.clear(), cache => cache.dropProvider('qq'), cache => cache.drop('qq','1','high')]) {
    const cache = createStreamUrlCache()
    let count = 0
    const get = level => cache.resolve('qq', '1', level, async () => ({ url: 'url-' + ++count }))
    const pending = get('high')
    assert.equal(pending, get('high'))
    reset(cache)
    const current = await get('high')
    await pending
    assert.equal(current.url, 'url-2')
    assert.equal((await get('high')).url, current.url)
    assert.equal((await get('standard')).url, 'url-3')
    cache.clear()
    assert.equal(cache.size(), 0)
  }
})

test('只清封面后听完已有音频的歌曲可以补图，封面命中不重下且计入容量上限', async t => {
  const { createCacheWriter } = await import('../../src/host/services/media/cache-writer.js')
  const actions = []
  let covered = false
  const item = { provider: 'test', id: 'song', cacheId: 'account-song', coverUrl: 'https://fixture.invalid/art',
    durationSec: 180, quality: 'high', limitGb: 1 }
  t.mock.method(globalThis, 'fetch', async url => {
    actions.push(['fetch', url])
    return new Response(new Uint8Array(2048), { headers: { 'content-type': 'image/jpeg' } })
  })
  const writer = createCacheWriter({
    mediaCache: {
      lookup: async () => ({ quality: 'high' }),
      touch: async () => {},
      hasCover: async () => covered,
      async writeCover(entry) { covered = true; actions.push(['cover', entry.id]); return entry },
      async prune(limit) { actions.push(['prune', limit]) },
    },
    omni: { stream() { assert.fail('同一档位的音频无需重取') } },
    isAllowedCoverUrl: url => url === item.coverUrl,
    refererFor: () => '',
  })
  const filled = await writer.storePlayed(item)
  assert.equal(filled.reason, 'cached')
  assert.equal(filled.cover, true)
  assert.equal((await writer.storePlayed(item)).cover, false)
  assert.deepEqual(actions, [['fetch', item.coverUrl], ['cover', item.cacheId], ['prune', 1024 ** 3]])
  covered = false
  writer.noteStream(item.provider, item.id, { preview: true })
  const preview = await writer.storePlayed(item)
  assert.equal(preview.reason, 'preview')
  assert.equal(preview.stored, false)
  assert.equal(preview.cover, true)
  assert.equal(actions.length, 6)
})

test('过短的新副本不会误删旧音频，同音质坏缓存可以自动修复', async () => {
  const {createCacheWriter} = await import('../../src/host/services/media/cache-writer.js')
  let length = 30
  const actions = []
  const bytes = new Uint8Array(65536)
  const writer = createCacheWriter({
    mediaCache: {lookup:async()=>({quality:'standard'}), remove:async()=>actions.push('remove'),
      store:async()=>actions.push('store'), touch:async()=>actions.push('touch'), prune:async()=>{}},
    readPlayLength: async()=>length, refererFor:()=>'', isAllowedCoverUrl:()=>false,
    omni:{stream:async()=>({url:'mock', open: async()=>new Response(bytes,{headers:{
      'content-type':'audio/mpeg','content-length':String(bytes.length)}})})},
  })
  const item={provider:'test', id:'a', durationSec:200,quality:'high'}
  assert.equal((await writer.storePlayed(item)).reason,'clip')
  assert.deepEqual(actions,[])
  writer.markDistrusted('test','a')
  length=125
  item.quality='standard'
  assert.equal((await writer.storePlayed(item)).reason,'not-whole')
  assert.equal(writer.isDistrusted('test','a'),true)
  length=195
  assert.equal((await writer.storePlayed(item)).stored,true)
  assert.deepEqual(actions,['store'])
  assert.equal(writer.isDistrusted('test','a'),false)
})

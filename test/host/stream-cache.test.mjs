/** 取流 CDN 地址缓存（online/stream-cache.js）的单测：时间源注入，不真的等几分钟。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { createServer } from 'node:http'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { once } from 'node:events'
import { gzipSync } from 'node:zlib'
import { createStreamUrlCache } from '../../src/host/http/routes/online/stream-cache.js'
import { sniffFileAudioMime } from '../../src/host/http/routes/online/stream.js'
import { createCacheWriter } from '../../src/host/services/media/cache-writer.js'
import { createOnlineRoutes } from '../../src/host/http/routes/online.js'
import { registry } from '../../src/host/providers/sources/index.js'
import { fakeReq, fakeRes } from '../helpers.mjs'

function clock() {
  let at = 1_000_000
  return {
    now: () => at,
    advance: (ms) => {
      at += ms
    },
  }
}

async function cachedRoutes(t, mediaCache, stream) {
  const provider = 'local-cache-fixture'
  registry.register({ id: provider, kind: 'online', displayName: 'Cache fixture', stream })
  const routes = createOnlineRoutes({
    settings: { read: async () => ({}) },
    profileState() {}, vipInfoState() {}, vipState() {}, invalidateProviderCaches() {}, mediaCache,
  })
  const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost')
    routes(req, res, { url, pathname: url.pathname, method: req.method, params: url.searchParams })
      .catch(error => res.destroy(error))
  })
  t.after(async () => {
    routes.clearDesktopMedia()
    registry.unregister(provider)
    server.closeAllConnections()
    await new Promise(resolve => server.close(resolve))
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  return 'http://127.0.0.1:' + server.address().port + '/online/stream?provider=' + provider + '&id=song'
}

test('音频缓存与桌面临时地址都返回实际末尾字节，无效分段不冒充整曲', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-range-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const file = join(dir, 'fixture.mp3')
  // 模拟平台把 FLAC 标成 MP3，缓存读头也必须按容器字节确定类型。
  const sample = 'fLaCbc0123456789'
  await writeFile(file, sample)
  assert.equal(await sniffFileAudioMime(file), 'audio/flac')
  const source = await cachedRoutes(t, {
    lookup: async () => ({ file, size: sample.length, mime: 'audio/mpeg', quality: 'standard' }),
    touch: async () => {},
  })
  const full = await fetch(source, { headers: { 'x-music-seek-after': '0' } })
  assert.equal(await full.text(), sample)
  assert.equal(full.headers.get('content-type'), 'audio/flac')
  const desktop = full.headers.get('x-music-seek-url')
  assert.ok(desktop)
  for (const url of [source, desktop]) {
    for (const [range, start, end] of [['bytes=-4', 12, 15], ['bytes=-200', 0, 15], ['bytes=10-', 10, 15],
      ['bytes=2-5', 2, 5], ['ByTeS=14-20', 14, 15]]) {
      const headers = { range, origin: 'dsh-app://app' }
      for (const method of ['GET', 'HEAD']) {
        const response = await fetch(url, { method, headers })
        assert.equal(response.status, 206, range)
        assert.equal(response.headers.get('content-type'), 'audio/flac', range)
        assert.equal(response.headers.get('content-range'), 'bytes ' + start + '-' + end + '/16', range)
        assert.equal(response.headers.get('content-length'), String(end - start + 1), range)
        assert.equal(await response.text(), method === 'GET' ? sample.slice(start, end + 1) : '', range)
      }
    }
    for (const range of ['bytes=-0', 'bytes=-', 'bytes=16-', 'bytes=4-2', 'bytes=0-1,5-6']) {
      const response = await fetch(url, { headers: { range, origin: 'dsh-app://app' } })
      assert.equal(response.status, 416, range)
      assert.equal(response.headers.get('content-range'), 'bytes */16')
      assert.equal(await response.text(), '')
    }
  }
})

test('缓存查到后文件被清理或替换，音频和封面按未命中处理，Host 仍能处理下一次请求', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-late-read-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const file = join(dir, 'fixture.mp3')
  const audio = { file, size: 8, mime: 'audio/mpeg', quality: 'standard' }
  assert.equal(await sniffFileAudioMime(file), null)
  const cover = { file, size: 8, mime: 'image/jpeg' }
  let touches = 0
  const source = await cachedRoutes(t, {
    lookup: async () => audio, coverFile: async () => cover,
    touch: async () => { touches++ },
  }, async () => ({
    url: 'https://fixture.invalid/test',
    open: async () => new Response('new-copy', { headers: { 'content-type': 'audio/mpeg', 'content-length': '8' } }),
  }))
  const art = source.replace('/stream?', '/cover?') + '&lookup=cache'
  for (const state of ['missing', 'changed']) {
    if (state === 'changed') await writeFile(file, 'short')
    const fallback = await fetch(source)
    assert.equal(fallback.status, 200)
    assert.equal(fallback.headers.has('x-music-cache-hit'), false)
    assert.equal(await fallback.text(), 'new-copy')
    const noCover = await fetch(art)
    assert.equal(noCover.status, 404)
    assert.equal((await noCover.json()).error.code, 'NO_COVER')
  }
  assert.equal(touches, 0)
  await writeFile(file, 'cache-ok')
  assert.equal(await (await fetch(source)).text(), 'cache-ok')
  assert.equal(await (await fetch(art)).text(), 'cache-ok')
  assert.equal(touches, 1)
})

test('命中的地址在有效期内原样返回', () => {
  const time = clock()
  const cache = createStreamUrlCache({ now: time.now })
  const stream = { url: 'https://cdn/1.mp3', quality: 'high' }
  cache.remember('qq', 'abc', 'high', stream)
  assert.equal(cache.get('qq', 'abc', 'high'), stream)
  time.advance(60 * 1000)
  assert.equal(cache.get('qq', 'abc', 'high'), stream, '一分钟还在有效期内')
})

test('上游响应已被 fetch 解压时不再把压缩长度当成音频长度，也不发出错误的桌面地址', async t => {
  const decoded = 'fLaC' + '0123456789'.repeat(100)
  const data = gzipSync(decoded)
  const upstream = createServer((req, res) => {
    if (req.headers.range) res.setHeader('content-range', 'bytes 0-' + (data.length - 1) + '/' + data.length)
    res.writeHead(req.headers.range ? 206 : 200, { 'content-type': 'audio/flac', 'content-encoding': 'gzip', 'content-length': data.length })
    res.end(data)
  })
  upstream.listen(0, '127.0.0.1')
  await once(upstream, 'listening')
  t.after(() => new Promise(resolve => upstream.close(resolve)))
  const source = await cachedRoutes(t, { lookup: async () => null }, async () => ({
    url: 'http://127.0.0.1:' + upstream.address().port + '/sample',
  }))
  const response = await fetch(source, { headers: { 'x-music-seek-after': '0' } })
  assert.equal(response.status, 200)
  assert.equal(await response.text(), decoded)
  for (const header of ['content-length', 'content-encoding', 'x-music-total-bytes', 'x-music-seek-url']) {
    assert.equal(response.headers.get(header), null, header)
  }
  const partial = await fetch(source, { headers: { range: 'bytes=0-' } })
  assert.equal(partial.status, 502)
  assert.equal((await partial.json()).error.code, 'INVALID_AUDIO_RANGE')
})

test('取流首块失败能报告错误，中途断流或提前结束要马上结束当前连接', async t => {
  let stage
  let gate
  const source = await cachedRoutes(t, { lookup: async () => null }, async () => ({
    url: 'fixture',
    open: async () => {
      const body = new ReadableStream({
        async start(controller) {
          if (stage === 'first') return controller.error(new Error('first block'))
          controller.enqueue(Buffer.from('fLaC'))
          await gate.promise
          if (stage === 'broken') return controller.error(new Error('broken'))
          if (stage === 'normal') controller.enqueue(Buffer.from('test'))
          if (stage === 'extra') controller.enqueue(Buffer.from('too long'))
          controller.close()
        },
      })
      return new Response(body, { headers: { 'content-type': 'audio/flac', 'content-length': '8' } })
    },
  }))
  stage = 'first'
  const rejected = await fetch(source)
  assert.equal(rejected.status, 502)
  assert.equal((await rejected.json()).error.code, 'STREAM_FAILED')
  for (stage of ['broken', 'short', 'extra', 'normal']) {
    gate = Promise.withResolvers()
    const response = await fetch(source, { signal: AbortSignal.timeout(3000) })
    assert.equal(response.status, 200)
    const received = response.text()
    gate.resolve()
    if (stage === 'normal') assert.equal(await received, 'fLaCtest')
    else await assert.rejects(received, { name: 'TypeError' }, stage)
  }
})

test('HTTP 成功的登录页或错误正文不会作为音频返回，下一次重新取址', async t => {
  const types = ['text/html; charset=utf-8', 'application/problem+json', 'application/xml']
  let calls = 0, cancelled = 0
  const source = await cachedRoutes(t, { lookup: async () => null }, async () => {
    const type = types[calls++]
    return { url: 'fixture-' + calls, open: async () => {
      if (!type) return new Response('fLaCgood', { headers: { 'content-type': 'application/octet-stream' } })
      const body = new ReadableStream({
        pull(controller) { controller.enqueue(Buffer.from('fixture error body')); controller.close() },
        cancel() { cancelled++ },
      }, { highWaterMark: 0 })
      return new Response(body, { headers: { 'content-type': type } })
    } }
  })
  for (const type of types) {
    const response = await fetch(source)
    assert.equal(response.status, 502, type)
    const error = (await response.json()).error
    assert.equal(error.code, 'INVALID_AUDIO_RESPONSE')
    assert.equal(error.case, 'refused')
    assert.ok(!JSON.stringify(error).includes('fixture error body'))
  }
  const audio = await fetch(source)
  assert.equal(audio.headers.get('content-type'), 'audio/flac')
  assert.equal(await audio.text(), 'fLaCgood')
  assert.equal(cancelled, types.length)
  assert.equal(calls, types.length + 1)
})

test('旧地址迟到的拒绝响应不能删掉同曲目新签发的地址', async t => {
  let calls = 0
  const started = Promise.withResolvers(), release = Promise.withResolvers()
  const source = await cachedRoutes(t, { lookup: async () => null }, async () => {
    const visit = ++calls
    return { url: 'fixture-' + visit, open: async () => {
      if (visit > 1) return new Response('fLaC' + visit)
      started.resolve()
      await release.promise
      return new Response('', { status: 429 })
    } }
  })
  const old = fetch(source)
  await started.promise
  const renewal = await fetch(source.replace('/stream?', '/stream-info?') + '&renew=1')
  assert.equal((await renewal.json()).ok, true)
  assert.equal(calls, 2)
  release.resolve()
  assert.equal((await old).status, 429)
  assert.equal(await (await fetch(source)).text(), 'fLaC2')
  assert.equal(calls, 2)
})

test('旧地址失败时若续签仍在飞，后来的请求继续共用这次续签', async () => {
  const cache = createStreamUrlCache()
  const args = ['fixture', 'song', 'high']
  const old = await cache.resolve(...args, async () => ({ url: 'old' }))
  cache.drop(...args)
  const renewing = cache.resolve(...args, async () => ({ url: 'current' }))
  cache.drop(...args, old)
  assert.equal(cache.resolve(...args, async () => ({ url: 'unnecessary' })), renewing)
  const current = await renewing
  assert.equal(cache.get(...args), current)
  cache.drop(...args, current)
  assert.equal(cache.get(...args), null)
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

test('整曲下载按音源明示的实际档位保存，回退到已有档位时不重复下载', async () => {
  for (const [listed, reported, expected] of [
    [['standard', 'high', 'lossless'], 'high', 'high'],
    [['high', 'ultra', 'lossless'], 'ultra', 'ultra'],
    [['high', 'lossless'], 'other', 'lossless'],
    [[], 'high', 'lossless'],
  ]) {
    let existing = null, downloads = 0
    const writer = createCacheWriter({
      mediaCache: {
        lookup: async () => existing, touch: async () => {}, prune: async () => {},
        store: async entry => (existing = entry),
      },
      readPlayLength: async () => 180, isAllowedCoverUrl: () => false, refererFor: () => '',
      omni: {
        qualityLevels: () => listed,
        stream: async () => ({ url: 'fixture', quality: reported, open: async () => {
          downloads++
          return new Response(new Uint8Array(65536), { headers: { 'content-type': 'audio/mpeg', 'content-length': '65536' } })
        } }),
      },
    })
    const input = { provider: 'test', id: 'a', durationSec: 180, quality: 'lossless' }
    const first = await writer.storePlayed(input)
    assert.equal(first.quality, expected)
    assert.equal(existing.quality, expected)
    assert.equal((await writer.storePlayed(input)).reason, 'cached')
    assert.equal(downloads, 1)
    writer.markDistrusted('test', 'a')
    assert.equal((await writer.storePlayed(input)).stored, true)
    assert.equal(downloads, 2)
  }
})

test('文件头写着完整时长也不能把半份响应或截断的下载当整曲', async t => {
  // 普通平台允许长度未知的流式响应。受控转发来源仍要求声明长度。
  t.mock.method(globalThis, 'fetch', async () => new Response(new Uint8Array(32768), {
    headers: { 'content-type': 'audio/mpeg' },
  }))
  for (const [status, range, length, allowed] of [
    [206, 'bytes 0-32767/65536', '32768', false],
    [206, 'bytes 32768-65535/65536', '32768', false],
    [206, 'bytes 0-32767/*', '32768', false],
    [206, null, '32768', false],
    [206, 'bytes 0-65535/65536', '32768', false],
    [200, null, '65536', false],
    [200, null, '16384', false],
    [200, 'bytes 0-32767/65536', '32768', false],
    [206, 'bytes 0-32767/32768', '32768', true],
    [200, null, '32768', true],
    [200, null, null, true],
  ]) {
    const actions = []
    const headers = { 'content-type': 'audio/mpeg' }
    if (range) headers['content-range'] = range
    if (length) headers['content-length'] = length
    const writer = createCacheWriter({
      mediaCache: {
        lookup: async () => ({ quality: 'standard' }),
        store: async () => actions.push('store'), prune: async () => actions.push('prune'),
      },
      readPlayLength: async () => { actions.push('probe'); return 180 },
      isAllowedCoverUrl: () => false, refererFor: () => '',
      omni: { stream: async () => ({
        url: 'fixture', open: length ? async () => new Response(new Uint8Array(32768), { status, headers }) : undefined,
      }) },
    })
    const result = await writer.storePlayed({ provider: 'test', id: 'song', durationSec: 180, quality: 'high' })
    assert.equal(result.stored, allowed, JSON.stringify(headers))
    assert.deepEqual(actions, allowed ? ['probe', 'store', 'prune'] : [])
  }
})

test('清空时还在取的封面可以返回给页面，但不能在清理后写回磁盘', async t => {
  const provider = 'cover-clear-fixture'
  registry.register({ id: provider, kind: 'online', displayName: 'Cover fixture' })
  t.after(() => registry.unregister(provider))
  const actions = []
  const routes = createOnlineRoutes({
    settings: { read: async () => ({}) },
    profileState() {}, vipInfoState() {}, vipState() {}, invalidateProviderCaches() {},
    mediaCache: {
      coverFile: async () => null,
      writeCover: async entry => actions.push(entry.id),
      clear: async category => { actions.push(category); return 0 },
    },
  })
  t.after(() => routes.clearDesktopMedia())
  async function request(pathname, id, category) {
    const method = category ? 'POST' : 'GET'
    const url = new URL('http://localhost/music' + pathname)
    url.search = new URLSearchParams({ provider, id, url: 'https://p1.music.126.net/fixture.jpg' })
    const res = fakeRes()
    await routes(fakeReq(url.pathname + url.search, method, {}, category ? JSON.stringify({ category }) : ''), res,
      { url, pathname, method, params: url.searchParams })
    assert.equal(res.status, 200)
  }
  let started, release
  t.mock.method(globalThis, 'fetch', async () => {
    started.resolve()
    await release.promise
    return new Response(new Uint8Array(2048), { headers: { 'content-type': 'image/jpeg' } })
  })
  for (const category of ['cover', 'audio', 'all', 'dispose']) {
    actions.length = 0
    started = Promise.withResolvers()
    release = Promise.withResolvers()
    const late = request('/online/cover', 'old')
    await started.promise
    if (category === 'dispose') routes.clearDesktopMedia()
    else await request('/online/cache', '', category)
    release.resolve()
    await late
    await request('/online/cover', 'fresh')
    const expected = category === 'dispose' ? [] : [category]
    if (category === 'audio') expected.push('old')
    assert.deepEqual(actions, [...expected, 'fresh'])
  }
})

test('整曲回填跨越分类清理、退出或改目录，只写仍有效的类别', async t => {
  const item = { provider: 'demo', id: 'song', durationSec: 180, quality: 'high', coverUrl: 'https://fixture.invalid/art' }
  t.mock.method(globalThis, 'fetch', async () => new Response(new Uint8Array(2048), { headers: { 'content-type': 'image/jpeg' } }))
  for (const category of ['audio', 'cover', 'all', 'logout', 'dir']) {
    const started = Promise.withResolvers(), release = Promise.withResolvers()
    const actions = []
    const mediaCache = {
      lookup: async () => null,
      store: async () => actions.push('audio'),
      hasCover: async () => false,
      writeCover: async () => actions.push('cover'),
      prune: async () => actions.push('prune'),
    }
    const writer = createCacheWriter({
      mediaCache, isAllowedCoverUrl: () => true, refererFor: () => '',
      readPlayLength: async () => { started.resolve(); await release.promise; return 180 },
      omni: { stream: async () => ({ url: 'fixture', open: async () => new Response(new Uint8Array(65536),
        { headers: { 'content-type': 'audio/mpeg', 'content-length': '65536' } }) }) },
    })
    writer.markDistrusted('demo', 'bad')
    writer.noteStream('demo', 'other', { preview: true })
    const late = writer.storePlayed(item)
    await started.promise
    if (category === 'logout') writer.dropProvider('demo')
    else if (category === 'dir') mediaCache.store = async () => actions.push('new-dir')
    else writer.clear(category)
    release.resolve()
    const result = await late
    assert.deepEqual(actions, category === 'cover' ? ['audio', 'prune'] : category === 'audio' ? ['cover', 'prune'] : [], category)
    assert.equal(result.stored, category === 'cover')
    if (category === 'logout') assert.equal(result.reason, 'signed-out')
    if (category !== 'dir') {
      assert.equal(writer.isDistrusted('demo', 'bad'), category === 'cover')
      const next = await writer.storePlayed({ ...item, id: 'other', coverUrl: '' })
      assert.equal(next.stored, category !== 'cover')
    }
  }
})

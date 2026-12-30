/**
 * Regression: a KuGou CDN URL that 404s at the requested quality must not turn
 * the whole song into a 502. Folia's ladder retries lower; the Host route has the
 * same last-resort step after a successfully resolved URL turns out to be dead.
 */

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { mkdtemp } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply } from '../../index.js'
import { omni } from '../../src/host/providers/sources/index.js'
import { sniffAudioMime } from '../../src/host/http/routes/online/stream.js'
import { createDesktopMedia } from '../../src/host/http/routes/online/desktop-media.js'
import { registerAdapters } from './adapter-sources.mjs'

registerAdapters()
import { fakeReq, fakeRes } from '../helpers.mjs'

// 与桌面播放器相同，探测时只取头部和首块，选择渐进播放后主动取消原请求。
function probeResponse() {
  const res = fakeRes()
  res.write = () => { res.destroy(); return false }
  return res
}

// ID3v2.3 / v2.4 headers seen in LX Music range responses, including the version byte.
for (const version of [3, 4]) {
  assert.equal(sniffAudioMime(Buffer.from([0x49, 0x44, 0x33, version, 0, 0, 0, 0, 0, 35])), 'audio/mpeg')
}
assert.equal(sniffAudioMime(Buffer.from('<html>')), null)

const home = await mkdtemp(join(tmpdir(), 'dsh-music-stream-'))
let handler = null
const disposers = []
const ctx = {
  effect(callback) {
    const dispose = callback()
    if (typeof dispose === 'function') disposers.push(dispose)
    return dispose
  },
  webServer: {
    register(options) {
      handler = options.handler
      return () => { handler = null }
    },
  },
  get: () => undefined,
}
apply(ctx, { dshHome: home, roots: [], depth: 1, extensions: [] })
assert.equal(typeof handler, 'function')

const originalStream = omni.stream
const originalFetch = globalThis.fetch
const qualities = []
omni.stream = async (_provider, _id, _ctx, quality) => {
  qualities.push(quality)
  return { url: 'https://cdn.test/' + quality + '.mp3', quality, preview: false }
}
globalThis.fetch = async (url) => {
  if (String(url).includes('/high.mp3')) {
    return new Response('', { status: 404 })
  }
  return new Response(Buffer.from([0x49, 0x44, 0x33, 0x03]), {
    status: 206,
    headers: { 'content-type': 'audio/mpeg', 'content-length': '4', 'content-range': 'bytes 0-3/4' },
  })
}

try {
  const res = fakeRes()
  await handler(fakeReq('/music/online/stream?provider=kugouLite&id=deadbeef&quality=high'), res)
  assert.equal(res.status, 206, 'the fallback serves the lower quality instead of 502; body=' + res.body)
  assert.deepEqual(qualities, ['high', 'standard'], 'high falls back to standard')
  assert.equal(res.body, '73,68,51,3', 'the response body is the lower-quality audio')

  // 酷狗的 legacy play-info 退路现在在移植源里面（上游 playback.audio@1.getAudioSource 自己走
  // /song/url → legacy → 降档的顺序），Host 路由只负责把上游给的地址代理出去并做降档，
  // 所以这里不再有「用 getSongInfo.php 修一个 404」的一步。

// CDNs commonly answer application/octet-stream even for MP3. The Host must
// expose a real audio MIME or MediaSource refuses the stream.
{
  const oldStream = omni.stream
  const oldFetch = globalThis.fetch
  omni.stream = async (_provider, _id, _ctx, quality) => ({
    url: 'https://cdn.test/octet.mp3',
    quality,
    preview: false,
  })
  globalThis.fetch = async () => new Response(Buffer.from([0x49, 0x44, 0x33, 0x04]), {
    status: 200,
    headers: { 'content-type': 'application/octet-stream', 'content-length': '4' },
  })
  try {
    const res = fakeRes()
    await handler(fakeReq('/music/online/stream?provider=kugouLite&id=octet-mime&quality=high'), res)
    assert.equal(res.status, 200)
    assert.equal(res.headers['content-type'], 'audio/mpeg', 'octet-stream is normalized for MSE')
  } finally {
    omni.stream = oldStream
    globalThis.fetch = oldFetch
  }
}

// Issue #28: NetEase's lossless CDN labels a real FLAC file as audio/mpeg. Sniffing the
// first bytes must win, or the media element tries to demux it as MP3 and fails.
{
  const oldStream = omni.stream
  const oldFetch = globalThis.fetch
  omni.stream = async (_provider, _id, _ctx, quality) => ({
    url: 'https://cdn.test/lossless',
    quality,
    preview: false,
  })
  const flac = Buffer.concat([Buffer.from('fLaC', 'latin1'), Buffer.alloc(12)])
  globalThis.fetch = async () => new Response(flac, {
    status: 200,
    headers: { 'content-type': 'audio/mpeg', 'content-length': String(flac.length) },
  })
  try {
    const res = fakeRes()
    await handler(fakeReq('/music/online/stream?provider=netease&id=flac-mime&quality=lossless'), res)
    assert.equal(res.status, 200)
    assert.equal(res.headers['content-type'], 'audio/flac', 'the bytes beat the CDN\'s audio/mpeg label')
    assert.equal(res.body, Array.from(flac).join(','), 'the sniffed first chunk is still written')
    assert.equal(res.headers['content-length'], String(flac.length), 'length is unchanged')
  } finally {
    omni.stream = oldStream
    globalThis.fetch = oldFetch
  }
}

// The desktop shell relays our answers without connection-level headers (its app.asar
// lib/main.js WITHHELD_RESPONSE_HEADERS drops content-length). A player that sizes a stream
// to decide "may this be buffered at all" therefore needs the length under a name that is
// relayed: x-music-total-bytes. Regression: a 23.9 MB lossless track failed as a Blob.
{
  const oldStream = omni.stream
  const oldFetch = globalThis.fetch
  const losslessBytes = 23922235
  omni.stream = async (_provider, _id, _ctx, quality) => ({
    url: 'https://cdn.test/lossless-huge.flac',
    quality,
    preview: false,
  })
  globalThis.fetch = async () => new Response(Buffer.from('fLaC'), {
    status: 200,
    headers: { 'content-type': 'audio/flac', 'content-length': String(losslessBytes) },
  })
  try {
    const res = probeResponse()
    await handler(fakeReq('/music/online/stream?provider=qq&id=huge-lossless&quality=lossless'), res)
    assert.equal(res.status, 200)
    assert.equal(res.destroyed, true)
    assert.equal(res.writableEnded, false)
    assert.equal(res.headers['x-music-total-bytes'], String(losslessBytes), 'the renderer gets the real size')
  } finally {
    omni.stream = oldStream
    globalThis.fetch = oldFetch
  }
}

// A CDN answering a Range with a partial body declares the whole size in Content-Range only.
{
  const oldStream = omni.stream
  const oldFetch = globalThis.fetch
  omni.stream = async (_provider, _id, _ctx, quality) => ({
    url: 'https://cdn.test/partial.flac',
    quality,
    preview: false,
  })
  globalThis.fetch = async () => new Response(Buffer.from('0123456789'), {
    status: 206,
    headers: { 'content-type': 'audio/flac', 'content-length': '10', 'content-range': 'bytes 100-109/500' },
  })
  try {
    const res = fakeRes()
    await handler(fakeReq('/music/online/stream?provider=qq&id=partial&quality=lossless', 'GET', { range: 'bytes=100-' }), res)
    assert.equal(res.status, 206)
    assert.equal(res.headers['content-range'], 'bytes 100-109/500')
    assert.equal(res.headers['x-music-total-bytes'], '500', 'Content-Range declares the whole file, not the slice')
  } finally {
    omni.stream = oldStream
    globalThis.fetch = oldFetch
  }
}

// A cached copy is served from disk, so it never passes the proxy branch above and needs the
// same header of its own.
{
  const cached = readFileSync(new URL('../../src/host/http/routes/online.js', import.meta.url), 'utf8')
  assert.match(cached, /'x-music-total-bytes': String\(cached\.size\)/, 'a cached copy is sized too')
}

// The first media Range probe is normally bytes=0-. If the CDN answers 200,
// relay it as a full 206 so Chromium knows the resource is seekable.
{
  const oldStream = omni.stream
  const oldFetch = globalThis.fetch
  omni.stream = async (_provider, _id, _ctx, quality) => ({
    url: 'https://cdn.test/full-range.mp3',
    quality,
    preview: false,
  })
  globalThis.fetch = async () => new Response(Buffer.from('0123456789'), {
    status: 200,
    headers: { 'content-type': 'audio/mpeg', 'content-length': '10' },
  })
  try {
    const res = fakeRes()
    await handler(fakeReq('/music/online/stream?provider=kugouLite&id=full-range&quality=high', 'GET', { range: 'bytes=0-' }), res)
    assert.equal(res.status, 206, 'a 200 answer to bytes=0- becomes a full 206')
    assert.equal(res.headers['content-range'], 'bytes 0-9/10')
    assert.equal(res.body, '48,49,50,51,52,53,54,55,56,57', 'the full body is passed through')
  } finally {
    omni.stream = oldStream
    globalThis.fetch = oldFetch
  }
}

// A media seek asks for a later byte range. Some CDNs answer 200 anyway;
// the Host must turn the slice into a real 206 or Chromium restarts at zero.
{
  const oldStream = omni.stream
  const oldFetch = globalThis.fetch
  omni.stream = async (_provider, _id, _ctx, quality) => ({
    url: 'https://cdn.test/range.mp3',
    quality,
    preview: false,
  })
  globalThis.fetch = async () => new Response(Buffer.from('0123456789'), {
    status: 200,
    headers: { 'content-type': 'audio/mpeg', 'content-length': '10' },
  })
  try {
    const res = fakeRes()
    await handler(fakeReq('/music/online/stream?provider=kugouLite&id=seek-range&quality=high', 'GET', { range: 'bytes=4-' }), res)
    assert.equal(res.status, 206, 'a 200 to a seek is sliced into 206')
    assert.equal(res.headers['content-range'], 'bytes 4-9/10')
    assert.equal(res.headers['content-length'], '6')
    assert.equal(res.body, '456789', 'the body is the requested slice')
  } finally {
    omni.stream = oldStream
    globalThis.fetch = oldFetch
  }
}

// 某些节点忽略范围并发回完整文件。截取要同时遵守起点和终点，不读完长播客才开始答复。
{
  const oldStream = omni.stream, oldFetch = globalThis.fetch
  omni.stream = async () => ({ url: 'https://fixture.invalid/ignored-range', quality: 'high' })
  let chunks, cancelled
  globalThis.fetch = async () => {
    chunks = 0
    cancelled = false
    const body = new ReadableStream({
      pull(controller) {
        if (chunks === 5) return controller.close()
        controller.enqueue(Buffer.from('0123456789'.slice(chunks * 2, ++chunks * 2)))
      },
      cancel() { cancelled = true },
    }, { highWaterMark: 0 })
    return new Response(body, { headers: { 'content-length': '10', 'content-type': 'audio/mpeg' } })
  }
  try {
    for (const [range, part, received] of [
      ['bytes=2-4', '234', '2-4'], ['bytes=0-2', '012', '0-2'], ['bytes=-3', '789', '7-9'],
      ['bytes=8-20', '89', '8-9'], ['bytes=8-', '89', '8-9'], ['bytes=12-', '', '*'],
    ]) {
      for (const method of ['GET', 'HEAD']) {
        const res = fakeRes()
        res.write = chunk => { res.body += Buffer.from(chunk).toString(); return true }
        await handler(fakeReq('/music/online/stream?provider=qq&id=ignored-range&quality=high', method, { range }), res)
        assert.equal(res.status, part ? 206 : 416, range)
        assert.equal(res.headers['content-range'], 'bytes ' + received + '/10', range)
        if (part) assert.equal(Number(res.headers['content-length']), part.length, range)
        assert.equal(res.body, method === 'GET' ? part : '', range)
        if (method === 'HEAD' || !part) assert.equal(chunks, 0)
        else if (range === 'bytes=2-4') {
          assert.equal(chunks, 3)
          assert.equal(cancelled, true)
        }
      }
    }
    const probe = fakeRes()
    probe.write = chunk => { probe.body += Buffer.from(chunk).toString(); return true }
    await handler(fakeReq('/music/online/stream?provider=qq&id=ignored-range&quality=high', 'GET',
      { range: 'bytes=0-2', 'x-music-seek-after': '1' }), probe)
    assert.equal(probe.status, 200)
    assert.equal(probe.headers['x-music-seek-url'], undefined)
    assert.equal(probe.body, '0123456789', '首段被忽略的桌面播客应沿同一次下载顺序读取')
    globalThis.fetch = async () => new Response('0123456789')
    const unknown = fakeRes()
    await handler(fakeReq('/music/online/stream?provider=qq&id=ignored-range&quality=high', 'GET', { range: 'bytes=3-6' }), unknown)
    assert.equal(unknown.status, 206)
    assert.equal(unknown.headers['content-range'], 'bytes 3-6/10')
    assert.equal(unknown.body, '3456')
  } finally {
    omni.stream = oldStream
    globalThis.fetch = oldFetch
  }
}

// Issue #26: the platform signs the address for ONE CDN node, and that node can refuse this
// client while the same file is served fine elsewhere. Ask for a fresh address once at the same
// quality (a new signature, usually another node) before telling the listener anything.
{
  const oldStream = omni.stream
  const oldFetch = globalThis.fetch
  const asked = []
  let calls = 0
  omni.stream = async (_provider, _id, _ctx, quality) => {
    asked.push(quality)
    return { url: 'https://cdn.test/node-' + asked.length + '-' + quality + '.mp3', quality, preview: false }
  }
  globalThis.fetch = async () => {
    calls += 1
    if (calls === 1) return new Response('', { status: 403 })
    return new Response(Buffer.from([0x49, 0x44, 0x33, 0x04]), {
      status: 206,
      headers: { 'content-type': 'audio/mpeg', 'content-length': '4', 'content-range': 'bytes 0-3/4' },
    })
  }
  try {
    const res = fakeRes()
    await handler(fakeReq('/music/online/stream?provider=netease&id=node-refusal-once&quality=high'), res)
    assert.equal(res.status, 206, 'a node refusal is retried with a fresh address instead of reported')
    assert.deepEqual(asked, ['high', 'high'], 'the first retry keeps the requested quality')
  } finally {
    omni.stream = oldStream
    globalThis.fetch = oldFetch
  }
}

// A node that keeps refusing ends the song, and the answer carries a reason a person can read:
// the status alone used to reach Chromium and come back as a demuxer error.
{
  const oldStream = omni.stream
  const oldFetch = globalThis.fetch
  const asked = []
  omni.stream = async (_provider, _id, _ctx, quality) => {
    asked.push(quality)
    return { url: 'https://cdn.test/always-' + asked.length + '-' + quality + '.mp3', quality, preview: false }
  }
  globalThis.fetch = async () => new Response('', { status: 403 })
  try {
    const res = fakeRes()
    await handler(fakeReq('/music/online/stream?provider=netease&id=node-refusal-always&quality=high'), res)
    assert.equal(res.status, 502, 'a node that keeps refusing ends as an error, not as silence')
    assert.deepEqual(asked, ['high', 'high', 'standard'], 'same quality once more, then one level down')
    const body = res.json()
    assert.equal(body.ok, false)
    assert.equal(body.error.code, 'UPSTREAM_FAILED')
    assert.equal(body.error.upstreamStatus, 403, 'the CDN status travels so the client can classify it')
    assert.match(body.error.message, /403/, 'the message quotes what the CDN answered')
    assert.match(body.error.message, /CDN 节点/, 'a 403 is reported as a node refusal, not as a generic failure')
  } finally {
    omni.stream = oldStream
    globalThis.fetch = oldFetch
  }
}

// The direct element may probe without Range first; the client marks it direct=1 so
// the Host still refuses to change quality underneath a resource it is already using.
{
  const oldStream = omni.stream
  const oldFetch = globalThis.fetch
  const asked = []
  omni.stream = async (_provider, _id, _ctx, quality) => {
    asked.push(quality)
    return { url: 'https://cdn.test/direct-' + asked.length + '.mp3', quality, preview: false }
  }
  globalThis.fetch = async () => new Response('', { status: 403 })
  try {
    const res = fakeRes()
    await handler(fakeReq('/music/online/stream?provider=netease&id=direct-pin&quality=hires&direct=1'), res)
    assert.equal(res.status, 502)
    assert.deepEqual(asked, ['hires', 'hires', 'hires'], 'a direct stream never downgrades')
  } finally {
    omni.stream = oldStream
    globalThis.fetch = oldFetch
  }
}
// Issue #31: a media element asks for Range, and each answer must stay the same file.
// A 403 may mint a fresh address at the SAME quality; it must not downgrade mid-resource.
{
  const oldStream = omni.stream
  const oldFetch = globalThis.fetch
  const asked = []
  const ranges = []
  let calls = 0
  omni.stream = async (_provider, _id, _ctx, quality) => {
    asked.push(quality)
    return { url: 'https://cdn.test/range-node-' + asked.length + '.mp3', quality, preview: false }
  }
  globalThis.fetch = async (_url, options) => {
    ranges.push(options && options.headers ? options.headers.Range : undefined)
    calls += 1
    if (calls === 1) return new Response('', { status: 403 })
    return new Response(Buffer.from([0x49, 0x44, 0x33, 0x04]), {
      status: 206,
      headers: { 'content-type': 'audio/mpeg', 'content-length': '4', 'content-range': 'bytes 0-3/4' },
    })
  }
  try {
    const res = fakeRes()
    await handler(fakeReq('/music/online/stream?provider=netease&id=range-node&quality=hires', 'GET', { range: 'bytes=0-' }), res)
    assert.equal(res.status, 206, 'a Range request is retried and served')
    assert.deepEqual(asked, ['hires', 'hires'], 'the retry keeps the requested quality')
    assert.ok(ranges.every((value) => value === 'bytes=0-'), 'the Range header is forwarded on both attempts')
  } finally {
    omni.stream = oldStream
    globalThis.fetch = oldFetch
  }
}

// If the node keeps refusing a Range request, stop rather than mixing a lower quality
// into a resource whose byte offsets already belong to the requested quality.
{
  const oldStream = omni.stream
  const oldFetch = globalThis.fetch
  const asked = []
  omni.stream = async (_provider, _id, _ctx, quality) => {
    asked.push(quality)
    return { url: 'https://cdn.test/range-refused-' + asked.length + '.mp3', quality, preview: false }
  }
  globalThis.fetch = async () => new Response('', { status: 403 })
  try {
    const res = fakeRes()
    await handler(fakeReq('/music/online/stream?provider=netease&id=range-refused&quality=hires', 'GET', { range: 'bytes=0-' }), res)
    assert.equal(res.status, 502)
    assert.deepEqual(asked, ['hires', 'hires', 'hires'], 'Range retries never lower the quality')
    assert.match(res.json().error.message, /403/)
  } finally {
    omni.stream = oldStream
    globalThis.fetch = oldFetch
  }
}

// 平台自己的拒流（没有这首歌、登录态失效）到这一层只剩上游原文。分类必须跟着响应回去，
// 客户端才能按 case 显示本地化句子（Folia 的 failure.noAudio：{provider}未返回音频）；
// message 保持上游原文，日志和排查要的是原因。
{
  const oldStream = omni.stream
  omni.stream = async () => {
    const error = new Error('Qishui did not return the track')
    error.code = 'not-playable'
    throw error
  }
  try {
    const res = fakeRes()
    await handler(fakeReq('/music/online/stream?provider=qishui&id=7280411092651919423&quality=standard'), res)
    assert.equal(res.status, 502, 'a refusal still ends as a failed stream, never as silence')
    const body = res.json()
    assert.equal(body.error.code, 'STREAM_FAILED')
    assert.equal(body.error.case, 'no-audio', 'the failure case travels so the client can localize it')
    assert.match(body.error.message, /did not return the track/, 'the raw upstream reason stays for logs')
    // #40: the account can expire even after stream-info succeeded.
    omni.stream = async () => {
      throw Object.assign(new Error('QQMusicApi login required'), { code: 'auth-required' })
    }
    const expired = fakeRes()
    await handler(fakeReq('/music/online/stream?provider=qq&id=expired&quality=standard'), expired)
    assert.equal(expired.status, 502)
    assert.equal(expired.json().error.case, 'sign-in-needed')
  } finally {
    omni.stream = oldStream
  }
}
// Folia's omni resolves the preferred level against the levels a source tells apart before it
// asks the provider (omni.ts audioQualityFor). Qishui lists up to lossless, so a hires preference
// is asked at lossless — and the answer says which level it really served.
{
  const oldStream = omni.stream
  const oldFetch = globalThis.fetch
  let asked = ''
  omni.stream = async (_provider, _id, _ctx, quality) => {
    asked = String(quality)
    return { url: 'https://cdn.test/clamped.flac', quality, preview: false }
  }
  globalThis.fetch = async () => new Response(Buffer.from('fLaC'), {
    status: 200,
    headers: { 'content-type': 'audio/flac', 'content-length': '4' },
  })
  try {
    const res = fakeRes()
    await handler(fakeReq('/music/online/stream?provider=qishui&id=clamp-me&quality=hires'), res)
    assert.equal(asked, 'lossless', 'a level the source does not list is asked at the nearest one it does')
    assert.equal(res.status, 200)
    assert.equal(res.headers['x-music-quality'], 'lossless', 'the answer says which level it served')
  } finally {
    omni.stream = oldStream
    globalThis.fetch = oldFetch
  }
}
// 账号切换可能发生在探测阶段、首次监听的异步空隙，也可能发生在已经签发地址后。
{
  const media = createDesktopMedia((req, res) => res.end(req.desktopTrack.id))
  const prepare = (provider, id) => media.prepareOffer({ method: 'GET', headers: { 'x-music-seek-after': '0' } }, provider, id)
  const issue = async offer => {
    const headers = { 'x-music-total-bytes': '2048', 'content-type': 'audio/mpeg' }
    await offer(headers, 'high')
    return headers['x-music-seek-url']
  }
  try {
    const delayed = prepare('one', 'waiting')
    const opening = issue(prepare('one', 'opening'))
    const other = issue(prepare('two', 'unaffected'))
    media.dropProvider('one')
    const current = issue(prepare('one', 'new'))
    assert.equal(await opening, undefined)
    assert.equal(await issue(delayed), undefined)
    const read = url => originalFetch(url, { headers: { origin: 'dsh-app://app' } })
    assert.equal(await (await read(await current)).text(), 'new')
    media.dropProvider('one')
    assert.equal((await read(await current)).status, 404)
    assert.equal(await (await read(await other)).text(), 'unaffected')
    const before = prepare('two', 'before-clear')
    media.clear()
    assert.equal(await issue(before), undefined)
    const reopening = issue(prepare('three', 'opening'))
    media.clear()
    assert.equal(await reopening, undefined)
  } finally {
    media.clear()
  }
}

// The desktop's authenticated probe grants a single local media URL. Only the browser
// picks offsets; a renewed, mismatched resource must never feed the same decoder.
{
  const size = 24 * 1024 * 1024
  const ranges = []
  const origin = 'dsh-app://app'
  const request = '/music/online/stream?provider=netease&id=long&quality=standard'
  const offer = async () => {
    const res = probeResponse()
    await handler(fakeReq(request, 'GET', { 'x-music-seek-after': '10485760' }), res)
    const url = res.headers['x-music-seek-url']
    assert.match(url, /^http:\/\/127\.0\.0\.1:\d+\/media\/[a-f0-9]{48}$/)
    return url
  }
  let mismatch = false
  omni.stream = async () => ({ url: 'https://example.invalid/test.mp3', quality: 'standard', preview: false })
  globalThis.fetch = async (_url, options) => {
    const range = options.headers.Range
    if (!range) return new Response('fLaC', { headers: { 'content-length': String(size) } })
    ranges.push(range)
    const start = Number(range.slice(6).split('-')[0])
    return new Response('1234', { status: 206, headers: {
      'content-range': 'bytes ' + (mismatch ? 0 : start) + '-' + (start + 3) + '/' + size,
      'content-type': 'audio/mpeg',
    } })
  }
  const plain = probeResponse()
  await handler(fakeReq(request), plain)
  assert.equal(plain.headers['x-music-seek-url'], undefined)
  const url = await offer()
  const seek = { headers: { origin, range: 'bytes=15000000-' } }
  assert.equal((await originalFetch(url)).status, 404)
  assert.equal((await originalFetch(url, { headers: { origin: 'https://example.invalid' } })).status, 404)
  assert.equal((await originalFetch(url + '?id=other', seek)).status, 404)
  assert.equal((await originalFetch(url, { method: 'POST', headers: { origin } })).status, 405)
  assert.equal((await originalFetch(url, { headers: { origin, range: 'bytes=' + size + '-' } })).status, 416)
  assert.equal(ranges.length, 0)
  const reply = await originalFetch(url, seek)
  assert.equal(reply.status, 206)
  assert.equal(reply.headers.get('access-control-allow-origin'), origin)
  assert.equal(reply.headers.get('content-type'), 'audio/flac')
  assert.equal(reply.headers.get('content-length'), '4')
  assert.equal(reply.headers.get('content-range'), 'bytes 15000000-15000003/' + size)
  assert.equal(await reply.text(), '1234')
  assert.deepEqual(ranges, ['bytes=15000000-19194303'])
  mismatch = true
  assert.equal((await originalFetch(url, seek)).status, 502)
  mismatch = false
  for (const body of [{ category: 'playback' }, { category: 'cache' }, { confirm: 'clear-all' }]) {
    const current = await offer()
    const res = fakeRes()
    await handler(fakeReq('/music/data/clear', 'POST', {}, JSON.stringify(body)), res)
    assert.equal(res.status, 200, res.body)
    await assert.rejects(originalFetch(current, seek), /fetch failed/)
  }
  const started = Promise.withResolvers(), release = Promise.withResolvers()
  const nextFetch = globalThis.fetch
  globalThis.fetch = async (...args) => {
    started.resolve()
    await release.promise
    return nextFetch(...args)
  }
  const old = probeResponse()
  const pending = handler(fakeReq(request, 'GET', { 'x-music-seek-after': '10485760' }), old)
  await started.promise
  const cleared = fakeRes()
  await handler(fakeReq('/music/data/clear', 'POST', {}, JSON.stringify({ category: 'playback' })), cleared)
  release.resolve()
  await pending
  assert.equal(cleared.status, 200, cleared.body)
  assert.equal(old.headers['x-music-seek-url'], undefined, '播放记录清空前的探测不能再发出临时地址')
  await offer()
}
} finally {
  omni.stream = originalStream
  globalThis.fetch = originalFetch
  for (const dispose of disposers.reverse()) {
    if (typeof dispose === 'function') dispose()
  }
}

console.log('online-stream-fallback.test.mjs ok')

/**
 * HTTP 响应原语：已经答过的响应不能再写一次。
 *
 * 这条保护是流式接口（/online/stream）要的：头一旦发出，写 JSON 只会抛
 * ERR_HTTP_HEADERS_SENT，把「报告错误」变成另一条错误。
 */
import assert from 'node:assert/strict'
import test from 'node:test'

import { fail, sendJson } from '../../src/host/http/http.js'
import { handleStreamingRoutes } from '../../src/host/http/routes/online/streaming.js'

function fakeRes({ headersSent = false, writableEnded = false, destroyed = false } = {}) {
  const calls = []
  return {
    headersSent,
    writableEnded,
    destroyed,
    calls,
    writeHead(status) { this.headersSent = true; calls.push(['writeHead', status]) },
    end(body) { this.writableEnded = true; calls.push(['end', body]) },
  }
}

test('sendJson：头已发出或已结束时一个字都不写', () => {
  const sent = fakeRes({ headersSent: true })
  assert.doesNotThrow(() => sendJson(sent, 500, { ok: false }))
  assert.deepEqual(sent.calls, [])

  const ended = fakeRes({ writableEnded: true })
  assert.doesNotThrow(() => sendJson(ended, 200, { ok: true }))
  assert.deepEqual(ended.calls, [])

  const destroyed = fakeRes({ destroyed: true })
  assert.doesNotThrow(() => sendJson(destroyed, 200, { ok: true }))
  assert.deepEqual(destroyed.calls, [])
})

test('sendJson：正常响应照写，带 content-type 与长度', () => {
  const fresh = fakeRes()
  sendJson(fresh, 200, { ok: true })
  assert.equal(fresh.calls.length, 2)
  assert.deepEqual(fresh.calls[0], ['writeHead', 200])
  assert.equal(JSON.parse(String(fresh.calls[1][1])).ok, true)
})

test('fail：不会在已发送的响应上抛 ERR_HTTP_HEADERS_SENT', () => {
  const sent = fakeRes({ headersSent: true })
  assert.doesNotThrow(() => fail(sent, 502, 'STREAM_FAILED', '上游失败'))
  assert.deepEqual(sent.calls, [])
})

test('流式路由：缓存命中必须回 true，否则会落到 404 兜底再写一次响应', async () => {
  for (const source of ['同档命中', '平台无地址', '读取失败', '返回登录页']) {
    for (const mode of ['整曲', '分段', '直连']) {
      const res = fakeRes()
      const attempts = []
      const params = new URLSearchParams({ provider: 'test', id: 'track', quality: 'high' })
      if (mode === '直连') params.set('direct', '1')
      const handled = await handleStreamingRoutes({
        settings: { read: async () => ({}) },
        isOnlineSource: () => true,
        streamCache: { drop() {} },
        onlineFailureOf: () => ({ case: 'network' }),
        resolveStreamInfo: async () => source === '平台无地址' ? { url: '' } :
          source === '返回登录页' ? { url: 'fixture', open: async () => new Response('login', { headers: { 'content-type': 'text/html' } }) } :
          { url: 'fixture', open: async () => { throw new Error('offline') } },
        serveCachedAudio(req, response, provider, id, options) {
          attempts.push(options.quality || 'any')
          if (source !== '同档命中' && !options.anyQuality) return false
          response.writeHead(200)
          response.end('cached')
          return true
        },
      }, { headers: mode === '分段' ? { range: 'bytes=16-' } : {} }, res,
      { pathname: '/online/stream', method: 'GET', params })
      assert.equal(handled, true, source + mode)
      assert.deepEqual(attempts, mode === '整曲' && source !== '同档命中' ? ['high', 'any'] : ['high'])
      if (source === '同档命中' || mode === '整曲') {
        assert.deepEqual(res.calls, [['writeHead', 200], ['end', 'cached']])
      } else {
        assert.equal(res.calls.length, 2)
        assert.equal(res.calls[0][1], source === '平台无地址' ? 404 : 502)
      }
    }
  }
})

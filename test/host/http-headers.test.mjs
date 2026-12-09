/**
 * HTTP 响应原语：已经答过的响应不能再写一次。
 *
 * 这条保护是流式接口（/online/stream）要的：头一旦发出，写 JSON 只会抛
 * ERR_HTTP_HEADERS_SENT，把「报告错误」变成另一条错误。
 */
import assert from 'node:assert/strict'
import test from 'node:test'

import { fail, sendJson } from '../../src/host/http/http.js'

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

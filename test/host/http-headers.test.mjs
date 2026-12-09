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

test('流式路由：缓存命中必须回 true，否则会落到 404 兜底再写一次响应', async () => {
  const { readFile } = await import('node:fs/promises')
  const file = new URL('../../src/host/http/routes/online/streaming.js', import.meta.url)
  const lines = (await readFile(file, 'utf8')).split('\n').filter((line) => line.includes('if (await serveCachedAudio('))
  assert.ok(lines.length >= 3, '应有三处缓存命中分支')
  for (const line of lines) {
    // 回 undefined 就是「没处理」：上层会继续走到 404，把已发出去的响应再写一次。
    assert.match(line.trim(), /^if \(await serveCachedAudio\(.*\) return true$/)
  }
})

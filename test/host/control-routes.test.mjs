/**
 * 控制队列的取走路由。
 *
 * 回归点：hub 用 `handleControlRoutes({ takeControls }, …)` 传依赖，叶子必须解构它。
 * 漏解构不会在启动时报错，只在每次轮询时 500——music_control 的指令就一直积压。
 */
import assert from 'node:assert/strict'
import test from 'node:test'

import { handleControlRoutes } from '../../src/host/http/routes/control.js'

function fakeRes() {
  const chunks = []
  return {
    writableEnded: false,
    destroyed: false,
    status: 0,
    writeHead(status) { this.status = status },
    end(chunk) {
      if (chunk !== undefined && chunk !== null) chunks.push(Buffer.from(chunk))
      this.writableEnded = true
    },
    json() { return JSON.parse(Buffer.concat(chunks).toString('utf8')) },
  }
}

test('GET /control/pending 从 ctx 取队列并返回', async () => {
  let calls = 0
  const actions = [{ action: 'play', query: '晴天', source: 'netease' }]
  const ctx = { takeControls: () => { calls += 1; return actions } }
  const res = fakeRes()
  const handled = await handleControlRoutes(ctx, {}, res, { pathname: '/control/pending', method: 'GET' })
  assert.equal(handled, true)
  assert.equal(calls, 1)
  assert.equal(res.status, 200)
  assert.deepEqual(res.json(), { ok: true, actions })
})

test('别的路径返回 false，不碰队列', async () => {
  let calls = 0
  const ctx = { takeControls: () => { calls += 1; return [] } }
  const handled = await handleControlRoutes(ctx, {}, fakeRes(), { pathname: '/control/other', method: 'GET' })
  assert.equal(handled, false)
  assert.equal(calls, 0)
})

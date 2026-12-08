/** 播放上报限流闸（online/report-gate.js）的单测：时间源注入，不真的等一小时。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { createReportGate } from '../../src/host/http/routes/online/report-gate.js'

function clock() {
  let at = 1_000_000
  return {
    now: () => at,
    advance: (ms) => {
      at += ms
    },
  }
}

test('两次上报至少间隔 5 秒', () => {
  const time = clock()
  const gate = createReportGate({ now: time.now })
  assert.equal(gate.allow(), true)
  time.advance(1000)
  assert.equal(gate.allow(), false, '1 秒太近')
  time.advance(4000)
  assert.equal(gate.allow(), true, '满 5 秒放行')
})

test('一小时内最多 60 次', () => {
  const time = clock()
  const gate = createReportGate({ now: time.now })
  let allowed = 0
  for (let at = 0; at < 70; at += 1) {
    time.advance(6000)
    if (gate.allow()) allowed += 1
  }
  assert.equal(allowed, 60)
})

test('窗口滑过去之后重新放行', () => {
  const time = clock()
  const gate = createReportGate({ now: time.now })
  for (let at = 0; at < 60; at += 1) {
    time.advance(6000)
    gate.allow()
  }
  time.advance(6000)
  assert.equal(gate.allow(), false, '仍然在窗口内')
  time.advance(60 * 60 * 1000)
  assert.equal(gate.allow(), true, '窗口整体滑过去之后又能上报')
})
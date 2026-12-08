/** 在线取流路径选择（engine/online-source-plan.js）的单测：优先级表。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragment } from './helpers/fragment.mjs'

const sandbox = loadFragment('src/client/services/player/engine/online-source-plan.js', {})
const plan = sandbox.onlineSourcePlan

test('一切正常时走 MSE', () => {
  assert.equal(plan({ tooLarge: false, supportsMse: true, hasBody: true, typeSupported: true }), 'mse')
})

test('文件过大一律直接交给媒体元素，优先于其它条件', () => {
  assert.equal(plan({ tooLarge: true, supportsMse: true, hasBody: true, typeSupported: true }), 'direct')
  assert.equal(plan({ tooLarge: true, supportsMse: false, hasBody: false, typeSupported: false }), 'direct')
})

test('没有 MediaSource / 没有字节流 / 编解码不支持都退到整块 blob', () => {
  assert.equal(plan({ tooLarge: false, supportsMse: false, hasBody: true, typeSupported: true }), 'blob')
  assert.equal(plan({ tooLarge: false, supportsMse: true, hasBody: false, typeSupported: true }), 'blob')
  assert.equal(plan({ tooLarge: false, supportsMse: true, hasBody: true, typeSupported: false }), 'blob')
})

test('缺省输入按最保守处理（不假设支持 MSE）', () => {
  assert.equal(plan({}), 'blob')
  assert.equal(plan({ supportsMse: true }), 'blob', '没有明确 hasBody/typeSupported 不算支持')
})
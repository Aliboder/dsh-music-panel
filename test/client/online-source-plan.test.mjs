/** 在线取流路径选择（engine/online-source-plan.js）的单测：优先级表。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragment } from './helpers/fragment.mjs'

const sandbox = loadFragment('src/client/services/player/engine/online-source-plan.js', {})
const plan = sandbox.onlineSourcePlan
const CAP = 10 * 1024 * 1024

test('一切正常时走 MSE', () => {
  assert.equal(plan({ tooLarge: false, supportsMse: true, hasBody: true, typeSupported: true }), 'mse')
})

test('文件过大一律直接交给媒体元素，优先于其它条件', () => {
  assert.equal(plan({ tooLarge: true, supportsMse: true, hasBody: true, typeSupported: true }), 'direct')
  assert.equal(plan({ tooLarge: true, supportsMse: false, hasBody: false, typeSupported: false }), 'direct')
})

test('拿不到字节流时只能整块缓冲', () => {
  assert.equal(plan({ tooLarge: false, supportsMse: true, hasBody: false, typeSupported: true }), 'blob')
  assert.equal(plan({ tooLarge: false, supportsMse: false, hasBody: false, typeSupported: false }), 'blob')
})

test('MSE 接不住但有字节流：交给媒体元素（Folia 的路线）', () => {
  assert.equal(plan({ tooLarge: false, supportsMse: false, hasBody: true, typeSupported: true }), 'direct')
  assert.equal(plan({ tooLarge: false, supportsMse: true, hasBody: true, typeSupported: false }), 'direct')
})

test('只有「已知且很小」的文件才值得先整块缓冲', () => {
  const small = { tooLarge: false, supportsMse: true, hasBody: true, typeSupported: false, totalBytes: 2 * 1024 * 1024, limit: CAP }
  assert.equal(plan(small), 'blob')
  assert.equal(plan({ ...small, totalBytes: 20 * 1024 * 1024 }), 'direct', '超过上限的文件不进 blob')
  assert.equal(plan({ ...small, totalBytes: null }), 'direct', '体积读不到时不赌它是小文件')
  assert.equal(plan({ ...small, totalBytes: CAP }), 'blob', '刚好等于上限仍然可以缓冲')
  assert.equal(plan({ ...small, limit: undefined }), 'blob', '没有传入上限时按 10 MiB 判断')
})

test('缺省输入按最保守处理（不假设有字节流）', () => {
  assert.equal(plan({}), 'blob')
  assert.equal(plan({ supportsMse: true }), 'blob', '没有明确 hasBody/typeSupported 不算支持')
})

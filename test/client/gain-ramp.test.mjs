/** 线性增益写入（engine/gain-ramp.js）的单测：用假 AudioParam 验证四条规则。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragment } from './helpers/fragment.mjs'

const sandbox = loadFragment('src/client/services/player/engine/gain-ramp.js', {})
const applyTrimGain = sandbox.applyTrimGainAt

/** 记录每一次调用的假 AudioParam。 */
function fakeNode(options = {}) {
  const calls = []
  const param = {
    value: options.value === undefined ? 0.5 : options.value,
    setValueAtTime: (v, t) => calls.push(['set', v, t]),
    linearRampToValueAtTime: (v, t) => calls.push(['ramp', v, t]),
  }
  if (options.hold !== false) param.cancelAndHoldAtTime = (t) => calls.push(['hold', t])
  else param.cancelScheduledValues = (t) => calls.push(['cancel', t])
  if (options.throwOnSet === true) {
    param.setValueAtTime = () => { throw new Error('boom') }
  }
  return { gain: param, calls }
}

test('暂停或斜坡为 0：直接落值，不排斜坡', () => {
  for (const args of [[10, true, 0.2], [20, false, 0], [20, false, -1], [20, false, NaN]]) {
    const node = fakeNode()
    applyTrimGain(node, args[0], args[1], args[2], 5)
    assert.deepEqual(node.calls.at(-1), ['set', args[0], 5], 'fake ' + JSON.stringify(args))
    assert.equal(node.calls.some((c) => c[0] === 'ramp'), false, '不该排斜坡')
  }
})

test('有斜坡：从当前值线性斜坡到目标', () => {
  const node = fakeNode({ value: 0.25 })
  applyTrimGain(node, 0.8, false, 2, 5)
  assert.deepEqual(node.calls[0], ['hold', 5], '优先 cancelAndHoldAtTime')
  assert.deepEqual(node.calls[1], ['set', 0.25, 5], '从当前值起坡')
  assert.deepEqual(node.calls[2], ['ramp', 0.8, 7], '目标在 now + ramp')
})

test('旧实现没有 cancelAndHoldAtTime 时退回 cancelScheduledValues', () => {
  const node = fakeNode({ hold: false })
  applyTrimGain(node, 1, false, 1, 3)
  assert.deepEqual(node.calls[0], ['cancel', 3])
})

test('写入抛异常时兜底成 gain.value', () => {
  const node = fakeNode({ throwOnSet: true })
  applyTrimGain(node, 0.75, false, 1, 2)
  assert.equal(node.gain.value, 0.75)
})

test('节点为空或没有 gain 时静默返回', () => {
  assert.doesNotThrow(() => applyTrimGain(null, 1, false, 1, 0))
  assert.doesNotThrow(() => applyTrimGain({}, 1, false, 1, 0))
})
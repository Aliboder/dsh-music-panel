/** 在线失败策略（PlayerOnlineFailure）的纯函数单测。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragment } from './helpers/fragment.mjs'

const { PlayerOnlineFailure } = loadFragment('src/client/services/player/engine/online-failure.js')

test('每个失败分类都有规则与文案，未知分类有兜底', () => {
  assert.ok(PlayerOnlineFailure, 'the fragment must expose PlayerOnlineFailure')
  const cases = Object.keys(PlayerOnlineFailure.RULES)
  assert.ok(cases.length >= 17, 'the Folia failure table keeps all classifications')
  for (const caseId of cases) {
    assert.equal(typeof PlayerOnlineFailure.decide(caseId).shouldStop, 'boolean', caseId)
    assert.match(PlayerOnlineFailure.keyOf(caseId), /^online\./, caseId)
  }
  assert.equal(PlayerOnlineFailure.keyOf('从未见过的分类'), 'online.failUnknown')
  // 片段在 vm 里执行，它造的对象来自另一个 realm；展开一次再比较原型。
  assert.deepEqual(
    { ...PlayerOnlineFailure.decide('从未见过的分类') },
    { stops: false, retry: true, unplayable: false, shouldStop: false },
    'unknown falls back to the retry rule',
  )
})

test('需要登录/付费的分类会停住，且在自动跳过时仍然停住', () => {
  for (const caseId of ['sign-in-needed', 'account-refused', 'not-configured']) {
    assert.equal(PlayerOnlineFailure.decide(caseId, { autoSkip: true }).shouldStop, true, caseId)
  }
})

test('「无法播放时自动跳过」只对 unplayable 那几种生效', () => {
  for (const caseId of ['subscription-required', 'preview-only', 'region-restricted']) {
    assert.equal(PlayerOnlineFailure.decide(caseId, { autoSkip: false }).shouldStop, true, caseId)
    assert.equal(PlayerOnlineFailure.decide(caseId, { autoSkip: true }).shouldStop, false, caseId)
  }
  // 不是 unplayable 的停住分类不受自动跳过影响。
  assert.equal(PlayerOnlineFailure.decide('sign-in-needed', { autoSkip: true }).shouldStop, true)
})

test('不停住的分类永远给出跳曲，且未知分类可重试', () => {
  for (const caseId of ['taken-down', 'no-audio', 'audio-unplayable', 'not-public']) {
    const decision = PlayerOnlineFailure.decide(caseId, { autoSkip: true })
    assert.equal(decision.stops, false, caseId)
    assert.equal(decision.shouldStop, false, caseId)
  }
  assert.equal(PlayerOnlineFailure.decide('unreachable').retry, true)
  assert.equal(PlayerOnlineFailure.decide('retry-later').retry, false)
})
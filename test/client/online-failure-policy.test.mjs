/** 在线失败策略（PlayerOnlineFailure）的纯函数单测。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragment } from './helpers/fragment.mjs'
import { ONLINE_FAILURE_CASES } from '../../src/host/services/playback/online-failure.js'

const { PlayerOnlineFailure } = loadFragment('src/client/services/player/engine/online-failure.js')

test('洛雪的固定失败分类在 Host 与播放器使用相同规则和专属提示', () => {
  for (const [id, rule] of Object.entries(ONLINE_FAILURE_CASES)) {
    if (!id.startsWith('lx-')) continue
    assert.deepEqual({ ...PlayerOnlineFailure.RULES[id] }, rule)
    assert.match(PlayerOnlineFailure.keyOf(id), /^online\.failLx/)
  }
})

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
test('失败之后先给提示留时间再跳，连续失败到上限就停住', () => {
  // 停留 3 秒：提示读完再换歌，列表不会一路滚下去。
  assert.equal(PlayerOnlineFailure.SKIP_DELAY_MS, 3000)
  assert.equal(PlayerOnlineFailure.MAX_CONSECUTIVE_SKIPS, 2)

  // 需要登录的一类：即使开了自动跳过也停住，不排队跳曲。
  assert.equal(PlayerOnlineFailure.afterFailure('sign-in-needed', { autoSkip: true, streak: 1, queueLength: 9 }).action, 'stop')

  // 队列里只剩一首：没得跳。
  assert.equal(PlayerOnlineFailure.afterFailure('taken-down', { streak: 1, queueLength: 1 }).action, 'stop')

  // 连续失败超过上限：停住，让用户看见问题，而不是继续刷列表。
  assert.equal(PlayerOnlineFailure.afterFailure('taken-down', { streak: 3, queueLength: 9 }).action, 'stop')

  // 正常情况：排队跳下一首。
  assert.equal(PlayerOnlineFailure.afterFailure('taken-down', { streak: 1, queueLength: 9 }).action, 'skip')
  assert.equal(PlayerOnlineFailure.afterFailure('subscription-required', { autoSkip: true, streak: 2, queueLength: 9 }).action, 'skip')
})

import { readFileSync } from 'node:fs'
const bundleSource = readFileSync('src/client/audio/engine.bundle.js', 'utf8')
const requestSource = readFileSync('src/client/services/player/engine/online-failure.js', 'utf8')

function requests() {
  const notices = []
  const init = new Function('setTimeout', 'clearTimeout', bundleSource + '\n' + requestSource +
    '\nreturn createOnlineRequests(__mpAudioBundle(), arguments[2])')
  const policy = init((fn, delay) => { if (delay !== 1500) queueMicrotask(fn); return 1 }, () => {}, (key, arg) => notices.push([key, arg]))
  return { policy, notices }
}

test('使用 Folia 重试间隔，超时只重试一次，登录失效不重试', async () => {
  for (const [result, expected] of [
    [{ case:'unreachable' }, [1,3]], [{ case:'unreachable', code:'timeout' }, [2]], [{ case:'sign-in-needed' }, []],
  ]) {
    const {policy, notices} = requests()
    let count = 0
    await policy.run('qq', {}, () => { count++; return { ok:false, ...result } })
    assert.equal(count, 1 + expected.length)
    assert.deepEqual(notices.map(n => n[1].seconds), expected)
  }
})

test('平台限流、服务端错误、手动播放、磁盘缓存和清空播放数据各自独立', async () => {
  const { policy } = requests()
  const yes = () => ({ok:true})
  await policy.run('qq', {prefetch:true}, () => ({ok:false,case:'unreachable',status:503}))
  assert.ok(policy.cooling('qq','prefetch'))
  assert.equal((await policy.run('qq', {}, yes)).ok, true)
  await policy.run('qq', {}, () => ({ok:false,case:'retry-later',retryAfterMs:900000}))
  const limited = await policy.run('qq', {}, yes)
  assert.equal(limited.ok, false)
  assert.ok(limited.retryAfterMs <= 600000)
  assert.equal((await policy.run('qq', {cached:true}, yes)).ok, true)
  assert.equal((await policy.run('netease', {}, yes)).ok, true)
  policy.reset()
  assert.equal(policy.cooling('qq','prefetch'), null)
  assert.equal((await policy.run('qq', {}, yes)).ok, true)
})

test('取消重试不会再请求，迟到的限流结果不能在清空后写回', async () => {
  const {policy} = requests()
  const controller = new AbortController()
  let count = 0
  await assert.rejects(policy.run('qq', {signal:controller.signal}, () => {
    count++
    queueMicrotask(() => controller.abort())
    return {ok:false, case:'unreachable'}
  }), {name:'AbortError'})
  assert.equal(count, 1)
  await policy.run('qq', {}, () => { policy.reset(); return {ok:false,case:'retry-later',retryAfterMs:5000} })
  assert.equal(policy.cooling('qq','play'), null)
})

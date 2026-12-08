/**
 * 取流抛错时，给用户看的必须是能照做的句子。
 *
 * 平台自己的拒流（登录态失效、只有会员能放）从上游上来时只剩一句错误码原文，QQ 是
 * `QQMusicApi login required`；客户端把 `error.message` 原样弹进 toast，用户既看不出是哪个
 * 平台，也不知道该做什么。`/online/stream-info` 已经把失败按 Folia 的 failure case 分好类，
 * `/online/stream` 这条兜底路径用同一套分类换成中文句子；分类不出的仍保留上游原文，否则线上
 * 只剩一句「在线播放失败」，把真正的原因盖掉。
 */

import assert from 'node:assert/strict'
import { mkdtemp } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply } from '../../index.js'
import { omni } from '../../src/host/providers/sources/index.js'
import { fakeReq, fakeRes } from '../helpers.mjs'

const home = await mkdtemp(join(tmpdir(), 'dsh-music-stream-failure-'))
let handler = null
const disposers = []
const ctx = {
  effect(callback) {
    const dispose = callback()
    if (typeof dispose === 'function') disposers.push(dispose)
    return dispose
  },
  webServer: {
    register(options) {
      handler = options.handler
      return () => { handler = null }
    },
  },
  get: () => undefined,
}
apply(ctx, { dshHome: home, roots: [], depth: 1, extensions: [] })
assert.equal(typeof handler, 'function')

const originalStream = omni.stream

try {
  // QQ 的会话解不开：qq-music-api 回 401，移植源把它翻成 auth-required。
  const signInError = new Error('QQMusicApi login required')
  signInError.code = 'auth-required'
  omni.stream = async () => { throw signInError }

  const refused = fakeRes()
  await handler(fakeReq('/music/online/stream?provider=qq&id=0039MnYb0qxYhV&quality=standard'), refused)
  assert.equal(refused.status, 502, 'the client still sees a failed stream, not audio')
  const refusedBody = JSON.parse(refused.body)
  assert.equal(refusedBody.ok, false)
  assert.equal(refusedBody.error.code, 'STREAM_FAILED')
  assert.match(refusedBody.error.message, /登录态已失效/, 'says the sign-in expired')
  assert.match(refusedBody.error.message, /重新扫码登录/, 'says what the listener can do about it')
  assert.doesNotMatch(refusedBody.error.message, /login required/i, 'the upstream code is not the toast')

  // 分类不出的失败保留上游原文：把原因换成一句泛化文案等于又一次把信息吞掉。
  omni.stream = async () => { throw new Error('unexpected provider failure') }
  const unknown = fakeRes()
  await handler(fakeReq('/music/online/stream?provider=qq&id=unknown-case&quality=standard'), unknown)
  assert.equal(JSON.parse(unknown.body).error.message, 'unexpected provider failure')
} finally {
  omni.stream = originalStream
  for (const dispose of disposers) dispose()
}

console.log('online-stream-failure-message.test.mjs ok')

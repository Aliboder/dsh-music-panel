/**
 * 登录过期：照上游 accountRead 的 askWho / drop 规则。
 *
 * 只有平台明确说「这次要登录」（auth-required）或答「没人登录」才可能意味着过期；
 * 确认没人之后才清账号快照、标记凭据过期、并调该平台自己的 signInRanOut。
 * 一次网络抖动、一次超时，都不能让账号消失。
 */
import assert from 'node:assert/strict'
import test from 'node:test'

import { createAccountReads } from '../../src/host/services/account-read.js'

const authRequired = () => Object.assign(new Error('需要先登录 netease 账号'), { code: 'auth-required' })
const networkError = () => Object.assign(new Error('fetch failed'), { code: 'network' })

function fakeAccountStore(initial = null) {
  let value = initial
  const calls = { save: [], markError: [], clear: 0 }
  return {
    calls,
    async get() { return value },
    async save(_provider, next) { calls.save.push(next); value = next; return next },
    async markError(_provider, error) { calls.markError.push(error) },
    async clear() { calls.clear += 1; value = null },
    async summary() { return {} },
    async clearAll() { value = null },
  }
}

function fakeProviderStore() {
  const expired = []
  return {
    expired,
    async summary() { return { netease: { loggedIn: true } } },
    async cookie() { return '' },
    async session() { return {} },
    async markExpired(provider) { expired.push(provider) },
  }
}

function fakeOmni(profileQueue) {
  const queue = profileQueue.slice()
  const state = { profileCalls: 0, signInRanOut: 0, lastCall: null }
  const omni = {
    state,
    capabilities: () => ({ userPlaylists: true, likes: true }),
    async profile() {
      state.profileCalls += 1
      const next = queue.length > 1 ? queue.shift() : queue[0]
      state.lastCall = next
      if (typeof next === 'function') return await next()
      if (next instanceof Error) throw next
      return next
    },
    async myPlaylists() { return [] },
    async likedSnapshot() { return { ids: [], whole: true } },
    async signInRanOut() { state.signInRanOut += 1; return true },
  }
  return omni
}

const shown = { user: { id: 'u1', nickname: '我', avatarUrl: '' }, collections: [], likedSongIds: [], freshness: 'fresh', savedAt: 1 }

test('部分收藏快照只补充同账号的 ID，换号不带入旧数据', async () => {
  const accountStore = fakeAccountStore({ ...shown, likedSongIds: ['old'] })
  const omni = fakeOmni([{ id: 'u1' }, { id: 'u2' }])
  omni.likedSnapshot = async () => ({ ids: ['new'], whole: false })
  const reads = createAccountReads({ accountStore, providerStore: fakeProviderStore(), omni })
  assert.deepEqual((await reads.read('netease')).likedSongIds, ['old', 'new'])
  assert.deepEqual((await reads.read('netease', 'sign-in')).likedSongIds, ['new'])
})

test('清空时仍在读取的收藏不能重新写入账号快照', async () => {
  const accountStore = fakeAccountStore(shown)
  const omni = fakeOmni([{ id: 'u1' }])
  let finish
  omni.likedSnapshot = () => new Promise(resolve => { finish = resolve })
  const reads = createAccountReads({ accountStore, providerStore: fakeProviderStore(), omni })
  const request = reads.read('netease')
  await new Promise(resolve => setImmediate(resolve))
  await reads.clearAll()
  finish({ ids: ['late'], whole: true })
  await request
  assert.equal(await accountStore.get(), null)
})

test('平台说这次要登录、再问一次也没人：账号离开（清快照 + 标记过期 + 平台清凭据）', async () => {
  const accountStore = fakeAccountStore({ ...shown })
  const providerStore = fakeProviderStore()
  const omni = fakeOmni([authRequired(), null])
  const reads = createAccountReads({ accountStore, providerStore, omni, whoWaitMs: 50 })

  const result = await reads.read('netease')
  assert.equal(result, null, '账号快照被清掉')
  assert.equal(accountStore.calls.clear, 1)
  assert.deepEqual(providerStore.expired, ['netease'])
  assert.equal(omni.state.signInRanOut, 1, '平台自己那份凭据也清')
})

test('平台直接答「没人登录」也算过期', async () => {
  const accountStore = fakeAccountStore({ ...shown })
  const providerStore = fakeProviderStore()
  const omni = fakeOmni([null])
  const reads = createAccountReads({ accountStore, providerStore, omni, whoWaitMs: 50 })

  assert.equal(await reads.read('netease'), null)
  assert.equal(accountStore.calls.clear, 1)
  assert.deepEqual(providerStore.expired, ['netease'])
})

test('网络错误不算过期：账号保持原样，只标记失败', async () => {
  const accountStore = fakeAccountStore({ ...shown })
  const providerStore = fakeProviderStore()
  const omni = fakeOmni([networkError()])
  const reads = createAccountReads({ accountStore, providerStore, omni, whoWaitMs: 50 })

  const result = await reads.read('netease')
  assert.ok(result !== null, '账号还在')
  assert.equal(accountStore.calls.clear, 0)
  assert.deepEqual(providerStore.expired, [])
  assert.equal(omni.state.signInRanOut, 0)
  assert.equal(accountStore.calls.markError.length, 1)
})

test('再问一次问不动（超时）：不当过期，账号留下', async () => {
  const accountStore = fakeAccountStore({ ...shown })
  const providerStore = fakeProviderStore()
  const omni = fakeOmni([authRequired(), () => new Promise(() => {})])
  const reads = createAccountReads({ accountStore, providerStore, omni, whoWaitMs: 20 })

  const result = await reads.read('netease')
  assert.ok(result !== null, '问不动不等于没人登录')
  assert.equal(accountStore.calls.clear, 0)
  assert.deepEqual(providerStore.expired, [])
  assert.equal(omni.state.signInRanOut, 0)
})

test('平台没有 signInRanOut（波点这种）：其余步骤照做，不报错', async () => {
  const accountStore = fakeAccountStore({ ...shown })
  const providerStore = fakeProviderStore()
  const omni = fakeOmni([authRequired(), null])
  delete omni.signInRanOut
  const reads = createAccountReads({ accountStore, providerStore, omni, whoWaitMs: 50 })

  assert.equal(await reads.read('netease'), null)
  assert.equal(accountStore.calls.clear, 1)
  assert.deepEqual(providerStore.expired, ['netease'])
})

test('omni.signInRanOut：有就调，没有就安静返回 false', async () => {
  const { createOmni } = await import('../../src/host/providers/sources/omni.js')
  let calls = 0
  const registry = {
    get(id) {
      if (id === 'has') return { async signInRanOut() { calls += 1 } }
      if (id === 'plain') return {}
      return null
    },
    require() { return null },
    summaries() { return [] },
  }
  const omni = createOmni(registry)
  assert.equal(await omni.signInRanOut('has'), true)
  assert.equal(calls, 1)
  assert.equal(await omni.signInRanOut('plain'), false, '没有这一步不是错误')
  assert.equal(await omni.signInRanOut('missing'), false)
})

test('过期之后：状态页不会再显示这个账号（真实 store）', async () => {
  const { mkdtemp, rm } = await import('node:fs/promises')
  const { tmpdir } = await import('node:os')
  const { join } = await import('node:path')
  const { createProviderStore } = await import('../../src/host/providers/provider-store.js')
  const { createAccountStore } = await import('../../src/host/stores/accounts.js')

  const dir = await mkdtemp(join(tmpdir(), 'dsh-music-expiry-'))
  const providerStore = createProviderStore({ dir })
  const accountStore = createAccountStore({ dir })
  // 造一个「已登录 + 有账号快照」的现场：这正是界面显示账号的依据。
  await providerStore.setLogin('netease', { cookie: 'MUSIC_U=abc' }, { nickname: '我', avatarUrl: '' })
  await accountStore.save('netease', {
    user: { id: 'u1', nickname: '我', avatarUrl: '' },
    collections: [],
    likedSongIds: [],
    freshness: 'fresh',
    error: null,
    savedAt: Date.now(),
  })
  assert.equal((await providerStore.summary()).netease.loggedIn, true)
  assert.ok((await accountStore.get('netease')) !== null)

  const omni = fakeOmni([authRequired(), null])
  const reads = createAccountReads({ accountStore, providerStore, omni, whoWaitMs: 50 })
  assert.equal(await reads.read('netease'), null)

  assert.equal((await providerStore.summary()).netease.loggedIn, false, '状态页不再显示已登录')
  assert.equal(await accountStore.get('netease'), null, '账号快照被清掉')
  assert.equal(omni.state.signInRanOut, 1)
  await rm(dir, { recursive: true, force: true })
})

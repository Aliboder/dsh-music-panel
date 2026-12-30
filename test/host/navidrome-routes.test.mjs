/**
 * Route-level integration tests for the online provider endpoints.
 *
 * These exist because the provider unit tests and the source-shape guards did
 * not catch two real regressions: `music_control`'s source whitelist and a
 * shared album route that started demanding an id from every platform. Both are
 * visible only when the HTTP layer is exercised.
 *
 * `fetch` is stubbed per test; nothing here touches a real server.
 */

import assert from 'node:assert/strict'
import { mkdtemp } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createRoutes } from '../../src/host/http/routes.js'
import { createPlayback } from '../../src/host/services/playback/playback.js'
import { registry } from '../../src/host/providers/sources/index.js'
import { registerAdapters } from './adapter-sources.mjs'

registerAdapters()

// 网易云现在由移植源在插件启动时登记；这条路由用例只验「空 id + 专辑名」不被拒，登记一个最小源即可。
registry.register({
  id: 'netease',
  kind: 'online',
  displayName: 'NetEase Cloud Music',
  capabilities: { search: true, albums: true },
  albumSongs: async () => ({ id: '', name: 'Some Album', cover: '', artist: '', songs: [] }),
})
import { fakeReq, fakeRes } from '../helpers.mjs'

const settings = {
  read: async () => ({ roots: [], depth: 2, extensions: ['wav'] }),
  write: async (patch) => ({ roots: [], depth: 4, extensions: ['wav'], ...patch }),
  home: 'C:/dsh-home',
  file: 'C:/dsh-home/music/settings.json',
}
const library = {
  scan: async () => ({ tracks: [], roots: [], warnings: [], truncated: false, empty: true, scannedAt: 0 }),
}

/** Minimal provider store: a signed-in Navidrome session, nothing else. */
function makeStore() {
  const sessions = {
    navidrome: { server: 'https://nd.example.com', username: 'alice', salt: 's', token: 't', password: '', nativeSongs: false },
  }
  return {
    cleared: [],
    async cookie() {
      return ''
    },
    async session(provider) {
      return sessions[provider] || {}
    },
    async summary() {
      return {}
    },
    async setLogin(provider, session) { this.saved = { provider, session } },
    async clear(provider) {
      this.cleared.push(provider)
    },
  }
}

const store = makeStore()
const handle = createRoutes({ settings, library, providerStore: store })

/** Build a Subsonic JSON envelope. */
function subsonic(payload) {
  return { 'subsonic-response': { status: 'ok', version: '1.16.1', ...payload } }
}

async function withFetch(handler, fn) {
  const original = globalThis.fetch
  globalThis.fetch = handler
  try {
    return await fn()
  } finally {
    globalThis.fetch = original
  }
}

async function get(url) {
  const res = fakeRes()
  await handle(fakeReq(url), res)
  return { status: res.status, body: res.json() }
}

const tests = []
const test = (name, fn) => tests.push({ name, fn })

test('密码登录只向宿主交付凭据，未勾选保留时不落明文', async () => {
  await withFetch(async url => {
    assert.match(String(url), /ping\.view/)
    assert.ok(!String(url).includes('fake-secret'))
    return Response.json(subsonic({ type: 'navidrome', serverVersion: '1' }))
  }, async () => {
    const res = fakeRes()
    await handle(fakeReq('/music/online/navidrome/login', 'POST', { 'content-type': 'application/json' },
      JSON.stringify({ server: 'https://nd.example.com', username: 'alice', password: 'fake-secret' })), res)
    assert.equal(res.status, 200)
    assert.deepEqual(res.json(), { ok: true, serverVersion: '1', type: 'navidrome', nativeSongs: false })
    assert.equal(store.saved.provider, 'navidrome')
    assert.equal(store.saved.session.username, 'alice')
    assert.equal(store.saved.session.password, '')
    assert.ok(store.saved.session.token && store.saved.session.salt)
  })
})

test('音源的 ReplayGain 使用已登录服务器和曲目 id', async () => {
  await withFetch(async url => {
    assert.match(String(url), /nd\.example\.com\/rest\/getSong\.view/)
    assert.equal(new URL(url).searchParams.get('id'), 's1')
    return Response.json(subsonic({ song: { replayGain: { trackGain: -3, albumGain: -5 } } }))
  }, async () => {
    const { status, body } = await get('/music/online/replaygain?provider=navidrome&id=s1')
    assert.equal(status, 200)
    assert.equal(body.trackGain, -3)
    assert.equal(body.albumGain, -5)
  })
})

// ── /online/album: the id guard must apply to navidrome only ─────────────

test('album accepts an empty id plus a name for the Chinese platforms', async () => {
  // Previously the shared route started returning 400 for every provider as
  // soon as `id` was empty, which broke the name-based fallback that 0.28.2
  // added for tracks whose album id is missing from search data.
  const { status, body } = await get('/music/online/album?provider=netease&album=Some%20Album&artist=Someone')
  assert.notEqual(status, 400, 'an empty id must not be rejected for a Chinese platform')
  assert.notEqual(body?.error?.code, 'BAD_PROVIDER')
})

test('album rejects an empty id for navidrome', async () => {
  const { status, body } = await get('/music/online/album?provider=navidrome')
  assert.equal(status, 400)
  assert.equal(body.error.code, 'BAD_REQUEST')
})

test('album resolves a navidrome album by id', async () => {
  await withFetch(
    async () =>
      new Response(
        JSON.stringify(
          subsonic({
            album: { id: 'al1', name: 'Album One', artist: 'A', songCount: 2, song: [{ id: 's1', title: 'T1' }] },
          }),
        ),
        { status: 200, headers: { 'content-type': 'application/json' } },
      ),
    async () => {
      const { status, body } = await get('/music/online/album?provider=navidrome&id=al1')
      assert.equal(status, 200)
      assert.equal(body.name, 'Album One')
      assert.equal(body.songs.length, 1)
    },
  )
})

// ── /online/search: the provider needs the session, not just the cookie ──

test('search reaches a navidrome server (session is passed through)', async () => {
  // Navidrome keeps its server + token in the session. Without that parameter
  // the provider resolves an empty server and every search 502s.
  await withFetch(
    async (url) => {
      assert.match(String(url), /nd\.example\.com/, 'the stubbed server should be queried')
      return new Response(
        JSON.stringify(
          subsonic({
            searchResult3: { song: [{ id: 's1', title: 'Hit', album: 'Al', albumId: 'al1', artist: 'A' }] },
          }),
        ),
        { status: 200, headers: { 'content-type': 'application/json' } },
      )
    },
    async () => {
      const { status, body } = await get('/music/online/search?provider=navidrome&q=hit')
      assert.equal(status, 200)
      assert.equal(body.results.length, 1)
      assert.equal(body.results[0].albumId, 'al1')
    },
  )
})

// ── /online/info: cached-track metadata for a self-hosted provider ───────

test('info accepts navidrome as a provider', async () => {
  // Before the whitelist was fixed this returned 400, so the player retried on
  // every open for cached Navidrome tracks.
  const { status, body } = await get('/music/online/info?provider=navidrome&id=s1')
  assert.equal(status, 200)
  assert.equal(body.ok, true)
})

// ── /online/logout: clears the stored session ────────────────────────────

test('logout accepts navidrome and clears the provider', async () => {
  const res = fakeRes()
  await handle(fakeReq('/music/online/logout', 'POST', { 'content-type': 'application/json' }, '{"provider":"navidrome"}'), res)
  assert.equal(res.status, 200)
  assert.ok(store.cleared.includes('navidrome'), 'the stored session must be cleared')
})

test('关闭启动恢复时退出账号，也从磁盘恢复队列移除这个来源', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-logout-playback-'))
  const saved = createPlayback({ dir })
  const song = { path: 'online:navidrome:1', onlineProvider: 'navidrome', onlineId: '1' }
  await saved.write({ format: 2, queue: [song, 'local'], index: 1, positionSec: 22, durationSec: 180 })
  const cleared = []
  const route = createRoutes({ settings, library, providerStore: makeStore(), playback: createPlayback({ dir }),
    accountReads: { async signOut(provider) { cleared.push(provider) } },
  })
  const res = fakeRes()
  await route(fakeReq('/music/online/logout', 'POST', { 'content-type': 'application/json' }, '{"provider":"navidrome"}'), res)
  assert.equal(res.status, 200)
  assert.deepEqual(cleared, ['navidrome'])
  const restored = await createPlayback({ dir }).read()
  assert.deepEqual(restored.queue, ['local'])
  assert.equal(restored.index, 0)
  assert.equal(restored.positionSec, 22)
})

test('Navidrome reports now playing separately and counts short tracks at half duration', async () => {
  const calls = []
  await withFetch(async url => {
    const dest = new URL(url)
    assert.equal(dest.pathname, '/rest/scrobble.view')
    assert.equal(dest.searchParams.get('id'), 's1')
    assert.equal(dest.hostname, 'nd.example.com')
    calls.push(dest.searchParams.get('submission'))
    return new Response(JSON.stringify(subsonic({})))
  }, async () => {
    for (const [kind, playedSeconds] of [['now-playing',1],['submission',9],['submission',10]]) {
      const res = fakeRes()
      await handle(fakeReq('/music/online/report-playback', 'POST', {}, JSON.stringify({
        id: 's1', provider: 'navidrome', kind, playedSeconds, totalSeconds: 20,
      })), res)
      assert.equal(JSON.parse(res.body).reported, playedSeconds !== 9, res.body)
    }
  })
  assert.deepEqual(calls, ['false','true'])
})

// ── runner ───────────────────────────────────────────────────────────────

let failed = 0
test('密码登录切换服务器后，相同歌曲 ID 必须用新会话重新解析取流地址', async () => {
  let account = { server: 'https://a.example.org', username: 'alice', token: 'token', salt: 's' }
  const reads = []
  const providerStore = {
    ...makeStore(),
    async session() { reads.push(account.server); return account },
    async setLogin(id, session) { account = session },
  }
  const routes = createRoutes({ settings, library, providerStore })
  async function preflight() {
    const res = fakeRes()
    await routes(fakeReq('/music/online/stream-info?provider=navidrome&id=common&quality=standard'), res)
    assert.equal(res.json().ok, true)
  }
  await preflight()
  await preflight()
  assert.deepEqual(reads, ['https://a.example.org'])
  await withFetch(async url => {
    assert.equal(new URL(url).hostname, 'b.example.org')
    return Response.json(subsonic({ type: 'navidrome', serverVersion: '1' }))
  }, async () => {
    const res = fakeRes()
    await routes(fakeReq('/music/online/navidrome/login', 'POST', { 'content-type': 'application/json' },
      JSON.stringify({ server: 'https://b.example.org', username: 'bob', password: 'test-fixture' })), res)
    assert.equal(res.status, 200)
  })
  reads.length = 0
  await preflight()
  assert.deepEqual(reads, ['https://b.example.org'])
})

test('退出后旧取流预检立即失效，同 ID 的缓存跟随服务器身份', async () => {
  let account = {server:'https://a.example.org', username:'listener', token:'token',salt:'s'}
  const ids = []
  const providerStore = {...makeStore(), session:async()=>account,clear:async()=>{account={}}}
  const routes = createRoutes({settings,library,providerStore,mediaCache:{lookup:async(_,id)=>{ids.push(id);return null}}})
  async function request(path,post) {
    const response=fakeRes()
    await routes(fakeReq('/music/online/'+path,post?'POST':'GET',{'content-type':'application/json'},post),response)
    return response.json()
  }
  const item='?provider=navidrome&id=test&quality=standard'
  assert.equal((await request('stream-info'+item)).ok,true)
  await request('cache-info'+item)
  await request('logout','{"provider":"navidrome"}')
  assert.equal((await request('stream-info'+item)).ok,false)
  account={server:'https://b.example.org',username:'listener'}
  await request('cache-info'+item)
  assert.equal(ids.length,2)
  assert.notEqual(ids[0],ids[1])
})

for (const { name, fn } of tests) {
  try {
    await fn()
    console.log('  ok  ' + name)
  } catch (error) {
    failed += 1
    console.error('  FAIL ' + name)
    console.error('       ' + (error && error.message))
  }
}

console.log('')
if (failed > 0) {
  console.error(`navidrome-routes.test.mjs: ${failed} failed`)
  process.exit(1)
}
console.log(`navidrome-routes.test.mjs ok (${tests.length} tests)`)


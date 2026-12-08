/**
 * Login: Folia providerLoginSession bridge + credential store. The old hand-written
 * state machine tests are gone with state.js.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { mkdtemp, readFile, stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createLoginStore, SESSION_VERSION } from '../../src/host/providers/login/store.js'
import { createFoliaLoginBridge } from '../../src/host/providers/login/folia-session.js'
import { createFoliaSource } from '../../src/host/providers/sources/folia-bridge/bridge.js'
import { dialogsSrc } from '../client/helpers/dialogs-src.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

// ── Folia providerLoginSession bridge ──────────────────────────────────────

{
  let confirmed = 0
  const bridge = createFoliaLoginBridge({
    auth: {
      resolveLoginMethods: async () => [],
      startLogin: async () => ({ key: 'qr-key', imageUrl: 'data:image/png;base64,qq' }),
      checkLogin: async () => ({ state: 'waiting' }),
      cancelLogin: async () => {},
      confirmsLoginInBrowser: () => false,
      opensLoginPageItself: () => false,
      openLoginPage: async () => {},
      getLoginTtlMs: () => null,
      getLoginTexts: () => null,
      getLoginLocalService: () => null,
      getLoginDiagnostics: async () => [],
      canRunLoginSelfCheck: () => false,
      runLoginSelfCheck: async () => null,
      getProviderCapabilities: () => ({ auth: true }),
      checksAfterLogin: () => false,
      checkAfterLogin: async () => null,
      hasSetup: () => false,
      getSetup: async () => null,
      runSetupAction: async () => null,
      dropRequestLimits: () => {},
    },
    store: { save: async () => { confirmed += 1 }, clear: async () => {} },
    onConfirmed: async () => { confirmed += 1; return true },
  })
  const started = await bridge.start('qq', '')
  assert.equal(started.status, 'pending')
  assert.equal(started.imageDataUrl, 'data:image/png;base64,qq')
  assert.equal(started.key, '1')
  assert.equal((await bridge.poll('qq')).status, 'pending')
  await bridge.cancel('qq', started.key)
  assert.equal(confirmed, 0, 'closing before confirmation must not persist')
}

// ── Folia source auth contract ──────────────────────────────────────────────

{
  let seenMode = ''
  let resolvedMethods = false
  const source = createFoliaSource({
    sourceId: 'demo',
    texts: {},
    definition: {
      capabilities: {
        'auth@1': {
          async resolveLoginMethods() { resolvedMethods = true; return [] },
          async startLogin(mode) { seenMode = mode; return 'qr-key' },
          async createQr() { return 'https://example.com/qr.png' },
          async checkLogin() { return { state: 'waiting' } },
          getLoginTtlMs() { return 300000 },
          async cancelLogin(key) { assert.equal(key, 'qr-key') },
        },
      },
    },
  })
  const before = Date.now()
  const started = await source.loginStart({}, 'wx')
  assert.equal(started.key, 'qr-key')
  assert.equal(started.url, 'https://example.com/qr.png')
  assert.equal(started.imageDataUrl, '')
  assert.equal(seenMode, 'wx')
  assert.equal(resolvedMethods, true)
  assert.ok(started.expiresAt >= before + 300000)
  assert.equal(await source.cancelLogin('qr-key'), true)
  assert.equal((await source.loginStatus('qr-key')).status, 'waiting')
}

// ── source auth port (all platforms) ───────────────────────────────────────

{
  const { createSourceAuthPort } = await import('../../src/host/providers/login/source-auth.js')
  let status = 'waiting'
  const calls = []
  const omni = {
    summaries: () => [{ id: 'qq', loginMethods: [] }],
    capabilities: () => ({ auth: true }),
    loginStart: async (id, ctx, method) => {
      calls.push(['start', id, method])
      return { key: 'qr', imageDataUrl: 'data:image/png;base64,qr', expiresAt: Date.now() + 60_000 }
    },
    loginStatus: async () => {
      if (status === 'success') return { status: 'success', userid: 'u' }
      return { status, message: 'm', case: status === 'failed' ? 'unknown' : '' }
    },
    cancelLogin: async (id, key) => calls.push(['cancel', id, key]),
  }
  const auth = createSourceAuthPort({ omni, getSession: async () => ({ cookie: 'c' }) })
  const started = await auth.startLogin('qq', '')
  assert.equal(started.key, 'qr')
  assert.equal(started.imageUrl, 'data:image/png;base64,qr')
  assert.ok(auth.getLoginTtlMs('qq') > 0, 'source TTL is exposed to Folia')
  assert.equal((await auth.checkLogin('qq', 'qr')).state, 'waiting')
  status = 'scanned'
  assert.equal((await auth.checkLogin('qq', 'qr')).state, 'scanned')
  status = 'success'
  assert.equal((await auth.checkLogin('qq', 'qr')).state, 'confirmed')
  status = 'failed'
  const failed = await auth.checkLogin('qq', 'qr')
  assert.equal(failed.state, 'error')
  assert.equal(failed.failure.case, 'unknown')
  await auth.cancelLogin('qq', 'qr')
  assert.deepEqual(calls[0], ['start', 'qq', ''])
}

// ── credential store ───────────────────────────────────────────────────────

{
  const dir = await mkdtemp(join(tmpdir(), 'dsh-music-login-'))
  const store = createLoginStore({ dir })
  assert.equal(await store.get('netease'), null)
  await store.save('netease', { cookie: 'MUSIC_U=secret' }, { nickname: 'Alice' })
  const entry = await store.get('netease')
  assert.deepEqual(entry.credentials, { cookie: 'MUSIC_U=secret' })
  assert.equal(entry.profile.nickname, 'Alice')
  assert.equal(JSON.stringify(await store.summary()).includes('MUSIC_U'), false)
  await store.clear('netease')
  assert.equal(await store.get('netease'), null)
  const raw = JSON.parse(await readFile(store.file, 'utf8'))
  assert.equal(raw.version, SESSION_VERSION)
  if (process.platform !== 'win32') assert.equal((await stat(store.file)).mode & 0o777, 0o600)
}

// ── login window integration ───────────────────────────────────────────────

{
  const manifest = readFileSync(join(ROOT, 'src/client/manifest.json'), 'utf8')
  const dialogs = dialogsSrc()
  assert.match(manifest, /provider-logos\.js/, 'provider icons are loaded before the login dialog')
  assert.match(dialogs, /mp-login-pro/, 'LoginDialog uses the redesigned two-pane login window')
  assert.match(dialogs, /providerLogo\(id, 30\)/, 'the platform list uses real provider icons')
}

console.log('login.test.mjs ok')

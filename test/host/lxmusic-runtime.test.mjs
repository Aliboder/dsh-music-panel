// Only synthetic scripts. Pass --browser to exercise the real isolated Chromium process.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { runInNewContext } from 'node:vm'
import { createLxRuntime } from '../../src/host/providers/sources/lxmusic-folia/runtime.js'

// #50: exercise the shipped sandbox even on CI machines without a browser.
// Only the literal fixture below runs here. User scripts always stay in Chromium.
const sandbox = readFileSync(new URL('../../src/host/vendor/lxmusic-folia/sandbox.cjs', import.meta.url), 'utf8')
const scope = {
  setTimeout, clearTimeout, AbortController, TextEncoder, TextDecoder, atob, btoa,
  async fetch(url) {
    assert.equal(url, 'https://lx-sandbox.invalid/__lx/request')
    return Response.json({ ok: true, statusCode: 200, body: btoa('{"url":"https://media.example/ok"}') })
  },
}
runInNewContext(sandbox, scope)
await scope.__lxHost.load(`
  const root = this
  lx.on('request', function ({ source }, done) {
    if (source === 'kw') return lx.request('https://example.org', {}, (err, res) => done(err, res.body.url))
    if (source === 'tx') return Promise.resolve(this.request === lx.request ? 'tx' : 'bad context')
    if (source === 'kg') return Promise.resolve(root.lx === lx ? 'kg' : 'bad scope')
    return new Promise((resolve, reject) => lx.request('https://example.org', {}, function (err, res, data) {
      if (err) reject(err)
      else resolve(this === lx && data === res.body ? 'wy' : 'bad callback')
    }))
  })
  lx.send('inited', { sources: {} })
`, {}, 200)
for (const source of ['kw', 'tx', 'kg', 'wy']) {
  const answer = await scope.__lxHost.call({ source, action: 'musicUrl', info: {} }, 500)
  assert.equal(answer, source === 'kw' ? 'https://media.example/ok' : source)
}

const storage = new Map()
const calls = []
async function fetchCatalog(url, options) {
  calls.push(url)
  assert.equal(options.credentials, 'omit')
  return Response.json({ TOTAL: '1', abslist: [{ MUSICRID: 'MUSIC_42', SONGNAME: 'Folia', ARTIST: 'LX' }] })
}

let runtime = createLxRuntime({ storage, fetchCatalog })
const search = () => runtime.definition.capabilities['search@1'].searchSongs('Folia', 10, 0)
const audio = id => runtime.definition.capabilities['playback.audio@1'].getAudioSource({ id }, 'lossless')
const server = createServer((req, res) => {
  if (req.url === '/slow') return // No response headers. The LX deadline must end this request.
  if (req.url === '/lookup') return res.end(JSON.stringify({ url: origin + '/sample' }))
  assert.equal(req.url, '/sample')
  assert.equal(req.headers.range, 'bytes=1-3')
  res.writeHead(206, { 'content-type': 'audio/mpeg', 'content-range': 'bytes 1-3/5' })
  res.end('123')
})
let origin
const previous = process.defaultApp
const previousAllow = process.env.FOLIA_LXMUSIC_DEV_ALLOW
try {
  assert.equal((await runtime.read()).activeId, null)
  await assert.rejects(search(), { code: 'unavailable' })
  assert.equal(calls.length, 0)
  await assert.rejects(runtime.importScript('a.js', '<html>no script</html>'), { reason: 'not-a-script' })
  await assert.rejects(runtime.importScript('a.js', 'lx'.repeat(1024 * 1024 + 1)), { reason: 'too-large' })
  assert.equal(storage.size, 0)
  assert.equal((await runtime.open('folia-mod://lxmusic/_media/stream/x?once=no')).status, 410)
  if (process.argv.includes('--browser')) {
    await runtime.dispose()
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    origin = 'http://127.0.0.1:' + server.address().port
    // Folia's development-only fake server, scoped to this process and one ephemeral port.
    process.defaultApp = true
    process.env.FOLIA_LXMUSIC_DEV_ALLOW = new URL(origin).host
    runtime = createLxRuntime({ storage, fetchCatalog })
    const code = `/**
 * @name Synthetic LX
 * @version 1
 */
if (typeof process !== 'undefined' || typeof require !== 'undefined' || window.electron || document.cookie) throw Error('isolation')
if (globalThis['__QINGLIU_' + 'CONFIG__']) throw Error('unrelated script inherited timeouts')
const ask = url => new Promise((resolve, reject) => lx.request(url, (err, res) => err ? reject(err) : resolve(res.body)))
lx.on(lx.EVENT_NAMES.request, async ({action, info}) => {
  if (action === 'lyric') return {lyric: '[00:00.00]LX', tlyric: '[00:00.00]Lyrics'}
  if (info.musicInfo.songmid === '43') return 'http://127.0.0.1/blocked'
  if (info.musicInfo.songmid === '44' || info.musicInfo.songmid === '45') {
    return new Promise((resolve, reject) => {
      const cancel = lx.request('${origin}/slow', { timeout: 1000 }, (err, res) => err ? reject(err) : resolve(res.body))
      if (info.musicInfo.songmid === '45') cancel()
    })
  }
  if (info.type !== '320k') throw Error('quality lost')
  if (await fetch('${origin}/lookup').then(() => true, () => false)) throw Error('direct request')
  if (await ask('http://127.0.0.1/blocked').then(() => true, () => false)) throw Error('unguarded')
  return (await ask('${origin}/lookup')).url
})
lx.send('inited', {sources:{kw:{actions:['musicUrl','lyric'],qualitys:['128k','320k']},wy:{actions:['musicUrl']}}})`
    const state = await runtime.importScript('sample.json', JSON.stringify({ script: code }))
    assert.equal(state.scripts[0].name, 'Synthetic LX')
    assert.deepEqual(state.platforms, ['kw', 'wy'])
    assert.equal(JSON.stringify(state).includes('request'), false)
    assert.equal((await search()).items[0].id, 'kw:42')
    assert.match(calls[0], /search\.kuwo\.cn/)
    assert.equal((await runtime.command('setPlatform', 'wy')).platform, 'wy')
    await runtime.dispose()
    runtime = createLxRuntime({ storage, fetchCatalog })
    assert.equal((await runtime.read()).platform, 'wy')
    const answer = await audio('kw:42')
    assert.equal(answer.quality, 'high')
    assert.ok(!answer.url.includes(origin))
    const response = await runtime.open(answer.url, { headers: { Range: 'bytes=1-3' } })
    assert.equal(response.status, 206)
    assert.equal(response.headers.get('content-range'), 'bytes 1-3/5')
    assert.equal(await response.text(), '123')
    await assert.rejects(audio('kw:43'), { code: 'not-playable' })
    await assert.rejects(audio('kw:44'), { code: 'not-playable', message: 'LX Music audio: lx-timeout' })
    await assert.rejects(audio('kw:45'), { code: 'not-playable', message: 'LX Music audio: lx-script' })
    assert.match((await runtime.definition.capabilities['lyrics@1'].getLyrics({ id: 'kw:42' })).main.text, /LX/)
    const timed = code.replace("if (globalThis['__QINGLIU_' + 'CONFIG__'])", `
      const config = globalThis.__QINGLIU_CONFIG__
      if (config?.requestTimeoutMs !== 8000 || config.totalTimeoutMs !== 12000 || Object.keys(config).length !== 2)`)
    const second = await runtime.importScript('second.txt', timed)
    assert.notEqual(second.activeId, state.activeId)
    assert.equal((await audio('kw:42')).quality, 'high')
    assert.equal((await runtime.command('selectScript', state.activeId)).activeId, state.activeId)
    assert.equal((await audio('kw:42')).quality, 'high')
    assert.equal((await runtime.command('removeScript', state.activeId)).activeId, second.activeId)
    assert.equal((await runtime.command('removeScript', second.activeId)).activeId, null)
    await assert.rejects(search(), { code: 'unavailable' })
  }
} finally {
  await runtime.dispose()
  if (previous === undefined) delete process.defaultApp
  else process.defaultApp = previous
  if (previousAllow === undefined) delete process.env.FOLIA_LXMUSIC_DEV_ALLOW
  else process.env.FOLIA_LXMUSIC_DEV_ALLOW = previousAllow
  server.close()
}
console.log('lxmusic-runtime.test.mjs ok')

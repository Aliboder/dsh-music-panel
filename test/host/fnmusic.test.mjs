import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, readFile, readdir } from 'node:fs/promises'
import { rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { once } from 'node:events'
import test from 'node:test'
import { apply } from '../../index.js'
import { omni } from '../../src/host/providers/sources/index.js'
import { fakeReq, fakeRes } from '../helpers.mjs'

test('飞牛音乐经 Host 登录、分页、搜索、歌词、拖动与封面，退出及清空使旧流失效', async () => {
  const home = await mkdtemp(join(tmpdir(), 'dsh-fnmusic-'))
  process.once('exit', () => rmSync(home, { recursive: true, force: true }))
  const row = { guid: 'track-1', title: 'Mock', album: { name: 'Album', coverId: 'img' }, duration: 120000 }
  const server = createServer(async (req, res) => {
    const u = new URL(req.url, 'http://127.0.0.1')
    const send = data => { res.setHeader('content-type', 'application/json'); res.end(JSON.stringify({ code: 0, data })) }
    if (u.pathname.endsWith('/password-login')) {
      let body = ''
      for await (const part of req) body += part
      assert.doesNotMatch(body, /test-pass/)
      return send({ userToken: 'secret-token', user: { name: 'Test', guid: 'u1' } })
    }
    assert.match(req.headers.cookie, /music-token=secret-token/)
    if (u.pathname.endsWith('/track/stream')) {
      assert.equal(req.headers.range, 'bytes=1-3')
      assert.equal(u.searchParams.get('guid'), row.guid)
      res.writeHead(206, { 'content-type': 'audio/flac', 'content-range': 'bytes 1-3/4', 'content-length': '3' })
      return res.end('xyz')
    }
    if (u.pathname.endsWith('/static/cover')) {
      assert.equal(u.searchParams.get('coverId'), 'img')
      res.writeHead(200, { 'content-type': 'image/jpeg' })
      return res.end('img')
    }
    if (u.pathname.endsWith('/lyric/list')) return send({ list: [{ lyric: '[00:00.00]Mock' }] })
    if (u.pathname.endsWith('/track/list')) assert.equal(u.searchParams.get('page'), '2')
    if (/\/(search\/track|track\/list)$/.test(u.pathname)) return send({ total: 2, list: [row] })
    return send({ total: 0, list: [] })
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const cleanup = []
  let handler
  apply({ effect(fn) { cleanup.push(fn()) }, webServer: { register(r) { handler = r.handler } }, get() {} }, { dshHome: home })
  async function call(path, body, headers = {}) {
    const res = fakeRes()
    const write = res.write.bind(res)
    res.write = chunk => write(Buffer.from(chunk))
    await handler(fakeReq('/music/' + path, body ? 'POST' : 'GET', headers, body ? JSON.stringify(body) : ''), res)
    assert.ok([200, 206].includes(res.status), path + ': ' + res.body)
    assert.doesNotMatch(res.body, /secret-token|test-pass/)
    return res
  }
  const login = () => call('online/fnmusic/login', { server: 'http://127.0.0.1:' + server.address().port, username: 'usr', password: 'test-pass' })
  try {
    await login()
    const providers = (await call('online/providers')).json().providers
    assert.equal(providers.fnmusic.loggedIn, true)
    assert.ok(providers.fnmusic.capabilities.loginPassword)
    assert.match(providers.fnmusic.libraryScope, /^[a-f0-9]{64}$/)
    assert.equal(providers.navidrome.loggedIn, false)
    const result = (await call('online/search?provider=fnmusic&q=mock')).json().results[0]
    assert.equal(result.id, row.guid)
    const library = (await call('online/songs?provider=fnmusic&size=1&offset=1')).json()
    assert.equal(library.songs[0].title, 'Mock')
    assert.equal(library.total, 2)
    assert.match(JSON.stringify(await omni.lyric('fnmusic', row.guid, {})), /Mock/)
    assert.equal((await call('online/cover?url=' + encodeURIComponent(result.coverUrl))).body, 'img')
    const res = await call('online/stream?provider=fnmusic&id=track-1', null, { range: 'bytes=1-3' })
    assert.equal(res.status, 206)
    assert.equal(res.body, 'xyz')
    const files = async () => (await readdir(home, { recursive: true })).filter(f => /fnmusic-(seal|legacy)/.test(f))
    assert.ok((await files()).length >= 2)
    for (const f of await files()) assert.doesNotMatch(await readFile(join(home, f), 'utf8'), /secret-token|test-pass/)
    const stream = await omni.stream('fnmusic', row.guid, {})
    await call('online/logout', { provider: 'fnmusic' })
    assert.equal((await stream.open(stream.url)).status, 410)
    assert.equal(await omni.profile('fnmusic'), null)
    await login()
    await call('data/clear', { confirm: 'clear-all' })
    assert.equal(await omni.profile('fnmusic'), null)
    assert.deepEqual(await files(), [])
  } finally {
    await Promise.all(cleanup.reverse().map(stop => stop?.()))
    server.closeAllConnections()
    server.close()
  }
})

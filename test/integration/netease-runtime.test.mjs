// 可传入独立安装的插件目录。只用开发包核对文件清单，实际模块全部从待测插件解析。
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { get as httpGet } from 'node:http'
import { existsSync, mkdtempSync, readdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const name = '@neteasecloudmusicapienhanced/api'
const original = dirname(createRequire(import.meta.url).resolve(name + '/package.json'))
const root = process.argv[2] ? realpathSync(process.argv[2]) : fileURLToPath(new URL('../../', import.meta.url))
const vendor = join(root, 'src/host/vendor/netease-folia')
const api = join(vendor, 'api')
const manifest = join(api, 'package.json')
const req = createRequire(manifest)
assert.equal(req.resolve(name + '/package.json'), manifest)
assert.equal(req.resolve(name), join(api, 'main.js'))
assert.equal(req(join(root, 'package.json')).dependencies[name], undefined)
for (const dir of ['module', 'util', 'plugins']) {
  assert.deepEqual(readdirSync(join(api, dir)).sort(), readdirSync(join(original, dir)).sort())
}
for (const file of ['LICENSE', 'data/china_ip_ranges.txt', 'util/config.json']) {
  assert.ok(existsSync(join(api, file)), file)
}
assert.ok(!existsSync(join(api, 'public')))

// 按工作线程的顺序加载，使用独立临时目录和模拟请求，避免读写用户的匿名登录文件或访问平台。
const temp = mkdtempSync(join(tmpdir(), 'dsh-netease-runtime-'))
const env = { TEMP: process.env.TEMP, TMP: process.env.TMP, TMPDIR: process.env.TMPDIR }
try {
  process.env.TEMP = process.env.TMP = process.env.TMPDIR = temp
  writeFileSync(join(temp, 'anonymous_token'), '')
  const startup = req(join(vendor, 'neteaseApiStartup.cjs'))
  const request = req.resolve(name + '/util/request')
  startup.deferJsdom(request)
  assert.equal(typeof req(request), 'function')
  req.cache[request].exports = async uri => ({ body: { code: 200, uri } })
  const qr = name + '/module/login_qr_check'
  const initial = req(qr)
  startup.installLoginQrCheck(req)
  assert.notEqual(req(qr), initial)
  const main = req(name + '/main')
  const server = req(name + '/server')
  const modules = await server.getModulesDefinitions(join(api, 'module'))
  assert.equal(modules.length, readdirSync(join(original, 'module')).filter(file => file.endsWith('.js')).length)
  assert.equal(modules.find(item => item.identifier === 'login_qr_check').module, req(qr))
  for (const { identifier } of modules) assert.equal(typeof main[identifier], 'function', identifier)
  assert.equal((await main.inner_version()).body.data.version, req(manifest).version)
  assert.equal((await main.dj_recommend()).body.uri, '/api/djradio/recommend/v1')
  assert.equal(typeof req(name + '/util/xeapiKey').getXeapiPublicKey, 'function')
  assert.equal(typeof req('jsdom').JSDOM.fragment, 'function')
  for (const pkg of ['netease-music-metadata', 'netease-express', 'netease-dotenv', 'fzstd', 'xml2js']) req.resolve(pkg)
  // 真实的本机 API 中间件 + 模拟平台。重复地址既不能复用写入结果，也不能复用旧歌单。
  let liked = true
  let writes = 0
  const answer = data => ({ status: 200, body: { code: 200, ...data }, cookie: [] })
  const app = await server.serveNcmApi({
    port: '0', host: '127.0.0.1', checkVersion: false,
    moduleDefs: [
      { route: '/album/sublist', module() { return answer({ data: liked ? [123] : [] }) } },
      { route: '/album/detail/dynamic', module() { return answer({ isSub: liked }) } },
      { route: '/like', module(query) { writes++; liked = query.like === 'true'; return answer({}) } },
      { route: '/playlist/track/all', module() { return answer({ songs: liked ? [123] : [] }) } },
    ],
  })
  try {
    if (!app.server.listening) await once(app.server, 'listening')
    // 操作系统分配的回环端口偶尔落在 fetch 保留的端口上。测试只向刚启动的本机模拟服务发请求。
    const get = async route => {
      const request = httpGet({ hostname: '127.0.0.1', port: app.server.address().port, path: route,
        signal: AbortSignal.timeout(3000), agent: false })
      const [response] = await once(request, 'response')
      assert.equal(response.statusCode, 200)
      let body = ''
      response.setEncoding('utf8')
      for await (const chunk of response) body += chunk
      return JSON.parse(body)
    }
    const list = () => get('/playlist/track/all?id=999&limit=100&offset=0')
    assert.deepEqual((await list()).songs, [123])
    for (const on of [false, true, false]) {
      await get('/like?id=123&like=' + on)
      assert.deepEqual((await list()).songs, on ? [123] : [])
      assert.equal((await get('/album/detail/dynamic?id=123')).isSub, on)
      assert.deepEqual((await get('/album/sublist?limit=50&offset=0')).data, on ? [123] : [])
    }
    assert.equal(writes, 3)
  } finally {
    app.server.closeAllConnections()
    app.server.close()
  }
  console.log('netease-runtime.test ok (' + modules.length + ' modules)')
} finally {
  for (const [key, value] of Object.entries(env)) {
    if (value === undefined) delete process.env[key]
    else process.env[key] = value
  }
  rmSync(temp, { recursive: true, force: true })
}

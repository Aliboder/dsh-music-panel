import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { createRequire, isBuiltin } from 'node:module'
import { dirname, join } from 'node:path'

const require = createRequire(import.meta.url)
const api = '@neteasecloudmusicapienhanced/api'

// Folia 用 deps.asar 保留目录和 require.cache。DSH 的 Node 直接读磁盘，必须让
// worker 的包名引用、main/server 的目录扫描和播客的直接加载找到同一批文件。
export function neteaseRuntime(target) {
  const source = dirname(require.resolve(api + '/package.json'))
  const { name, version, license, main } = require(api + '/package.json')
  const host = require('../package.json')
  const folia = require('../folia/sources/netease/package.json')
  if (version !== folia.dependencies[api] || version !== host.devDependencies[api] || version !== '4.41.1') {
    throw new Error('网易云 API 版本变动，请复核运行文件、数据和依赖后再构建')
  }

  // 保留完整的动态路由、工具和插件目录，外加 util/index.js 读取的 IP 数据。
  const files = ['LICENSE', main, 'server.js', 'data/china_ip_ranges.txt']
  for (const dir of ['module', 'util', 'plugins']) {
    for (const file of readdirSync(join(source, dir))) files.push(join(dir, file))
  }
  const output = files.map(file => {
    let text = readFileSync(join(source, file), 'utf8').replace(/\r\n/g, '\n').replace(/[ \t]+$/gm, '')
    if (file.endsWith('.js')) {
      // 这三个包与宿主其他功能需要的主版本不同，使用 npm 别名保留原来的两套版本。
      text = text.replace(/require\('(dotenv|express|music-metadata)'\)/g, "require('netease-$1')")
      for (const [, id] of text.matchAll(/require\(['"]([^'"]+)['"]\)/g)) {
        if (!id.startsWith('.') && !isBuiltin(id) && !Object.hasOwn(host.dependencies, id)) {
          throw new Error('网易云缺少生产依赖 ' + id + ' (' + file + ')')
        }
      }
    }
    return { to: join(target, file), text: Buffer.from(text) }
  })
  // Node 的包自引用要求 name 和 exports。即使开发环境装有完整的 API，也从这里解析。
  const manifest = {
    name, version, license, main, private: true, type: 'commonjs',
    exports: { '.': './' + main, './package.json': './package.json', './*.js': './*.js', './*': './*.js' },
  }
  output.push({ to: join(target, 'package.json'), text: Buffer.from(JSON.stringify(manifest, null, 2) + '\n') })
  if (existsSync(target)) {
    const expected = new Set(output.map(file => file.to))
    for (const file of readdirSync(target, { recursive: true })) {
      const path = join(target, file)
      if (!expected.has(path) && !statSync(path).isDirectory()) throw new Error('网易云运行目录存在额外文件 ' + path)
    }
  }
  return output
}

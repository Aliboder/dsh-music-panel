/**
 * mpv 运行时安装的看门狗：不能让界面永远停在“正在安装”。
 *
 * Folia 的安装器只给“后面还有源”的下载挂停滞/低速判定，最后一个源（我们唯一的三方镜像）
 * 卡住时没有任何超时。适配层补的两层保护必须可验证：
 *   1. 每个源的响应体都有停滞与低速判定；
 *   2. 整次安装有总时限，超时后给出 INSTALL_FAILED 而不是一直 installing。
 */

import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdtempSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createHifiInstaller } from '../../src/host/services/hifi/installer.js'

const require = createRequire(import.meta.url)
const { createMpvRuntimeInstaller: createVendorInstaller } = require('../../src/host/vendor/folia-hifi/mpvRuntimeInstaller.cjs')

const key = process.platform + '-' + process.arch
const build = {
  url: 'https://github.test/mpv.zip',
  bytes: 10_000_000,
  sha256: 'a'.repeat(64),
  archive: process.platform === 'darwin' ? 'zip+tar.gz' : 'zip',
  executable: process.platform === 'win32' ? 'mpv.exe' : 'mpv',
}
const manifest = {
  schema: 1,
  mirrors: ['https://mirror.test/{url}'],
  recommended: '9.9.9',
  versions: [{ version: '9.9.9', builds: { [key]: build } }],
}

const stalledBody = () => new ReadableStream({
  start(controller) {
    controller.enqueue(new Uint8Array(1024))
  },
})

const failingDirect = async () => new Response('blocked', { status: 403 })
const stalledMirror = async (url) => (String(url).includes('mirror.test') ? new Response(stalledBody(), { status: 200 }) : failingDirect())

const eventually = async (promise, limitMs) => {
  const timeout = new Promise((resolve) => setTimeout(() => resolve(null), limitMs))
  return await Promise.race([promise, timeout])
}

async function main() {
  const dir = mkdtempSync(join(tmpdir(), 'hifi-watchdog-'))
  const events = []
  const installer = createHifiInstaller({
    dataDir: dir,
    manifest,
    fetchFn: stalledMirror,
    stallTimeoutMs: 120,
    slowAfterMs: 60_000,
    minBytesPerSecond: 1,
    totalTimeoutMs: 10_000,
    onProgress: (event) => events.push(event),
  })
  const started = Date.now()
  const result = await eventually(installer.install(), 5_000)
  const elapsed = Date.now() - started
  assert.notEqual(result, null, '镜像卡死时安装必须自己结束，而不是一直 installing')
  assert.equal(result.ok, false)
  assert.equal(result.errorCode, 'INSTALL_FAILED')
  assert.equal(installer.isInstalling(), false, '安装结束后不能还报 installing')
  assert.equal(elapsed < 4_000, true, '停滞判定应在看门狗时限附近结束，实际 ' + elapsed + 'ms')
  assert.equal(events.some((event) => event.phase === 'downloading'), true, '下载阶段应上报进度事件')
  assert.equal(events.some((event) => event.phase === 'error' && event.errorCode === 'INSTALL_FAILED'), true, '失败应上报错误阶段')
  assert.equal(installer.progress().phase, 'error')
  rmSync(dir, { recursive: true, force: true })

  // 慢到没有意义的镜像（小块、长时间）也要按低速判定失败。
  const slowDir = mkdtempSync(join(tmpdir(), 'hifi-slow-'))
  const slowInstaller = createHifiInstaller({
    dataDir: slowDir,
    manifest,
    fetchFn: async (url) => {
      if (!String(url).includes('mirror.test')) return failingDirect()
      let closed = false
      return new Response(new ReadableStream({
        async pull(controller) {
          if (closed) return
          await new Promise((resolve) => setTimeout(resolve, 40))
          try {
            controller.enqueue(new Uint8Array(512))
          } catch {
            closed = true
          }
        },
      }), { status: 200 })
    },
    stallTimeoutMs: 10_000,
    slowAfterMs: 120,
    minBytesPerSecond: 100 * 1024,
    totalTimeoutMs: 10_000,
  })
  const slowResult = await eventually(slowInstaller.install(), 5_000)
  assert.notEqual(slowResult, null, '低速镜像必须被判失败')
  assert.equal(slowResult.ok, false)
  assert.equal(slowResult.errorCode, 'INSTALL_FAILED')
  rmSync(slowDir, { recursive: true, force: true })

  // 整次安装的总时限（覆盖解压/探测这些没有流可看的阶段）。
  const deadlineDir = mkdtempSync(join(tmpdir(), 'hifi-deadline-'))
  const deadlineInstaller = createHifiInstaller({
    dataDir: deadlineDir,
    manifest,
    fetchFn: async (url) => (String(url).includes('mirror.test') ? new Response(stalledBody(), { status: 200 }) : failingDirect()),
    stallTimeoutMs: 10_000,
    slowAfterMs: 10_000,
    minBytesPerSecond: 1,
    totalTimeoutMs: 150,
  })
  const deadlineStarted = Date.now()
  const deadlineResult = await eventually(deadlineInstaller.install(), 5_000)
  assert.notEqual(deadlineResult, null, '总时限必须让安装结束')
  assert.equal(deadlineResult.ok, false)
  assert.equal(deadlineResult.errorCode, 'INSTALL_FAILED')
  assert.equal(Date.now() - deadlineStarted < 3_000, true)
  assert.equal(deadlineInstaller.progress().phase, 'error')
  rmSync(deadlineDir, { recursive: true, force: true })

  // Windows 解压（fflate worker）不回调时也要结束：这一步没有流可看，只能靠解压超时。
  const payload = Buffer.alloc(4096, 7)
  const sha256 = createHash('sha256').update(payload).digest('hex')
  const unzipDir = mkdtempSync(join(tmpdir(), 'hifi-unzip-'))
  const unzipInstaller = createVendorInstaller({
    platform: 'win32',
    arch: 'x64',
    getUserDataPath: () => unzipDir,
    manifest: {
      schema: 1,
      mirrors: [],
      recommended: '9.9.9',
      versions: [{
        version: '9.9.9',
        builds: {
          'win32-x64': { url: 'https://x.test/mpv.zip', bytes: payload.length, sha256, archive: 'zip', executable: 'mpv.exe' },
        },
      }],
    },
    fetchFn: async () => new Response(payload, { status: 200 }),
    unzipFn: () => {}, // 永远不回调 finish
    unzipTimeoutMs: 150,
    execFileFn: () => {},
  })
  const unzipStarted = Date.now()
  const unzipResult = await eventually(unzipInstaller.install(), 5_000)
  assert.notEqual(unzipResult, null, '解压卡住时必须超时结束')
  assert.equal(unzipResult.ok, false)
  assert.equal(unzipResult.errorCode, 'INSTALL_FAILED')
  assert.equal(Date.now() - unzipStarted < 3_000, true)
  rmSync(unzipDir, { recursive: true, force: true })

  console.log('hifi-installer-watchdog.test ok')
}

await main()

/**
 * 手动安装 mpv 的提示词：内容必须跟清单和本机状态一致。
 *
 * 设置页把这段文字复制给用户的 DSH 会话，由那边的 agent 去装 mpv。提示词一旦过期
 * （版本/地址/SHA256/运行时目录写错），agent 就会照着错信息操作。
 */

import assert from 'node:assert/strict'
import { createMpvInstallHelp } from '../../src/host/services/hifi/install-help.js'

const dataDir = 'C:/Users/demo/.dsh/music'
const manifest = {
  schema: 1,
  mirrors: ['https://gh-proxy.test/{url}'],
  recommended: '9.9.9',
  versions: [{
    version: '9.9.9',
    builds: {
      'win32-x64': {
        url: 'https://example.test/mpv.zip',
        bytes: 1048576,
        sha256: 'b'.repeat(64),
        archive: 'zip',
        executable: 'mpv.exe',
      },
    },
  }],
}

const winHelp = createMpvInstallHelp({
  dataDir,
  platform: 'win32',
  arch: 'x64',
  manifest,
  status: { available: false, errorCode: 'MPV_NOT_FOUND' },
})

assert.equal(winHelp.version, '9.9.9')
assert.equal(winHelp.minVersion, '0.39.0')
assert.equal(winHelp.envKey, 'FOLIA_MPV_PATH')
assert.equal(winHelp.downloadUrl, 'https://example.test/mpv.zip')
assert.equal(winHelp.runtimeDir, 'C:\\Users\\demo\\.dsh\\music\\hifi-runtime\\mpv\\9.9.9')
assert.equal(winHelp.executablePath.endsWith('mpv.exe'), true)

const prompt = winHelp.prompt
for (const needle of [
  'win32-x64',
  'mpv.exe',
  'https://example.test/mpv.zip',
  'b'.repeat(64),
  '1,048,576 字节（1.0 MB）',
  'hifi-runtime',
  'FOLIA_MPV_PATH',
  '0.39.0',
  'MPV_NOT_FOUND',
  'gh-proxy.test',
]) {
  assert.equal(prompt.includes(needle), true, '提示词缺少：' + needle)
}

// 已装好的机器：状态行要说明检测到了什么，而不是复制一份错误码。
const installed = createMpvInstallHelp({
  dataDir,
  platform: 'win32',
  arch: 'x64',
  manifest,
  status: { available: true, version: '9.9.9', source: 'downloaded', path: 'C:/mpv/mpv.exe' },
})
assert.equal(installed.prompt.includes('已检测到 mpv 9.9.9'), true)

// 清单里没有这个平台：仍要给出目录与 PATH 兜底，不能拼出空下载段。
const linuxHelp = createMpvInstallHelp({
  dataDir,
  platform: 'linux',
  arch: 'x64',
  manifest,
  status: null,
})
assert.equal(linuxHelp.downloadUrl, null)
assert.equal(linuxHelp.prompt.includes('没有 linux-x64 的预编译包'), true)
assert.equal(linuxHelp.prompt.includes('FOLIA_MPV_PATH'), true)
assert.equal(linuxHelp.prompt.includes('hifi-runtime'), true)

assert.throws(() => createMpvInstallHelp({ dataDir: '' }), /data directory/)

console.log('hifi-install-help.test ok')

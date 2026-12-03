#!/usr/bin/env node
/**
 * 发布后校验：npm 的发布是异步的，`npm publish` 成功不代表 registry 立刻能读到。
 * 这个脚本用缓存穿透轮询，确认「version 存在 + dist-tags.latest 指向新版本 + tarball 可下载」，
 * 超时才失败。CI 与本地都用同一个入口，避免每次发版靠手写轮询。
 *
 * 用法：
 *   node scripts/verify-release.mjs [--version 0.50.3] [--timeout 600] [--interval 15]
 *        [--registry https://registry.npmjs.org] [--package dsh-music-panel]
 *
 * 本地走加速器时：
 *   $env:NODE_USE_ENV_PROXY='1'; $env:HTTPS_PROXY='http://127.0.0.1:7899'
 *   node scripts/verify-release.mjs
 */
import { readFileSync } from 'node:fs'

const DEFAULT_REGISTRY = 'https://registry.npmjs.org'
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

function argumentOf(argv, flag) {
  const index = argv.indexOf(flag)
  return index >= 0 ? argv[index + 1] : undefined
}

const argv = process.argv.slice(2)
const version = argumentOf(argv, '--version') || pkg.version
const packageName = argumentOf(argv, '--package') || pkg.name
const registry = (argumentOf(argv, '--registry') || DEFAULT_REGISTRY).replace(/\/+$/, '')
const timeoutSec = Math.max(30, Number(argumentOf(argv, '--timeout')) || 600)
const intervalSec = Math.max(5, Number(argumentOf(argv, '--interval')) || 15)
const startedAt = Date.now()
const deadline = startedAt + timeoutSec * 1000
const expectedLicense = pkg.license || 'AGPL-3.0-only'

function displayVersion(data) {
  const latest = data && data['dist-tags'] ? data['dist-tags'].latest : undefined
  const installed = data && data.versions && data.versions[version] ? data.versions[version] : undefined
  return { latest, installed }
}

async function fetchMetadata() {
  const url = registry + '/' + encodeURIComponent(packageName) + '?x=' + Date.now()
  const response = await fetch(url, { headers: { accept: 'application/json' } })
  if (!response.ok) throw new Error('registry HTTP ' + response.status)
  return await response.json()
}

function reportWait(data) {
  const seen = displayVersion(data)
  const elapsed = Math.round((Date.now() - startedAt) / 1000)
  if (seen.installed === undefined) {
    console.log('[verify] ' + elapsed + 's: ' + packageName + '@' + version + ' 尚未出现在 registry，继续等待（latest=' + (seen.latest || '?') + '）')
    return false
  }
  if (seen.latest !== version) {
    console.log('[verify] ' + elapsed + 's: 版本已上传，等待 dist-tags.latest 更新（latest=' + (seen.latest || '?') + '）')
    return false
  }
  return true
}

async function verifyTarball(meta) {
  const tarball = meta && meta.dist ? meta.dist.tarball : ''
  if (!tarball) throw new Error('registry 返回的版本缺少 tarball 地址')
  const url = tarball + (tarball.includes('?') ? '&' : '?') + 'x=' + Date.now()
  const response = await fetch(url, { method: 'HEAD' })
  if (response.status !== 200 && response.status !== 206) throw new Error('tarball HTTP ' + response.status)
  return tarball
}

async function main() {
  console.log('[verify] 目标：' + packageName + '@' + version + ' @ ' + registry)
  let attempted = 0
  while (Date.now() < deadline) {
    attempted += 1
    let data = null
    try {
      data = await fetchMetadata()
    } catch (error) {
      console.log('[verify] registry 暂时读不到（' + (error && error.message) + '），稍后重试')
    }
    if (data !== null && reportWait(data)) {
      const meta = data.versions[version]
      if (meta.license !== expectedLicense) {
        console.error('[verify] license 不符：registry=' + meta.license + '，期望=' + expectedLicense)
        process.exit(1)
      }
      const tarball = await verifyTarball(meta)
      const elapsed = Math.round((Date.now() - startedAt) / 1000)
      console.log('[verify] OK：' + packageName + '@' + version + ' 已可安装（' + elapsed + 's，' + attempted + ' 次查询）')
      console.log('[verify] tarball: ' + tarball)
      console.log('[verify] 安装验证：pnpm add ' + packageName + '@' + version)
      return
    }
    await new Promise((resolve) => setTimeout(resolve, intervalSec * 1000))
  }
  console.error('[verify] 超时（' + timeoutSec + 's）：' + packageName + '@' + version + ' 仍未可读。')
  console.error('[verify] 不要重复 npm publish；先查 https://www.npmjs.com/package/' + packageName + ' 与 GitHub Actions 的 publish 日志。')
  process.exit(1)
}

main().catch((error) => {
  console.error('[verify] 失败：' + (error && error.message ? error.message : error))
  process.exit(1)
})
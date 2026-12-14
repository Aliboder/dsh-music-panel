/**
 * 跨层契约：宿主把流的真实体积写在 x-music-total-bytes 上，播放器再从同一个名字读它。
 *
 * 桌面壳转给渲染进程的响应没有 content-length（`app.asar` 的 WITHHELD_RESPONSE_HEADERS
 * 会删掉它），所以这条自定义头是「大文件能不能整块缓冲」的唯一依据。两边名字或大小写
 * 对不上时各自单测仍然全绿，线上却会退回整块 blob——这里把两层串起来验一次。
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { onlineTotalBytes } from '../../src/host/http/routes/online/stream.js'
import { loadFragment } from '../client/helpers/fragment.mjs'

const HEADER = 'x-music-total-bytes'
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
const sandbox = loadFragment('src/client/services/player/rules/online-fallback.js', {})

test('上游的 content-length 变成播放器用来判体积的那条头', () => {
  const upstream = new Headers({ 'content-type': 'audio/flac', 'content-length': '23922235' })
  const total = onlineTotalBytes(upstream)
  assert.equal(total, 23922235)

  // streaming.js 写在自己响应上的那一条，按浏览器收到时的样子。
  const answer = new Headers()
  answer.set(HEADER, String(total))
  assert.equal(sandbox.mpStreamTotalBytes(answer), 23922235)
  assert.equal(sandbox.mpMseStreamTooLarge(answer), true, '23.9MB 已经超过 SourceBuffer 的上限')
  assert.equal(sandbox.mpMseFallbackRoute(answer), 'direct')
})

test('分段响应声明的是整首的体积，不是那一片', () => {
  const upstream = new Headers({ 'content-length': '10', 'content-range': 'bytes 100-109/23922235' })
  const total = onlineTotalBytes(upstream)
  assert.equal(total, 23922235)
  const answer = new Headers({ [HEADER]: String(total) })
  assert.equal(sandbox.mpMseFallbackRoute(answer), 'direct')
})

test('小文件照旧留在整块缓冲的路线', () => {
  const upstream = new Headers({ 'content-length': '2960000' })
  const answer = new Headers({ [HEADER]: String(onlineTotalBytes(upstream)) })
  assert.equal(sandbox.mpMseStreamTooLarge(answer), false)
  assert.equal(sandbox.mpMseFallbackRoute(answer), 'blob')
})

test('两层写的是同一个头名', () => {
  for (const file of [
    'src/host/http/routes/online/streaming.js',
    'src/host/http/routes/online.js',
    'src/client/services/player/rules/online-fallback.js',
  ]) {
    assert.ok(readFileSync(join(ROOT, file), 'utf8').includes(HEADER), file + ' 必须用 ' + HEADER)
  }
})

/**
 * 汽水 H5 SEO 播放回退：解析、明文过滤、试听标记。
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { parseQishuiSeoPlayback } from '../../src/host/providers/sources/qishui-folia/seo-playback.js'

function seoBody(videoList, options = {}) {
  return {
    track_player: {
      video_model: JSON.stringify({ video_list: videoList }),
      expire_at: options.expireAt ?? 1900000000,
    },
    seo_track: { track: Object.assign({ duration: 240000, audition_info: {} }, options.track || {}) },
  }
}

const medium = { main_url: 'https://v3-luna.douyinvod.com/a.m4a', video_meta: { quality: 'medium', bitrate: 65000 } }
const higher = { main_url: 'https://v3-luna.douyinvod.com/b.m4a', video_meta: { quality: 'higher', bitrate: 130000 } }
const highest = { main_url: 'https://v3-luna.douyinvod.com/c.m4a', video_meta: { quality: 'highest', bitrate: 260000 } }

test('free track picks the best plaintext candidate for the requested tier', () => {
  const high = parseQishuiSeoPlayback(seoBody([medium, higher, highest]), 'high', 1000)
  assert.equal(high.url, highest.main_url)
  assert.equal(high.quality, 'high')
  const standard = parseQishuiSeoPlayback(seoBody([medium, higher, highest]), 'standard', 1000)
  assert.equal(standard.url, medium.main_url)
  assert.equal(standard.quality, 'standard')
  assert.equal(standard.preview, undefined)
})

test('encrypted candidates and untrusted hosts are never returned', () => {
  const encrypted = Object.assign({}, highest, { PlayAuth: 'x' })
  const badHost = { main_url: 'https://evil.example.com/a.m4a', video_meta: { quality: 'highest', bitrate: 999 } }
  const result = parseQishuiSeoPlayback(seoBody([encrypted, badHost, medium]), 'high', 1000)
  assert.equal(result.url, medium.main_url, 'only the plaintext trusted candidate survives')
  const nothing = parseQishuiSeoPlayback(seoBody([encrypted, badHost]), 'high', 1000)
  assert.equal(nothing, null)
})

test('VIP audition is marked as a preview clip', () => {
  const result = parseQishuiSeoPlayback(seoBody([highest], { track: { audition_info: { duration_ms: 30047, start_ms: 0 } } }), 'high', 1000)
  assert.equal(result.preview, true)
  assert.equal(result.clipStartMs, undefined)
})

test('expired player info drops the expiry instead of returning a past date', () => {
  const result = parseQishuiSeoPlayback(seoBody([medium], { expireAt: 1 }), 'high', 1000)
  assert.equal(result.expiresAt, undefined)
})

test('missing or invalid player model yields null', () => {
  assert.equal(parseQishuiSeoPlayback({ track_player: {} }, 'high'), null)
  assert.equal(parseQishuiSeoPlayback({ track_player: { video_model: 'not json' } }, 'high'), null)
  assert.equal(parseQishuiSeoPlayback(null, 'high'), null)
})

console.log('qishui-seo-playback.test.mjs ok')
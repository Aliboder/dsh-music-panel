/** 歌词端点构造（MPLyricUrls）的单测：只拼字符串，不发请求。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragment } from './helpers/fragment.mjs'

const { MPLyricUrls } = loadFragment('src/client/services/lyrics/loader/urls.js', {
  API: 'music/',
  encodeURIComponent,
})

const online = { onlineProvider: 'qq', onlineId: 'abc/1', title: '晴天 周杰伦', artist: '周杰伦', album: '叶惠美', durationSec: 269 }

test('平台歌词：所有字段都编码，顺序固定', () => {
  const url = MPLyricUrls.onlineLyric(online, { lyricPreferredSource: 'amll' })
  assert.ok(url.startsWith('music/online/lyric?provider=qq&id=abc%2F1&title='), url)
  assert.ok(url.includes('&duration=269'))
  assert.ok(url.endsWith('&preferred=amll'))
  assert.equal(url.includes(' '), false, 'no raw spaces may survive encoding')
})

test('缺字段时用空串与 0，不出现 undefined', () => {
  const url = MPLyricUrls.onlineLyric({ onlineProvider: 'qq', onlineId: 'x' }, {})
  assert.equal(url.includes('undefined'), false)
  assert.ok(url.includes('&duration=0'))
  assert.ok(url.endsWith('&preferred='))
})

test('副歌区间只带 provider 与 id', () => {
  assert.equal(MPLyricUrls.onlineChorus(online), 'music/online/chorus?provider=qq&id=abc%2F1')
})

test('本地歌词：priority 只认 online，formatOrder 用逗号连接', () => {
  const track = { path: '/music/a b.flac' }
  const local = MPLyricUrls.local(track, { lyricLocalPriority: 'local', lyricFormatOrder: ['lrc', 'vtt'] })
  assert.ok(local.startsWith('music/lyrics?path=%2Fmusic%2Fa%20b.flac'))
  assert.ok(local.includes('&priority=local'))
  assert.ok(local.endsWith('&formatOrder=lrc%2Cvtt'))
  const wantsOnline = MPLyricUrls.local(track, { lyricLocalPriority: 'online' })
  assert.ok(wantsOnline.includes('&priority=online'))
  assert.ok(wantsOnline.endsWith('&formatOrder='))
})

test('自动匹配与最佳歌词各自带上自己的开关', () => {
  assert.equal(
    MPLyricUrls.autoMatch({ path: '/a.mp3' }, { lyricPreferredSource: 'qq' }),
    'music/lyrics/auto?path=%2Fa.mp3&preferred=qq',
  )
  const plain = MPLyricUrls.bestLyric(online, { lyricPreferredSource: '' }, {})
  assert.ok(plain.endsWith('&preferred=&persist=1'), plain)
  const strict = MPLyricUrls.bestLyric(online, {}, { only: 'amll', requireWordLevel: true })
  assert.ok(strict.includes('&only=amll&requireWordLevel=1&persist=1'), strict)
})
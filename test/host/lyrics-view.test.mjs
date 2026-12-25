/** 歌词视图层纯工具（host/app/lyrics-view.js）的单测。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import {
  LYRIC_EXPORT_EXT,
  lyricExportName,
  lyricFormatOrderOf,
  lyricPreferredOf,
  lyricPriorityOf,
} from '../../src/host/app/lyrics-view.js'

const params = (query) => new URLSearchParams(query)

test('本地曲目用文件名去扩展名，非法字符换成下划线', () => {
  assert.equal(lyricExportName('/music/周杰伦 - 晴天.flac'), '周杰伦 - 晴天')
  assert.equal(lyricExportName('/music/a:b*c?.mp3'), 'a_b_c_')
})

test('在线曲目用 provider 与 id，冒号换成短横线', () => {
  assert.equal(lyricExportName('online:qq:0039MnYb0qxYhV'), 'qq-0039MnYb0qxYhV')
  assert.equal(lyricExportName('online:netease:123:456'), 'netease-123-456')
})

test('空名有兜底，超长截到 120', () => {
  assert.equal(lyricExportName(''), 'lyrics')
  assert.equal(lyricExportName('   '), 'lyrics')
  assert.equal(lyricExportName('/music/' + 'a'.repeat(300) + '.mp3').length, 120)
})

test('导出后缀表覆盖全部支持的格式，未知格式由调用方退回 lrc', () => {
  assert.deepEqual(Object.keys(LYRIC_EXPORT_EXT).sort(), ['fia', 'krc', 'lrc', 'qrc', 'ttml', 'vtt', 'yrc'])
  assert.equal(LYRIC_EXPORT_EXT.mp3, undefined)
})

test('priority 只认 online', () => {
  assert.equal(lyricPriorityOf(params('priority=online')), 'online')
  assert.equal(lyricPriorityOf(params('priority=local')), 'local')
  assert.equal(lyricPriorityOf(params('')), 'local')
})

test('formatOrder 逗号分割并去掉空项；空值表示不限制', () => {
  assert.deepEqual(lyricFormatOrderOf(params('formatOrder=lrc,vtt')), ['lrc', 'vtt'])
  assert.deepEqual(lyricFormatOrderOf(params('formatOrder=lrc, vtt ,')), ['lrc', 'vtt'])
  assert.equal(lyricFormatOrderOf(params('')), undefined)
})

test('preferred 空值表示跟随设置', () => {
  assert.equal(lyricPreferredOf(params('preferred=amll')), 'amll')
  assert.equal(lyricPreferredOf(params('preferred=  ')), undefined)
})
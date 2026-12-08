/** 播放页歌词文本规则（now-playing/lyric-text.js）的单测：来源标签与导出 LRC。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragment } from './helpers/fragment.mjs'

const sandbox = loadFragment('src/client/components/ui/now-playing/lyric-text.js', {
  t: (key) => key,
  mpLineStart: (line) => (line && typeof line.start === 'number' ? line.start : 0),
})

test('来源标签逐项对应，未知来源不显示', () => {
  const label = sandbox.nowPlayingLyricSourceLabel
  assert.equal(label('embedded'), 'sheet.srcEmbedded')
  assert.equal(label('lrc'), 'sheet.srcLocal')
  assert.equal(label('local'), 'sheet.srcLocal', 'lrc 与 local 是同一个来源')
  assert.equal(label('online'), 'sheet.srcOnline')
  assert.equal(label('imported'), 'sheet.srcImported')
  assert.equal(label('pure'), 'sheet.srcPureMusic')
  assert.equal(label(''), '')
  assert.equal(label('nope'), '')
})

test('导出 LRC：每行带 [mm:ss.xx] 时间戳，译文另起一行', () => {
  const text = sandbox.nowPlayingLyricExportText([
    { start: 0, text: '第一行' },
    { start: 61.5, text: '第二行', translation: 'second line' },
    { start: 5.05, text: '第三行', translation: 'third' },
  ])
  assert.equal(
    text,
    ['[00:00.00]第一行', '[01:01.50]第二行', '[01:01.50]second line', '[00:05.05]第三行', '[00:05.05]third'].join('\n'),
  )
})

test('导出 LRC：优先 fullText，没有时间轴的行走 0 秒', () => {
  const text = sandbox.nowPlayingLyricExportText([{ fullText: '带注音', text: '原文' }])
  assert.equal(text, '[00:00.00]带注音')
  assert.equal(sandbox.nowPlayingLyricExportText([]), '')
  assert.equal(sandbox.nowPlayingLyricExportText(null), '', '非数组输入按空处理')
})
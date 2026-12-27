/**
 * QQ 移植源：bundle 加载与注册（不连网、不拉起内嵌后端）。
 */

import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createFoliaQq } from '../../src/host/vendor/qq-folia/source.bundle.mjs'
import { createFoliaSource } from '../../src/host/providers/sources/folia-bridge/bridge.js'
import {
  extractQqLyricDocument,
  fetchQqPlainLyrics,
  normalizeQqLyricsAnswer,
  qqPlainLyricRequest,
  wrapQqLyricsDefinition,
} from '../../src/host/providers/sources/qq-folia/lyrics.js'

const dir = mkdtempSync(join(tmpdir(), 'dsh-qq-folia-'))
try {
  const { definition, host } = createFoliaQq({ dir, language: 'zh-CN' })
  assert.equal(definition.id, 'qq')
  const families = Object.keys(definition.capabilities)
  for (const family of ['search@1', 'songs@1', 'playback.audio@1', 'lyrics@1', 'auth@1', 'library@1', 'catalog@1', 'recommendations@1', 'mutations@1', 'covers@1']) {
    assert.ok(families.includes(family), 'missing capability family ' + family)
  }
  // main 入口登记的四条 rpc：后端状态、musicu 中转、诊断快照、自检。
  assert.deepEqual(host.rpc.names().sort(), ['diagnostics', 'musicu', 'selfCheck', 'status'])
  assert.equal(typeof host.texts.text('name.short'), 'string')
  // paths.legacy 造出受信表认领的目录（QQ 的设备标识文件放在那里）。
  const folder = host.api.paths.legacy('qq-auth-state')
  assert.equal(folder.endsWith('qq-auth-state'), true)

  const list = await definition.capabilities['catalog@1'].getPlaylistDetail('9', {
    id: '9', type: 'playlist', name: 'test', description: 'A<br>B&amp;C&#10;D', playCount: 2,
  })
  assert.equal(list.description, 'A\nB&C\nD')
  const wrapped = wrapQqLyricsDefinition(definition)
  assert.notEqual(wrapped.capabilities['lyrics@1'].getLyrics, definition.capabilities['lyrics@1'].getLyrics, 'QQ lyrics are wrapped for XML/plain fallback')
  const source = createFoliaSource({ definition: wrapped, sourceId: 'qq', texts: host.texts, qualityLevels: ['standard', 'high', 'lossless', 'hires'] })
  assert.equal(source.capabilities.search, true)
  assert.equal(source.capabilities.playback, true)
  assert.equal(source.capabilities.explore, true, 'explore@1 powers the 探索 page')
  assert.equal(typeof source.exploreFeed, 'function')
  assert.equal(typeof source.exploreSectionItems, 'function')
  // QRC 的 XML 外壳必须先剥掉，否则 detectIsQrc 会把 XML 当 QRC，解析器得到 0 行。
  const qrcXml = '<?xml version="1.0" encoding="utf-8"?><qrcinfo><lyricinfo LyricContent="[ti:苏幕遮]\n[0,6740]苏(0,500)幕(500,500)遮(1000,500)" /></qrcinfo>'
  const extracted = extractQqLyricDocument(qrcXml)
  assert.equal(extracted, '[ti:苏幕遮]\n[0,6740]苏(0,500)幕(500,500)遮(1000,500)')
  const normalized = normalizeQqLyricsAnswer({ wordByWord: { format: 'qrc', text: qrcXml, translationText: qrcXml } })
  assert.equal(normalized.wordByWord.format, 'qrc')
  assert.equal(normalized.wordByWord.text, extracted)
  assert.equal(normalized.wordByWord.translationText, extracted)
  const wrappedStub = wrapQqLyricsDefinition({
    capabilities: {
      'lyrics@1': { getLyrics: async () => ({ wordByWord: { format: 'qrc', text: qrcXml } }) },
    },
  })
  const wrappedAnswer = await wrappedStub.capabilities['lyrics@1'].getLyrics({ id: 'mid', data: { songId: 1, songMid: 'mid' } })
  assert.equal(wrappedAnswer.wordByWord.text, extracted, 'the wrapper strips XML before the parser sees it')

  // crypt=2&qrc=0 回退：同一首 QQ 歌的匿名明文 LRC。
  const song = {
    id: '001kbqc16W61T3',
    title: '苏幕遮',
    artists: [{ name: '音阙诗听' }],
    durationMs: 240000,
    data: { songId: 104165640, songMid: '001kbqc16W61T3' },
  }
  const fallbackRequest = qqPlainLyricRequest(song)
  assert.equal(fallbackRequest.request.param.crypt, 2)
  assert.equal(fallbackRequest.request.param.qrc, 0)
  assert.equal(fallbackRequest.request.param.songID, 104165640)
  const seen = []
  const fallback = await fetchQqPlainLyrics(song, async (url, init) => {
    seen.push({ url, body: JSON.parse(init.body) })
    return { ok: true, json: async () => ({ request: { data: { lyric: '[00:01.00]苏幕遮', trans: '', roma: '' } } }) }
  })
  assert.equal(seen.length, 1)
  assert.equal(seen[0].url, 'https://u.y.qq.com/cgi-bin/musicu.fcg')
  assert.equal(fallback.lrc, '[00:01.00]苏幕遮')

  // 断开：不调 status，别把内嵌后端拉起来。
  await host.dispose()
} finally {
  rmSync(dir, { recursive: true, force: true })
}

console.log('qq-folia-source.test ok')

/** Folia 能力声明表（folia-bridge/capabilities.js）的单测：声明与实现同源。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { declaredCapabilities } from '../../src/host/providers/sources/folia-bridge/capabilities.js'

test('空定义：只有质量档为真，其余全部缺席', () => {
  const declared = declaredCapabilities({})
  assert.equal(declared.qualityLevels, true)
  for (const [key, value] of Object.entries(declared)) {
    if (key === 'qualityLevels') continue
    assert.equal(value, false, key + ' must stay false without an implementation')
  }
})

test('有哪个方法才声明哪个能力', () => {
  const declared = declaredCapabilities({
    'search@1': { searchSongs: () => {}, searchAlbums: () => {} },
    'playback.audio@1': { getAudioSource: () => {} },
    'lyrics@1': { getLyrics: () => {} },
  })
  assert.equal(declared.search, true)
  assert.equal(declared.searchAlbums, true)
  assert.equal(declared.searchPlaylists, false, '没有的方法不许声明')
  assert.equal(declared.playback, true)
  assert.equal(declared.lyrics, true)
  assert.equal(declared.wordByWordLyrics, true, '逐字歌词同一个能力族')
})

test('登录扫码要 startLogin 与 checkLogin 同时存在', () => {
  assert.equal(declaredCapabilities({ 'auth@1': { startLogin: () => {} } }).loginQr, false)
  assert.equal(
    declaredCapabilities({ 'auth@1': { startLogin: () => {}, checkLogin: () => {} } }).loginQr,
    true,
  )
})

test('写能力按方法存在与否分别声明', () => {
  const like = declaredCapabilities({ 'mutations@1': { likeSong: () => {} } })
  assert.equal(like.likeWrite, true)
  assert.equal(like.playlistAdd, false)
  assert.equal(like.mutations, true, '任一写方法都算有 mutations')
  const playlist = declaredCapabilities({ 'mutations@1': { updatePlaylistTracks: () => {} } })
  assert.equal(playlist.likeWrite, false)
  assert.equal(playlist.playlistAdd, true)
  assert.equal(playlist.playlistTrackMutations, true)
})

test('听歌上报只在实现 report 时声明；历史推荐要求两个方法都在', () => {
  assert.equal(declaredCapabilities({ 'reports@1': {} }).playbackReports, false)
  assert.equal(declaredCapabilities({ 'reports@1': { report: () => {} } }).playbackReports, true)
  const half = declaredCapabilities({ 'recommendations@1': { getHistoryDates: () => {} } })
  assert.equal(half.historyRecommendations, false)
  const both = declaredCapabilities({
    'recommendations@1': { getHistoryDates: () => {}, getHistorySongs: () => {} },
  })
  assert.equal(both.historyRecommendations, true)
})

test('歌曲族出现即声明 songDetail；FM 模式跟上游布尔标记走', () => {
  assert.equal(declaredCapabilities({ 'songs@1': {} }).songDetail, true)
  assert.equal(declaredCapabilities({ 'songs@1': {} }).songDetail, true)
  assert.equal(declaredCapabilities({ 'recommendations@1': {} }).personalFmModes, false)
  assert.equal(
    declaredCapabilities({ 'recommendations@1': { personalFmModes: true } }).personalFmModes,
    true,
  )
})
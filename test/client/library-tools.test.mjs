import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { handlePlaylistsRoutes } from '../../src/host/http/routes/playlists.js'
import { createPlaylists } from '../../src/host/stores/playlists.js'
import { fakeReq, fakeRes } from '../helpers.mjs'

const bundle = await readFile('src/client/components/library/tools.bundle.js', 'utf8')
const tools = Function(bundle + '\nreturn createLibraryTools()')()
const songs = ['D:/Music/甲/同名.mp3', 'D:/Music/乙/同名.mp3', 'D:/Music/乙/新歌.flac'].map((filePath, n) => ({
  filePath, id: filePath, title: 'T' + n, duration: 1000, importedMetadata: { artistNames: ['A'] },
}))

test('Folia 歌单解析匹配文件 URL、相对路径，跳过重名和远端地址，保持去重顺序', () => {
  const data = tools.parseM3uPlaylist('\ufeff#EXTM3U\n#PLAYLIST:测试\n同名.mp3\n乙/新歌.flac\nfile:///D:/Music/甲/同名.mp3\n新歌.flac\nhttps://example.invalid/a')
  assert.equal(data.name, '测试')
  const result = tools.matchM3uPathsToLocalSongs(data.paths, songs)
  assert.deepEqual(result.matchedSongIds, [songs[2].id, songs[0].id])
  assert.deepEqual(result.ambiguousPaths, ['同名.mp3'])
  assert.equal(result.unmatchedPaths.length, 1)
  const entries = result.matchedSongIds.map(id => ({ key: 'local:' + id })).concat({ key: 'online:42' })
  const out = tools.serializeFoliaPlaylistToM3u8({ entries, name: '测试' }, songs)
  assert.equal(out.skippedCount, 1)
  assert.equal(out.exportedCount, 2)
  const parsed = tools.parseM3uPlaylist(out.content)
  assert.deepEqual(tools.matchM3uPathsToLocalSongs(parsed.paths, songs).matchedSongIds, result.matchedSongIds)
})

test('导入歌单只接收当前库内路径，整单写入且失败不留空歌单', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'm3u-test-'))
  try {
    const playlists = createPlaylists({ dir })
    const ctx = { playlists, library: { scan: async () => ({ tracks: songs.map(({ id }) => ({ path: id })) }) } }
    async function post(trackPaths) {
      const res = fakeRes()
      const req = fakeReq('/music/playlists', 'POST', {}, JSON.stringify({ name: 'Imported', trackPaths }))
      await handlePlaylistsRoutes(ctx, req, res, { method: 'POST', pathname: '/playlists' })
      return res
    }
    assert.equal((await post(['/outside'])).status, 409)
    assert.equal((await playlists.list()).length, 0)
    assert.equal((await post([songs[1].id, songs[1].id])).status, 200)
    assert.deepEqual((await createPlaylists({ dir }).list())[0].trackPaths, [songs[1].id])
  } finally { await rm(dir, { force: true, recursive: true }) }
})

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

test('歌单顺序和名称一起保存，拒绝过期、缺项、重复和混用新旧排序的请求', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'music-order-'))
  t.after(() => rm(dir, { force: true, recursive: true }))
  const store = createPlaylists({ dir })
  const first = await store.create('一', [songs[1].id])
  const second = await store.create('二')
  const third = await store.create('三')
  const original = await store.list()
  const ids = original.map(row => row.id)
  const ordered = [first.id, third.id, second.id]
  const patch = { name: '新名称', expectedUpdatedAt: first.updatedAt, expectedPlaylistIds: ids, orderedPlaylistIds: ordered }
  for (const invalid of [
    { expectedPlaylistIds: ordered }, { orderedPlaylistIds: ids.slice(1) }, { orderedPlaylistIds: [first.id, first.id, second.id] },
    { orderedPlaylistIds: [first.id, 'missing', second.id] }, { move: -1 }, { expectedUpdatedAt: -1 },
  ]) {
    assert.equal(await store.update(first.id, { ...patch, ...invalid }), false)
  }
  assert.deepEqual(await store.list(), original)
  assert.ok(await store.update(first.id, patch))
  const current = await createPlaylists({ dir }).list()
  assert.deepEqual(current.map(row => row.id), ordered)
  assert.deepEqual(current[0].trackPaths, first.trackPaths)
  assert.equal(current[0].name, patch.name)
  assert.equal(await store.update(second.id, { ...patch, expectedUpdatedAt: second.updatedAt }), false)
  assert.deepEqual(await store.list(), current)
  assert.ok(await store.update(first.id, { move: 1 }))
  assert.deepEqual((await store.list()).map(row => row.id), [third.id, first.id, second.id])
})

const model = await readFile('src/client/components/library/organizer-model.js', 'utf8')
const make = getJson => Function('getJson', 'API', model + '\nreturn { preview: p3OrganizePreview, start: p3StartMetadataFill }')(getJson, '/music/')

test('本地预览从文件推断缺失字段，批量设置合辑，支持逐曲恢复', () => {
  const { preview } = make()
  const row = { path: 'music/Artist - Title.mp3', mtime: 200, size: 1024, title: 'Artist - Title', folder: 'Album' }
  const changes = preview([row], 'auto', '', null, tools)
  assert.deepEqual(changes[0].change, { path: row.path, mtime: 200, size: 1024, origin: 'auto', artist: 'Artist', title: 'Title', album: 'Album' })
  assert.equal(row.artist, undefined)
  const pair = [row, { ...row, path: '2', artist: 'Other' }]
  assert.equal(preview(pair, 'album', 'ＮＥＷ  ＬＰ', null, tools).every(x => x.change.albumGroup === 'new lp'), true)
  assert.equal(preview([{ ...row, originalTags: { title: row.title }, albumGroup: 'abc' }], 'restore', '', null, tools)[0].change.reset, true)
})

test('Folia 队列只查缺失信息，过滤错误时长与歌手，不覆盖已有字段', async () => {
  const calls = []
  const { start, preview } = make(async url => {
    calls.push(url)
    return { candidates: [
      { titleMatched: true, artistMatched: true, score: 90, durationMatched: false, artists: ['A'], album: 'wrong time' },
      { titleMatched: true, artistMatched: false, score: 90, durationMatched: true, artists: ['B'], album: 'wrong artist' },
      { titleMatched: true, artistMatched: true, score: 90, durationMatched: true, artists: ['A'], album: 'ok' },
    ] }
  })
  const tracks = [{ path: '/1', title: 'Test', artist: 'A' }, { path: '/2', title: 'ok', artist: 'B', album: 'Complete' }]
  let done
  const finished = new Promise(resolve => { done = resolve })
  const job = start(tools, tracks, 'qq', state => { if (!state.progress.active) done(state) })
  const result = await finished
  assert.equal(calls.length, 1)
  assert.equal(calls[0].includes('%2F1'), false)
  assert.equal(result.suggestions.get('/1').album, 'ok')
  const [row] = preview(tracks, 'online', '', result.suggestions, tools)
  assert.equal(row.change.origin, 'online')
  assert.equal(row.change.album, 'ok')
  assert.equal(row.change.artist, undefined)
  job.dispose()
})

test('取消查询中断等待中的请求并忽略迟到结果', async () => {
  let state, request
  const { start } = make((_url, { signal }) => new Promise(resolve => {
    request = signal
    signal.addEventListener('abort', () => resolve({ candidates: [{ titleMatched: true, album: 'late' }] }))
  }))
  const job = start(tools, [{ path: '/1', title: 'Title' }], 'qq', value => { state = value })
  await new Promise(resolve => setImmediate(resolve))
  job.cancel()
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(request.aborted, true)
  assert.equal(state.progress.active, false)
  assert.equal(state.suggestions.size, 0)
  job.dispose()
})

test('Folia 歌单跨设备恢复本地和两个在线源，跳过重复、歧义和非法 id，不带凭据', async () => {
  const code = await readFile('src/client/components/library/portable.js', 'utf8')
  const api = Function('mpLibraryTools', code + ';return {mpWritePlaylist,mpPortablePlaylist,mpLocalHint,mpLocalMatchHint,mpReadPortable}')(() => tools)
  const song = { title: 'Title', artist: 'Artist', album: 'Album', durationSec: 182, size: 800, path: 'C:/Users/A/Music/song.flac' }
  const qq = { ...song, onlineProvider: 'qq', onlineId: '42', cookie: 'secret', onlineUrl: 'https://example.invalid/?auth=secret' }
  const nas = { ...qq, onlineProvider: 'navidrome', onlineId: 's1', server: 'secret' }
  const output = api.mpWritePlaylist('Trip', [song, qq, nas, qq])
  assert.doesNotMatch(output.content, /secret|Users|auth=/)
  const next = { ...song, path: 'E:/new/song.flac' }
  const hint = api.mpLocalMatchHint({ ...next, get artist() { throw Error('unnecessary metadata access') } })
  assert.equal(hint.fileSize, 800)
  assert.equal(hint.importedMetadata, undefined)
  assert.equal(api.mpReadPortable({source:'online',song:{sourceRef:{providerId:'qq',mediaId:'a'.repeat(513)}}},null,tools), null)
  const view = api.mpPortablePlaylist(output.content, [hint], tools)
  assert.deepEqual(view.trackPaths,[next.path, 'online:qq:42','online:navidrome:s1'])
  assert.equal(view.skipped, 1)
  assert.equal(api.mpPortablePlaylist(output.content, [next,{...next,path:'D:/new/song.flac'}].map(api.mpLocalHint),tools).skipped, 2)
  assert.equal(api.mpPortablePlaylist('bad', [], tools), null)
  const dir = await mkdtemp(join(tmpdir(), 'dsh-playlist-test-'))
  try {
    const ctx = { playlists: createPlaylists({ dir }), library: { scan: async () => ({ tracks: [next] }) } }
    view.onlineEntries[0].session = 'secret'
    const save = async body => {
      const res = fakeRes()
      await handlePlaylistsRoutes(ctx, fakeReq('/music/playlists','POST',{},JSON.stringify(body)),res,{method:'POST',pathname:'/playlists'})
      return res.status
    }
    assert.equal(await save(view),200)
    const [saved] = await createPlaylists({dir}).list()
    assert.deepEqual(saved.trackPaths,view.trackPaths)
    assert.equal(saved.onlineEntries.length,2)
    assert.doesNotMatch(JSON.stringify(saved), /secret/)
    assert.equal(await save({...view,trackPaths:['online:qq:555']}),409)
    await ctx.playlists.update(saved.id, {remove:['online:qq:42']})
    assert.equal((await ctx.playlists.list())[0].onlineEntries.length,1)
  } finally { await rm(dir, {recursive:true,force:true}) }
})

test('Folia 歌手热门歌曲按来源去重，保留顺序并只反馈实际添加数量', () => {
  let message
  const a = { id: '1', providerId: 'qq' }
  const b = { id: '1', providerId: 'netease' }
  assert.equal(tools.addArtistTopSongsToQueue({
    songs: [a, { ...a }, { id: '2', unavailable: true }, b],
    addAllToQueue(rows) { assert.deepEqual(rows, [a, b]); return 1 },
    setStatus(status) { message = status.text },
    t: (_, params) => String(params.count),
  }), 1)
  assert.equal(message, '1')
})

test('仅缺封面也查找，多源匹配拒绝低分，暂停后可继续', async () => {
  const calls = []
  const { start, preview } = make(async url => {
    const id = new URL(url, 'http://test').searchParams.get('source')
    calls.push(id)
    return { candidates: [{ titleMatched: true, artistMatched: true, durationMatched: true,
      score: id === 'qq' ? 30 : 95, coverUrl: 'https://example.test/' + id }] }
  })
  const tracks = [{ path: 'a', title: 'a', album: 'A', artist: 'b' }, { path: 'b', title: 'b', noAutoMatch: true }]
  let done
  const result = new Promise(resolve => { done = resolve })
  const job = start(tools, tracks, ['qq', 'netease'], state => {
    if (!state.progress.active && state.suggestions?.size) done(state)
  }, { cover: true })
  job.pause()
  await new Promise(resolve => setTimeout(resolve, 1))
  job.resume()
  const rows = preview(tracks, 'online', '', (await result).suggestions, tools)
  assert.equal(rows.length, 1)
  assert.equal(rows[0].change.coverUrl, 'https://example.test/netease')
  assert.equal(rows[0].change.album, undefined)
  assert.deepEqual(calls.slice(-2), ['qq', 'netease'])
  job.dispose()
})
test('独立封面队列仅重试失败图片，不影响其他字段', async () => {
  let attempts = 0
  const apply = Function('postJson', 'API', model + '\nreturn p3ApplyArtwork')(async (_, input) => {
    attempts++
    if (input.url === 'bad') throw Error('bad')
    return { id: 'hash' }
  }, '/music/')
  const changes = [{ path: 'a', coverUrl: 'ok' }, { path: 'b', coverUrl: 'bad', artist: 'kept' }]
  assert.equal(await apply(tools, changes, new AbortController().signal, () => {}), 1)
  assert.equal(changes[0].artworkId, 'hash')
  assert.equal(attempts, 3)
  assert.equal(changes[1].artist, 'kept')
})

test('集合封面独立于歌曲和名称，去重并限制跨目录专辑的 poster', () => {
  const target = { type: 'album', id: 'old', entityId: 'abc' }
  assert.equal(tools.localCollectionCoverKey(target), 'album:abc')
  assert.equal(tools.resolveLocalCollectionPosterFolder(target, [{ folderName: 'a' }, { folderName: 'b' }]), null)
  assert.equal(tools.resolveLocalCollectionPosterFolder(target, [{ folderName: 'a' }]), 'a')
  const picks = tools.buildCoverPicks([{ id: 'a', covers: ['same'] }, { id: 'b', covers: ['same'] }, { id: 'c', covers: [] }])
  assert.equal(picks.length, 1)
  assert.equal(picks[0].songCount, 2)
})

test('Folia 按条目标识恢复位置，筛选结果内无匹配时限制到可用范围', () => {
  const resolve = (key, fallbackIndex, matchIndexes) => tools.resolveGridRestoreIndex({
    target: { entryKey: key, fallbackIndex }, itemCount: matchIndexes?.length ?? 3,
    matchIndexes, findEntryIndex: path => songs.findIndex(row => row.filePath === path),
  })
  assert.equal(resolve(songs[1].filePath, 0, null), 1)
  assert.equal(resolve(songs[1].filePath, 1, [1, 2]), 0)
  assert.equal(resolve(songs[0].filePath, 5, [1, 2]), 1)
  assert.equal(resolve('removed', -2, null), 0)
  assert.equal(resolve('removed', 2, []), -1)
})

test('批量替换封面默认严格核对专辑，歌手不同的候选单独确认', async () => {
  assert.equal(typeof tools.isNearAutomaticMetadataCandidate, 'function')
  async function find(allowDifferentAlbum, artistMatched) {
    const { start, preview } = make(async () => ({ candidates: [{ titleMatched: true, artistMatched, albumMatched: true,
      durationMatched: true, artists: ['乙'], album: artistMatched ? '现场' : '原版', coverUrl: 'https://example.test/a', score: 96 }] }))
    const tracks = [{ path: 'song', title: '同名', album: '原版', artist: '甲', hasCover: true }]
    const gate = Promise.withResolvers()
    const job = start(tools, tracks, ['qq'], state => {
      if (state.suggestions && state.progress.completed === 1) gate.resolve(state.suggestions)
    }, { cover: true, replace: true, allowDifferentAlbum })
    const rows = preview(tracks, 'online', '', await gate.promise, tools)
    job.dispose()
    return rows
  }
  assert.deepEqual(await find(false, true), [])
  assert.equal((await find(true, true))[0].change.replaceCover, true)
  assert.equal((await find(false, false))[0].reviewArtist, '乙')
})

test('筛选只改变显示集合，点击播放范围由单独偏好决定', () => {
  const full = [1, 2, 3], filtered = [2]
  assert.equal(tools.resolveTrackClickQueue(full, filtered, false), full)
  assert.equal(tools.resolveTrackClickQueue(full, filtered, true), filtered)
})

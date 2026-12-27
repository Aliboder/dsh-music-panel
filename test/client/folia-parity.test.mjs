import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { createContext, runInContext } from 'node:vm'

function harness(...files) {
  const storage = new Map()
  const localStorage = { setItem: (k,v) => storage.set(k,v), getItem: k => storage.get(k) ?? null }
  const ctx = createContext({
    API: '/music/', localStorage, window: { localStorage, innerWidth: 800, innerHeight: 600 },
    t: k => k, p3CountText: String, onlineStreamUrl: () => '/mock', p3ActivePlaylistContext: () => null, setNav() {},
    useStore: () => ({}), useEffect() {}, useState: x => [x, () => {}], useRef: current => ({ current }),
    h: (id, props, ...children) => ({ id, props, children }), icon: () => null, showToast() {},
    P3TransferAction: 'transfer', P3List: 'list', P3Hero: 'hero', P3Skeleton: 'loading', P3Empty: 'empty', P3PageHeadFor: 'head',
    p3PlaylistSearchRow() {}, Button: 'button', P3SubscribeButton: 'sub', p3LocateStore: {},
    selectedPathSet: () => ({}), selectionStore: { get: () => ({}) }, likeStateOf: () => ({}),
    onlineLikeUser: row => row?.accountId || '', forgetOnlineLikes() {}, errorText: String, clearTimeout,
  })
  for (const name of ['stores/store','styles/base','components/online/store','components/online/history',
    'components/library/library','services/api/online-shape','panel-v3/model/tracks','panel-v3/model/play-actions', ...files]) {
    runInContext(readFileSync(new URL('../../src/client/' + name + '.js', import.meta.url), 'utf8'), ctx, { filename: name })
  }
  ctx.useStore = () => ({})
  return ctx
}

test('菜单标签与目标一致，重复点击和切换账号不再发起写入', async () => {
  for (const liked of [false, true]) {
    const ctx = harness('panel-v3/pages/online-detail/playlist', 'components/ui/dialogs/context-menu')
    const calls = []
    const gate = Promise.withResolvers()
    let layer
    Object.assign(ctx, {
      p3Collection: { get: () => ({ playlist: { id: '44', isOwned: true } }) },
      player: { canAppendMusic: () => !liked },
      p3SourceCaps: () => ({ playlistTrackMutations: true, likeWrite: true, albums: true, songDetail: true }), accountLikedPlaylist: () => liked,
      pushLayer: (_, props) => { layer = { props } }, popLayer() {}, topLayer: () => layer, P3ActionList:'menu', refreshChangedOnlinePlaylist() {},
      postJson: url => { calls.push(url); return gate.promise },
      toggleLikeTrack: (_, flag) => { calls.push(flag); return gate.promise },
    })
    ctx.onlineStore.set({ provider: 'netease', providers: { netease: { accountId: 'A' } }, playlistId: '44',
      playlistSongs: [{ id: '7', provider: 'netease' }], playlistPhase: 'ready' })
    const list = ctx.P3OnlinePlaylistPage({ route: { source: 'netease', param: 'netease:44' }, online: ctx.onlineStore.get() }).props
    ctx.p3OpenTrackMenu(list.items[0], {}, list.items, list.onRemove)
    const menu = ctx.ContextMenu({ layer }).props
    assert.equal(menu.items.some(el => el.key === 'openAlbum'), true)
    assert.equal(menu.items.some(el => el.key === 'next'), !liked)
    assert.equal(menu.items.some(el => el.key === 'queue'), !liked)
    const row = menu.items.find(el => el.key === 'remove')
    assert.equal(row.label, liked ? 'page.unfavorite' : 'p3.removeFromPlaylist')
    menu.onSelect(row)
    menu.onSelect(row)
    ctx.onlineStore.set({ providers: { netease: { accountId: 'B' } } })
    gate.resolve()
    await gate.promise
    menu.onSelect(row)
    assert.deepEqual(calls, [liked ? false : '/music/online/playlist-remove'])
  }
})

test('切换平台不复用同 ID 专辑或同名歌手，退出账号使迟到的详情失效', async () => {
  const ctx = harness('components/online/album','components/online/artist','panel-v3/pages/online-detail/album-artist')
  const gate = Promise.withResolvers()
  const album = { onlineProvider: 'netease', album: 'B', albumId: '7' }
  ctx.p3Collection = { get: () => ({ artist: { onlineProvider: 'netease', artist: 'sample', artistId: '13' }, album }) }
  const props = { route: { source: 'netease', param: 'netease:7' }, online: { albumId: '7', albumProvider: 'qq',
    albumPhase: 'ready', albumName: 'A', artistId: '12', artistName: 'sample', artistProvider: 'qq', artistPhase: 'ready' } }
  assert.equal(ctx.P3OnlineAlbumPage(props).id, 'loading')
  assert.equal(ctx.P3OnlineArtistPage(props).id, 'loading')
  ctx.getJson = () => gate.promise
  const a = ctx.openOnlineAlbum(album)
  const b = ctx.openArtistSongsList('netease','42','sample')
  ctx.resetOnlineAccountData('netease')
  gate.resolve({ songs: [{ id: '7', provider: 'netease', name: 'old' }] })
  await Promise.all([a,b])
  assert.equal(ctx.onlineStore.get().albumSongs.length + ctx.onlineStore.get().artistAllSongs.length, 0)
})

test('最近播放满五秒才计入，分账号、服务器、平台，删除和清空同时更新探索页', () => {
  const ctx = harness('components/library/tools.bundle','stores/recent-plays','services/explore/recent-plays-recorder','panel-v3/pages/library')
  const tools = ctx.createLibraryTools()
  ctx.mpLibraryTools = () => tools
  const account = id => ctx.onlineStore.set({ providers: {
    qq: { loggedIn: true, accountId: id }, navidrome: { loggedIn: true, libraryScope: id },
  } })
  account('A')
  ctx.storageSet('mu.onlineHistory', [{ provider: 'navidrome', scope: 'A', id: '1', title: 'legacy', playedAt: Date.now() }])
  const stop = ctx.startRecentPlaysRecorder()
  const history = () => ctx.p3OnlineHistory('qq')
  const item = { onlineProvider: 'qq', onlineId: '1', title: 'Song', coverArtId: 'art' }
  ctx.mpRecordHeard({ seconds: 4 }, item, 60)
  ctx.mpRecordHeard({ seconds: 5, preview: true }, item, 60)
  assert.equal(history().length, 0)
  for (let i = 1; i <= 55; i++) ctx.mpRecordHeard({ seconds: 5 }, { ...item, onlineId: String(i) }, 60)
  assert.equal(history().length, 55)
  assert.equal(history()[0].coverArtId, 'art')
  const view = ctx.P3RecentPage({ route: { source: 'navidrome' } }).props
  assert.equal(view.items.length, 1)
  account('B')
  assert.equal(history().length, 0)
  assert.equal(ctx.p3OnlineHistory('navidrome').length, 0)
  view.onRemove(view.items[0])
  account('A')
  assert.equal(ctx.p3OnlineHistory('navidrome').length, 1)
  view.onRemove(view.items[0])
  assert.equal(ctx.p3OnlineHistory('navidrome').length, 0)
  assert.equal(ctx.mpRecentPlaysOf('qq', 'A').length, 55)
  ctx.localStorage.setItem('dsh-music:recent-plays', '{}')
  ctx.mpResetRecentPlays()
  assert.equal(history().length, 0)
  stop()
})

import { assignLibraryGroups } from '../../src/host/services/media/library-groups.js'
function libraryHarness(...files) {
  const ctx = harness('components/library/tools.bundle',...files)
  const tools = ctx.createLibraryTools()
  ctx.mpLibraryTools = () => tools
  return ctx
}

test('本地同目录合辑按碟号和曲序播放，保留手工拆分与不同目录的同名专辑', () => {
  const ctx = libraryHarness()
  const tracks = assignLibraryGroups(['A','Z','M','B','C'].map((title,i) => ({
    name: title+'.flac', title, album: 'Test', artist: i ? 'Artist' : 'AC/DC',
    discNumber: i===0 ? 2 : 1, trackNumber: i===1 ? 1 : 2, albumGroup: i===4 ? 'manual' : '',
    path: (i===3 ? '/other/' : '/album/') + title + '.flac',
  })))
  assert.equal(tracks[0].artist,'AC/DC')
  const lib = { tracks }
  const albums = ctx.p3LocalAlbums(lib,{})
  assert.equal(albums.length,3)
  const key = ctx.p3LocalAlbumKey(tracks[0])
  assert.equal(ctx.p3LocalTracksFor({page:'album',param:key},lib,{}).map(x=>x.title).join(''),'ZMA')
})

test('目录树统计所有后代，保留忽略入口，前缀相同的相邻目录不能混入', () => {
  const ctx = libraryHarness()
  const library = {roots:['E:\\音频'], config:{ignoredFolders:['E:\\音频\\隐藏']},
    tracks:['a\\子','ab'].map(dir=>({name:'1.mp3',libraryRoot:'E:\\音频',path:'E:\\音频\\'+dir+'\\1.mp3'}))}
  const [root] = ctx.p3LocalFolders(library)
  assert.equal(root.totalTrackCount,2)
  assert.equal(root.children.find(f=>f.ignored).name,'隐藏')
  const list = ctx.p3LocalTracksFor({page:'songs',filter:{kind:'folder',value:'E:\\音频\\a'}}, library,{})
  assert.equal(list.length,1)
})

test('歌手专辑断页保留已读数据，重试只读断点并去重', async () => {
  const calls = []
  const artist = { source:'online', id:'artist' }
  const resource = libraryHarness().mpLibraryTools().createArtistResource('artist',artist,{
    getArtistDetail: () => null, getArtistSongs: () => ({items:[]}), wait: () => {}, reportError() {},
    getArtistAlbums: (_, { limit, offset }) => {
      calls.push([limit,offset])
      if (calls.length === 2) throw Error('offline')
      return { items:(offset ? ['A','B'] : ['A']).map(id=>({id})), hasMore: !offset }
    },
  })
  resource.ensure(artist)
  await new Promise(setImmediate)
  assert.equal(resource.getSnapshot().albumSync.state,'interrupted')
  assert.equal(resource.getSnapshot().albums.length,1)
  resource.retryAlbums()
  await new Promise(setImmediate)
  assert.deepEqual(calls,[[50,0],[50,50],[50,50]])
  assert.equal(resource.getSnapshot().albums.length,2)
  resource.dispose()
})

test('普通云歌单删除不重置已加载列表，页游标跟随已确认的删除，旧页失效', () => {
  const ctx = harness('components/online/playlist')
  ctx.onlineStore.set({provider:'qq',providers:{qq:{accountId:'1'}},playlistId:'2',playlistPhase:'ready',
    playlistSongs:[{id:'3'},{id:'4'}],playlistTrackCount:20,playlistNextOffset:2,playlistHasMore:true})
  const owner = ctx.onlineAccountSession('qq')
  const version = ctx.playlistViewVersion
  ctx.refreshChangedOnlinePlaylist(owner,{id:'2'},{path:'online:qq:3'})
  const state = ctx.onlineStore.get()
  assert.equal(ctx.playlistViewVersion,version+1)
  assert.equal(state.playlistSongs[0].id,'4')
  assert.equal(state.playlistNextOffset,1)
  assert.equal(state.playlistTrackCount,19)
})

import { createPlaylists } from '../../src/host/stores/playlists.js'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

test('混合歌单保留缺失文件，禁止换库复用相同 NAS ID，追加去重且不保存凭据', async () => {
  const ctx = libraryHarness('components/library/portable','components/ui/shared/queue-manager')
  const scope = 'a'.repeat(64)
  const song = {path:'online:navidrome:19',onlineProvider:'navidrome', onlineId:'19',title:'old',token:'private'}
  const playlist = {id:'abc',trackPaths:['old.flac'],updatedAt:1}
  ctx.libraryStore.set({playlists:[playlist],tracks:[]})
  ctx.onlineStore.set({providers:{navidrome:{loggedIn:true,libraryScope:scope}}})
  let body
  ctx.patchPlaylist = async (_,patch) => { body = patch; return true }
  await ctx.savePlaylistTracks('abc','',[song,song])
  assert.equal(body.add.length,1)
  assert.equal(body.onlineEntries[0].libraryScope,scope)
  assert.ok(!JSON.stringify(body).includes('private'))
  playlist.trackPaths.push(...body.add)
  playlist.onlineEntries = body.onlineEntries
  const list = ctx.playlistTracks(playlist)
  assert.equal(list[0].unavailableReason,'local-missing')
  assert.ok(!list[1].unavailable)
  ctx.onlineStore.set({providers:{navidrome:{loggedIn:true,libraryScope:'b'.repeat(64)}}})
  assert.equal(ctx.playlistTracks(playlist)[1].unavailableReason,'account')
})

test('落盘与重启保持混合顺序，过期编辑和不完整排列均被拒绝', async t => {
  const dir = await mkdtemp(join(tmpdir(),'music-mix-'))
  t.after(()=>rm(dir,{recursive:true,force:true}))
  const store = createPlaylists({dir})
  const list = await store.create('mix',['a'])
  const row = {id:'1',provider:'qq',token:'private'}
  const order = ['online:qq:1','a']
  const result = await store.update(list.id,{add:order,onlineEntries:[row]})
  assert.equal(result.onlineEntries[0].token,undefined)
  assert.equal(await store.update(list.id,{orderedPaths:order,expectedPaths:['a']}),false)
  assert.equal(await store.update(list.id,{orderedPaths:['a','a'],expectedPaths:result.trackPaths}),false)
  const outcomes = await Promise.all([0,1].map(()=>store.update(list.id,{expectedUpdatedAt:result.updatedAt,orderedPaths:order,expectedPaths:result.trackPaths})))
  assert.equal(outcomes.filter(Boolean).length,1)
  const [saved] = await createPlaylists({dir}).list()
  assert.deepEqual(saved.trackPaths,order)
  assert.equal(saved.onlineEntries.length,1)
})

function transferHarness() {
  const ctx = libraryHarness('components/library/portable','components/ui/shared/queue-manager','components/library/transfer')
  ctx.onlineStore.set({providers:{netease:{loggedIn:true,statsScope:'netease:'+'f'.repeat(64)}}})
  return ctx
}
test('转存保留原歌身份，刷新保留手工项、替代音源和原歌单删掉的歌曲', async t => {
  const ctx = transferHarness()
  const songs = ['21','22','23'].map(id=>ctx.onlineTrackOf({provider:'netease',id,title:'Track '+id}))
  assert.equal(ctx.mpLxTransferChoice(songs[0],['tx']),null)
  const lx = ctx.mpLxTransferChoice(songs[0],['wy'])
  assert.equal(lx.onlineId,'wy:21')
  const map = new Map([[songs[0].path,lx]])
  const first = ctx.mpTransferDraft(songs.slice(0,2),null,[],map)
  assert.equal(first.counts.swapped,1)
  const dir = await mkdtemp(join(tmpdir(),'music-origin-'))
  t.after(()=>rm(dir,{recursive:true,force:true}))
  const store = createPlaylists({dir})
  const created = await store.create('copy',first.trackPaths,first.onlineEntries,
    {provider:'netease',id:'32',scope:ctx.mpTransferScope('netease'),imported:first.imported,links:first.links,token:'private'})
  await store.update(created.id,{add:['manual']})
  const [list] = await createPlaylists({dir}).list()
  assert.equal(list.origin.token,undefined)
  const draft = ctx.mpTransferDraft([songs[0],songs[2]],list,[lx,songs[1],{path:'manual'}],new Map())
  assert.deepEqual([...draft.trackPaths],[lx.path,songs[1].path,'manual',songs[2].path])
  assert.equal(draft.counts.detached,1)
  assert.equal(draft.counts.added,1)
  assert.equal(draft.links[0].key,songs[0].path)
})
test('转存遇到空歌单、残页、账号变更或超过容量时不提交，版本不同不能换源', async () => {
  const ctx = transferHarness()
  const song = {provider:'qq',id:'1',title:'Sample',artist:'Singer',durationSec:200}
  ctx.fetchPlaylistPage = async () => ({songs:[],trackCount:0})
  const read = () => ctx.mpReadTransfer('qq','1',()=>false,()=>{})
  await assert.rejects(read,/partialPlaylist/)
  ctx.fetchPlaylistPage = async () => ({songs:[song],trackCount:2})
  await assert.rejects(read,/partialPlaylist/)
  assert.equal(await ctx.mpReadTransfer('qq','1',()=>true,()=>{}),null)
  ctx.fetchPlaylistPage = async () => ({songs:[song],trackCount:5001})
  await assert.rejects(read,/limit/)
  assert.equal(ctx.mpSameRecording(song,{...song,title:'Sample (Live)'}),false)
  assert.equal(ctx.mpSameRecording(song,{...song,durationSec:210}),false)
  assert.equal(ctx.mpSameRecording(song,{...song,durationSec:201}),true)
})

import { createSettings } from '../../src/host/stores/settings.js'
import { clearOneCategory, clearAllPluginData } from '../../src/host/app/data-clear.js'

test('移除根目录或重置时清掉目录排除，歌单分类清理同时清掉来源与替代映射', async t => {
  const home = await mkdtemp(join(tmpdir(),'music-reset-library-'))
  t.after(()=>rm(home,{recursive:true,force:true}))
  const settings = createSettings({dshHome:home})
  const root = join(home,'library')
  const patch = { roots:[root],ignoredFolders:[root,join(root,'skip'),join(home,'not-root')] }
  assert.deepEqual((await settings.write(patch)).ignoredFolders,[join(root,'skip')])
  assert.equal((await settings.write({ roots:[] })).ignoredFolders,undefined)
  await settings.write(patch)
  const dir = settings.dir
  const playlists = createPlaylists({dir})
  const origin = {provider:'qq',id:'1',scope:'guest',imported:['a'],links:[{path:'a',key:'online:qq:2'}]}
  await playlists.create('local',['a'],[],origin)
  assert.equal((await playlists.list())[0].origin.links.length,1)
  await clearOneCategory({dir,roots:[],category:'playlists',stores:{playlists}})
  assert.equal((await playlists.list()).length,0)
  await clearAllPluginData({dir,roots:[],resetData:()=>settings.reset()})
  settings.invalidate()
  assert.equal((await settings.read()).ignoredFolders,undefined)
})

test('Folia 自然文件名、修改时间和同名专辑曲序沿用当前列表顺序', () => {
  const ctx = libraryHarness()
  const rows = [10,2,1].map(i=>({name:i+'.flac',path:i+'.flac',album:'A',albumEntity:'1',trackNumber:i,mtime:20-i}))
  for (const sortBy of ['fileName','albumTrack','fileLastModified']) {
    const sorted = ctx.p3SortLocal(rows,{sortBy,sortDir:sortBy==='fileLastModified'?'desc':'asc'})
    assert.equal(sorted.map(r=>r.trackNumber).join(','),'1,2,10')
  }
})

test('失效本地行保留在歌单中，导出和播放略过缺失文件', () => {
  const ctx = libraryHarness('components/library/portable','components/library/m3u')
  const playlist = {name:'Test',trackPaths:['/absent.mp3','/active.mp3']}
  ctx.libraryStore.set({tracks:[{path:'/active.mp3',name:'active.mp3',title:'Active',durationSec:100}]})
  const rows = ctx.playlistTracks(playlist)
  assert.equal(rows.length,2)
  const output = ctx.mpWritePlaylist('Test',rows)
  assert.equal(output.exportedCount,1)
  assert.ok(!output.content.includes('absent.mp3'))
  let count
  ctx.createLibraryTools = ()=>({
    splitLocalLibraryArtistNames:()=>[],
    serializeFoliaPlaylistToM3u8:(_,songs)=>{count=songs.length;return {exportedCount:0}},
  })
  ctx.p3ExportPlaylist(playlist,rows)
  assert.equal(count,1)
  ctx.player = {playList: list=>{count=list.length}}
  ctx.p3PlayList(rows,0,true)
  assert.equal(count,1)
})

import { confirmedMissing } from '../../src/host/http/routes/playlists.js'
import { matchesWriteScope } from '../../src/host/http/routes/online/library.js'
import { currentListeningScopes } from '../../src/host/stores/stats-scope.js'
import { sanitizePlayback } from '../../src/host/services/playback/playback.js'

test('批量清理只接受已授权、可访问且未忽略目录中确认缺失的歌曲', async t => {
  const dir = await mkdtemp(join(tmpdir(),'music-presence-'))
  t.after(()=>rm(dir,{recursive:true,force:true}))
  const file = join(dir,'gone.mp3'), hidden = join(dir,'hidden.mp3')
  const config = {roots:[dir],hiddenTracks:[hidden],ignoredFolders:[join(dir,'skip')]}
  const paths = [file,hidden,join(dir,'skip','a.mp3'),join(dir,'offline','a.mp3'),join(dir,'..','other.mp3'), 'online:qq:a']
  assert.deepEqual(await confirmedMissing(config,paths),[file])
  const ctx = libraryHarness()
  ctx.libraryStore.set({config,phase:'ready',offlineRoots:[join(dir,'offline')]})
  assert.deepEqual(Array.from(ctx.playlistTracks({trackPaths:paths.slice(1,4)}),x=>x.unavailableReason),
    ['local-ignored','local-ignored','local-offline'])
})

test('无身份的旧 NAS 条目必须确认，队列保留范围，切换账号拒绝旧写入', async () => {
  const ctx = libraryHarness()
  const scope = 'a'.repeat(64)
  ctx.onlineStore.set({providers:{navidrome:{loggedIn:true,libraryScope:scope}}})
  const path = 'online:navidrome:5'
  const entry = ctx.playlistTracks({trackPaths:[path],onlineEntries:[{provider:'navidrome',id:'5'}]})[0]
  assert.equal(entry.unavailableReason,'account')
  const track = ctx.onlineTrackOf({provider:'navidrome',id:'5'})
  assert.equal(sanitizePlayback({queue:[track]}).queue[0].libraryScope,scope)
  let accountId = '1'
  const providerStore = {summary:async()=>({qq:{loggedIn:true,accountId}})}
  const body = {provider:'qq', writeScope:(await currentListeningScopes(providerStore,null,'qq')).get('qq')}
  assert.equal(await matchesWriteScope(body,{providerStore}),true)
  accountId = '2'
  assert.equal(await matchesWriteScope(body,{providerStore}),false)
})

import { alignedArtistSongs } from '../../src/host/http/routes/online/search.js'
test('Folia 对齐分页按整页推进，平台少给一行不再重复首批', async () => {
  const calls = []
  const result = await alignedArtistSongs(async ({limit,offset}) => {
    calls.push([limit,offset])
    return {songs:[{id:offset}],hasMore:true}
  }, {limit:100,offset:0})
  assert.deepEqual(calls,[[50,0],[50,50]])
  assert.equal(result.nextOffset,100)
  assert.equal((await alignedArtistSongs(()=>assert.fail(),{limit:100,offset:10000})).hasMore,false)
})

test('删除后过滤新请求中的旧数据，返回时恢复快照，更新版本或换号必须重读', async () => {
  const ctx = libraryHarness('components/online/playlist')
  const card = {id:'22',provider:'qq',tracksUpdatedAt:11}
  ctx.onlineStore.set({provider:'qq',providers:{qq:{accountId:'1'}}})
  let requests = 0
  ctx.getJson = async url => {
    requests++
    const offset = Number(new URL(url,'http://local').searchParams.get('offset'))
    return {songs:(offset ? [4,5] : [3,4]).map(id=>({id:String(id)})),hasMore:!offset,nextOffset:offset+2,trackCount:3}
  }
  const ids = () => Array.from(ctx.onlineStore.get().playlistSongs,x=>x.id)
  await ctx.openOnlinePlaylist(card)
  ctx.refreshChangedOnlinePlaylist(ctx.onlineAccountSession('qq'),card,{path:'online:qq:4'})
  await ctx.readNextPlaylistPage()
  assert.deepEqual(ids(),['3','5'])
  assert.equal(ctx.onlineStore.get().playlistNextOffset,3)
  ctx.closeOnlinePlaylist()
  await ctx.openOnlinePlaylist(card)
  assert.deepEqual(ids(),['3','5'])
  assert.equal(requests,2)
  await ctx.openOnlinePlaylist({...card,tracksUpdatedAt:12})
  assert.equal(requests,3)
  ctx.onlineStore.set({providers:{qq:{accountId:'2'}}})
  await ctx.openOnlinePlaylist({...card,tracksUpdatedAt:12})
  assert.equal(requests,4)
  ctx.invalidateProviderPlaylists('qq')
  assert.equal(ctx.playlistCache.size,0)
})

test('原版 JSON 保留换源关系，不泄露账号，移动文件再刷新仍为同一条目', async t => {
  const ctx = transferHarness()
  const dir = await mkdtemp(join(tmpdir(),'music-cross-'))
  t.after(()=>rm(dir,{recursive:true,force:true}))
  const store = createPlaylists({dir})
  const tracks = ['5','6'].map(id=>ctx.onlineTrackOf({provider:'netease',id,title:'Title '+id}))
  const local = { path:'D:/Music/old.mp3', size:30, durationSec:120, title:'old' }
  const draft = ctx.mpTransferDraft(tracks,null,[],new Map([[tracks[0].path,local]]))
  const origin = {provider:'netease',id:'91',scope:ctx.mpTransferScope('netease'),playVia:'local',
    imported:draft.imported,links:draft.links,token:'sensitive'}
  const text = ctx.mpWritePlaylist('list',[local,tracks[1]],origin).content
  assert.doesNotMatch(text,/sensitive|ffffffffff|D:\/Music/)
  const imported = ctx.mpPortablePlaylist(text,[ctx.mpLocalMatchHint(local)],ctx.mpLibraryTools())
  assert.equal(imported.origin.scope,'unconfirmed')
  assert.equal(imported.origin.playVia,'local')
  assert.equal(imported.origin.links[0].key,tracks[0].path)
  const list = await store.create('list',imported.trackPaths,imported.onlineEntries,imported.origin)
  const to = 'E:/Albums/new.mp3'
  const moved = await store.update(list.id,{expectedUpdatedAt:list.updatedAt,replacePaths:[to,tracks[1].path],relink:{from:local.path,to}})
  assert.equal(moved.origin.links[0].path,to)
  assert.ok(moved.origin.imported.includes(to))
  const next = ctx.mpTransferDraft(tracks,moved,[{...local,path:to},tracks[1]],new Map())
  assert.deepEqual(Array.from(next.trackPaths),[to,tracks[1].path])
  const refreshed = await store.update(list.id,{expectedUpdatedAt:moved.updatedAt,replacePaths:next.trackPaths,refreshScope:origin.scope})
  assert.equal(refreshed.origin.scope,origin.scope)
  assert.ok(refreshed.origin.refreshedAt)
})

test('下架状态从转存到歌单重读不丢失',async t=>{
  const ctx = transferHarness()
  const dir = await mkdtemp(join(tmpdir(),'music-unavail-'))
  t.after(()=>rm(dir,{recursive:true,force:true}))
  const song = ctx.onlineTrackOf({provider:'netease',id:'85',unavailable:true,unavailableReason:'taken-down'})
  const draft = ctx.mpTransferDraft([song],null,[],new Map())
  await createPlaylists({dir}).create('offline',draft.trackPaths,draft.onlineEntries)
  const [list] = await createPlaylists({dir}).list()
  const row = ctx.playlistTracks(list)[0]
  assert.equal(row.unavailable,true)
  assert.equal(row.unavailableReason,'taken-down')
})

test('父子根目录各自统计，曲库与目录播放列表不重复',()=>{
  const ctx = libraryHarness()
  const lib = {roots:['D:/Music','D:/Music/Album'],config:{},tracks:[{path:'D:/Music/Album/1.mp3',libraryRoot:'D:/Music'}]}
  const folders = ctx.p3LocalFolders(lib)
  assert.deepEqual(Array.from(folders,f=>f.totalTrackCount),[1,1])
  for (const value of lib.roots) assert.equal(ctx.p3LocalTracksFor({page:'songs',filter:{kind:'folder',value}},lib,{}).length,1)
  assert.equal(lib.tracks.length,1)
})

import { reconcileLibraryGroups } from '../../src/host/services/media/library-groups.js'
test('整体改名保留 ID，已知不同歌手重名不自动合并，手工合并后旧专辑详情可跳转',()=>{
  const ctx = libraryHarness()
  const members = new Map()
  function build(a,b,manual) {
    const tracks = assignLibraryGroups([a,b].map((name,i)=>({name:i+'.mp3',path:'/music/'+i+'.mp3',artist:name,album:name,
      ...(manual ? {albumGroup:'merge',originalTags:{}} : {})})))
    return {tracks,entityRedirects:reconcileLibraryGroups(tracks,members).redirects}
  }
  const before = build('A','B')
  const changed = build('C','B')
  const oldId = before.tracks[0].albumEntityId
  assert.equal(changed.tracks[0].albumEntityId,oldId)
  assert.equal(changed.tracks[0].artistEntityIds[0],before.tracks[0].artistEntityIds[0])
  assert.equal(ctx.p3LocalArtists(build('B','B'),{}).length,2)
  const lib = build('B','B',true)
  assert.equal(ctx.p3LocalArtists(lib,{}).length,1)
  assert.equal(ctx.p3LocalTracksFor({page:'album',param:oldId},lib,{}).length,2)
})

test('同一队列按实时音源状态跨过下架、匹配专用、未连接和跨服歌曲，保留恢复资格',()=>{
  const ctx = libraryHarness('services/player/rules/playback-neighbors')
  const scope = 'a'.repeat(64)
  const providers = {qq:{enabled:true},navidrome:{enabled:true,loggedIn:true,libraryScope:scope},netease:{matchingOnly:true}}
  ctx.onlineStore.set({providers,providersPhase:'ready'})
  const nas = ctx.onlineTrackOf({provider:'navidrome',id:'1'})
  const matching = ctx.onlineTrackOf({provider:'netease',id:'3'})
  const gone = ctx.onlineTrackOf({provider:'qq',id:'2',unavailable:true,unavailableReason:'taken-down'})
  const queue = [{path:'a'},gone,matching,nas,{path:'b'}]
  assert.equal(ctx.mpPlayableIndex(queue,0,'none'),3)
  assert.equal(ctx.mpCanPlayTrack(gone,true),true)
  assert.equal(ctx.mpCanPlayTrack(matching,true),true)
  assert.equal(ctx.mpCanPlayTrack(gone),false)
  ctx.onlineStore.set({providers:{...providers,navidrome:{...providers.navidrome,libraryScope:'b'.repeat(64)}}})
  assert.equal(ctx.mpPlayableIndex(queue,0,'none'),4)
  assert.equal(ctx.mpPlayableIndex(queue,4,'none',true),0)
  assert.equal(ctx.mpPlayableIndex(queue.slice(1,4),0,'all'),-1)
  ctx.onlineStore.set({providers:{...providers,netease:{enabled:true}}})
  assert.equal(ctx.mpPlayableIndex(queue,0,'none'),2)
  assert.equal(ctx.mpCanPlayTrack(nas),true)
})

test('恢复等音源就绪，离线自建库保留位置但不会加载错账号或自动播放',async()=>{
  const ctx = libraryHarness('components/online/login','services/player/session/persist')
  ctx.onlineStore.set({providersPhase:'loading'})
  const scope = 'a'.repeat(64)
  const saved = {queue:[{path:'online:navidrome:1',onlineId:'1',onlineProvider:'navidrome',libraryScope:scope}],index:0,positionSec:42}
  const state = {queue:[],index:-1}
  Object.assign(ctx,{setTimeout,clearTimeout,readPrefs:()=>({resumeOnStart:true,autoResume:true}),
    storedPlayMode:()=> 'sequence',LOOP_OF_MODE:{},getJson:async()=>({state:saved})})
  const api=ctx.createPlaybackPersistence({getState:()=>state,currentItem:()=>state.queue[state.index],
    patch:patch=>Object.assign(state,patch),getMedia:()=>({syncMediaSession(){}}),
    setPendingResume(){},resetSession(){},load:()=>{state.loaded=true}})
  api.tryRestore()
  await new Promise(r=>setImmediate(r))
  assert.equal(state.queue.length,0)
  ctx.onlineStore.set({providersPhase:'ready',providers:{navidrome:{loggedIn:false}}})
  await new Promise(r=>setImmediate(r))
  assert.equal(state.queue.length,1)
  assert.equal(state.currentTime,42)
  assert.equal(state.loaded,undefined)
  assert.equal(state.queue[0].resumeWaiting,true)
  ctx.onlineStore.set({providers:{navidrome:{loggedIn:true,libraryScope:scope}}})
  assert.equal(ctx.mpCanPlayTrack(state.queue[0]),true)
})

test('本地专辑封面按实体借用，自定义封面优先，旧队列与清理同步', () => {
  const ctx = libraryHarness()
  ctx.coverUrl = path => 'file/' + path
  const item = { path: 'song', album: '同名', albumEntityId: 'A' }
  const tracks = [item, { path: 'old', albumEntityId: 'A', hasCover: true, addedAt: 1 },
    { path: 'new', albumEntityId: 'A', hasCover: true, addedAt: 2 },
    { path: 'other', albumEntityId: 'B', hasCover: true, addedAt: 3 },
    { path: 'offline', albumEntityId: 'A', hasCover: true, unavailable: true, addedAt: 4 }]
  ctx.libraryStore.set({ tracks, collectionCovers: {} })
  assert.equal(ctx.trackCoverSrc({ path: 'song' }, 128), 'file/new&size=128')
  assert.equal(ctx.trackCoverSrc({ path: 'missing', albumEntityId:'A' }), '')
  ctx.libraryStore.set({ collectionCovers: { 'album:A': 'custom' } })
  assert.equal(ctx.trackCoverSrc(item), '/music/library/artwork?id=custom')
  assert.equal(ctx.trackCoverSrc(tracks[1]), 'file/old')
  assert.equal(item.hasCover, undefined)
  ctx.resetLibraryIndexView()
  assert.equal(ctx.trackCoverSrc(item), '')
})

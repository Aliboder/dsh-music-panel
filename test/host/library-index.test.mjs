import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rename, rm, rmdir, unlink, writeFile } from 'node:fs/promises'
import { EventEmitter } from 'node:events'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { setTimeout as wait } from 'node:timers/promises'
import test from 'node:test'
import { createLibrary } from '../../src/host/services/media/library.js'
import { createLibraryWatcher } from '../../src/host/services/media/watch.js'
import { inspectData } from '../../src/host/services/media/plugin-data.js'
import { clearAllPluginData, clearOneCategory } from '../../src/host/app/data-clear.js'
import { createRoutes } from '../../src/host/http/routes.js'
import { fakeReq, fakeRes } from '../helpers.mjs'

async function setup(t) {
  const home = await mkdtemp(join(tmpdir(), 'dsh-media-index-'))
  const root = join(home, 'songs')
  const dir = join(home, 'profile')
  const file = join(root, 'first.mp4')
  const sub = join(root, 'album')
  const second = join(sub, 'second.oga')
  const config = { roots: [root], extensions: ['mp4', 'oga'], hiddenTracks: [], depth: 4 }
  const parsed = []
  await mkdir(sub, { recursive: true })
  await writeFile(file, 'first')
  await writeFile(second, 'second')
  const getSettings = async () => config
  async function readMeta(path) {
    parsed.push(path)
    return { title: await readFile(path, 'utf8'), artist: '歌手', durationSec: 135 }
  }
  const create = (options = {}) => createLibrary({ dir, getSettings, readMeta, ...options })
  t.after(() => rm(home, { recursive: true, force: true }))
  return { home, root, dir, file, second, config, parsed, create, getSettings, readMeta }
}

async function idle(library) {
  for (let i = 0; i < 400 && library.status().scanning; i++) await wait(5)
  assert.equal(library.status().scanning, false)
  return library.scan({ current: true })
}

test('重启直接返回 SQLite 索引，未变化不重读标签，更新与重建分开', async t => {
  const { create, config, root, file, second, parsed, dir, readMeta } = await setup(t)
  const first = await create().scan()
  assert.equal(first.indexError, '')
  assert.equal(first.tracks.length, 2)
  assert.equal(parsed.length, 2)
  assert.equal((await readFile(join(dir, 'library.db'))).subarray(0, 15).toString(), 'SQLite format 3')
  const warm = create()
  const restored = await warm.scan()
  assert.equal(restored.cached, true)
  assert.deepEqual(restored.tracks, first.tracks)
  await idle(warm)
  assert.equal(parsed.length, 2)
  assert.equal(warm.status().progress.reused, 2)

  let resume
  const gate = new Promise(resolve => { resume = resolve })
  const next = create({ readMeta: async path => { await gate; return readMeta(path) } })
  await writeFile(file, 'changed title')
  await unlink(second)
  const added = join(root, 'new.oga')
  await writeFile(added, 'new')
  const early = await next.scan()
  assert.equal(early.scanning, true)
  assert.deepEqual(early.tracks, first.tracks, 'slow metadata does not block first paint')
  resume()
  const updated = await idle(next)
  assert.deepEqual(updated.tracks.map(row => row.title).sort(), ['changed title', 'new'])
  assert.equal(updated.progress.removed, 1)
  assert.equal(updated.progress.processed, 2)
  assert.ok(updated.revision > early.revision)
  await writeFile(added, 'new version')
  parsed.length = 0
  await next.scan({ refresh: true })
  assert.deepEqual(parsed, [added])
  await next.scan({ rebuild: true })
  assert.equal(parsed.length, 3)
  config.hiddenTracks = [file]
  assert.deepEqual((await next.scan()).tracks.map(t => t.path), [added])
  config.hiddenRoots = [root]
  assert.equal((await next.scan()).tracks.length, 0)
  config.hiddenRoots = []
  config.hiddenTracks = []
  assert.equal((await next.scan()).tracks.length, 2)
  config.roots = []
  assert.equal((await next.scan()).tracks.length, 0)
  config.roots = [root]
  const fresh = await create().scan()
  assert.equal(fresh.cached, false, 'detaching a root forgets its saved catalog')
})

test('另一目录的隐藏设置不丢失离线曲库，轮询进度不反复启动检查', async t => {
  const { home, root, create, config, file, second } = await setup(t)
  const other = join(home, 'other')
  const extra = join(other, 'other.oga')
  await mkdir(other)
  await writeFile(extra, 'other')
  config.roots.push(other)
  const library = create()
  await library.scan()
  const disk = join(home, 'detached')
  await rename(root, disk)
  assert.equal((await library.scan({ refresh: true })).unavailable, 2)
  config.hiddenTracks = [extra]
  const offline = await library.scan({ refresh: true })
  assert.equal(offline.unavailable, 2)
  assert.equal(offline.tracks.length, 2)
  assert.equal((await library.scan({ current: true, background: true })).scanning, false)
  config.depth = 0
  const shallow = await library.scan({ refresh: true })
  assert.deepEqual(shallow.tracks.map(t => t.path), [file])
  config.depth = 4
  config.hiddenTracks = [extra, file]
  const restart = create()
  const first = await restart.scan({ background: true })
  assert.deepEqual(first.tracks.map(t => t.path), [second])
  const checked = await idle(restart)
  assert.equal(checked.scanning, false)
  assert.equal(checked.unavailable, 1)
  await rename(disk, root)
  assert.equal((await restart.scan({ refresh: true })).unavailable, 0)
})

test('移动硬盘断开、空挂载点和重新连接，保留缓存且能恢复', async t => {
  const { home, root, create, parsed } = await setup(t)
  await create().scan()
  const disk = join(home, 'detached')
  await rename(root, disk)
  const offline = create()
  await offline.scan()
  const result = await idle(offline)
  assert.equal(result.unavailable, 2)
  assert.ok(result.tracks.every(track => track.unavailable))
  assert.equal(result.warnings.length, 1)
  await mkdir(root)
  assert.equal((await offline.scan({ refresh: true })).unavailable, 2)
  await rmdir(root)
  await rename(disk, root)
  const online = await offline.scan({ refresh: true })
  assert.equal(online.unavailable, 0)
  assert.equal(online.tracks.length, 2)
  assert.equal(parsed.length, 2)
})

test('单独清空、全部重置都取消在途任务，并删除主库、日志和内存', async t => {
  const { dir, root, file, create, readMeta } = await setup(t)
  for (const category of ['library', 'all']) {
    const library = create()
    await library.scan({ refresh: true })
    for (const suffix of ['-wal', '-shm', '-journal', '.invalid']) {
      await writeFile(join(dir, 'library.db' + suffix), '')
    }
    const data = await inspectData(dir)
    assert.equal(data.categories.find(c => c.id === 'library').files, 5)
    if (category === 'library') {
      await clearOneCategory({ dir, roots: [root], category, stores: { library } })
    } else {
      await clearAllPluginData({ dir, roots: [root], library, resetData() {} })
    }
    assert.ok(!(await inspectData(dir)).categories.some(c => c.id === 'library'))
    assert.equal((await library.scan()).cached, false)
  }
  let started, finish
  const startedPromise = new Promise(resolve => { started = resolve })
  const gate = new Promise(resolve => { finish = resolve })
  const job = create({ readMeta: async path => { started(); await gate; return readMeta(path) } })
  await job.scan({ rebuild: true, background: true })
  await startedPromise
  await clearOneCategory({ dir, roots: [root], category: 'library', stores: { library: job } })
  finish()
  await wait(30)
  await assert.rejects(readFile(join(dir, 'library.db')), { code: 'ENOENT' })
  assert.equal(await readFile(file, 'utf8'), 'first')
})

test('损坏的索引可以重建，HTTP 提供后台进度和独立清空', async t => {
  const { create, dir, getSettings } = await setup(t)
  await mkdir(dir)
  await writeFile(join(dir, 'library.db'), 'broken')
  const library = create()
  const handle = createRoutes({ settings: { dir, read: getSettings }, library })
  async function request(url, body) {
    const res = fakeRes()
    await handle(fakeReq('/music/' + url, body ? 'POST' : 'GET', {}, body && JSON.stringify(body)), res)
    assert.equal(res.status, 200)
    return res.json()
  }
  assert.equal((await request('library?background=1')).scanning, true)
  assert.equal((await idle(library)).indexError, '')
  assert.equal((await request('library/revision')).progress.processed, 2)
  assert.equal((await request('library/rebuild', {})).scanning, true)
  await idle(library)
  assert.equal((await request('library?current=1')).tracks.length, 2)
  await request('data/clear', { category: 'library' })
  assert.equal((await inspectData(dir)).files, 0)
  assert.equal((await request('library')).cached, false)
})

test('目录监听复用 Folia 过滤与合并，只刷新变化的根目录', async t => {
  const { root, home, config, getSettings } = await setup(t)
  const events = new Map()
  const calls = []
  config.watchFolders = true
  config.roots.push(join(home, 'other'))
  const watcher = createLibraryWatcher({
    getConfig: getSettings, onChange: async roots => calls.push(roots),
    observe(path, _, notify) {
      events.set(path, notify)
      return Object.assign(new EventEmitter(), { close() { events.delete(path) } })
    },
  })
  t.after(watcher.stop)
  await watcher.sync()
  events.get(config.roots[1])('change', 'file.mp3.part')
  events.get(root)('rename', 'new.mp4')
  events.get(root)('change', 'new.oga')
  await wait(1700)
  assert.deepEqual(calls, [[root]])
  watcher.stop()
  assert.equal(events.size, 0)
})

test('标签读取暂时失败时保留上次标题，重启后只重试失败项', async t => {
  const { create, readMeta, file, parsed } = await setup(t)
  await create().scan()
  await writeFile(file, 'after update')
  const failed = create({ readMeta: async (_, retry) => { retry(); return {} } })
  const result = await failed.scan({ refresh: true })
  assert.equal(result.tracks.find(row => row.path === file).title, 'first')
  parsed.length = 0
  const restart = create({ readMeta })
  await restart.scan()
  const final = await idle(restart)
  assert.equal(final.tracks.find(row => row.path === file).title, 'after update')
  assert.deepEqual(parsed, [file])
})

test('两次移入回收站的刷新重叠时，最后一批移除不会把空目录误判为离线', async t => {
  const { create, file, second } = await setup(t)
  const lib = create()
  assert.equal((await lib.scan()).tracks.length, 2)
  await Promise.all([unlink(file), unlink(second)])
  await Promise.all([
    lib.scan({ refresh: true, removedPaths: [file] }),
    lib.scan({ refresh: true, removedPaths: [second] }),
  ])
  const latest = await lib.scan({ current: true })
  assert.deepEqual(latest.offlineRoots, [])
  assert.deepEqual(latest.tracks, [])
  assert.deepEqual((await create().scan({ current: true })).tracks, [])
})

test('并发刷新只确认部分移除时仍保护突然变空的挂载点', async t => {
  const { create, root, file, second } = await setup(t)
  const lib = create()
  await lib.scan()
  await Promise.all([unlink(file), unlink(second)])
  await Promise.all([
    lib.scan({ refresh: true, removedPaths: [file] }),
    lib.scan({ refresh: true, removedPaths: [file] }),
  ])
  const latest = await lib.scan({ current: true })
  assert.deepEqual(latest.offlineRoots, [root])
  assert.ok(latest.tracks.some(row => row.path === second && row.unavailable))
  // 前一轮的移除信息不能跨轮放行下一次空目录。
  assert.deepEqual((await lib.scan({ refresh: true, removedPaths: [second] })).offlineRoots, [root])
})

test('Windows 回收站移除路径与曲库去重使用同一大小写规则', { skip: process.platform !== 'win32' }, async t => {
  const { create, file, second } = await setup(t)
  const lib = create()
  await lib.scan()
  await Promise.all([unlink(file), unlink(second)])
  const latest = await lib.scan({ refresh: true, removedPaths: [file.toUpperCase(), second.replaceAll('\\', '/')] })
  assert.deepEqual(latest.offlineRoots, [])
  assert.deepEqual(latest.tracks, [])
})

test('无变化的后台校验更新进度但不使歌曲快照失效', async t => {
  const { create } = await setup(t)
  await create().scan()
  const lib = create()
  const early = await lib.scan({ background: true })
  const latest = await idle(lib)
  assert.equal(latest.revision, early.revision)
  assert.equal(latest.progress.reused, 2)
  assert.deepEqual(latest.tracks, early.tracks)
})

test('.foliaignore 父子继承、否定、目录剪枝、全部排除和撤销', async t => {
  const { create, root, file, second, parsed } = await setup(t)
  const rules = join(root, '.foliaignore')
  const child = join(root, 'album', '.foliaignore')
  await writeFile(rules, '# comment\n*.oga\n/first.mp4')
  await writeFile(child, '!second.oga')
  const lib = create()
  assert.deepEqual((await lib.scan()).tracks.map(t => t.path), [second])
  assert.deepEqual(parsed, [second])
  await writeFile(rules, 'album/\n*.mp4')
  const empty = await lib.scan({ refresh: true })
  assert.deepEqual(empty.tracks, [])
  assert.deepEqual(empty.offlineRoots, [])
  await unlink(rules)
  const restored = await lib.scan({ refresh: true })
  assert.deepEqual(restored.tracks.map(t => t.path).sort(), [file, second].sort())
})

test('目录封面优先、同图共用缩略图，换图不必重读标签，清缓存后释放', async t => {
  const { create, root, parsed, dir, file, second } = await setup(t)
  const { readCover } = await import('../../src/host/services/media/meta.js')
  const { default: sharp } = await import('sharp')
  const png = join(root, 'cover.png')
  const jpg = join(root, 'cover.jpg')
  const image = await sharp({ create: { width: 400, height: 200, channels: 3, background: 'red' } }).png().toBuffer()
  await writeFile(png, image)
  await writeFile(join(root, 'album', 'cover.png'), image)
  await writeFile(jpg, await sharp(image).jpeg().toBuffer())
  const lib = create()
  assert.equal((await lib.scan()).tracks.find(s => s.path === file).folderCover, 'cover.png')
  const [a, b] = await Promise.all([file, second].map(path => readCover(path, 0, 'cover.png', 128)))
  assert.equal(a, b)
  assert.equal(a.mime, 'image/webp')
  assert.equal((await sharp(a.data).metadata()).width, 128)
  assert.equal((await sharp((await readCover(file, 0, 'cover.png')).data).metadata()).width, 400)
  await clearOneCategory({ dir, roots: [root], category: 'cache', stores: {} })
  assert.notEqual(await readCover(file, 0, 'cover.png', 128), a)
  await unlink(png)
  const updated = await lib.scan({ refresh: true })
  assert.equal(updated.tracks.find(s => s.path === file).folderCover, 'cover.jpg')
  assert.equal(parsed.length, 2)
  await unlink(jpg)
  assert.equal((await lib.scan({ refresh: true })).tracks.find(s => s.path === file).hasCover, false)
  assert.equal(await readCover(file, 0, '../cover.png'), null)
})

test('库内整理不动音乐文件，重建重启保留，整批校验、撤销和清空有效', async t => {
  const { create, dir, file, root } = await setup(t)
  const bytes = await readFile(file)
  const library = create()
  const get = result => result.tracks.find(track => track.path === file)
  const track = get(await library.scan())
  const change = { path: file, mtime: track.mtime, title: '新歌', album: '专辑', albumGroup: '专辑' }
  const version = ''
  await assert.rejects(library.organize({ version, changes: [change, { path: 'outside' }] }))
  assert.equal(get(await idle(library)).title, track.title)
  assert.equal(await library.organize({ version, changes: [change] }), 1)
  await assert.rejects(library.organize({ version, changes: [change] }))
  const rebuilt = await library.scan({ rebuild: true })
  assert.equal(get(rebuilt).title, '新歌')
  assert.equal(get(rebuilt).albumGroup, '专辑')
  assert.equal(get(rebuilt).originalTags.title, track.title)
  assert.ok(get(rebuilt).py.includes('xinge'))
  library.dispose()
  const next = create()
  assert.equal(get(await next.scan()).title, '新歌')
  assert.equal(await next.organize({ version: rebuilt.labelVersion, undo: true }), 1)
  const restored = await idle(next)
  assert.equal(get(restored).title, track.title)
  assert.equal(restored.undoCount, 0)
  assert.deepEqual(await readFile(file), bytes)
  assert.equal((await inspectData(dir)).categories.find(row => row.id === 'settings').files, 2)
  await clearAllPluginData({ library: next, dir, roots: [root] })
  assert.equal((await inspectData(dir)).categories.some(row => row.id === 'settings'), false)
  assert.equal(get(await next.scan()).title, track.title)
  next.dispose()
})

test('目录忽略保留文件，重启仍生效，解除后只刷新指定目录', async t => {
  const { create, config, root, second } = await setup(t)
  let lib = create()
  assert.equal((await lib.scan()).tracks.length, 2)
  config.ignoredFolders = [join(root,'album')]
  assert.equal((await lib.scan({refresh:true})).tracks.length, 1)
  lib.dispose()
  lib = create()
  t.after(() => lib.dispose())
  assert.equal((await lib.scan()).tracks.length,1)
  assert.equal(await readFile(second,'utf8'),'second')
  config.ignoredFolders = []
  assert.equal((await lib.scan({refresh:true,roots:[root]})).tracks.length,2)
})

test('实体随索引重启、移动子目录与重建保留，清空索引后释放', async t => {
  const { create, root, second, dir } = await setup(t)
  const lib = create({readMeta:async()=>({artist:'artist',album:'album'})})
  const first = (await lib.scan()).tracks.find(row=>row.path===second)
  const moved = join(root,'moved')
  await rename(join(root,'album'),moved)
  const load = async library => (await library.scan({refresh:true})).tracks.find(row=>row.path===join(moved,'second.oga'))
  const after = await load(lib)
  assert.equal(after.albumEntityId,first.albumEntityId)
  lib.dispose()
  const next = create({readMeta:async()=>({artist:'artist',album:'album'})})
  assert.equal((await load(next)).albumEntityId,first.albumEntityId)
  await clearOneCategory({dir,roots:[root],category:'library',stores:{library:next}})
  assert.notEqual((await load(next)).albumEntityId,first.albumEntityId)
})

test('同路径换文件后自动字段和封面失效，保留手动字段，迟到写入与撤销不会恢复旧结果', async t => {
  const { create, file } = await setup(t)
  const library = create()
  const get = result => result.tracks.find(track => track.path === file)
  const first = await library.scan()
  const { mtime, size } = get(first)
  const change = { path: file, mtime, size, origin: 'online', title: '匹配标题', album: '匹配专辑', artworkId: 'f'.repeat(64) }
  await library.organize({ version: first.labelVersion, changes: [change] })
  const matched = await idle(library)
  assert.equal(get(matched).artworkId, change.artworkId)
  assert.equal(get(matched).title, change.title)
  await library.organize({ version: matched.labelVersion, changes: [{ path: file, mtime, size, album: '手动专辑' }] })
  const manual = await idle(library)
  await writeFile(file, 'replacement with a new title')
  await assert.rejects(library.organize({ version: manual.labelVersion, changes: [change] }), /歌曲已变更/)
  const refreshed = await library.scan({ refresh: true })
  assert.equal(get(refreshed).title, 'replacement with a new title')
  assert.equal(get(refreshed).album, '手动专辑')
  assert.equal(get(refreshed).artworkId, undefined)
  await library.organize({ version: refreshed.labelVersion, undo: true })
  const undone = get(await idle(library))
  assert.equal(undone.title, 'replacement with a new title')
  assert.notEqual(undone.album, '匹配专辑')
  assert.equal(undone.originalTags, undefined)
  library.dispose()
})

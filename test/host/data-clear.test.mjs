/** 「清空插件数据」唯一真源（host/app/data-clear.js）的单测。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { fakeReq, fakeRes } from '../helpers.mjs'
import { handleDataRoutes } from '../../src/host/http/routes/data.js'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  STORE_OF_CATEGORY,
  categoriesCovered,
  clearAllPluginData,
  clearOneCategory,
} from '../../src/host/app/data-clear.js'
import { CLEARABLE_CATEGORIES } from '../../src/host/services/media/plugin-data.js'

test('plugin-data 允许单独清的每个类别都被映射表解释过（防漂移）', () => {
  assert.deepEqual(categoriesCovered(), [], '新增类别必须在 STORE_OF_CATEGORY 里登记（没有 store 就写 null）')
  for (const category of CLEARABLE_CATEGORIES) {
    assert.ok(category in STORE_OF_CATEGORY, category + ' 没登记')
  }
})

test('未知类别被拒绝，不做任何删除', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-clear-'))
  try {
    await writeFile(join(dir, 'favorites.json'), '[]', 'utf8')
    const result = await clearOneCategory({ dir, roots: [], category: 'settings', stores: {} })
    assert.equal(result.ok, false)
    assert.equal(result.reason, 'BAD_CATEGORY')
    const { readFile } = await import('node:fs/promises')
    assert.equal(await readFile(join(dir, 'favorites.json'), 'utf8'), '[]', '文件必须还在')
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('清一个类别：删文件并让对应 store 失效（顺序不能反）', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-clear-'))
  try {
    await writeFile(join(dir, 'favorites.json'), '[]', 'utf8')
    const calls = []
    const stores = {
      favorites: {
        invalidate() {
          calls.push('invalidate')
        },
      },
    }
    const result = await clearOneCategory({ dir, roots: [], category: 'favorites', stores })
    assert.equal(result.ok, true)
    assert.equal(result.category, 'favorites')
    assert.deepEqual(calls, ['invalidate'])
    assert.deepEqual(result.cleared.removed, ['favorites.json'])
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('没有对应 store 的类别只删文件', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-clear-'))
  try {
    await writeFile(join(dir, 'trash', 'a.mp3').replace(/\\trash.*$/, 'trash.json'), 'x', 'utf8').catch(() => {})
    const result = await clearOneCategory({ dir, roots: [], category: 'trash', stores: {} })
    assert.equal(result.ok, true)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('全量清空后调用 resetData', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-clear-'))
  try {
    await writeFile(join(dir, 'stats.json'), '{}', 'utf8')
    let reset = 0
    const cleared = await clearAllPluginData({ dir, roots: [], resetData: async () => { reset += 1 } })
    assert.equal(reset, 1)
    assert.ok(Array.isArray(cleared.removed))
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})
import { changeNotes, readNotes } from '../../src/host/stores/song-notes.js'
import { readFile } from 'node:fs/promises'
test('歌曲笔记按版本保存、本地迁移、导入去重，清空主文件与备份并拦截旧窗口', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-notes-'))
  try {
    const track = {path: 'C:/Music/sample.flac', title: 'Demo', artist:'A', durationSec:180, size:148}
    const online = {path:'online:navidrome:42',onlineProvider:'navidrome', onlineId:'42',title:'Demo',cookie:'secret'}
    const rows = [track,online].map(track => ({track,tags:['#FOCUS','focus'],comments:[{text:'标记',at:92.234},{text:'',at:0}]}))
    const added = await changeNotes(dir,{op:'import',revision:'',rows})
    assert.equal(added.rows.length,2)
    assert.deepEqual(added.rows[0].tags,['FOCUS'])
    assert.equal(added.rows[0].comments[0].at,92.2)
    assert.equal(await changeNotes(dir,{op:'import',revision:'',rows}),null)
    const src = async f => readFile('src/client/components/library/'+f+'.js','utf8')
    const api = Function((await src('tools.bundle')) + (await src('portable')) + (await src('song-notes')) +
      ';function mpLibraryTools(){return createLibraryTools()} return {mpReadNotes,mpWriteNotes}')()
    const output = api.mpWriteNotes(added.rows)
    assert.doesNotMatch(output.content,/secret|C:\//)
    const moved = api.mpReadNotes(output.content, [{ ...track, path: 'E:/new/sample.flac' }])
    assert.equal(moved.skip,0)
    assert.equal(moved.rows[0].track.path, 'E:/new/sample.flac')
    const merged = await changeNotes(dir,{op:'import',revision:added.revision, rows:api.mpReadNotes(output.content,[track]).rows})
    assert.equal(merged.rows[0].comments.length,2)
    const deleted = await changeNotes(dir,{op:'delete',revision:merged.revision,rows:[{track,tags:['FOCUS'],id:merged.rows[0].comments[0].id}]})
    assert.equal(deleted.rows[0].comments.length,1)
    assert.ok((await readFile(join(dir,'song-notes.json.bak'))).length)
    await clearOneCategory({dir,roots:[],category:'notes',stores:{}})
    assert.equal((await readNotes(dir)).rows.length,0)
    assert.equal(await changeNotes(dir,{op:'import',revision:deleted.revision,rows}),null)
    await changeNotes(dir,{op:'import',revision:'',rows})
    await clearAllPluginData({dir,roots:[],resetData:async()=>{}})
    assert.equal((await readNotes(dir)).rows.length,0)
  } finally { await rm(dir,{recursive:true,force:true}) }
})

test('两个窗口同时保存时刻时只接受一份，另一个收到版本冲突提示', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-notes-api-'))
  try {
    const ctx = { settings: {dir}, trash: {dir:join(dir, 'trash')} }
    async function call(body) {
      const res = fakeRes()
      const method = body ? 'POST' : 'GET'
      const req = fakeReq('/music/notes',method,{},body ? JSON.stringify(body) : '')
      assert.equal(await handleDataRoutes(ctx,req,res,{method,pathname:'/notes'}),true)
      return res
    }
    const empty = (await call()).json()
    const save = text => call({ op: 'save', revision: empty.revision,
      rows:[{ track:{ path:'C:/demo.flac' }, comments:[{ text, at:12.3 }] }] })
    const results = await Promise.all([save('A'),save('B')])
    assert.deepEqual(results.map(res => res.status).sort(), [200,409])
    const notes = (await call()).json()
    assert.equal(notes.rows[0].comments.length,1)
    assert.equal(notes.revision,results.find(res => res.status === 200).json().revision)
  } finally { await rm(dir,{recursive:true,force:true}) }
})

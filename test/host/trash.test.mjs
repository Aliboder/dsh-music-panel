import assert from 'node:assert/strict'
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { createRoutes } from '../../src/host/http/routes.js'
import { fakeReq, fakeRes, tempWav } from '../helpers.mjs'

const file = await tempWav('song.wav', 1)
const root = dirname(file)
const home = join(root, 'dsh-home')
await mkdir(home, { recursive: true })

const settings = {
  read: async () => ({ roots: [root], depth: 2, extensions: ['wav'] }),
  write: async (patch) => ({ roots: [root], depth: 4, extensions: ['wav'], ...patch }),
  home,
  dir: home,
  file: join(home, 'settings.json'),
}
const handle = createRoutes({ settings })

function post(url, body) {
  return fakeReq(url, 'POST', { 'content-type': 'application/json' }, JSON.stringify(body))
}

// A stale client must never move files after the old vague confirmation.
let res = fakeRes()
await handle(post('/music/remove', { paths: [file] }), res)
assert.equal(res.status, 400)
assert.equal(res.json().error.code, 'CONFIRM_REQUIRED')
assert.ok((await stat(file)).isFile())

// Explicitly moving to trash records the original path.
res = fakeRes()
await handle(post('/music/remove', { paths: [file, file], confirm: 'move-to-trash' }), res)
assert.equal(res.status, 200)
assert.equal(res.json().moved.length, 1)
assert.deepEqual(res.json().failed, [])
await assert.rejects(stat(file))

res = fakeRes()
await handle(fakeReq('/music/trash'), res)
assert.equal(res.status, 200)
const entries = res.json().entries
assert.equal(entries.length, 1)
assert.equal(entries[0].originalPath, file)
assert.equal(entries[0].name, 'song.wav')
const id = entries[0].id

// Restore puts the file back where it came from.
res = fakeRes()
await handle(post('/music/trash/restore', { id }), res)
assert.equal(res.status, 200)
assert.equal(res.json().path, file)
assert.equal((await stat(file)).isFile(), true)

res = fakeRes()
await handle(fakeReq('/music/trash'), res)
assert.deepEqual(res.json().entries, [])

// Restoring the same entry again is a 404.
res = fakeRes()
await handle(post('/music/trash/restore', { id }), res)
assert.equal(res.status, 404)

// Path traversal is refused.
res = fakeRes()
await handle(post('/music/trash/restore', { id: '../settings.json' }), res)
assert.equal(res.status, 400)
assert.equal(res.json().error.code, 'BAD_ID')

// Missing id is a 400.
res = fakeRes()
await handle(post('/music/trash/restore', {}), res)
assert.equal(res.status, 400)

// Bulk restore uses the displayed ids, preserves collisions and leaves
// unresolvable legacy entries in the bin for manual recovery.
const second = join(root, 'song..live.wav')
const original = await readFile(file)
await writeFile(second, 'second')
res = fakeRes()
await handle(post('/music/remove', { paths: [file, second], confirm: 'move-to-trash' }), res)
assert.deepEqual(res.json().moved, [file, second])
await writeFile(file, 'new content')
await writeFile(join(home, 'trash', 'legacy.wav'), 'unknown path')
res = fakeRes()
await handle(fakeReq('/music/trash'), res)
const ids = res.json().entries.map(item => item.id)
assert.equal(ids.length, 3)
res = fakeRes()
await handle(fakeReq('/music/trash?summary=1'), res)
assert.equal(res.json().count, 3, 'sidecars do not count as music')
await writeFile(join(home, 'trash', 'late.wav'), 'new arrival')
res = fakeRes()
await handle(post('/music/trash/restore', { ids: [...ids, ...ids] }), res)
assert.equal(res.status, 200)
assert.equal(res.json().restored.length, 2)
assert.deepEqual(res.json().failed.map(item => item.id), ['legacy.wav'])
assert.equal(await readFile(file, 'utf8'), 'new content')
assert.deepEqual(await readFile(join(root, 'song (restored).wav')), original)
assert.equal(await readFile(second, 'utf8'), 'second')
res = fakeRes()
await handle(fakeReq('/music/trash'), res)
assert.deepEqual(res.json().entries.map(item => item.id).sort(), ['late.wav', 'legacy.wav'])

// The original filename fits on disk, but adding the trash id, metadata extension or
// collision suffix would exceed a filesystem component. Keep every existing copy intact.
const longName = 't'.repeat(237) + '🎵🎵🎵.wav'
const longPath = join(root, longName)
async function moveLong(contents) {
  await writeFile(longPath, contents)
  const response = fakeRes()
  await handle(post('/music/remove', { paths: [longPath], confirm: 'move-to-trash' }), response)
  assert.deepEqual(response.json().failed, [])
  const listing = fakeRes()
  await handle(fakeReq('/music/trash'), listing)
  const entry = listing.json().entries.find(row => row.originalPath === longPath)
  assert.equal(entry.name, longName)
  assert.ok(entry.id.isWellFormed())
  assert.equal(await readFile(join(home, 'trash', entry.id), 'utf8'), contents)
  return entry.id
}
async function recover(id) {
  const response = fakeRes()
  await handle(post('/music/trash/restore', { id }), response)
  assert.equal(response.status, 200)
  return response.json().path
}
assert.equal(await recover(await moveLong('original long file')), longPath)
assert.equal(await readFile(longPath, 'utf8'), 'original long file')
const longId = await moveLong('first long file')
const anotherId = await moveLong('second long file')
await writeFile(longPath, 'current long file')
const firstCopy = await recover(longId)
const secondCopy = await recover(anotherId)
assert.match(firstCopy, / \(restored\)\.wav$/)
assert.match(secondCopy, / \(restored 2\)\.wav$/)
assert.ok(firstCopy.isWellFormed() && secondCopy.isWellFormed())
assert.equal(await readFile(firstCopy, 'utf8'), 'first long file')
assert.equal(await readFile(secondCopy, 'utf8'), 'second long file')
assert.equal(await readFile(longPath, 'utf8'), 'current long file')
console.log('trash.test.mjs ok')


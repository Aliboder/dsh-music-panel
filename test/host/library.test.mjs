import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createLibrary } from '../../src/host/services/media/library.js'
import { createSettings } from '../../src/host/stores/settings.js'
import { createRoutes } from '../../src/host/http/routes.js'
import { inspectData } from '../../src/host/services/media/plugin-data.js'
import { clearAllPluginData } from '../../src/host/app/data-clear.js'
import { fakeReq, fakeRes, wavBuffer } from '../helpers.mjs'

const root = await mkdtemp(join(tmpdir(), 'dsh-music-lib-'))
await writeFile(join(root, 'one.wav'), wavBuffer(1))
await writeFile(join(root, 'notes.txt'), 'not audio')
await mkdir(join(root, 'sub'))
await writeFile(join(root, 'sub', 'two.wav'), wavBuffer(1))
await mkdir(join(root, '.hidden'))
await writeFile(join(root, '.hidden', 'nope.wav'), wavBuffer(1))

const library = createLibrary({
  getSettings: async () => ({ roots: [root], depth: 4, extensions: ['wav'] }),
})
const result = await library.scan()

assert.equal(result.tracks.length, 2, 'only visible .wav files are scanned')
assert.deepEqual(
  result.tracks.map((track) => track.name).sort(),
  ['one.wav', 'two.wav'],
)
assert.equal(result.tracks[0].title, 'one', 'missing tags fall back to the file name')
assert.equal(result.tracks[0].ext, 'wav')
assert.equal(result.empty, false)
assert.equal(result.warnings.length, 0)

// Depth 0 stays in the selected folder.
const shallow = createLibrary({
  getSettings: async () => ({ roots: [root], depth: 0, extensions: ['wav'] }),
})
const shallowResult = await shallow.scan()
assert.equal(shallowResult.tracks.length, 1)
assert.equal(shallowResult.tracks[0].title, 'one')

// No roots configured is a valid empty answer, not an error.
const none = createLibrary({ getSettings: async () => ({ roots: [], depth: 4, extensions: ['wav'] }) })
const noneResult = await none.scan()
assert.equal(noneResult.tracks.length, 0)
assert.equal(noneResult.empty, true)

// A missing root is reported as a warning.
const missing = createLibrary({
  getSettings: async () => ({ roots: [join(root, 'gone')], depth: 1, extensions: ['wav'] }),
})
const missingResult = await missing.scan()
assert.equal(missingResult.tracks.length, 0)
assert.equal(missingResult.warnings.length, 1)

// The ordinary library action changes scan visibility, including warm scans,
// and never moves or rewrites a file. Reopening the profile keeps the choice.
const dshHome = join(root, '.dsh')
const settings = createSettings({ dshHome })
await settings.write({ roots: [root] })
const local = createLibrary({ getSettings: settings.read })
const handle = createRoutes({ settings, library: local })
async function save(patch) {
  const res = fakeRes()
  await handle(fakeReq('/music/config', 'POST', { 'content-type': 'application/json' }, JSON.stringify(patch)), res)
  assert.equal(res.status, 200)
  return res.json().config
}
const one = join(root, 'one.wav')
const two = join(root, 'sub', 'two.wav')
assert.equal((await local.scan()).tracks.length, 2)
assert.deepEqual((await save({ hideTracks: [one, one, join(root, '..', 'outside.wav')] })).hiddenTracks, [one])
assert.deepEqual((await local.scan()).tracks.map(t => t.path), [two])
assert.deepEqual((await local.scan({ refresh: true })).tracks.map(t => t.path), [two])
assert.deepEqual((await createSettings({ dshHome }).read()).hiddenTracks, [one])
assert.deepEqual(await readFile(one), wavBuffer(1))
await assert.rejects(stat(join(settings.dir, 'trash')), { code: 'ENOENT' })
await save({ restoreHiddenTracks: true })
assert.equal((await local.scan()).tracks.length, 2)
await Promise.all([save({ hideTracks: [one] }), save({ hideTracks: [two] })])
assert.equal((await local.scan()).tracks.length, 0)
await save({ roots: [] })
assert.deepEqual((await save({ roots: [root] })).hiddenTracks, [])
await save({ hideTracks: [one] })
await save({ hideTracks: [two] })
assert.equal((await inspectData(settings.dir)).categories.find(c => c.id === 'settings').files, 2)
await clearAllPluginData({ dir: settings.dir, roots: [], resetData: settings.reset })
assert.deepEqual((await settings.read()).hiddenTracks, [])
assert.deepEqual((await createSettings({ dshHome }).read()).hiddenTracks, [])
await assert.rejects(stat(settings.file + '.bak'), { code: 'ENOENT' })
assert.deepEqual(await readFile(two), wavBuffer(1))
console.log('library.test.mjs ok')


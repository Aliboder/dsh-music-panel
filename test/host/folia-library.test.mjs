import assert from 'node:assert/strict'
import { EMBEDDED_METADATA_VERSION, planImport } from '../../src/host/vendor/local-library-folia/scan.bundle.mjs'

const fixture = (entries) => ({
  name: 'root',
  async *values() {
    for (const [name, size] of Object.entries(entries)) {
      yield { name, kind: 'file', getFile: async () => ({ name, size, lastModified: 123 }) }
    }
  },
})
const first = await planImport(fixture({ 'a.oga': 10, 'b.mp4': 12, 'c.flac': 14 }), [], null)
assert.equal(first.changedEntries.length, 3)
const songs = first.changedEntries.map(({ relativePath }) => ({
  filePath: relativePath, id: relativePath, embeddedMetadataVersion: EMBEDDED_METADATA_VERSION,
}))
const next = await planImport(fixture({ 'a.oga': 10, 'b.mp4': 22, 'd.wav': 13 }), songs, first.snapshot)
assert.deepEqual(next.changedEntries.map(entry => entry.file.name), ['b.mp4', 'd.wav'])
assert.deepEqual(next.reusedSongs.map(entry => entry.id), ['root/a.oga'])
assert.deepEqual(next.removedSongs.map(entry => entry.id), ['root/c.flac'])
await assert.rejects(planImport({ async *values() { throw new Error('offline') } }, songs, first.snapshot),
  { name: 'LocalFolderUnavailableError', reason: 'unreadable' })
console.log('folia-library.test.mjs ok')

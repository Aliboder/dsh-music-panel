import assert from 'node:assert/strict'
import module from 'node:module'

let musicMetadataResolved = false
const stubUrl = 'data:text/javascript,export const parseFile = async () => ({}); export const selectCover = () => null;'

module.registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'music-metadata') {
      musicMetadataResolved = true
      return { url: stubUrl, shortCircuit: true }
    }
    return nextResolve(specifier, context)
  },
})

await import('../../src/host/services/media/meta.js')
await import('../../src/host/services/lyrics/lyrics.js')

assert.equal(
  musicMetadataResolved,
  false,
  'importing host modules must not load music-metadata eagerly',
)
console.log('meta-lazy-load.test.mjs ok')

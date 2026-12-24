import assert from 'node:assert/strict'
import { rmSync } from 'node:fs'
import { mkdtemp, writeFile } from 'node:fs/promises'
import { registerHooks } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import NodeID3 from 'node-id3'

// Observe the real entry graph, including any future static imports outside
// meta.js and lyrics.js. Fail the first resolution to exercise the retry path.
let resolutions = 0
const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'music-metadata') {
      resolutions++
      if (resolutions === 1) throw new TypeError('initDebug is not a function')
    }
    return nextResolve(specifier, context)
  },
})

const home = await mkdtemp(join(tmpdir(), 'dsh-music-activation-'))
// apply() starts cache initialization without returning its promise. Let Node
// drain the pending writes before deleting this test process's temporary home.
process.once('exit', () => rmSync(home, { recursive: true, force: true }))
const disposers = []
try {
  const { apply } = await import('../../index.js')
  const { readTrackMeta, readCover } = await import('../../src/host/services/media/meta.js')
  const { readEmbeddedLyrics } = await import('../../src/host/services/lyrics/lyrics.js')
  const tools = new Set()
  let handler
  apply({
    effect(run) {
      const dispose = run()
      if (typeof dispose === 'function') disposers.push(dispose)
    },
    webServer: { register(route) { handler = route.handler } },
    get(key) {
      if (key === 'tools') return { register(tool) { tools.add(tool.name) } }
    },
  }, { dshHome: home })
  assert.equal(typeof handler, 'function')
  assert.ok(tools.has('music_control') && tools.has('music_diagnostics'))
  assert.equal(resolutions, 0, 'activation must not resolve music-metadata')

  const file = join(home, 'sample.mp3')
  const picture = Buffer.from('89504e470d0a1a0a', 'hex')
  const tags = NodeID3.create({
    title: 'Sample',
    image: { mime: 'image/png', type: { id: 3 }, description: '', imageBuffer: picture },
    unsynchronisedLyrics: { language: 'eng', text: '[00:01.00]First line' },
  })
  await writeFile(file, tags)
  let retries = 0
  const fallback = await readTrackMeta(file, () => { retries++ })
  assert.equal(fallback.title, '', 'a loader error uses the normal empty fallback')
  assert.equal(retries, 1, 'a loader error must mark the index entry for retry')
  assert.equal(resolutions, 1)
  const [meta, cover, lyrics] = await Promise.all([
    readTrackMeta(file, () => { retries++ }), readCover(file, 1), readEmbeddedLyrics(file),
  ])
  assert.equal(resolutions, 2, 'all three readers share the retry')
  assert.equal(meta.title, 'Sample')
  assert.equal(retries, 1, 'successful reads can be cached')
  assert.deepEqual(cover?.data, picture)
  assert.equal(lyrics?.lines[0].text, 'First line')
} finally {
  hooks.deregister()
  for (const dispose of disposers.reverse()) await dispose()
}
console.log('meta-lazy-load.test.mjs ok')

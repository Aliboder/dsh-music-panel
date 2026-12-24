import assert from 'node:assert/strict'
import { readTrackMeta } from '../../src/host/services/media/meta.js'
import { tempWav } from '../helpers.mjs'

const file = await tempWav('meta-one.wav', 1)
const meta = await readTrackMeta(file)

assert.equal(meta.hasCover, false, 'a raw WAV has no cover')
assert.equal(meta.sampleRate, 44100)
assert.ok(meta.durationSec > 0.9 && meta.durationSec < 1.1, `duration ${meta.durationSec} should be ~1s`)
assert.equal(typeof meta.title, 'string')

// A missing file degrades to the empty shape instead of throwing.
const missing = await readTrackMeta('Z:/definitely/not/here.wav')
assert.equal(missing.title, '')
assert.equal(missing.durationSec, 0)
assert.equal(missing.hasCover, false)


import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { readCover } from '../../src/host/services/media/meta.js'
import { hasLegacyId3Tags, repairLatin1DecodedGbkText } from '../../src/host/vendor/local-library-folia/scan.bundle.mjs'
assert.equal(hasLegacyId3Tags(['vorbis']), false)
assert.equal(hasLegacyId3Tags(['ID3v2.3']), true)
for (const tag of ['中文', 'Björk', 'Café']) assert.equal(repairLatin1DecodedGbkText(tag), tag)
const sample = await mkdtemp(join(tmpdir(), 'dsh-metadata-'))
try {
  // Metadata only, no audio frames. A wrongly labelled image with an invalid declared size.
  const flac = join(sample, 'picture.FLAC')
  const jpeg = Buffer.from('ffd8ffe000104a46494600010100000100010000ffd9', 'hex')
  const picture = Buffer.alloc(32)
  picture.writeUInt32BE(77)
  picture.writeUInt32BE(1, 28)
  const raw = Buffer.concat([Buffer.from('fLaC'), Buffer.from([0, 0, 0, 34]), Buffer.alloc(34),
    Buffer.from([134, 0, 0, picture.length + jpeg.length]), picture, jpeg])
  await writeFile(flac, raw)
  const cover = await readCover(flac, 1)
  assert.equal(cover?.mime, 'image/jpeg')
  assert.deepEqual(cover.data, jpeg)
  assert.equal((await readTrackMeta(flac)).hasCover, true)
  assert.deepEqual(await readFile(flac), raw)
  const mp3 = join(sample, 'legacy.mp3')
  const id3 = Buffer.from('4944330300000000000f5449543200000005000000d6d0cec4', 'hex')
  await writeFile(mp3, Buffer.concat([id3,Buffer.alloc(512)]))
  assert.equal((await readTrackMeta(mp3)).title, '中文')
} finally { await rm(sample, { recursive: true, force: true }) }
console.log('meta.test.mjs ok')

import assert from 'node:assert/strict'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { serializeLrc, shiftLrc, writeEmbeddedLyrics } from '../../src/host/services/lyrics/lyrics-write.js'
import { readTags } from '../../src/host/services/media/tags.js'
import { flacBuffer, mp3Buffer } from '../helpers.mjs'
import { parseFile, updateFile } from 'music-metadata'
import { readEmbeddedLyrics } from '../../src/host/services/lyrics/lyrics.js'

// Timestamps move by the requested offset.
assert.equal(shiftLrc('[00:01.00]a', 500), '[00:01.50]a')
assert.equal(shiftLrc('[00:10.00]a\n[00:20.00]b', 1500), '[00:11.50]a\n[00:21.50]b')
assert.equal(shiftLrc('[00:00.50]a', -1000), '[00:00.00]a', 'negative times clamp to zero')
assert.equal(shiftLrc('no stamps', 1000), 'no stamps')
assert.equal(shiftLrc('[01:02.34]x', 0), '[01:02.34]x')

// Parsed lines round-trip back to LRC, including translations.
assert.equal(
  serializeLrc([
    { time: 1.23, text: 'a', translation: '' },
    { time: 2, text: 'b', translation: 'c' },
  ]),
  '[00:01.23]a\n[00:02.00]b\n[00:02.00]c',
)
assert.equal(serializeLrc([{ time: -1, text: 'plain', translation: '' }]), 'plain')

// Formats without a safe JS writer are refused instead of corrupted.
await assert.rejects(writeEmbeddedLyrics('D:/x.m4a', '[00:00.00]a'), /不支持/)

// Enhanced LRC survives the MP3 USLT writer byte-for-byte: the local parser
// needs the angle-bracket word stamps to rebuild word timing.
const dir = await mkdtemp(join(tmpdir(), 'dsh-lyrics-write-'))
const mp3 = join(dir, 'word.mp3')
await writeFile(mp3, mp3Buffer())
const enhanced = '[00:01.00]<00:01.00>晴<00:01.50>天<00:02.00>'
await writeEmbeddedLyrics(mp3, enhanced)
const written = await readTags(mp3)
assert.equal(written.format, 'id3')
assert.equal(written.tags.lyrics, enhanced)

// SYLT used to win over newly calibrated USLT, including a matching USLT.
await updateFile(mp3, { lyrics: [
  { language: 'chi', text: enhanced },
  { language: 'chi', timeStampFormat: 2, syncText: [{ text: 'old', timestamp: 2500 }] },
] })
assert.equal((await readEmbeddedLyrics(mp3)).lines[0].text, 'old')
assert.equal(await writeEmbeddedLyrics(mp3, enhanced), 'id3')
assert.ok(!(await parseFile(mp3)).native['ID3v2.4'].some(tag => tag.id === 'SYLT'))
assert.equal((await readEmbeddedLyrics(mp3)).raw, enhanced)

const flac = join(dir, 'alias.flac')
await writeFile(flac, flacBuffer())
await updateFile(flac, { native: { SYNCEDLYRICS: '[00:00.00]old', UNSYNCEDLYRICS: 'stale', LYRICIST: 'Writer' } })
assert.equal(await writeEmbeddedLyrics(flac, enhanced), 'flac')
const comments = (await parseFile(flac)).native.vorbis
assert.ok(!comments.some(tag => ['SYNCEDLYRICS', 'UNSYNCEDLYRICS'].includes(tag.id)))
assert.ok(comments.some(tag => tag.id === 'LYRICIST' && tag.value === 'Writer'))
assert.equal((await readEmbeddedLyrics(flac)).raw, enhanced)

const broken = join(dir, 'broken.mp3')
const original = Buffer.from('49443303000000000100', 'hex')
await writeFile(broken, original)
await assert.rejects(writeEmbeddedLyrics(broken, enhanced))
assert.deepEqual(await readFile(broken), original)
assert.deepEqual((await readdir(dir)).sort(), ['alias.flac', 'broken.mp3', 'word.mp3'])
await rm(dir, { recursive: true, force: true })
console.log('lyrics-write.test.mjs ok')


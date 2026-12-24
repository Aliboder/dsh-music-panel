import assert from 'node:assert/strict'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { parseFile, updateFile } from 'music-metadata'
import { readReplayGain } from '../../src/host/services/media/replaygain.js'
import { flacBuffer, mp3Buffer } from '../helpers.mjs'
import {
  MAX_FIELD_LENGTH,
  MAX_LYRICS_LENGTH,
  TAG_FIELDS,
  formatOf,
  normalizeTags,
  readTags,
  validateTags,
  writeTags,
} from '../../src/host/services/media/tags.js'

assert.equal(TAG_FIELDS.length, 12, 'twelve editable tag fields')

assert.equal(formatOf('song.flac'), 'flac')
assert.equal(formatOf('song.FLAC'), 'flac')
assert.equal(formatOf('song.mp3'), 'id3')
assert.equal(formatOf('song.MP3'), 'id3')
assert.equal(formatOf('song.m4a'), null, 'unsupported containers are refused')

const normalized = normalizeTags({ title: 'x', lyrics: 'lrc', extra: 'nope', artist: 5 })
assert.equal(Object.keys(normalized).length, 12, 'only the editable fields survive')
assert.equal(normalized.title, 'x')
assert.equal(normalized.artist, '', 'non-string values collapse to empty')
assert.equal(normalized.extra, undefined)
assert.equal(validateTags(normalized), null)

assert.match(validateTags(normalizeTags({ title: 'x'.repeat(MAX_FIELD_LENGTH + 1) })), /超长/)
assert.equal(validateTags(normalizeTags({ title: 'x'.repeat(MAX_FIELD_LENGTH) })), null)
assert.match(validateTags(normalizeTags({ lyrics: 'x'.repeat(MAX_LYRICS_LENGTH + 1) })), /超长/)
assert.equal(validateTags(normalizeTags({ lyrics: 'x'.repeat(MAX_LYRICS_LENGTH) })), null)

// Real files: every field round-trips through the writer and reads back the same.
const dir = await mkdtemp(join(tmpdir(), 'dsh-tags-'))
const lrc = '[00:01.00]<00:01.00>晴<00:01.50>天<00:02.00>\n[00:03.50]第二行'
const edited = {
  title: '标题',
  artist: 'A / B',
  album: 'Album',
  year: '2020-05-01',
  track: '3/12',
  disc: '1',
  genre: 'Rock',
  albumArtist: 'AA',
  composer: 'Composer',
  lyricist: 'Lyricist',
  comment: '评论',
  lyrics: lrc,
}
for (const [name, bytes, format, custom] of [
  ['song.mp3', mp3Buffer(), 'id3', 'TXXX:CUSTOM'],
  ['song.flac', flacBuffer(), 'flac', 'CUSTOM'],
]) {
  const file = join(dir, name)
  await writeFile(file, bytes)
  // A tag the editor does not know, plus ReplayGain, must survive every edit.
  await updateFile(file, {
    replayGainTrackGain: '-6.60 dB',
    replayGainTrackPeak: '0.988',
    native: { [custom]: 'keep me' },
  })

  const empty = await readTags(file)
  assert.equal(empty.format, format)
  for (const field of TAG_FIELDS) assert.equal(empty.tags[field], '', `${name}: ${field} starts empty`)

  const written = await writeTags(file, { ...edited, track: '03/12' })
  assert.deepEqual(written.tags, edited, `${name}: all fields read back, the track number without its leading zero`)
  assert.deepEqual((await readTags(file)).tags, edited)

  const retitled = await writeTags(file, { ...edited, title: 'Other' })
  assert.deepEqual(retitled.tags, { ...edited, title: 'Other' }, `${name}: one edited field leaves the others alone`)

  await assert.rejects(writeTags(file, { ...edited, track: 'A1' }), { code: 'INVALID_TAGS' })
  assert.equal((await readTags(file)).tags.track, '3/12', `${name}: a refused edit changes nothing`)

  const cleared = await writeTags(file, {})
  for (const field of TAG_FIELDS) assert.equal(cleared.tags[field], '', `${name}: ${field} is removed`)

  const meta = await parseFile(file)
  const tags = Object.values(meta.native).flat()
  assert.ok(tags.some((tag) => tag.id === custom && tag.value === 'keep me'), `${name}: unknown tags are kept`)
  assert.deepEqual(await readReplayGain(file), { trackGain: -6.6, albumGain: null, trackPeak: 0.988, albumPeak: null })
  if (format === 'id3') assert.deepEqual(meta.format.tagTypes, ['ID3v2.4'], 'MP3 tags are written as ID3v2.4')
}
assert.deepEqual((await readdir(dir)).sort(), ['song.flac', 'song.mp3'], 'no temp file is left behind')

// Edit v2.3 without replacing application-owned frames.
function id3v23Frame(id, body) {
  const header = Buffer.alloc(10)
  header.write(id, 0, 'latin1')
  header.writeUInt32BE(body.length, 4)
  return Buffer.concat([header, body])
}
const frames = Buffer.concat([
  id3v23Frame('TIT2', Buffer.from('\0Old', 'latin1')),
  id3v23Frame('TXXX', Buffer.from('\0CUSTOM\0keep me', 'latin1')),
  id3v23Frame('COMM', Buffer.from('\0engMusicMatch\0play count', 'latin1')),
  id3v23Frame('PRIV', Buffer.from('com.example\0\x01\x02\x03', 'latin1')),
])
const id3v23Header = Buffer.from([0x49, 0x44, 0x33, 3, 0, 0, 0, 0, 0, 0])
for (let i = 0; i < 4; i++) id3v23Header[9 - i] = (frames.length >> (7 * i)) & 0x7f
const legacy = join(dir, 'legacy.mp3')
await writeFile(legacy, Buffer.concat([id3v23Header, frames, mp3Buffer()]))
assert.deepEqual((await parseFile(legacy)).format.tagTypes, ['ID3v2.3'])
await writeTags(legacy, { ...(await readTags(legacy)).tags, title: 'New' })
const saved = await parseFile(legacy)
assert.deepEqual(saved.format.tagTypes, ['ID3v2.3'])
assert.equal(saved.common.title, 'New')
const kept = saved.native['ID3v2.3']
assert.ok(kept.some(tag => tag.id === 'TXXX:CUSTOM' && tag.value === 'keep me'))
assert.ok(kept.some(tag => tag.id === 'PRIV'))
assert.ok(kept.some(tag => tag.id === 'COMM' && tag.value.descriptor === 'MusicMatch' && tag.value.text === 'play count'))
assert.deepEqual((await readFile(legacy)).subarray(-mp3Buffer().length), mp3Buffer())

// A standalone ID3v1 footer cannot be edited directly. Keep the fields when converting.
const id3v1 = Buffer.alloc(128)
id3v1.write('TAGOld')
id3v1.write('Artist', 33)
id3v1[127] = 255
const old = join(dir, 'footer.mp3')
await writeFile(old, Buffer.concat([mp3Buffer(), id3v1]))
assert.equal((await readTags(old)).tags.artist, 'Artist')
await writeTags(old, { ...(await readTags(old)).tags, title: '新标题' })
const migrated = await parseFile(old)
assert.deepEqual(migrated.format.tagTypes, ['ID3v2.4'])
assert.equal(migrated.common.artist, 'Artist')
assert.equal(migrated.common.title, '新标题')
assert.deepEqual((await readFile(old)).subarray(-mp3Buffer().length), mp3Buffer())

// #42: clearing ID3v2 fields must not reveal stale values from a trailing ID3v1.
// A field only present in the footer is migrated. The existing ID3v2 tag, its
// private frames and the audio payload survive. A no-op leaves the footer alone.
for (const version of [3, 4]) {
  const mixed = join(dir, 'mixed-' + version + '.mp3')
  const footer = Buffer.from(id3v1)
  footer.write('Footer album', 63)
  await writeFile(mixed, mp3Buffer())
  await updateFile(mixed, {
    title: 'New title', artist: 'New artist', native: { 'TXXX:CUSTOM': 'keep me' },
    comments: [{ language: 'eng', descriptor: 'MusicMatch', text: 'special' }],
  }, { id3Version: version })
  const before = Buffer.concat([await readFile(mixed), footer])
  await writeFile(mixed, before)
  const { tags } = await readTags(mixed)
  assert.equal(tags.title, 'New title')
  assert.equal(tags.album, 'Footer album')
  await writeTags(mixed, tags)
  assert.deepEqual(await readFile(mixed), before)
  await writeTags(mixed, { ...tags, lyrics: lrc })
  assert.deepEqual((await readFile(mixed)).subarray(-footer.length), footer, 'lyrics do not touch the legacy footer')
  await writeFile(mixed, before)
  const next = { ...tags, title: '', artist: '' }
  await writeTags(mixed, next)
  assert.deepEqual((await readTags(mixed)).tags, next)
  const meta = await parseFile(mixed)
  const kind = 'ID3v2.' + version
  assert.deepEqual(meta.format.tagTypes, [kind])
  assert.ok(meta.native[kind].some(t => t.id === 'TXXX:CUSTOM' && t.value === 'keep me'))
  assert.ok(meta.native[kind].some(t => t.id === 'COMM' && t.value.descriptor === 'MusicMatch' && t.value.text === 'special'))
  assert.deepEqual((await readFile(mixed)).subarray(-mp3Buffer().length), mp3Buffer())

  // The only change was clearing the album supplied by v1. No v2 rewriting is needed.
  await writeFile(mixed, before)
  await writeTags(mixed, { ...tags, album: '' })
  assert.deepEqual(await readFile(mixed), before.subarray(0, -footer.length))
}

const v22 = join(dir, 'old-v22.mp3')
// ID3v2.2, one TT2 frame containing "Old".
await writeFile(v22, Buffer.concat([Buffer.from('4944330200000000000a545432000004004f6c64', 'hex'), mp3Buffer()]))
assert.equal((await readTags(v22)).tags.title, 'Old')
await writeTags(v22, { ...(await readTags(v22)).tags, album: 'Album' })
assert.deepEqual((await parseFile(v22)).format.tagTypes, ['ID3v2.4'])
assert.equal((await readTags(v22)).tags.title, 'Old')
assert.deepEqual((await readFile(v22)).subarray(-mp3Buffer().length), mp3Buffer())

const multi = join(dir, 'multi.flac')
await writeFile(multi, flacBuffer())
const jpeg = Buffer.from('ffd8ffe000104a46494600010100000100010000ffd9', 'hex')
await updateFile(multi, {
  native: { DESCRIPTION: '163 key: sample' }, genres: ['A', 'B'],
  picture: [{ format: 'image/jpeg', type: 'Cover (back)', description: 'back', data: jpeg }],
})
await writeTags(multi, { ...(await readTags(multi)).tags, comment: 'notes', title: 'track' })
const changed = await parseFile(multi)
assert.deepEqual(changed.common.genres, ['A', 'B'])
assert.equal(changed.common.picture[0]?.type, 'Cover (back)')
assert.deepEqual(Buffer.from(changed.common.picture[0].data), jpeg)
assert.ok(changed.native.vorbis.some(t => t.id === 'DESCRIPTION' && t.value === '163 key: sample'))

assert.deepEqual(await readReplayGain(join(dir, 'missing.flac')), {
  trackGain: null,
  albumGain: null,
  trackPeak: null,
  albumPeak: null,
})

await rm(dir, { recursive: true, force: true })
console.log('tags.test.mjs ok')


import assert from 'node:assert/strict'
import { mkdtemp, readdir, writeFile } from 'node:fs/promises'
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

// An ID3v2.3 tag is upgraded to ID3v2.4 on its first edit, and keeps the frames the editor does not know.
function id3v23Frame(id, body) {
  const header = Buffer.alloc(10)
  header.write(id, 0, 'latin1')
  header.writeUInt32BE(body.length, 4)
  return Buffer.concat([header, body])
}
const frames = Buffer.concat([
  id3v23Frame('TIT2', Buffer.from('\0Old', 'latin1')),
  id3v23Frame('TXXX', Buffer.from('\0CUSTOM\0keep me', 'latin1')),
  id3v23Frame('PRIV', Buffer.from('com.example\0\x01\x02\x03', 'latin1')),
])
const id3v23Header = Buffer.from([0x49, 0x44, 0x33, 3, 0, 0, 0, 0, 0, 0])
for (let i = 0; i < 4; i++) id3v23Header[9 - i] = (frames.length >> (7 * i)) & 0x7f
const legacy = join(dir, 'legacy.mp3')
await writeFile(legacy, Buffer.concat([id3v23Header, frames, mp3Buffer()]))
assert.deepEqual((await parseFile(legacy)).format.tagTypes, ['ID3v2.3'])
await writeTags(legacy, { ...(await readTags(legacy)).tags, title: 'New' })
const upgraded = await parseFile(legacy)
assert.deepEqual(upgraded.format.tagTypes, ['ID3v2.4'], 'an ID3v2.3 tag is upgraded to ID3v2.4')
assert.equal(upgraded.common.title, 'New')
const upgradedIds = upgraded.native['ID3v2.4'].map((tag) => tag.id)
assert.ok(upgradedIds.includes('TXXX:CUSTOM'), 'a user defined text frame survives the upgrade')
assert.ok(upgradedIds.includes('PRIV'), 'a private frame survives the upgrade')
assert.deepEqual(await readReplayGain(join(dir, 'missing.flac')), {
  trackGain: null,
  albumGain: null,
  trackPeak: null,
  albumPeak: null,
})

console.log('tags.test.mjs ok')


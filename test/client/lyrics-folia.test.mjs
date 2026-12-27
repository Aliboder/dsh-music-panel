/**
 * Folia's lyric pipeline (the ported `src/utils/lyrics/**`) as the plugin bundles it.
 *
 * Loads the generated `lyrics.bundle.js` the way the client does and checks that each
 * format Folia parses comes out with the same document shape the renderer reads:
 * lines with `{startTime, endTime, fullText}` and word-level `words`.
 */

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import { gunzipSync } from 'node:zlib'

const here = dirname(fileURLToPath(import.meta.url))
const bundle = readFileSync(join(here, '..', '..', 'src', 'client', 'render', 'lyrics', 'lyrics.bundle.js'), 'utf8')

const stored = new Map()
const localStorage = {
  getItem: (key) => (stored.has(key) ? stored.get(key) : null),
  setItem: (key, value) => { stored.set(key, String(value)) },
  removeItem: (key) => { stored.delete(key) },
}
const sandbox = { console, Intl, TextDecoder, TextEncoder, URL, setTimeout, clearTimeout, localStorage, atob }
sandbox.globalThis = sandbox
sandbox.window = sandbox
vm.createContext(sandbox)
vm.runInContext(bundle, sandbox, { filename: 'lyrics.bundle.js' })

const lyrics = sandbox.MPFoliaLyrics
assert.ok(lyrics && typeof lyrics.parse === 'function', 'the bundle exports parse')

// The bundle runs in its own realm: its arrays are not this realm's arrays, so compare
// plain JSON copies (the assertion is about the document, not the prototypes).
const parseDocument = async (source, options) => JSON.parse(JSON.stringify(await lyrics.parse(source, options)))
assert.ok(typeof lyrics.LyricParserFactory?.parse === 'function', 'and the parser factory itself')

// ── LRC with per-character word tags (Folia's enhanced LRC) ────────────────
{
  const doc = await parseDocument({ type: 'local', lrcContent: '[00:01.00]<00:01.00>晴<00:01.50>天\n[00:05.00]第二行' })
  assert.equal(doc.lines.length, 2)
  const first = doc.lines[0]
  assert.ok(Math.abs(first.startTime - 1) < 0.01)
  assert.equal(first.fullText, '晴天')
  assert.deepEqual(first.words.map((word) => word.text), ['晴', '天'])
}

// ── QRC (QQ; the same document KRC decrypts to) ────────────────────────────
{
  const doc = await parseDocument({ type: 'qrc', qrcContent: '[0,5000]晴(0,800)天(800,900)' })
  assert.equal(doc.lines.length, 1)
  const words = doc.lines[0].words
  assert.deepEqual(words.map((word) => word.text), ['晴', '天'])
  assert.equal(words[0].startTime, 0)
  assert.equal(words[1].startTime, 0.8)
  assert.equal(words[1].endTime, 1.7)
}

// ── YRC (NetEase;) ─────────────────────────────────────────────────────────
{
  const doc = await parseDocument({ type: 'local', lrcContent: '[1000,2000](1000,500,0)晴(1500,500,0)天', formatHint: 'yrc' })
  assert.equal(doc.lines.length, 1)
  assert.deepEqual(doc.lines[0].words.map((word) => [word.text, word.startTime, word.endTime]), [['晴', 1, 1.5], ['天', 1.5, 2]])
}

// ── TTML (AMLL) ────────────────────────────────────────────────────────────
{
  const ttml = '<?xml version="1.0" encoding="UTF-8"?><tt xmlns="http://www.w3.org/ns/ttml"><body><div>'
    + '<p begin="1.0s" end="3.0s"><span begin="1.0s" end="1.5s">晴</span><span begin="1.5s" end="3.0s">天</span></p>'
    + '</div></body></tt>'
  const doc = await parseDocument({ type: 'local', lrcContent: ttml, formatHint: 'ttml' })
  assert.equal(doc.lines.length, 1)
  assert.deepEqual(doc.lines[0].words.map((word) => [word.text, word.startTime, word.endTime]), [['晴', 1, 1.5], ['天', 1.5, 3]])
}

// ── the format detector ────────────────────────────────────────────────────
// Folia only auto-detects line-level formats; QRC / YRC / KRC are always named by the
// caller (the provider hands the format hint over).
{
  assert.equal(lyrics.detectNonTtmlTimedLyricFormat('[00:01.00]a'), 'lrc')
  assert.equal(lyrics.detectNonTtmlTimedLyricFormat('[00:01.00]<00:01.50>a'), 'enhanced-lrc')
  assert.equal(lyrics.detectNonTtmlTimedLyricFormat('WEBVTT\n\n00:00.000 --> 00:01.000\na'), 'vtt')
  assert.equal(lyrics.detectNonTtmlTimedLyricFormat('<tt xmlns="http://www.w3.org/ns/ttml"></tt>'), 'lrc')
}

// ── enhanced LRC export for embedding in file tags ─────────────────────────
{
  assert.equal(typeof lyrics.serializeEnhancedLrc, 'function', 'the bundle exposes the tag writer serializer')
  const document = await parseDocument({ type: 'local', lrcContent: '[00:01.00]<00:01.00>晴<00:01.50>天<00:02.00>' })
  const text = lyrics.serializeEnhancedLrc(document, { wordTiming: 'word', includeTranslation: true })
  assert.match(text, /\[00:01\.00\]<00:01\.000>晴<00:01\.500>天/)
  const roundTrip = await parseDocument({ type: 'local', lrcContent: text })
  assert.deepEqual(roundTrip.lines[0].words.map((word) => word.text), ['晴', '天'])
}

// ── the display-time pass (Folia's createLyricsSetter) ─────────────────────
{
  const credits = '[00:00.00]作词: A\n[00:00.20]作曲: B\n[00:00.40]编曲: C\n[00:20.00]第一句\n[00:24.00]第二句'
  const parsed = await parseDocument({ type: 'local', lrcContent: credits })
  assert.ok(parsed.lines.length >= 5, 'the credits are lines of the document')
  const hidden = JSON.parse(JSON.stringify(lyrics.prepare(parsed, { policy: 'hide' })))
  assert.ok(hidden.lines.length < parsed.lines.length, 'the dense credit block is dropped')
  assert.equal(hidden.lines.some((line) => /作词|作曲|编曲/.test(line.fullText)), false, 'no credit line survives')
  assert.ok(hidden.lines.some((line) => line.fullText === '第一句'), 'the sung lines stay')
  const kept = JSON.parse(JSON.stringify(lyrics.prepare(parsed, { policy: 'keep' })))
  assert.equal(kept.lines.length, parsed.lines.length, 'keep leaves the credits alone')
}

{
  // A line sung three times is what Folia's text-repetition detector calls a chorus.
  const body = ['副歌一', '副歌一', '副歌一'].map((text, index) => '[' + String(10 + index * 4).padStart(2, '0') + ':00.00]' + text).join('\n')
  const verses = ['主歌一', '主歌二', '主歌三', '主歌四'].map((text, index) => '[' + String(30 + index * 4).padStart(2, '0') + ':00.00]' + text).join('\n')
  const parsed = await parseDocument({ type: 'local', lrcContent: body + '\n' + verses })
  const prepared = JSON.parse(JSON.stringify(lyrics.prepare(parsed, { policy: 'keep' })))
  assert.ok(prepared.lines.some((line) => line.isChorus === true), 'a repeated line is marked as chorus')
}

// ── native chorus ranges (Folia's provider pass) ───────────────────────────
{
  const lrc = ['[00:10.00]第一句', '[00:14.00]副歌开始', '[00:18.00]第二句']
    .join('\n')
  const parsed = await parseDocument({ type: 'local', lrcContent: lrc })
  const marked = JSON.parse(
    JSON.stringify(lyrics.prepare(parsed, { policy: 'keep', chorusRanges: [{ startTime: 15, endTime: 17 }] })),
  )
  const chorusTexts = marked.lines.filter((line) => line.isChorus === true).map((line) => line.fullText)
  assert.deepEqual(chorusTexts, ['副歌开始'], 'only the line inside the range is marked')
  assert.ok(marked.lines.every((line) => line.chorusEffect === undefined || line.isChorus === true))
  // Existing chorus markers win: no second decoration pass.
  const already = JSON.parse(JSON.stringify(marked))
  const again = JSON.parse(
    JSON.stringify(lyrics.prepare(already, { policy: 'keep', chorusRanges: [{ startTime: 0, endTime: 30 }] })),
  )
  assert.equal(again.lines.filter((line) => line.isChorus === true).length, chorusTexts.length)
}

// ── pure music ─────────────────────────────────────────────────────────────
// Folia's rule: only a line that *is* the notice counts; the word appearing inside
// a sung line does not.
{
  assert.equal(lyrics.isPureMusicLyricText('纯音乐，请欣赏'), true)
  assert.equal(lyrics.isPureMusicLyricText('此歌曲为没有填词的纯音乐，请您欣赏'), true)
  assert.equal(lyrics.isPureMusicLyricText('这首纯音乐很好听'), false)
  const notice = await parseDocument({ type: 'local', lrcContent: '[00:00.00]纯音乐，请欣赏' })
  assert.equal(lyrics.isPureMusicLyricLines(notice.lines), true)
  const sung = await parseDocument({ type: 'local', lrcContent: '[00:01.00]第一句' })
  assert.equal(lyrics.isPureMusicLyricLines(sung.lines), false)
}

// ── per-song timeline offset (lyricOffsetMemory) ───────────────────────────
{
  assert.equal(lyrics.readLyricOffset('online:qq:1'), 0, 'nothing remembered is 0, the old reset default')
  lyrics.writeLyricOffset('online:qq:1', 250)
  assert.equal(lyrics.readLyricOffset('online:qq:1'), 250)
  assert.equal(lyrics.readLyricOffset('online:qq:2'), 0, 'the offset is per song')
  assert.ok(stored.get('lyric_timeline_offsets').includes('online:qq:1'), 'it is persisted under the ported key')
  lyrics.writeLyricOffset('online:qq:1', 0)
  assert.equal(lyrics.readLyricOffset('online:qq:1'), 0, '0 forgets it')
}

// ── line rules (Folia's lyricLineRules) ────────────────────────────────────
{
  const lrc = '[00:00.00]版权所有，未经许可不得翻唱\n[00:05.00]第一句\n[00:09.00]歌词贡献者：某人\n[00:13.00]第二句'
  const parsed = await parseDocument({ type: 'local', lrcContent: lrc })
  const presetRules = [{ id: 'preset:copyright', on: true, shape: 'preset', text: 'copyright' }]
  const filtered = JSON.parse(JSON.stringify(lyrics.prepare(parsed, { policy: 'keep', rules: presetRules })))
  assert.equal(filtered.lines.some((line) => line.fullText.includes('版权所有')), false, 'the copyright line goes')
  assert.ok(filtered.lines.some((line) => line.fullText === '第一句'), 'sung lines stay')

  const wordRules = [{ id: 'word:0', on: true, shape: 'contains', text: '歌词贡献者' }]
  const wordFiltered = JSON.parse(JSON.stringify(lyrics.prepare(parsed, { policy: 'keep', rules: wordRules })))
  assert.equal(wordFiltered.lines.some((line) => line.fullText.includes('歌词贡献者')), false, 'a free word hides its line')
  assert.equal(wordFiltered.lines.length, filtered.lines.length, 'the two rule kinds agree here')

  const untouched = JSON.parse(JSON.stringify(lyrics.prepare(parsed, { policy: 'keep', rules: [] })))
  assert.equal(untouched.lines.length, parsed.lines.length, 'no rules, no filtering')
}

// ── saved word segmentation (Folia's lyricSegmentationRecord) ──────────────
{
  const doc = await parseDocument({ type: 'local', lrcContent: '[00:01.00]我们一起去听歌吧\n[00:05.00]第二句' })
  const line = doc.lines[0]
  assert.equal(line.fullText, '我们一起去听歌吧')
  const key = lyrics.getLyricLineSegmentationKey(line)
  const record = lyrics.createLyricSegmentationRecord('track:1', 'manual', {
    [key]: ['我们', '一起', '去', '听歌', '吧'],
  })
  assert.equal(lyrics.isLyricSegmentationRecord(record), true, 'the record survives its own guard')
  const baked = JSON.parse(JSON.stringify(lyrics.applyLyricWordSegmentation(doc, record)))
  assert.deepEqual(baked.lines[0].wordSegments, ['我们', '一起', '去', '听歌', '吧'], 'the saved split is baked')
  assert.equal(baked.lines[1].wordSegments, undefined, 'a line the record does not cover keeps the default split')
  assert.equal(lyrics.applyLyricWordSegmentation(doc, null), doc, 'no record, no new object')
  assert.equal(lyrics.countAppliedSegmentationLines(doc, record), 1)

  // The manual path is copy-out / paste-back, so the exported text must import again.
  const exported = lyrics.buildSegmentationExportText(doc)
  assert.equal(exported.split('\n').length, 2, 'one row per lyric line')
  const imported = lyrics.parseSegmentationImport(exported, doc)
  assert.equal(imported.appliedCount, 2)
  assert.equal(imported.lines[key].join(''), line.fullText, 'the rows rebuild their lines exactly')
  // Rows that do not rebuild their line are rejected, never applied at an offset.
  assert.throws(() => lyrics.parseSegmentationImport('我/们/一起\n第二句', doc), /line-text-mismatch/)
}

// ── icu-folia engines (the Host's data) ────────────────────────────────────
{
  const dict = JSON.parse(gunzipSync(readFileSync(join(here, '..', '..', 'src', 'host', 'assets', 'icu-folia', 'dict.json.gz'))).toString('utf8'))
  const hmm = JSON.parse(gunzipSync(readFileSync(join(here, '..', '..', 'src', 'host', 'assets', 'icu-folia', 'hmm.json.gz'))).toString('utf8'))
  assert.ok(dict.words.split('\n').length > 300_000, 'the dictionary is jieba\'s own')
  const ready = await lyrics.loadIcuFoliaFromData({ dict, hmm })
  assert.equal(ready, true, 'the engines build from the served data')
  assert.equal(lyrics.isIcuFoliaReady(), true)
  const doc = await parseDocument({ type: 'local', lrcContent: '[00:01.00]我们一起去听歌吧' })
  const segmented = JSON.parse(JSON.stringify(lyrics.applyAutoWordSegmentation(doc)))
  const segments = segmented.lines[0].autoWordSegments
  assert.ok(Array.isArray(segments) && segments.length > 1, 'Chinese is cut into words')
  assert.equal(segments.join(''), segmented.lines[0].fullText, 'the segments join back to the line')
}

console.log('lyrics-folia.test.mjs ok')



for (const head of ['[00:01]', '[[00:01.00]]']) {
  const doc = await parseDocument({ type: 'local', lrcContent: head + '示例甲\n[00:04.00]数字[03:20]示例乙' })
  assert.deepEqual(doc.lines.map(l => [l.startTime, l.fullText]), [[1, '示例甲'], [4, '数字[03:20]示例乙']])
}

// Only synthetic fixture text. Test the generated bundle, including the download file name.
{
  vm.runInContext(readFileSync(join(here, '../../src/client/components/ui/now-playing/lyric-text.js'), 'utf8'), sandbox)
  const track = { path: 'D:/private/01 Sample.flac', title: 'Test', artist: 'Artist', durationSec: 42 }
  const doc = await parseDocument({ type: 'local', lrcContent: '[00:02.00]<00:02.00>A<00:02.50>B\n[00:04.00]CD' })
  const first = doc.lines[0]
  first.translation = 'fixture-translated'
  first.romanization = 'fixture-romanized'
  first.wordSegments = ['A', 'B']
  sandbox.readLyricSegmentation = () => null
  const entry = sandbox.currentLyricFileEntry(track, { path: track.path, document: doc }, 'local', -350)
  assert.equal(sandbox.currentLyricFileEntry(track, { path: 'another', document: doc }, 'local', 0), null)
  assert.equal(lyrics.buildLyricFileBaseName(entry), '01 Sample')
  assert.equal(lyrics.buildLyricFileBaseName({ ...entry, localPath: '' }), 'Test - Artist')
  const fia = lyrics.buildLyricFileContent(entry, 'fia', {})
  assert.ok(!fia.includes('private'))
  const payload = JSON.parse(fia)
  assert.equal(payload.offsetMs, -350)
  assert.equal(payload.song.durationMs, 42000)
  assert.equal(payload.lyrics.lines[0].startTime, 2)
  assert.deepEqual(payload.lyrics.lines[0].wordSegments, ['A', 'B'])
  const back = lyrics.parseFoliaLyricDocument(fia)
  assert.equal(back.lines[0].words[1].startTime, 2.5)
  assert.equal(back.lines[0].romanization, 'fixture-romanized')
  assert.equal(lyrics.parseFoliaLyricDocument('{"format":"folia-lyricdata"}'), null)
  const enhanced = lyrics.buildLyricFileContent(entry, 'lrc', { includeTranslation: true, includeRomanization: false })
  assert.match(enhanced, /fixture-translated/)
  assert.doesNotMatch(enhanced, /fixture-romanized/)
  assert.match(enhanced, /\[00:02\.00\]/)
}

// FIA 编辑只修改草稿。相邻词与内嵌音节共享时间边界，导出后还能读回原分词和译文。
{
  const ui = '../../src/client/components/ui/'
  for (const file of ['fia-editor.js', 'primitives/player-controls.js']) {
    vm.runInContext(readFileSync(join(here, ui + file), 'utf8'), sandbox)
  }
  const line = { startTime: 1, endTime: 3, fullText: 'AB', wordSegments: ['A', 'B'], words: [
    { startTime: 1, endTime: 2, text: 'A', syllables: [{ startTime: 1, endTime: 2, text: 'A' }] },
    { startTime: 2, endTime: 3, text: 'B' },
  ] }
  const moved = lyrics.editTiming(line, 1, 'startTime', 2.124)
  assert.equal(moved.words[0].endTime, 2.124)
  assert.equal(moved.words[0].syllables[0].endTime, 2.124)
  assert.equal(moved.words[1].startTime, 2.124)
  assert.equal(lyrics.editTiming(line, 1, 'startTime', -10).words[1].startTime, 1.001)
  const fixed = lyrics.editTranslation(lyrics.editWordText(moved, 1, 'C'), 'test')
  const doc = { lines: [line] }
  const next = sandbox.fiaChangeLine(doc, 0, fixed, false)
  const serialized = sandbox.fiaDocumentText(next, { offsetMs: 100, song: { title: 'demo' } })
  const back = lyrics.parseFoliaLyricDocument(serialized).lines[0]
  assert.equal(doc.lines[0].fullText, 'AB')
  assert.equal(back.fullText, 'AC')
  assert.equal(back.words[0].syllables[0].endTime, 2.124)
  assert.deepEqual(Array.from(back.wordSegments), ['A', 'C'])
  assert.equal(back.translation, 'test')
  assert.equal(JSON.parse(serialized).offsetMs, 100)
  const unsafe = JSON.parse(serialized)
  unsafe.lyrics.lines[0].words[0].syllables = [null]
  assert.equal(lyrics.parseFoliaLyricDocument(JSON.stringify(unsafe)).lines[0].words[0].syllables, undefined)
  const plain = { ...line, words: [] }
  const split = sandbox.fiaTimelineLine(plain)
  assert.ok(split.words.length)
  assert.equal(sandbox.fiaChangeLine({lines:[plain]},0,lyrics.editTranslation(split, 'ALT'),true).lines[0].words.length,0)

  // 单句循环，含试听片段偏移、手工调时、全局偏移，同名文件换到另一队列项后不能再 seek。
  const snap = { queue:[{path:'demo'}, {path:'demo'}], index:0, playing:true }
  const seeks = []
  let tick
  let now = 0.9
  let loop = false
  const cleanups = []
  const hooks = {
    player:{ getSnapshot:()=>snap, getPlaybackTime:()=>({currentTime:now, duration:30, clipStartMs:400}),
      seek:x=>seeks.push(x), subscribe:()=>()=>{} },
    prefsStore:{ get:()=>({lyricGlobalOffsetMs:200}) },
    useState:initial=>typeof initial === 'function' ? [initial()] : initial === false ? [loop, v=>{loop=v}] : [initial],
    useEffect:fn=>{const cleanup=fn(); if (cleanup) cleanups.push(cleanup)},
    setInterval:fn=>{tick=fn;return 9}, clearInterval:id=>{assert.equal(id,9);tick=null},
  }
  Object.assign(sandbox,hooks)
  sandbox.useFiaPreview('demo',line,100).preview(true)
  sandbox.useFiaPreview('demo',line,100)
  assert.deepEqual(seeks,[0.9])
  now = 2.91
  tick()
  tick()
  assert.deepEqual(seeks,[0.9,0.9])
  now = 1
  tick()
  now = 3
  snap.index = 1
  tick()
  assert.equal(loop,false)
  assert.equal(seeks.length,2)
  cleanups.forEach(fn=>fn())
  assert.equal(tick,null)
}

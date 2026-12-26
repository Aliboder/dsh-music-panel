import assert from 'node:assert/strict'
import { clearOneCategory, clearAllPluginData } from '../../src/host/app/data-clear.js'
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { listeningScope, listeningView, scopedOnlinePath } from '../../src/host/stores/stats-scope.js'
import { createStats, dayKey, playThreshold } from '../../src/host/stores/stats.js'

const dir = await mkdtemp(join(tmpdir(), 'dsh-music-stats-'))
const stats = createStats({ dir })

assert.deepEqual(await stats.snapshot(), {})

// First-seen registration stamps addedAt once and starts at zero.
const ensured = await stats.ensure(['D:/a.flac', 'D:/b.flac'])
assert.ok(ensured['D:/a.flac'].addedAt > 0)
assert.equal(ensured['D:/a.flac'].plays, 0)
assert.equal(ensured['D:/a.flac'].playSeconds, 0)
assert.equal(ensured['D:/a.flac'].lastPlayedAt, null)

const firstAddedAt = ensured['D:/a.flac'].addedAt
await new Promise((resolve) => setTimeout(resolve, 5))
const again = await stats.ensure(['D:/a.flac', 'D:/c.flac'])
assert.equal(again['D:/a.flac'].addedAt, firstAddedAt, 'addedAt is stable')
assert.ok(again['D:/c.flac'].addedAt > 0, 'new file gets its own stamp')

// Play counting.
const first = await stats.recordPlay('D:/a.flac')
assert.equal(first.plays, 1)
assert.ok(first.lastPlayedAt > 0, 'recordPlay stamps lastPlayedAt')
const second = await stats.recordPlay('D:/a.flac')
assert.equal(second.plays, 2)
assert.equal((await stats.get('D:/a.flac')).plays, 2)

// Actually-listened seconds accumulate; invalid values are ignored.
const timed = await stats.addPlayTime('D:/a.flac', 12.5)
assert.equal(timed.playSeconds, 12.5)
assert.equal((await stats.addPlayTime('D:/a.flac', 7)).playSeconds, 19.5)
assert.equal((await stats.addPlayTime('D:/a.flac', -1)), null)
assert.equal((await stats.addPlayTime('D:/a.flac', 0)), null)

// Per-track resume point (used when "remember per track" is on).
const positioned = await stats.setPosition('D:/a.flac', 73.456)
assert.equal(positioned.lastPositionSec, 73.5)
assert.equal((await stats.setPosition('D:/a.flac', -2)), null)

// Lyrics calibration offset is clamped to ±60s and persisted.
assert.equal((await stats.setLyricOffset('D:/a.flac', 1200)).lyricOffsetMs, 1200)
assert.equal((await stats.setLyricOffset('D:/a.flac', -99_999)).lyricOffsetMs, -60_000)
assert.equal((await stats.setLyricOffset('D:/a.flac', 500)).lyricOffsetMs, 500)

// Last.fm / MusicBee threshold (half the track or 4 minutes, whichever first).
assert.equal(playThreshold(300), 150)
assert.equal(playThreshold(900), 240)
assert.equal(playThreshold(20), 20.5)
assert.equal(playThreshold(0), 240)

// Range aggregation.
const all = await stats.summarize('all')
assert.equal(all['D:/a.flac'].playSeconds, 19.5)
assert.equal(all['D:/a.flac'].plays, 2)
assert.equal((await stats.summarize('week'))['D:/a.flac'].playSeconds, 19.5)
assert.equal((await stats.summarize('month'))['D:/a.flac'].plays, 2)

// Persisted and readable by a fresh instance.
const reopened = createStats({ dir })
assert.equal((await reopened.get('D:/a.flac')).plays, 2)
assert.equal((await reopened.get('D:/a.flac')).playSeconds, 19.5)
assert.ok((await reopened.get('D:/b.flac')) !== null)

// Garbage entries are dropped instead of crashing the scan.
const brokenDir = await mkdtemp(join(tmpdir(), 'dsh-music-stats-bad-'))
await writeFile(join(brokenDir, 'stats.json'), '{"tracks":{"x":null,"y":{"addedAt":"nope"}}}')
const broken = createStats({ dir: brokenDir })
const brokenMap = await broken.snapshot()
assert.equal(brokenMap.x, undefined)
assert.ok(brokenMap.y.addedAt > 0)
assert.equal(brokenMap.y.playSeconds, 0)
assert.deepEqual(brokenMap.y.days, {})

// Old daily buckets fall out of week/month but stay in the all-time total.
const oldDir = await mkdtemp(join(tmpdir(), 'dsh-music-stats-old-'))
const oldDay = dayKey(Date.now() - 40 * 86_400_000)
await writeFile(
  join(oldDir, 'stats.json'),
  JSON.stringify({
    tracks: { z: { addedAt: 1, plays: 5, playSeconds: 300, days: { [oldDay]: { plays: 5, seconds: 300, lastAt: 1 } } } },
  }),
)
const oldStats = createStats({ dir: oldDir })
assert.deepEqual(await oldStats.summarize('week'), {})
assert.equal((await oldStats.summarize('all')).z.playSeconds, 300)

assert.equal((await oldStats.summarize('year')).z.playSeconds, 300)
assert.equal((await oldStats.activity('year')).historyTotal, 0, 'old summaries do not fabricate logs')

const legacy = await readFile(join(oldDir, 'stats.json'), 'utf8')
await oldStats.setPosition('z', 18)
const freshStats = createStats({ dir: oldDir })
assert.deepEqual((await freshStats.librarySnapshot()).z, { addedAt: 1, plays: 5 })
const migrated = await freshStats.get('z')
assert.equal(migrated.plays, 5)
assert.equal(migrated.lastPositionSec, 18)
assert.equal(await readFile(join(oldDir, 'stats.json'), 'utf8'), legacy)

const journalDir = await mkdtemp(join(tmpdir(), 'dsh-music-stats-log-'))
const journal = createStats({ dir: journalDir })
const song = 'online:lxmusic:wy-123'
const sample = { id: 'a1', title: 'One', artist: 'A', seconds: 10, stream: 'secret', cookie: 'secret' }
const actualNow = Date.now
let now = new Date(2026, 1, 28, 0, 0, 4).getTime()
Date.now = () => now
try {
  await Promise.all([journal.listen(song, sample), journal.listen(song, sample)])
  const first = await journal.get(song)
  assert.equal(first.playSeconds, 10)
  assert.equal(first.days['2026-02-27'].seconds, 6)
  assert.equal(first.days['2026-02-28'].seconds, 4)
  assert.equal((await journal.activity()).hours[23], 6)
  now += 20000
  await journal.listen(song, { ...sample, seconds: 30, counted: true })
  await journal.listen(song, { ...sample, seconds: 30, counted: true })
  await journal.listen(song, sample)
  assert.equal(await journal.listen('another', sample), false)
  assert.equal(await journal.listen(song, { ...sample, seconds: 0 }), false)
  assert.equal((await journal.get(song)).plays, 1, 'count a threshold once')
  const file = await readFile(join(journalDir, 'stats.db'), 'utf8')
  assert.ok(!file.includes('secret'))
  const fresh = createStats({ dir: journalDir })
  const activity = await fresh.activity('week')
  assert.equal(activity.hours[0], 24)
  assert.equal(activity.historyTotal, 1)
  assert.equal(activity.history[0].seconds, 30)
  assert.equal((await fresh.summarize('year'))[song].artist, 'A')
  now = new Date(2026, 2, 6, 10).getTime() // 含今天的 7 天只包括 2 月 28 日起的进度。
  assert.equal((await journal.summarize('week'))[song].playSeconds, 24)
  assert.equal((await journal.activity('week')).hours[23], 0)
  await journal.listen(song, { ...sample, id: 'a2' })
  assert.equal((await journal.activity('week', 1)).history[0].seconds, 30)
  now = new Date(2027, 1, 27, 13).getTime()
  assert.equal((await journal.summarize('year'))[song].playSeconds, 34)
  now = new Date(2027, 2, 6, 13).getTime()
  assert.deepEqual(await journal.summarize('year'), {})
  assert.equal((await journal.activity('all')).historyTotal, 0)
  assert.equal((await journal.summarize())[song].playSeconds, 40)
  assert.equal((await journal.activity()).hours[0], 24)
} finally {
  Date.now = actualNow
}

for (const scope of ['stats', 'all']) {
  const coverPath = scopedOnlinePath('netease:', 'online:netease:123')
  const coverUrl = 'https://p1.music.126.net/album.jpg?param=128y128'
  await journal.listen(coverPath, { ...sample, id: 'art-' + scope, coverUrl: coverUrl + '&token=secret#secret' })
  assert.equal((await journal.summarize())[coverPath].coverUrl, coverUrl)
  assert.ok(!(await readFile(join(journalDir, 'stats.db'), 'utf8')).includes('secret'))
  await journal.listen(song, { ...sample, id: 'clear-' + scope })
  await journal.listen(song, { ...sample, id: 'clear-' + scope, seconds: 20 })
  for (const name of ['stats.db-shm', 'stats.db-wal', 'stats.db-journal', 'stats.json', 'stats.json.bak']) {
    await writeFile(join(journalDir, name), '{}')
  }
  if (scope === 'stats') {
    await clearOneCategory({ dir: journalDir, roots: [], category: 'stats', stores: { stats: journal } })
  } else {
    await clearAllPluginData({ dir: journalDir, roots: [], resetData: () => journal.invalidate() })
  }
  for (const store of [journal, createStats({ dir: journalDir })]) {
    assert.deepEqual(await store.summarize(), {})
    assert.equal((await store.activity()).historyTotal, 0)
    assert.equal((await store.activity()).hours.some(Boolean), false)
  }
  for (const name of ['stats.db', 'stats.db-shm', 'stats.db-wal', 'stats.db-journal', 'stats.json', 'stats.json.bak']) {
    await assert.rejects(readFile(join(journalDir, name)), { code: 'ENOENT' })
  }
}

// 只有末尾一首播放过。重载和无关进度写入都不得吞掉超出旧上限的记录。
{
  const large = await mkdtemp(join(tmpdir(), 'dsh-music-large-'))
  const store = createStats({ dir: large })
  const keys = Array.from({ length: 20_001 }, (_, i) => 'local-' + i)
  const last = keys.at(-1)
  await store.ensure(keys)
  await store.listen(last, { id: 'large', seconds: 150, counted: true })
  const next = createStats({ dir: large })
  await next.setPosition(keys[0], 12)
  const saved = createStats({ dir: large })
  assert.equal(Object.keys(await saved.snapshot()).length, keys.length)
  assert.equal((await saved.summarize('week'))[last].playSeconds, 150)
  assert.equal((await saved.activity()).history[0].path, last)
  await rm(large, { recursive: true, force: true })
}

{
  const legacyDir = await mkdtemp(join(tmpdir(), 'dsh-music-legacy-'))
  try {
    const file = join(legacyDir, 'stats.json')
    await writeFile(file, '{"tracks":null}')
    await assert.rejects(createStats({ dir: legacyDir }).ensure(['new']), /停止迁移/)
    await assert.rejects(readFile(join(legacyDir, 'stats.db')), { code: 'ENOENT' })
    const records = Object.fromEntries(Array.from({ length: 49_999 }, (_, i) => ['missing-' + i, { addedAt: 1 }]))
    const last = 'online:qq:50000'
    records[last] = { addedAt: 1, playSeconds: 150, plays: 1 }
    const backup = JSON.stringify({ tracks: records, history: [{ id: 'end', path: last, seconds: 150, endedAt: Date.now() }] })
    await writeFile(file + '.bak', backup)
    await createStats({ dir: legacyDir }).setPosition('missing-0', 12)
    const reopened = createStats({ dir: legacyDir })
    assert.equal((await reopened.librarySnapshot())[last].plays, 1)
    assert.equal(Object.keys(await reopened.snapshot()).length, 50_000)
    assert.equal((await reopened.get(last)).playSeconds, 150)
    assert.equal((await reopened.activity('all')).history[0].path, last)
    assert.equal(await readFile(file + '.bak', 'utf8'), backup)
  } finally { await rm(legacyDir, { force: true, recursive: true }) }
}

console.log('stats.test.mjs ok')


// 保留旧时段的全局合计。新时段按账号记，过滤发生在日志分页之前。
{
  const dir = await mkdtemp(join(tmpdir(), 'dsh-music-scopes-'))
  const original = Date.now
  const now = new Date(2026, 6, 10, 10, 30).getTime()
  Date.now = () => now
  try {
    const song = 'online:qq:123'
    const hours = Array(24).fill(0)
    hours[9] = 35
    await writeFile(join(dir, 'stats.json'), JSON.stringify({
      tracks: { file: { playSeconds: 15 }, [song]: { playSeconds: 20 } },
      history: [{ id: 'before', path: song, seconds: 20, endedAt: now - 3600000 }],
      hourly: { [dayKey()]: hours }, hourTotals: hours,
    }))
    const store = createStats({ dir })
    const account = id => listeningScope('qq', { loggedIn: true }, { user: { id } })
    const a = await account('account-a')
    const b = await account('account-b')
    const view = (source, id = a) => listeningView(source, new Map([['qq', id]]))
    const coverUrl = 'https://y.gtimg.cn/album.jpg'
    await store.listen('file', { id: 'here', seconds: 7, counted: true, coverUrl })
    await store.listen(scopedOnlinePath(a, song), { id: 'first', seconds: 15, counted: true, coverUrl })
    await store.listen(scopedOnlinePath(a, song), { id: 'first', seconds: 30, counted: true })
    for (let i = 0; i < 32; i++) {
      await store.listen(scopedOnlinePath(b, song), { id: 'other-' + i, seconds: 10, counted: true })
    }
    const fresh = createStats({ dir })
    const local = view('local')
    assert.deepEqual(Object.keys(await fresh.summarize('all', local)), ['file'])
    assert.equal((await fresh.summarize('all', local)).file.playSeconds, 22)
    const own = await fresh.activity('week', 0, local)
    assert.equal(own.hours[9], 0)
    assert.equal(own.hours[10], 7)
    assert.equal(own.historyTotal, 1)
    assert.equal(own.history[0].path, 'file')
    assert.equal((await fresh.summarize('year', view('qq')))[song].plays, 1)
    assert.equal((await fresh.summarize('week', view('qq')))[song].coverUrl, coverUrl)
    assert.equal((await fresh.summarize('all', view('qq')))[song].coverUrl, coverUrl)
    assert.equal((await fresh.summarize('all', view('qq', b)))[song].coverUrl, undefined)
    assert.equal((await fresh.summarize('all', local)).file.coverUrl, undefined)
    assert.equal((await fresh.summarize('all', view('qq', b)))[song].playSeconds, 320)
    assert.deepEqual(await fresh.summarize('all', view('qq', null)), {})
    const page2 = await fresh.activity('month', 30, view('qq', b))
    assert.equal(page2.historyTotal, 32)
    assert.equal(page2.history.length, 2)
    assert.equal(page2.history[0].path, song)
    assert.equal(page2.hours[10], 320)
    for (const range of ['all', 'week', 'month', 'year']) {
      const result = await fresh.activity(range, 0, view('all'))
      assert.equal(result.hours[9], 35)
      assert.equal(result.hours[10], 37)
      assert.equal(result.historyTotal, 3)
      assert.equal(result.history.at(-1).path, 'legacy:' + song)
    }
    const legacy = view('legacy:qq')
    assert.equal((await fresh.summarize('all', legacy))['legacy:' + song].playSeconds, 20)
    assert.deepEqual([...legacy.legacySources], ['qq'])
    assert.equal((await fresh.activity('all', 0, legacy)).hours.some(Boolean), false)
    assert.ok(!(await readFile(join(dir, 'stats.db'), 'utf8')).includes('account-a'))
    await clearOneCategory({ dir, roots: [], category: 'stats', stores: { stats: fresh } })
    assert.equal((await fresh.activity('all', 0, local)).hours.some(Boolean), false)
    assert.deepEqual(await fresh.summarize('all', view('all')), {})
  } finally {
    Date.now = original
    await rm(dir, { recursive: true, force: true })
  }
}

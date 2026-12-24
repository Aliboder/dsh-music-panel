import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import test from 'node:test'

const source = file => readFileSync(new URL('../../src/client/' + file, import.meta.url), 'utf8')
const model = { t: key => key.slice(3) }
runInNewContext(source('panel-v3/model/stats.js'), model)

test('按 Host 返回的 playSeconds 排名，零和短时长不再显示一分钟', () => {
  const tracks = [{ path: 'a', artist: 'A' }, { path: 'b', artist: 'B' }, { path: 'c', artist: ' B ' }]
  const entries = model.p3LocalStats({
    tracks,
    stats: { b: { playSeconds: 70, plays: 2 }, c: { playSeconds: 50, plays: 1 }, a: { playSeconds: 100, plays: 1 } },
  })
  assert.equal(entries[0].path, 'a')
  assert.equal(model.p3Duration(0), '0 second')
  assert.equal(model.p3Duration(29.6), '30 second')
  assert.equal(model.p3Duration(entries.reduce((sum, row) => sum + row.seconds, 0)), '3 minute 40 second')
  assert.equal(model.p3Duration(72115), '20 hour 1 minute')
  const [first] = model.p3ArtistStats(entries)
  assert.equal(first.name, 'B')
  assert.equal(first.seconds, 120)
  assert.equal(first.plays, 3)
  assert.equal(first.songs, 2)
})

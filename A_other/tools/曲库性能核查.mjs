/**
 * 在临时目录核查统计重载、增量扫描和曲库响应体。只生成路径或空文件，绝不打开用户曲库。
 * node A_other/tools/曲库性能核查.mjs           只测统计和忽略规则
 * node A_other/tools/曲库性能核查.mjs --scan    额外创建一万个空文件，测试 SQLite 热启动
 */
import assert from 'node:assert/strict'
import { appendFile, mkdir, mkdtemp, realpath, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'
import { createStats } from '../../src/host/stores/stats.js'
import { createLibrary } from '../../src/host/services/media/library.js'

const elapsed = start => Math.round((performance.now() - start) * 10) / 10

async function auditStats(dir) {
  const paths = Array.from({ length: 20_001 }, (_, i) => join(dir, 'songs', 'Album ' + Math.floor(i / 10), 'Song ' + i + '.mp3'))
  const key = paths.at(-1)
  const stats = createStats({ dir })
  await stats.ensure(paths)
  const writes = []
  for (let seconds = 60; seconds <= 150; seconds += 15) {
    const start = performance.now()
    assert.ok(await stats.listen(key, { id: 'example', seconds, counted: true, title: 'Example' }))
    writes.push(elapsed(start))
  }
  async function inspect(store) {
    return {
      tracks: Object.keys(await store.snapshot()).length,
      lastSeconds: (await store.summarize('all'))[key]?.playSeconds ?? null,
      history: (await store.activity('all')).history.length,
    }
  }
  const before = await inspect(stats)
  assert.equal(before.lastSeconds, 150)
  const bytes = (await stat(join(dir, 'stats.db')).catch(() => stat(join(dir, 'stats.json')))).size
  const fresh = createStats({ dir })
  const reloaded = await inspect(fresh)
  await fresh.setPosition(paths[0], 12)
  const saved = await inspect(createStats({ dir }))
  console.log('统计重载', { before, reloaded, saved, bytes, listenMs: writes })
  if (saved.lastSeconds !== 150 || saved.history !== 1) console.warn('复现了统计或播放日志缺失。')
}

function fixture(root, dir) {
  let parsed = 0
  const library = createLibrary({
    dir, stats: createStats({ dir }),
    getSettings: async () => ({ roots: [root], depth: 4, extensions: ['mp3'] }),
    readMeta: async path => {
      parsed++
      return { title: 'test song ' + (path.length % 4), artist: 'demo', album: 'test' }
    },
  })
  return { library, reads: () => parsed }
}

async function auditIgnore(home) {
  const root = join(home, 'ignore')
  await mkdir(join(root, 'cache'), { recursive: true })
  await writeFile(join(root, '.foliaignore'), 'cache/\n/skip.mp3\n')
  for (const name of ['visible.mp3', 'cache/ignored.mp3', 'skip.mp3']) await writeFile(join(root, name), '')
  const { library, reads } = fixture(root, join(home, 'ignore-index'))
  try {
    const result = await library.scan()
    console.log('忽略规则，预期只保留 visible.mp3', { files: result.tracks.map(t => t.name), parsed: reads() })
  } finally {
    library.dispose()
  }
}

async function auditScan(home) {
  const root = join(home, 'songs')
  const dir = join(home, 'index')
  await mkdir(root)
  const n = 10_000
  for (let i = 0; i < n; i += 50) {
    await Promise.all(Array.from({ length: 50 }, (_, j) => writeFile(join(root, i + j + '.mp3'), '')))
  }
  const first = fixture(root, dir)
  try {
    const result = await first.library.scan()
    assert.equal(result.tracks.length, n)
    assert.ok(result.indexBytes > 0, result.indexError || '没有建立 SQLite 索引')
  } finally {
    first.library.dispose()
  }
  for (const changed of [0, 0, 0, 10]) {
    for (let i = 0; i < changed; i++) await appendFile(join(root, i + '.mp3'), 'x')
    const { library, reads } = fixture(root, dir)
    try {
      const start = performance.now()
      const warm = await library.scan({ background: true })
      const restoreMs = elapsed(start)
      const bytes = Buffer.byteLength(JSON.stringify(warm))
      while (library.status().scanning) await wait(5)
      const completeMs = elapsed(start)
      const current = await library.scan({ current: true })
      assert.equal(current.tracks.length, n)
      console.log('媒体库核对', {
        changed, restoreMs, completeMs, parsed: reads(), reused: current.progress.reused,
        revision: [warm.revision, current.revision], bytes, currentBytes: Buffer.byteLength(JSON.stringify(current)),
        sameTracks: JSON.stringify(warm.tracks) === JSON.stringify(current.tracks),
      })
    } finally {
      library.dispose()
    }
  }
}

const base = await realpath(tmpdir())
const home = await mkdtemp(join(base, 'dsh-music-audit-'))
try {
  await auditStats(join(home, 'stats'))
  await auditIgnore(home)
  if (process.argv.includes('--scan')) await auditScan(home)
} finally {
  const target = await realpath(home)
  assert.equal(dirname(target), base)
  assert.equal(target, home)
  await rm(target, { recursive: true, force: true })
}

/**
 * 诊断日志：写盘器（分天/清理/批处理）、打码、门面、聚合与读取。
 *
 * 这些行为决定了「出问题时日志还在不在」，所以按最小可验证的事实断：文件在哪、里面有什么、
 * 关掉开关后还写不写、旧文件有没有被清掉。
 */
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'

import { createLogWriter } from '../../src/host/services/diagnostics/log-writer.js'
import { redactCredentials } from '../../src/host/services/diagnostics/redact.js'
import { errorFields, errorMessage } from '../../src/host/services/diagnostics/error-text.js'
import { createDiagnosticsLog } from '../../src/host/services/diagnostics/logger.js'
import { readEntries, selectEntries, summarize } from '../../src/host/services/diagnostics/query.js'
import { createDiagnosticsReader } from '../../src/host/services/diagnostics/report.js'
import { handleDebugRoutes } from '../../src/host/http/routes/debug.js'
import { createOmni, setOmniDiagnostics } from '../../src/host/providers/sources/omni.js'
import { Readable } from 'node:stream'

/** 够用的假响应：writeHead 记状态，end 收 body。 */
function fakeRes() {
  const chunks = []
  return {
    writableEnded: false,
    destroyed: false,
    status: 0,
    writeHead(status) { this.status = status },
    end(chunk) {
      if (chunk !== undefined && chunk !== null) chunks.push(Buffer.from(chunk))
      this.writableEnded = true
    },
    json() { return JSON.parse(Buffer.concat(chunks).toString('utf8')) },
  }
}

const DAY = 86_400_000

async function workspace() {
  return mkdtemp(join(tmpdir(), 'dsh-music-diag-'))
}

test('写盘器：一行一行攒着，flush 之后按天落到 logs/music/<日期>.jsonl', async () => {
  const root = await workspace()
  const at = Date.parse('2026-01-02T03:04:05.000Z')
  const writer = createLogWriter({ root, folder: 'logs/music', now: () => at })
  writer.write('{"a":1}\n')
  writer.write('{"a":2}\n')
  writer.flush()
  const text = await readFile(join(root, 'logs/music/2026-01-02.jsonl'), 'utf8')
  assert.equal(text, '{"a":1}\n{"a":2}\n')
  writer.close()
  await rm(root, { recursive: true, force: true })
})

test('写盘器：超过 7 天的文件在打开时被清掉，没到的不动', async () => {
  const root = await workspace()
  const dir = join(root, 'logs/music')
  await mkdir(dir, { recursive: true })
  const at = Date.parse('2026-01-20T00:00:00.000Z')
  const stale = new Date(at - 8 * DAY).toISOString().slice(0, 10)
  const fresh = new Date(at - 2 * DAY).toISOString().slice(0, 10)
  await writeFile(join(dir, `${stale}.jsonl`), 'old\n')
  await writeFile(join(dir, `${fresh}.jsonl`), 'new\n')
  await writeFile(join(dir, 'notes.txt'), 'not ours\n')
  const writer = createLogWriter({ root, folder: 'logs/music', now: () => at })
  writer.write('{"a":1}\n')
  writer.flush()
  const names = await readdir(dir)
  assert.equal(names.includes(`${stale}.jsonl`), false)
  assert.equal(names.includes(`${fresh}.jsonl`), true)
  assert.equal(names.includes('notes.txt'), true)
  writer.close()
  await rm(root, { recursive: true, force: true })
})

test('写盘器：跨零点把昨天的行留在昨天，今天另起一个文件', async () => {
  const root = await workspace()
  let now = Date.parse('2026-01-02T23:59:59.000Z')
  const writer = createLogWriter({ root, folder: 'logs', now: () => now })
  writer.write('before\n')
  writer.flush()
  now = Date.parse('2026-01-03T00:00:01.000Z')
  writer.write('after\n')
  writer.flush()
  assert.equal(await readFile(join(root, 'logs/2026-01-02.jsonl'), 'utf8'), 'before\n')
  assert.equal(await readFile(join(root, 'logs/2026-01-03.jsonl'), 'utf8'), 'after\n')
  writer.close()
  await rm(root, { recursive: true, force: true })
})

test('打码：cookie 的值被换掉，名字与别的字段留着', () => {
  assert.match(redactCredentials('GET /song/url?cookie=MUSIC_U%3Dabc;os=pc&id=1'), /cookie=<redacted>&id=1$/)
  assert.match(redactCredentials("{\"cookie\":\"MUSIC_U=abc\"}"), /<redacted>/)
  assert.match(redactCredentials('Cookie: MUSIC_U=abc; os=pc'), /^<redacted>$|Cookie: <redacted>/)
  assert.match(redactCredentials('{"accessToken":"secret-value"}'), /<redacted>/)
  assert.equal(redactCredentials('Authorization: Bearer abcdefghijklmnop'), 'Authorization: <redacted>')
  // 不是凭据的照留：查问题要的是这些。
  assert.equal(redactCredentials('netease track 12345 status 403'), 'netease track 12345 status 403')
})

test('错误拆字段：名字、那句话、代号、调用栈', () => {
  const error = new SyntaxError('boom')
  error.code = 'E_BOOM'
  const fields = errorFields(error)
  assert.equal(fields.name, 'SyntaxError')
  assert.equal(fields.message, 'boom')
  assert.equal(fields.code, 'E_BOOM')
  assert.equal(typeof fields.stack, 'string')
  assert.equal(errorMessage('plain'), 'plain')
  // 抛的不是 Error 时只有名字与那句话；代号取自 error 实例本身（上游同样如此）。
  assert.deepEqual(errorFields({ code: 500 }), { name: 'Error', message: '{"code":500}' })
})

test('门面：写一行 JSONL，scope 与 data 都在；关掉开关就真的不写', async () => {
  const root = await workspace()
  const at = Date.parse('2026-02-03T04:05:06.000Z')
  const diag = createDiagnosticsLog({ dir: root, folder: 'logs/music', now: () => at })
  const log = diag.child('Music:Online')
  log.info('取流成功', { provider: 'netease', id: '123' })
  log.error('取流失败', new Error('boom'), { provider: 'netease', case: 'preview-only' })
  diag.flush()
  const lines = (await readFile(join(root, 'logs/music/2026-02-03.jsonl'), 'utf8')).trim().split('\n').map((line) => JSON.parse(line))
  assert.equal(lines.length, 2)
  assert.equal(lines[0].scope, 'Music:Online')
  assert.equal(lines[0].msg, '取流成功')
  assert.equal(lines[0].data.provider, 'netease')
  assert.equal(lines[1].level, 'error')
  assert.equal(lines[1].data.case, 'preview-only')
  assert.equal(lines[1].data.error.message, 'boom')

  diag.setEnabled(false)
  log.info('关掉之后不该出现')
  assert.equal(diag.recent().length, 0)
  diag.flush()
  const after = (await readFile(join(root, 'logs/music/2026-02-03.jsonl'), 'utf8')).trim().split('\n')
  assert.equal(after.length, 2)
  diag.close()
  await rm(root, { recursive: true, force: true })
})

test('门面：凭据在落盘前就被换掉', async () => {
  const root = await workspace()
  const at = Date.parse('2026-02-04T00:00:00.000Z')
  const diag = createDiagnosticsLog({ dir: root, folder: 'logs', now: () => at })
  diag.child('Music:Online').error('请求失败', new Error('x'), {
    url: 'https://api.example.com/song/url?cookie=MUSIC_U%3Dabc&id=1',
    headers: { Cookie: 'MUSIC_U=abc; os=pc' },
    accessToken: 'tok-123456',
  })
  diag.flush()
  const text = await readFile(join(root, 'logs/2026-02-04.jsonl'), 'utf8')
  assert.equal(text.includes('MUSIC_U=abc'), false)
  assert.equal(text.includes('tok-123456'), false)
  assert.equal(text.includes('<redacted>'), true)
  diag.close()
  await rm(root, { recursive: true, force: true })
})

test('聚合与筛选：按级别/模块/失败分类统计，query 模糊匹配', async () => {
  const root = await workspace()
  const at = Date.parse('2026-03-01T12:00:00.000Z')
  const diag = createDiagnosticsLog({ dir: root, folder: 'logs', now: () => at })
  const online = diag.child('Music:Online')
  online.error('取流失败', new Error('a'), { case: 'preview-only', provider: 'netease', title: '晴天' })
  online.error('取流失败', new Error('a'), { case: 'preview-only', provider: 'netease', title: '稻香' })
  online.error('取流失败', new Error('b'), { case: 'unreachable', provider: 'qq' })
  online.info('搜索成功', { provider: 'qq', title: '七里香' })
  diag.child('Music:Lyrics').warn('没匹配到歌词', { provider: 'kugou' })
  diag.flush()

  const entries = readEntries({ root, folder: 'logs', sinceMs: at - 60_000, untilMs: at + 60_000 })
  const summary = summarize(entries)
  assert.equal(summary.count, 5)
  assert.equal(summary.byLevel.error, 3)
  assert.equal(summary.byLevel.warn, 1)
  assert.deepEqual(summary.byCase.map((row) => row.case), ['preview-only', 'unreachable'])
  assert.equal(summary.byCase[0].count, 2)
  assert.equal(summary.byProvider[0].provider, 'netease')
  assert.equal(summary.topErrors[0].count, 2)

  const onlyErrors = selectEntries(entries, { level: 'error' })
  assert.equal(onlyErrors.length, 3)
  const onlyLyrics = selectEntries(entries, { scope: 'lyrics' })
  assert.equal(onlyLyrics.length, 1)
  const byTitle = selectEntries(entries, { query: '稻香' })
  assert.equal(byTitle.length, 1)
  diag.close()
  await rm(root, { recursive: true, force: true })
})

test('读口：报告说清窗口、级别、失败分类，并给样本行', async () => {
  const root = await workspace()
  const at = Date.parse('2026-04-05T06:07:08.000Z')
  const diag = createDiagnosticsLog({ dir: root, folder: 'logs', now: () => at })
  diag.child('Music:Online').error('取流失败', new Error('boom'), { case: 'sign-in-needed', provider: 'netease', title: '晴天' })
  diag.flush()
  diag.close()

  const reader = createDiagnosticsReader({ root, folder: 'logs', now: () => at + 1000 })
  const { text, meta } = reader.report({ sinceMinutes: 10 })
  assert.equal(meta.lines, 1)
  assert.equal(meta.errors, 1)
  assert.match(text, /诊断日志：最近 10 分钟，1 行/)
  assert.match(text, /失败分类：sign-in-needed×1/)
  assert.match(text, /\[Music:Online\] 取流失败/)
  assert.match(text, /晴天/)
  assert.deepEqual(meta.files, ['2026-04-05.jsonl'])
  await rm(root, { recursive: true, force: true })
})

test('读口：窗口外与坏行都不会让读取失败', async () => {
  const root = await workspace()
  const dir = join(root, 'logs')
  await mkdir(dir, { recursive: true })
  const now = Date.parse('2026-05-01T00:00:00.000Z')
  await writeFile(join(dir, '2026-05-01.jsonl'), [
    'not json',
    JSON.stringify({ t: new Date(now - 60_000).toISOString(), level: 'error', scope: 'Music:Http', msg: 'unhandled', data: { case: 'refused' } }),
    JSON.stringify({ t: new Date(now - 3 * DAY).toISOString(), level: 'error', scope: 'Music:Http', msg: 'old' }),
  ].join('\n') + '\n')
  const reader = createDiagnosticsReader({ root, folder: 'logs', now: () => now })
  const { meta } = reader.report({ sinceMinutes: 60 })
  assert.equal(meta.lines, 1)
  await rm(root, { recursive: true, force: true })
})

test('HTTP 读口：客户端上报的行写进日志，GET 把筛选结果读回来', async () => {
  const root = await workspace()
  const at = Date.parse('2026-06-01T00:00:00.000Z')
  const diag = createDiagnosticsLog({ dir: root, folder: 'logs', now: () => at })
  const diagnostics = createDiagnosticsReader({ root, folder: 'logs', now: () => at })
  const ctx = { debugReports: [], diag, diagnostics }

  const postBody = JSON.stringify({
    lines: [
      { t: new Date(at).toISOString(), level: 'error', scope: 'Music:Player', msg: '[Music:Player] audio element error', data: { code: 4, deck: 'A' } },
      { t: new Date(at).toISOString(), level: 'info', scope: 'Music:Online', msg: '[Music:Online] 取流成功', data: { provider: 'netease' } },
    ],
  })
  const postRes = fakeRes()
  const posted = await handleDebugRoutes(ctx, Readable.from([Buffer.from(postBody)]), postRes, {
    pathname: '/debug/logs',
    method: 'POST',
    params: new URLSearchParams(),
  })
  assert.equal(posted, true)
  assert.deepEqual(postRes.json(), { ok: true, written: 2 })

  const getRes = fakeRes()
  const handled = await handleDebugRoutes(ctx, {}, getRes, {
    pathname: '/debug/logs',
    method: 'GET',
    params: new URLSearchParams('sinceMinutes=30&level=error&scope=Player'),
  })
  assert.equal(handled, true)
  const body = getRes.json()
  assert.equal(body.ok, true)
  // meta.lines 是整个窗口的行数，样本按筛选条件给（这里只要 error / Player 那一行）。
  assert.equal(body.meta.lines, 2)
  assert.equal(body.meta.errors, 1)
  assert.match(body.text, /audio element error/)
  assert.equal(body.text.includes('取流成功'), false)

  diag.close()
  await rm(root, { recursive: true, force: true })
})

test('HTTP 读口：坏 JSON 与未接线的诊断都不至于把请求打死', async () => {
  const badJson = fakeRes()
  const handled = await handleDebugRoutes({ debugReports: [], diag: null, diagnostics: null }, Readable.from([Buffer.from('{oops')]), badJson, {
    pathname: '/debug/logs',
    method: 'POST',
    params: new URLSearchParams(),
  })
  assert.equal(handled, true)
  assert.equal(badJson.status, 400)

  const notWired = fakeRes()
  await handleDebugRoutes({ debugReports: [] }, {}, notWired, { pathname: '/debug/logs', method: 'GET', params: new URLSearchParams() })
  assert.equal(notWired.status, 503)
})

test('音源咽喉：失败写 Music:Source，取流成功也记一行', async () => {
  const root = await workspace()
  const at = Date.parse('2026-07-01T00:00:00.000Z')
  const diag = createDiagnosticsLog({ dir: root, folder: 'logs', now: () => at })
  setOmniDiagnostics(diag.child('Music:Source'))
  const source = {
    displayName: 'Boom',
    capabilities: { search: true, stream: true },
    async search() { throw Object.assign(new Error('nope'), { code: 'refused', status: 403 }) },
    async stream() { return { url: '', quality: 'standard', preview: true } },
  }
  const registry = {
    get(id) { return id === 'boom' ? source : null },
    require(id) { return id === 'boom' ? source : null },
    summaries() { return [] },
  }
  const omni = createOmni(registry)
  try {
    await assert.rejects(() => omni.search('boom', '晴天'), /nope/)
    const stream = await omni.stream('boom', 'id-9', {}, 'standard')
    assert.equal(stream.preview, true)
  } finally {
    setOmniDiagnostics(null)
    diag.flush()
  }

  const entries = readEntries({ root, folder: 'logs', sinceMs: at - 1000, untilMs: at + 1000 })
  const failure = entries.find((entry) => entry.level === 'error')
  assert.ok(failure, '失败要有一行')
  assert.equal(failure.scope, 'Music:Source')
  assert.match(failure.msg, /search/)
  assert.equal(failure.data.source, 'boom')
  assert.equal(failure.data.error.message, 'nope')
  assert.equal(failure.data.arg0, '晴天')

  const success = entries.find((entry) => entry.level === 'info')
  assert.ok(success, '取流成功也要有一行')
  assert.match(success.msg, /取流成功/)
  assert.equal(success.data.preview, true)
  assert.equal(success.data.hasUrl, false)
  diag.close()
  await rm(root, { recursive: true, force: true })
})

test('客户端上报：心跳不进文件，真正的现场才进', async () => {
  const root = await workspace()
  const at = Date.parse('2026-08-01T00:00:00.000Z')
  const diag = createDiagnosticsLog({ dir: root, folder: 'logs', now: () => at })
  const ctx = { debugReports: [], diag, diagnostics: null }
  const send = async (body) => {
    const res = fakeRes()
    await handleDebugRoutes(ctx, Readable.from([Buffer.from(JSON.stringify(body))]), res, {
      pathname: '/debug/report',
      method: 'POST',
      params: new URLSearchParams(),
    })
    return res
  }
  // 歌词舞台的心跳：约 2 秒一次，只该留在内存缓冲里。
  await send({ kind: 'tick', mode: 'classic', now: 12.5, active: 3 })
  // 换歌时的真正现场：歌词有没有加载出来。
  await send({ kind: 'lyric', provider: 'netease', id: '12345', lines: 42, wordLevel: 42 })
  diag.flush()

  const entries = readEntries({ root, folder: 'logs', sinceMs: at - 1000, untilMs: at + 1000 })
  assert.equal(entries.length, 1)
  assert.equal(entries[0].scope, 'Music:Client')
  assert.equal(entries[0].data.kind, 'lyric')
  assert.equal(entries[0].data.lines, 42)
  // 心跳仍然留在内存里，面板要看的还是它。
  assert.equal(ctx.debugReports.length, 2)
  diag.close()
  await rm(root, { recursive: true, force: true })
})

test('失败行带上最近几步用户动作，info 行不带', async () => {
  const root = await workspace()
  const at = Date.parse('2026-09-01T00:00:00.000Z')
  const diag = createDiagnosticsLog({ dir: root, folder: 'logs', now: () => at })
  for (let index = 0; index < 8; index += 1) {
    diag.recordActions([{ t: at - (8 - index) * 1000, name: 'load', detail: { title: '歌' + index } }])
  }
  const log = diag.child('Music:Player')
  log.info('普通一行')
  log.error('出事了', new Error('boom'), { code: 3 })
  diag.flush()

  const entries = readEntries({ root, folder: 'logs', sinceMs: at - 1000, untilMs: at + 1000 })
  const info = entries.find((entry) => entry.level === 'info')
  assert.equal(info.data, undefined, 'info 行不该变大')
  const failure = entries.find((entry) => entry.level === 'error')
  // 只带最后 5 步，按发生顺序；动作本身仍留在 data 里给 agent 读。
  assert.equal(failure.data.recentActions.length, 5)
  assert.equal(failure.data.recentActions[0].detail.title, '歌3')
  assert.equal(failure.data.recentActions[4].detail.title, '歌7')
  assert.equal(failure.data.error.message, 'boom')
  assert.equal(failure.data.code, 3)
  diag.close()
  await rm(root, { recursive: true, force: true })
})

test('动作上报：Host 收下动作，环形缓冲只留最近 50 条', async () => {
  const root = await workspace()
  const at = Date.parse('2026-09-02T00:00:00.000Z')
  const diag = createDiagnosticsLog({ dir: root, folder: 'logs', now: () => at })
  const ctx = { debugReports: [], diag, diagnostics: null }
  const actions = Array.from({ length: 60 }, (_value, index) => ({ t: at + index, name: 'seek', detail: { seconds: index } }))
  const res = fakeRes()
  const handled = await handleDebugRoutes(ctx, Readable.from([Buffer.from(JSON.stringify({ actions }))]), res, {
    pathname: '/debug/actions',
    method: 'POST',
    params: new URLSearchParams(),
  })
  assert.equal(handled, true)
  assert.deepEqual(res.json(), { ok: true, kept: 50 })

  const failureRes = fakeRes()
  await handleDebugRoutes(ctx, Readable.from([Buffer.from(JSON.stringify({ lines: [{ level: 'error', scope: 'Music:Online', msg: '在线请求失败', data: { provider: 'qq' } }] }))]), failureRes, {
    pathname: '/debug/logs',
    method: 'POST',
    params: new URLSearchParams(),
  })
  diag.flush()
  const entries = readEntries({ root, folder: 'logs', sinceMs: at - 1000, untilMs: at + 1000 })
  assert.equal(entries.length, 1)
  assert.equal(entries[0].data.recentActions.length, 5)
  assert.equal(entries[0].data.recentActions[4].detail.seconds, 59)
  diag.close()
  await rm(root, { recursive: true, force: true })
})

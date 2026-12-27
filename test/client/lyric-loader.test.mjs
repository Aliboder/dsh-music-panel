/**
 * The shared lyric loader: one load per song, the source rules Folia uses, and the
 * player's start gate (which must always let playback through).
 *
 * The client fragments are concatenated into `client.js`; this test loads the same
 * files into one sandbox realm so their globals see each other exactly as in the app.
 */

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..', '..', 'src', 'client')

const stored = new Map()
const requests = []
let responder = null
let prefsState = {
  lyricPreferredSource: 'qq',
  lyricLocalPriority: 'online',
  lyricFormatOrder: ['yrc', 'lrc'],
  autoUseBestLyric: true,
  lyricKeepProviderWordTiming: true,
  lyricGlobalOffsetMs: 0,
}

const sandbox = {
  console,
  Intl,
  URL,
  TextDecoder,
  TextEncoder,
  setTimeout,
  clearTimeout,
  atob,
  API: '/music/',
  localStorage: {
    getItem: (key) => (stored.has(key) ? stored.get(key) : null),
    setItem: (key, value) => {
      stored.set(key, String(value))
    },
    removeItem: (key) => stored.delete(key),
  },
  // The app's preferences live in a store; a component's `prefs` is a local value, so the
  // loader must read the store (specifically: no bare `prefs` in this sandbox).
  prefsStore: {
    get: () => prefsState,
  },
  getJson: async (url) => {
    requests.push(url)
    if (responder === null) return {}
    return await responder(url)
  },
}
sandbox.globalThis = sandbox
sandbox.window = sandbox
vm.createContext(sandbox)

const bundle = readFileSync(join(root, 'render', 'lyrics', 'lyrics.bundle.js'), 'utf8')
vm.runInContext(bundle, sandbox, { filename: 'lyrics.bundle.js' })
for (const name of ['text', 'folia-bridge', 'offset', 'icu', 'segmentation', 'prepare']) {
  vm.runInContext(readFileSync(join(root, 'services', 'lyrics', name + '.js'), 'utf8'), sandbox, { filename: name + '.js' })
}
// 端点构造在 loader/urls.js，loader 调用它拼 URL。
vm.runInContext(readFileSync(join(root, 'services', 'lyrics', 'loader', 'urls.js'), 'utf8'), sandbox, { filename: 'loader-urls.js' })
vm.runInContext(readFileSync(join(root, 'services', 'lyrics', 'loader.js'), 'utf8'), sandbox, { filename: 'loader.js' })

const loader = sandbox.MPLyricLoader
assert.ok(loader && typeof loader.load === 'function', 'the loader is on the client global scope')

// ── the song identity the Host record uses ─────────────────────────────────

assert.equal(loader.keyOf({ path: 'D:/music/a.mp3' }), 'D:/music/a.mp3')
assert.equal(loader.keyOf({ onlineProvider: 'qq', onlineId: '42' }), 'online:qq:42')
assert.equal(loader.keyOf(null), '')

// ── one request per song, however many surfaces ask ────────────────────────

{
  requests.length = 0
  responder = async () => ({
    source: 'online',
    raw: { type: 'local', lrcContent: '[00:01.000]第一行\n[00:05.000]第二行' },
    lrc: '[00:01.000]第一行\n[00:05.000]第二行',
  })
  const track = { onlineProvider: 'netease', onlineId: 'n1', title: 't', artist: 'a', album: 'b', durationSec: 200 }
  const [first, second] = await Promise.all([loader.whenReady({ ...track, path: 'online:netease:n1' }), loader.load(track)])
  assert.equal(first, second, 'the second caller shares the first request')
  assert.equal(first.lyrics.length, 2)
  assert.equal(first.source, 'online')
  assert.ok(first.document !== null, 'the parsed document travels with the result')
  const lyricCalls = requests.filter((url) => url.includes('online/lyric?'))
  assert.equal(lyricCalls.length, 1, 'one online/lyric request for two loads')
  assert.ok(lyricCalls[0].includes('preferred=qq'), 'the preferred source travels to the Host')

  // The resolved lyric is remembered: a third load answers from memory.
  await loader.load(track)
  assert.equal(requests.filter((url) => url.includes('online/lyric?')).length, 1)
}

// ── a pure-music verdict is an answer, not a lyric ─────────────────────────

{
  responder = async () => ({ pureMusic: true, lrc: '', lines: null, source: 'online' })
  const track = { onlineProvider: 'qq', onlineId: 'p1' }
  const result = await loader.load(track)
  assert.equal(result.pureMusic, true)
  assert.equal(result.lyrics.length, 0)
}

// 在线旧缓存没有原始文档，但交给聊天背景和播放页的行已经是 Folia Line。
{
  responder = async () => ({ lrc: '[00:01.00]在线行', translation: '[00:01.00]译文' })
  const track = { onlineProvider: 'netease', onlineId: '701' }
  const result = await loader.load(track)
  assert.equal(result.document, null)
  assert.equal(result.lyrics[0].fullText, '在线行')
  assert.equal(result.lyrics[0].startTime, 1)
  assert.equal(result.lyrics[0].translation, '译文')
  assert.equal(loader.cachedLines(track)[0].fullText, '在线行')
}

// ── local: the Host's pick, including the automatic match ──────────────────

{
  requests.length = 0
  responder = async (url) => {
    if (url.includes('lyrics/auto')) return { ok: true, matched: { source: 'qq', id: 'q1' } }
    if (url.includes('lyrics/sources')) return { ok: true }
    // First read: no usable local lyric. Second read (after the match): the matched one.
    const secondRead = requests.filter((entry) => entry.includes('lyrics?path=')).length > 1
    return secondRead
      ? {
          ok: true,
          source: 'online',
          needsAutoMatch: false,
          raw: '[00:02.000]匹配到的歌词',
          offsetMs: 500,
          matched: { source: 'qq', id: 'q1' },
        }
      : { ok: true, source: null, needsAutoMatch: true, raw: '' }
  }
  const track = { path: 'D:/music/local.mp3' }
  const result = await loader.load(track)
  assert.equal(result.source, 'online')
  assert.equal(result.offsetMs, 500)
  assert.equal(result.matchedUpdated, true)
  assert.equal(result.lyrics.length, 1)
  assert.ok(requests.some((url) => url.includes('lyrics/auto')), 'the match was asked once')
  assert.ok(requests[0].includes('formatOrder=yrc%2Clrc'), 'the listener format order is sent')
  assert.ok(requests[0].includes('priority=online'), 'the local/online priority is sent')
}

// ── the upgrade lands after the first lyric, and the surfaces are told ─────

/** Let the fire-and-forget upgrade finish. */
async function settle(notifications) {
  for (let i = 0; i < 100 && notifications.length === 0; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 5))
  }
}

{
  requests.length = 0
  loader.invalidate()
  responder = async (url) => {
    if (url.includes('online/best-lyric')) {
      return {
        ok: true,
        match: {
          source: 'qq',
          id: 'q1',
          wordLevel: true,
          raw: { type: 'local', lrcContent: '[1000,2000](1000,900,0)升级', formatHint: 'yrc' },
        },
      }
    }
    return { source: 'online', raw: { type: 'local', lrcContent: '[00:01.000]第一版' } }
  }
  const track = { onlineProvider: 'netease', onlineId: 'up1', title: 't', artist: 'a' }
  const notifications = []
  const base = await loader.load(track)
  assert.equal(base.lyrics[0].fullText, '第一版')
  const off = loader.subscribe('online:netease:up1', (result) => notifications.push(result))
  await settle(notifications)
  off()
  assert.equal(notifications.length, 1, 'the upgrade is announced once')
  assert.equal(notifications[0].upgraded.source, 'qq')
  assert.equal(notifications[0].upgraded.wordLevel, true)
  assert.equal(notifications[0].lyrics[0].fullText, '升级')
  assert.ok(requests.some((url) => url.includes('online/best-lyric')), 'the other sources were asked')
  // The upgraded lyric is what the next load answers with.
  const cached = await loader.load(track)
  assert.equal(cached.lyrics[0].fullText, '升级')
}

// An imported lyric is the listener's own choice: no other source replaces it.
{
  requests.length = 0
  loader.invalidate()
  responder = async (url) => {
    if (url.includes('online/best-lyric')) return { ok: true, match: { source: 'qq', id: 'q2', raw: null, lrc: '[00:01.000]x' } }
    return { source: 'imported', raw: { type: 'local', lrcContent: '[00:01.000]导入' } }
  }
  await loader.load({ onlineProvider: 'qq', onlineId: 'imp1' })
  await new Promise((resolve) => setTimeout(resolve, 50))
  assert.equal(requests.some((url) => url.includes('online/best-lyric')), false, 'an imported lyric is not upgraded')
}

// ── keepProviderWordTiming: own word timing is only replaced by the preferred source ──

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

{
  requests.length = 0
  loader.invalidate()
  prefsState = { ...prefsState, lyricKeepProviderWordTiming: true }
  responder = async (url) => {
    if (url.includes('online/best-lyric')) {
      return {
        ok: true,
        match: {
          source: 'qq',
          id: 'q-keep',
          wordLevel: true,
          raw: { type: 'local', lrcContent: '[1000,2000](1000,900,0)升级', formatHint: 'yrc' },
        },
      }
    }
    return { source: 'online', raw: { type: 'local', lrcContent: '[1000,2000](1000,900,0)原词', formatHint: 'yrc' } }
  }
  const track = { onlineProvider: 'netease', onlineId: 'keep1', title: 't', artist: 'a' }
  const base = await loader.load(track)
  assert.equal(base.isWordByWord, true, 'the own lyric is word-timed')
  await wait(60)
  const best = requests.filter((url) => url.includes('online/best-lyric'))
  assert.equal(best.length, 1, 'the upgrade ran once')
  assert.ok(best[0].includes('only=qq'), 'only the preferred source is asked')
  assert.ok(best[0].includes('requireWordLevel=1'), 'and only for word timing')
}

// A line-level answer from the preferred source must not replace the own word timing.
{
  requests.length = 0
  loader.invalidate()
  responder = async (url) => {
    if (url.includes('online/best-lyric')) {
      return { ok: true, match: { source: 'qq', id: 'q-line', wordLevel: false, raw: null, lrc: '[00:01.000]只有行' } }
    }
    return { source: 'online', raw: { type: 'local', lrcContent: '[1000,2000](1000,900,0)原词', formatHint: 'yrc' } }
  }
  const track = { onlineProvider: 'netease', onlineId: 'keep2', title: 't', artist: 'a' }
  const base = await loader.load(track)
  await wait(60)
  const after = await loader.load(track)
  assert.equal(after.lyrics[0].fullText, '原词', 'a line-level answer is no answer')
  assert.equal(after.upgraded, undefined, 'nothing was announced')
}

// Off: the own word timing competes like any other lyric.
{
  requests.length = 0
  loader.invalidate()
  prefsState = { ...prefsState, lyricKeepProviderWordTiming: false }
  responder = async (url) => {
    if (url.includes('online/best-lyric')) {
      return {
        ok: true,
        match: {
          source: 'qq',
          id: 'q-all',
          wordLevel: false,
          raw: null,
          lrc: '[00:01.000]别家行级',
        },
      }
    }
    return { source: 'online', raw: { type: 'local', lrcContent: '[1000,2000](1000,900,0)原词', formatHint: 'yrc' } }
  }
  const track = { onlineProvider: 'netease', onlineId: 'keep3', title: 't', artist: 'a' }
  await loader.load(track)
  await wait(60)
  const best = requests.filter((url) => url.includes('online/best-lyric'))
  assert.equal(best.length, 1)
  assert.equal(best[0].includes('only='), false, 'every source competes when the switch is off')
  assert.equal(requests.some((url) => url.includes('requireWordLevel=1')), false)
  prefsState = { ...prefsState, lyricKeepProviderWordTiming: true }
}

// ── the display clock adds both corrections ────────────────────────────────

{
  assert.equal(sandbox.lyricClock(10, 0, 0), 10)
  assert.equal(sandbox.lyricClock(10, 500, 0), 9.5, 'the per-song offset moves the lyric clock')
  assert.equal(sandbox.lyricClock(10, 500, -200), 9.7, 'the global offset is added on top')
}

// #46: matching can be arbitrarily slow. Audio proceeds while the surface
// awaits that same match, and a later play gets the cached result.
{
  let complete
  let matches = 0
  let matched = false
  const track = { path: 'D:/music/slow-match.flac' }
  responder = async url => {
    if (url.includes('lyrics/auto')) {
      matches++
      return new Promise(resolve => { complete = resolve })
    }
    return matched ? { source: 'online', raw: '[00:01.000]matched' } : { needsAutoMatch: true }
  }
  const ready = loader.whenReady(track)
  const display = loader.load(track)
  assert.equal(await Promise.race([ready, wait(100).then(() => 'blocked')]), null)
  await wait(0)
  assert.equal(matches, 1)
  matched = true
  complete({ matched: true })
  const result = await display
  assert.equal(result.matchedUpdated, true)
  assert.equal(result.lyrics.length, 1)
  assert.equal(await loader.whenReady(track), result)
  assert.equal(matches, 1)
}

// ── the gate always resolves: a hung request times out ─────────────────────

{
  responder = () => new Promise(() => {})
  const started = Date.now()
  const settled = await loader.whenReady({ path: 'D:/music/hang.mp3' }, 30)
  assert.equal(settled, null)
  assert.ok(Date.now() - started < 2000, 'the gate does not wait on a hung request')
}

// ── invalidating one song makes the next load ask again ────────────────────

{
  requests.length = 0
  responder = async () => ({ source: 'online', raw: { type: 'local', lrcContent: '[00:01.000]x' } })
  const track = { onlineProvider: 'qq', onlineId: 'i1' }
  await loader.load(track)
  await loader.load(track)
  assert.equal(requests.filter((url) => url.includes('online/lyric?')).length, 1)
  loader.invalidate('online:qq:i1')
  await loader.load(track)
  assert.equal(requests.filter((url) => url.includes('online/lyric?')).length, 2, 'a changed source is read again')
}

console.log('lyric-loader.test.mjs ok')

{
  const song = {onlineProvider:'qq',onlineId:'request-generation'}
  loader.invalidate()
  let count=0
  responder=async url => {
    if (url.includes('chorus')) return {}
    if (++count === 1) throw new TypeError('offline')
    return {pureMusic:true,source:'imported'}
  }
  await loader.load(song)
  assert.equal((await loader.load(song)).source,'imported','临时错误不能缓存成无歌词')
  loader.invalidate()
  let release
  responder=async url => url.includes('chorus') ? {} : new Promise(r=>{release=r})
  const old=loader.load(song)
  loader.invalidate(loader.keyOf(song))
  responder=async()=>({pureMusic:true,source:'imported'})
  const fresh=loader.load(song)
  assert.notEqual(old,fresh)
  release({pureMusic:true,source:'online'})
  await Promise.all([old,fresh])
  assert.equal((await loader.load(song)).source,'imported')
}

{
  loader.invalidate()
  const base = { onlineProvider: 'netease', onlineId: '92', path: 'online:netease:92' }
  const song = { ...base, variant: 'cloud', cloudOwner: 'a'.repeat(64) }
  const other = { ...song, cloudOwner: 'b'.repeat(64) }
  const key = loader.keyOf(song)
  let source = 'online'
  responder = async url => url.includes('chorus') ? {} : { source, pureMusic: true }
  const [before, normal, second] = await Promise.all([song, base, other].map(loader.load))
  assert.equal(before.source, 'online')
  const events = []
  const stop = loader.subscribe(key, event => events.push(event))
  loader.updateOffset(key, -100)
  assert.equal((await loader.load(song)).offsetMs, -100)
  assert.equal(events[0].offsetOnly, true)
  source = 'imported'
  loader.refresh(key)
  assert.equal(events[1].invalidated, true)
  const [a, b] = await Promise.all([loader.load(song), loader.load(song)])
  assert.equal(a.source, 'imported')
  assert.equal(a, b)
  assert.equal(await loader.load(base), normal)
  assert.equal(await loader.load(other), second)
  stop()
  loader.refresh(key)
  assert.equal(events.length, 2)
  loader.syncPriority('first')
  const initial = loader.load(song)
  loader.syncPriority('first')
  assert.equal(loader.load(song), initial)
  await initial
}

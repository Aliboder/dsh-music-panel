/**
 * 未登录的在线源在面板里的两处表现（源码级守卫，配合 page 渲染测试）：
 *   - 账号菜单只属于已登录的源：`p3SourceLoggedIn` 不能再把「已配置」当「已登录」；
 *   - 在线页加载失败不再把平台原始报错当正文：统一走 `p3FailureEmpty`，未登录给登录按钮。
 */

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { playerSrc } from './helpers/player-src.mjs'
import { p3PagesSrc } from './helpers/p3-src.mjs'
import { p3ShellSrc } from './helpers/p3-src.mjs'
import { i18nText } from './helpers/i18n-dict.mjs'
import { onlineSrc } from './helpers/online-src.mjs'
import { p3CoreSrc } from './helpers/p3-src.mjs'

const root = process.cwd()
const read = (p) => readFileSync(join(root, p), 'utf8')

const core = p3CoreSrc()
const pages = p3PagesSrc()
const strings = i18nText()
const routes = read('src/host/http/routes/online.js') + '\n' + read('src/host/http/routes/online/cache.js')
const shell = p3ShellSrc()
const onlineSource = onlineSrc()
const playerSource = playerSrc()

// ── 登录判定 ────────────────────────────────────────────────────────────
const loggedIn = /function p3SourceLoggedIn\(source\) \{([\s\S]*?)\n\}/.exec(core)
assert.ok(loggedIn, 'p3SourceLoggedIn is defined')
assert.match(loggedIn[1], /info\.loggedIn === true/, 'only loggedIn counts')
assert.doesNotMatch(loggedIn[1], /info\.configured === true/, 'configured must not mean signed in')

// ── 失败状态统一入口 ────────────────────────────────────────────────────
assert.match(pages, /function p3FailureEmpty\(options\) \{/)
assert.match(pages, /t\('p3\.loginRequired'\)/)
assert.match(pages, /t\('p3\.loginRequiredHint'\)/)
assert.match(pages, /t\('p3\.failureHint'\)/)
// 原始报错只放进 title，不再作为正文 hint 直接给出
assert.match(pages, /hintTitle: String\(options\.error \|\| ''\)/)
for (const raw of ['hint: state.error', 'hint: props.online.error', 'hint: props.online.albumError', 'hint: props.online.artistError', 'hint: props.online.artistAllError']) {
  assert.equal(pages.includes(raw), false, 'raw error must go through p3FailureEmpty: ' + raw)
}

// ── Host 侧：Folia 的 kept account + unknown/loading 语义 ──────────────
assert.match(routes, /const checking = storedSignedIn && user === null/)
assert.match(routes, /const status = storedSignedIn \? \(checking \? 'unknown' : 'authenticated'\) : 'anonymous'/)
assert.match(routes, /status: status,/)
assert.match(routes, /hydration: hydration/)
assert.match(routes, /void omni\.refreshAccounts\(summary\)/, 'KuGou refresh must not block the status response')

// ── Client 侧：正在恢复账号不等于未登录 ─────────────────────────────────
assert.match(core, /function p3SourceChecking\(source\)/)
assert.match(pages, /p3SourceChecking\(source\)/)

// ── 歌单首次加载：等账号恢复完，失败自动重试 ─────────────────────────────
assert.match(shell, /info\.status === 'unknown' \|\| info\.hydration === 'loading'/)
assert.match(onlineSource, /playlistRetryCount < 2/)

// ── 歌单页 provider 竞态：页面 effect 早于 shell 的 provider 同步 ───────────
assert.match(onlineSource, /providerOverride/, 'the playlist request accepts the route provider')
assert.match(onlineSource, /onlineStore\.get\(\)\.provider === provider \? \{\} : \{ provider: provider \}/, 'opening adopts the request provider before fetching')
assert.match(pages, /providerMismatch/, 'the page reopens when the store provider is stale')
assert.match(pages, /props\.online\.provider/, 'the effect reruns after provider hydration')
assert.match(pages, /P3GridPage[\s\S]{0,240}P3Skeleton/, 'the loading state keeps a page header')

// ── 系统媒体面板：在线歌曲也要用同一套封面解析 ─────────────────────────
assert.match(playerSource, /trackCoverSrc\(item\)/, 'Media Session artwork uses the online-aware cover resolver')
assert.doesNotMatch(playerSource, /artwork: item\.hasCover/, 'online tracks must not be skipped because hasCover is false')
assert.match(playerSource, /credentials: 'include'/, 'the artwork fetch carries same-origin credentials')
assert.match(playerSource, /toDataURL\('image\/jpeg'/, 'SMTC receives a JPEG data URL, not the proxy URL')
assert.match(playerSource, /DELAY_MS = 1500/, 'artwork waits for the audio start')
assert.match(playerSource, /publishedKey/, 'metadata has a single stable track key')
assert.match(playerSource, /deps\.getState\(\)\.queue\.length === 0 && publishedKey !== ''/, 'a transient missing item does not clear the SMTC card')
assert.match(playerSource, /function writeMetadata[\s\S]{0,400}setPositionState\(position\)[\s\S]{0,300}new MediaMetadata/, 'position state is valid before metadata is replaced')
assert.match(playerSource, /isFinite\(audio\.duration\)/, 'the element duration is the fallback while the state has no duration')
assert.match(playerSource, /publishedKey !== keyOf\(item\)[\s\S]{0,120}syncMediaSession\(\)/, 'the time update republishes until the card is written')
assert.match(playerSource, /addEventListener\('loadedmetadata', (?:media\.)?noteMediaTimelineReady\)/, 'loadedmetadata republishes metadata')
assert.match(playerSource, /addEventListener\('durationchange', (?:media\.)?noteMediaTimelineReady\)/, 'durationchange republishes metadata')
assert.match(playerSource, /addEventListener\('playing', (?:media\.)?syncMediaSession\)/, 'playing republishes after a late clear')

// ── i18n：中英两份都要有 ───────────────────────────────────────────────
for (const key of ['p3.loginRequired', 'p3.loginRequiredHint', 'p3.failureHint']) {
  const hits = strings.split("'" + key + "'").length - 1
  assert.equal(hits >= 2, true, 'missing a language for ' + key)
}

console.log('online-guest-ui.test ok')

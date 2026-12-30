/**
 * Render smoke test for panel-v3.
 *
 * Loads the generated client bundle with a minimal React mock, seeds the stores
 * and walks the rendered tree. Effects do not run; the test catches reference
 * errors and structural regressions in every page branch.
 */

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { prefsSrc } from './helpers/prefs-src.mjs'
import { playerSrc } from './helpers/player-src.mjs'
import { p3NavSrc } from './helpers/p3-src.mjs'
import { p3PagesSrc } from './helpers/p3-src.mjs'
import { p3ShellSrc } from './helpers/p3-src.mjs'
import { settingsSrc } from './helpers/settings-src.mjs'
import { playerSheetSrc } from './helpers/player-sheet-src.mjs'
import { onlineSrc } from './helpers/online-src.mjs'
import { p3CoreSrc } from './helpers/p3-src.mjs'

const registrations = []
const components = new Map()

global.window = {
  __ModuleLoader__: {
    load(definition) { globalThis.__dshMusicDef = definition },
  },
  localStorage: {
    _data: new Map([['music.startupGuide.intro.v1', '1']]),
    getItem(key) { return this._data.has(key) ? this._data.get(key) : null },
    setItem(key, value) { this._data.set(key, String(value)) },
    removeItem(key) { this._data.delete(key) },
  },
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent() {},
  requestAnimationFrame(callback) { return setTimeout(callback, 0) },
  cancelAnimationFrame(id) { clearTimeout(id) },
  setTimeout(callback) { return setTimeout(callback, 0) },
  clearTimeout(id) { clearTimeout(id) },
  innerWidth: 1400,
  innerHeight: 900,
  location: { href: 'http://127.0.0.1/' },
  matchMedia() { return { matches: false, addEventListener() {}, removeEventListener() {} } },
}

global.HTMLElement = class HTMLElement {}
global.ResizeObserver = undefined
global.document = {
  head: { appendChild() {} },
  body: { appendChild() {} },
  activeElement: null,
  createElement() { return { dataset: {}, textContent: '', remove() {}, appendChild() {} } },
  documentElement: { getAttribute: () => 'zh-CN' },
  visibilityState: 'visible',
  addEventListener() {},
  removeEventListener() {},
  querySelector() { return null },
  querySelectorAll() { return [] },
}

if (typeof global.navigator === 'undefined') global.navigator = { language: 'zh-CN' }

const React = {
  createElement: (type, props, ...children) => {
    const next = props ? { ...props } : {}
    const kids = children.length > 0 ? children : next.children === undefined ? [] : Array.isArray(next.children) ? next.children : [next.children]
    if (kids.length > 0) next.children = kids.length === 1 ? kids[0] : kids
    return { type, props: next, children: kids }
  },
  useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
  useEffect() {},
  useLayoutEffect() {},
  useRef: (initial) => ({ current: initial }),
  useMemo: (factory) => factory(),
  useCallback: (factory) => factory,
  Fragment: 'fragment',
  Component: class Component { constructor(props) { this.props = props; this.state = {} } setState() {} },
}

await import('../../client.js')

const definition = globalThis.__dshMusicDef
assert.ok(definition, 'client.js must register through window.__ModuleLoader__')
const api = definition.factory((name) => {
  assert.equal(name, 'react', 'unexpected host module: ' + name)
  return React
})

api.apply({
  effect(factory) { const dispose = factory(); registrations.push(dispose); return dispose },
  slots: {
    inject(name, callback) { callback(); return () => {} },
    register(registration, component) { components.set(registration.name + ':' + (registration.id || registration.key || ''), component); return () => {} },
  },
})

function walk(node, visit) {
  if (node === null || node === undefined) return
  if (Array.isArray(node)) { node.forEach((item) => walk(item, visit)); return }
  if (typeof node !== 'object') return
  if (node.type) visit(node)
  if (Array.isArray(node.children)) node.children.forEach((child) => walk(child, visit))
}

function isClassComponent(type) {
  if (typeof type !== 'function' || !type.prototype) return false
  if (type.prototype.isReactComponent) return true
  return /^class\b/.test(Function.prototype.toString.call(type))
}

function expand(node) {
  if (node === null || node === undefined) return node
  if (Array.isArray(node)) return node.map(expand)
  if (typeof node !== 'object') return node
  if (typeof node.type === 'function') {
    if (isClassComponent(node.type)) return expand(node.children || (node.props && node.props.children))
    return expand(node.type(node.props || {}))
  }
  return Object.assign({}, node, { children: Array.isArray(node.children) ? node.children.map(expand) : node.children })
}

function classesOf(tree) {
  const classes = new Set()
  walk(expand(tree), (node) => {
    const className = node.props && node.props.className
    if (typeof className === 'string') className.split(/\s+/).filter(Boolean).forEach((name) => classes.add(name))
  })
  return classes
}

function nodesWithClass(tree, name) {
  const out = []
  walk(expand(tree), (node) => {
    const className = node.props && node.props.className
    if (typeof className === 'string' && className.split(/\s+/).filter(Boolean).includes(name)) out.push(node)
  })
  return out
}

function textOf(tree) {
  const parts = []
  function collect(value) {
    if (value === null || value === undefined) return
    if (Array.isArray(value)) { value.forEach(collect); return }
    if (typeof value === 'string' || typeof value === 'number') { parts.push(String(value)); return }
    if (typeof value === 'object' && Array.isArray(value.children)) value.children.forEach(collect)
  }
  collect(expand(tree))
  return parts.join(' ')
}

const internals = api.__internals
assert.ok(internals, 'internals are exposed for tests')

// Node 支持 Web Locks 时，插件要等异步授权后才能点歌。不能跳过真实的选举。
if (!internals.player.isLeader()) {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      unsubscribe()
      reject(new Error('面板测试未能取得播放权'))
    }, 3000)
    const unsubscribe = internals.player.subscribe(() => {
      if (!internals.player.isLeader()) return
      clearTimeout(timer)
      unsubscribe()
      resolve()
    })
  })
}

const TRACKS = [
  { path: 'D:/Music/a.mp3', name: 'a.mp3', title: 'Alpha', artist: 'Artist A', album: 'Album One', folder: 'Pop', durationSec: 200, hasCover: false, size: 1000, mtime: 1, plays: 3 },
  { path: 'D:/Music/b.mp3', name: 'b.mp3', title: 'Beta', artist: 'Artist B', album: 'Album Two', folder: 'Rock', durationSec: 180, hasCover: false, size: 2000, mtime: 2, plays: 1 },
  { path: 'D:/Music/c.mp3', name: 'c.mp3', title: 'Gamma', artist: 'Artist A', album: 'Album One', folder: 'Pop', durationSec: 240, hasCover: false, size: 3000, mtime: 3, plays: 9 },
]

internals.libraryStore.set({
  phase: 'ready', tracks: TRACKS, roots: ['D:/Music'], favorites: ['D:/Music/a.mp3'],
  playlists: [{ id: 'p1', name: 'Commute', trackPaths: ['D:/Music/a.mp3', 'D:/Music/c.mp3'] }],
  config: { roots: ['D:/Music'], depth: 3 }, stats: {}, statsRange: 'all',
})
internals.prefsStore.set(Object.assign({}, internals.prefsStore.get(), { layout: 'top' }))
internals.p3RouteStore.set({ source: 'local', page: 'songs', param: null, filter: null, query: '', history: [], scroll: {} })
internals.player.playList(TRACKS, 0)

const panel = components.get('main:music')
assert.equal(typeof panel, 'function', 'the main seat must register panel-v3')

const local = panel()
const localClasses = classesOf(local)
for (const name of ['mpv3-root', 'mpv3-topbar', 'mpv3-workspace', 'mpv3-content', 'mpv3-player']) {
  assert.ok(localClasses.has(name), 'expected class ' + name)
}
const localText = textOf(local)
assert.ok(localText.includes('Alpha'), 'the first track title is rendered')
assert.ok(localText.includes('Gamma'), 'visible tracks are rendered')

// 播放模式是一颗按钮：顺序播放 → 单曲循环 → 随机播放 → 顺序播放。
const MODE_TITLES = ['顺序播放', '单曲循环', '随机播放']
// Only the panel's own bottom bar: the now-playing page mounts its own mode buttons too,
// and each surface keeps exactly one.
function modeButtons(tree) {
  const found = []
  const bars = []
  walk(expand(tree), (node) => {
    const className = node.props && node.props.className
    if (typeof className === 'string' && className.split(/\s+/).includes('mpv3-player')) bars.push(node)
  })
  bars.forEach((bar) => {
    walk(bar, (node) => {
      const title = node.props && node.props.title
      if (typeof node.props?.onClick === 'function' && MODE_TITLES.includes(title)) found.push(node)
    })
  })
  return found
}
const modeFirst = modeButtons(panel())
assert.equal(modeFirst.length, 1, 'the player bar has one play-mode button, not shuffle + repeat')
assert.equal(modeFirst[0].props.title, '顺序播放', 'the default mode is play-in-order')
modeFirst[0].props.onClick()
assert.equal(internals.player.getSnapshot().playMode, 'one', 'the second mode is repeat-one')
assert.equal(internals.player.getSnapshot().loop, 'one')
const modeSecond = modeButtons(panel())
assert.equal(modeSecond[0].props.title, '单曲循环')
modeSecond[0].props.onClick()
assert.equal(internals.player.getSnapshot().playMode, 'random', 'the third mode is shuffle')
assert.equal(internals.player.getSnapshot().loop, 'all')
const modeThird = modeButtons(panel())
assert.equal(modeThird[0].props.title, '随机播放')
modeThird[0].props.onClick()
assert.equal(internals.player.getSnapshot().playMode, 'sequence')
assert.equal(internals.player.getSnapshot().loop, 'none')
assert.equal(modeThird.length, 1)
const modeShapes = [modeFirst, modeSecond, modeThird].map(([button]) => {
  const paths = []
  walk(button, node => { if (node.type === 'path') paths.push(node.props.d) })
  assert.ok(paths.length, button.props.title + ' has an icon')
  return paths.join(' ')
})
assert.equal(new Set(modeShapes).size, 3, 'each playback mode has a distinct glyph')
assert.doesNotMatch(modeShapes[0], /M2 2l20 20/, 'sequence should not look like a disabled control')
assert.equal(modeButtons(panel())[0].props.title, '顺序播放', 'the cycle returns to play-in-order')

// 队列规则：A B C D 为原顺序；进入随机时当前歌固定第一位、其余随机；切出随机还原原顺序；
// 再次进入随机生成一张新表（基于原顺序，而不是上一张表）。
const PATHS = ['D:/Music/a.mp3', 'D:/Music/b.mp3', 'D:/Music/c.mp3']
const queuePaths = () => internals.player.getSnapshot().queue.map((track) => track.path)
internals.player.setPlayMode('sequence')
internals.player.playList(TRACKS, 1)
assert.deepEqual(queuePaths(), PATHS, 'sequence plays the list in its own order')
assert.equal(internals.player.getSnapshot().index, 1)
internals.player.setPlayMode('random')
const randomFirst = internals.player.getSnapshot()
assert.equal(randomFirst.playMode, 'random')
assert.deepEqual(randomFirst.baseQueue.map((track) => track.path), PATHS, 'the original order is kept')
assert.equal(randomFirst.queue[0].path, 'D:/Music/b.mp3', 'the playing track is fixed first')
assert.equal(randomFirst.index, 0)
assert.deepEqual(queuePaths().slice().sort(), PATHS.slice().sort(), 'the random table keeps every song')
internals.player.setPlayMode('one')
const afterOne = internals.player.getSnapshot()
assert.deepEqual(queuePaths(), PATHS, 'repeat-one restores the original order first')
assert.equal(afterOne.queue[afterOne.index].path, 'D:/Music/b.mp3', 'and keeps the playing song current')
assert.equal(afterOne.playMode, 'one')
assert.equal(afterOne.loop, 'one')
internals.player.setPlayMode('random')
const randomSecond = internals.player.getSnapshot()
assert.equal(randomSecond.queue[0].path, 'D:/Music/b.mp3', 're-entering random pins the current song again')
assert.deepEqual(randomSecond.baseQueue.map((track) => track.path), PATHS, 'the restore point never changes')
assert.deepEqual(queuePaths().slice().sort(), PATHS.slice().sort(), 'the new table still has every song')
internals.player.setPlayMode('sequence')
assert.deepEqual(queuePaths(), PATHS, 'leaving random restores A B C D')
assert.equal(internals.player.getSnapshot().index, 1, 'and points back at the playing song')
internals.player.playList(TRACKS, 0)

// The now-playing page's own controls use the same single mode button.
const npSecondary = readFileSync(new URL('../../src/client/components/ui/now-playing/secondary-actions.js', import.meta.url), 'utf8')
assert.match(npSecondary, /icon: playModeIcon\(playModeOf\(snap\)\)/, 'the now-playing page shows the current mode icon')
assert.match(npSecondary, /cyclePlayMode\(snap\)/, 'the now-playing page cycles modes')
const npCapsule = readFileSync(new URL('../../src/client/components/ui/now-playing/capsule.js', import.meta.url), 'utf8')
assert.match(npCapsule, /playModeIcon\(mode\)/, 'the play-page capsule shows the current mode icon')
assert.match(npCapsule, /cyclePlayMode\(snap\)/, 'the play-page capsule cycles modes')
assert.doesNotMatch(npCapsule, /playerLoopNext|cycleLoop/, 'the old loop-only control is gone')
const p3ShellSource = p3ShellSrc()
assert.match(p3ShellSource, /cyclePlayMode\(snap\)/, 'the player bar cycles modes')
assert.match(p3ShellSource, /h\(Button, \{\s*variant: 'primary',\s*size: 'sm',\s*icon: 'user'/, 'the contact entry uses the host primary Button')
// 角标点击优先跳到 DSH 插件面板（dsh-context 的同款做法），服务缺失时回退外链。
assert.match(p3ShellSource, /p3ClientContext\.get\('pluginNavigation'\)/, 'the pill asks the plugin navigation service first')
assert.match(p3ShellSource, /openBundle\('dsh-music-panel'\)/, 'it opens this plugin\'s own page')
const pluginEntrySource = readFileSync(new URL('../../src/client/app/plugin.js', import.meta.url), 'utf8')
assert.match(pluginEntrySource, /p3ClientContext = ctx/, 'apply keeps the client context for that jump')
assert.doesNotMatch(p3ShellSource, /shuffleQueue|playerLoopNext|setOrder/, 'no second mode control or shuffle action')
const playerSource = playerSrc()
assert.match(playerSource, /var PLAY_MODES = \['sequence', 'one', 'random'\]/, 'the three playback modes')
assert.match(playerSource, /setPlayMode: function/, 'one setter for the mode')
assert.match(playerSource, /baseQueue/, 'the original order is kept as the restore point')
assert.doesNotMatch(playerSource, /setOrder|shuffleQueue: function|setLoop: function/, 'the old setters are gone')
assert.match(playerSource, /data\.playMode = state\.playMode/, 'the saved state carries the mode')
assert.match(playerSource, /baseOrder/, 'the original order references the same saved rows')
const prefsSource = prefsSrc()
assert.match(prefsSource, /playMode: 'sequence'/, 'the mode has a stored default')
assert.match(prefsSource, /parsed\.playMode === undefined/, 'old loop/order saves migrate to a mode')
const sheetSource = playerSheetSrc()
assert.doesNotMatch(sheetSource, /player\.setLoop/, 'the audio sheet has no second mode control')

for (const page of ['favorites', 'playlists', 'stats', 'albums', 'artists', 'folders']) {
  internals.p3RouteStore.set({ source: 'local', page, param: null, filter: null, query: '', history: [], scroll: {} })
  const tree = panel()
  assert.ok(classesOf(tree).has('mpv3-content'), 'view ' + page + ' renders content')
}

// Host 接口使用 playSeconds，本地统计只展示本地歌曲和 24 小时分布，旧响应含在线记录也不能混入。
internals.p3RouteStore.set({ source: 'local', page: 'stats', param: null, filter: null, query: '' })
internals.libraryStore.set({
  statsPhase: 'ready',
  stats: {
    'D:/Music/a.mp3': { playSeconds: 7190, plays: 10 },
    'online:qq:321': { playSeconds: 30, plays: 1, title: 'Online track', artist: 'Guest' },
    'D:/Missing/file.mp3': { playSeconds: 0, plays: 1, title: 'Offline track' },
  },
  statsActivity: { hours: Array.from({ length: 24 }, (_, i) => i === 16 ? 30 : 0) },
})
const statsView = panel()
assert.ok(classesOf(statsView).has('mpv3-stats-plot'))
assert.doesNotMatch(textOf(statsView), /Online track|Guest/)
assert.match(textOf(statsView), /本机收听统计 · 本地音乐|On this device · Local/)
for (const id of ['local', 'netease', 'qq', 'navidrome', 'fnmusic', 'lxmusic']) {
  assert.equal(internals.p3Tabs(id).filter(page => page === 'stats').length, 1)
}
assert.match(textOf(statsView), /16:00–17:00/)
assert.match(textOf(statsView).replace(/\s+/g, ' '), /1 (小时|hr) 59/)
const statsButtons = nodesWithClass(statsView, 'mpv3-stats-action')
assert.equal(statsButtons.length, 2)
assert.equal(statsButtons[1].props.disabled, true)
assert.equal(nodesWithClass(statsView, 'mpv3-stats-row')[0].props['aria-current'], 'true')
const { playList: originalPlayList, toggle: originalToggle } = internals.player
try {
  const events = []
  internals.player.playList = (tracks, at) => events.push([tracks.map(t => t.path), at])
  internals.player.toggle = () => events.push('toggle')
  statsButtons[0].props.onClick()
  statsButtons[1].props.onClick()
  assert.deepEqual(events, ['toggle'])
} finally {
  internals.player.playList = originalPlayList
  internals.player.toggle = originalToggle
}
internals.libraryStore.set({ stats: {}, statsActivity: {} })

internals.p3RouteStore.set({ source: 'local', page: 'playlist', param: 'p1', filter: null, query: '', history: [], scroll: {} })
assert.ok(classesOf(panel()).has('mpv3-hero'), 'playlist detail renders a hero')

internals.p3RouteStore.set({ source: 'local', page: 'album', param: 'Artist A|Album One', filter: null, query: '', history: [], scroll: {} })
assert.ok(classesOf(panel()).has('mpv3-hero'), 'album detail renders a hero')

internals.p3RouteStore.set({ source: 'local', page: 'artist', param: 'Artist A', filter: null, query: '', history: [], scroll: {} })
assert.ok(classesOf(panel()).has('mpv3-hero'), 'artist detail renders a hero')

// 在线歌手页：热门 10 首 + 「全部歌曲」入口（Folia 的两层结构）；完整列表在另一层翻页。
internals.onlineStore.set({
  providers: { kugouLite: { loggedIn: true, capabilities: { artists: true, search: true, userPlaylists: true } } },
  provider: 'kugouLite',
  artistName: 'Udit Narayan',
  artistProvider: 'kugouLite',
  artistId: '123',
  artistPhase: 'ready',
  artistTotal: 417,
  artistHasMore: true,
  artistSongs: Array.from({ length: 10 }, (_, index) => ({
    provider: 'kugouLite',
    id: 'k' + index,
    title: '歌 ' + index,
    artist: 'Udit Narayan',
    album: '专辑',
    durationSec: 200,
  })),
  artistAllSongs: [],
  artistAllPhase: 'idle',
})
internals.p3RouteStore.set({ source: 'kugouLite', page: 'artist', param: 'kugouLite:Udit Narayan', filter: null, query: '', history: [], scroll: {} })
const onlineArtist = panel()
assert.ok(textOf(onlineArtist).includes('全部歌曲'), 'the artist page offers the paged full list')
assert.ok(textOf(onlineArtist).includes('417'), 'the header carries the platform total, not the ten shown')
assert.equal(nodesWithClass(onlineArtist, 'mpv3-row').length, 10, 'the page itself keeps Folia top ten')
const moreRows = nodesWithClass(onlineArtist, 'mpv3-more')
assert.equal(moreRows.length, 1, 'the hot list ends with one 全部歌曲 entry')
assert.ok(textOf(moreRows[0]).includes('全部歌曲'), 'the bottom entry names the full list')
assert.ok(textOf(moreRows[0]).includes('417'), 'the bottom entry carries the total')
const p3Pages = p3PagesSrc()
// 页面「随机播放」现在切到随机模式，再按随机表开播。
assert.doesNotMatch(p3Pages, /player\.setOrder/, 'no legacy order setter')
assert.match(p3Pages, /player\.setPlayMode\('random'\)/, 'page shuffle switches to the random mode')
// A provider that answered the whole list on the first request (no next page) still gets
// the entry: 「no more pages」 is not 「no second layer」.
internals.onlineStore.set({
  artistSongs: Array.from({ length: 20 }, (_, index) => ({
    provider: 'kugouLite',
    id: 'f' + index,
    title: '兜底 ' + index,
    artist: 'Udit Narayan',
    album: '专辑',
    durationSec: 200,
  })),
  artistTotal: 20,
  artistHasMore: false,
})
const fullyLoadedArtist = panel()
assert.ok(textOf(fullyLoadedArtist).includes('全部歌曲'), 'a fully loaded list still offers the full view')
assert.equal(nodesWithClass(fullyLoadedArtist, 'mpv3-row').length, 10, 'the hot section stays at ten')
assert.match(p3Pages, /openArtistSongsList\(/, 'the full list is the artist_songs layer')
assert.match(p3Pages, /type: 'artistSongs'/, 'the layer is a pushed collection, like Folia\'s artist_songs')
assert.match(p3Pages, /props\.online\.artistAllHasMore === true/, 'the layer pages through P3List')
const p3Nav = p3NavSrc()
assert.match(p3Nav, /'artistSongs', 'daily', 'searchAlbums'\]/, 'the layer survives a restart like the other collections (daily = 每日推荐, searchAlbums = 专辑查看全部)')
assert.match(p3Pages, /openArtistSongsLayerByArtistId/, 'a layer restored without its descriptor can still load by artist id')
assert.doesNotMatch(p3Pages, /items\.slice\(0, 10\)/, 'the artist page no longer hard-cuts the loaded list at ten')

// Clicking the bottom entry opens the layer: a pushed navigation level with its own
// cursor (Folia's #918 shape), not an in-page mode.
const allSongsButtons = []
walk(expand(onlineArtist), (node) => {
  if (typeof node.props.onClick === 'function' && textOf(node).includes('全部歌曲')) allSongsButtons.push(node)
})
assert.ok(allSongsButtons.length >= 1, 'the page has a 全部歌曲 button')
allSongsButtons[allSongsButtons.length - 1].props.onClick()
assert.equal(internals.p3RouteStore.get().page, 'artistSongs', 'the click pushes the artist_songs layer')
internals.onlineStore.set({
  artistAllProvider: 'kugouLite',
  artistAllArtist: 'Udit Narayan',
  artistAllArtistId: '123',
  artistAllPhase: 'ready',
  artistAllSongs: Array.from({ length: 30 }, (_, index) => ({
    provider: 'kugouLite',
    id: 'a' + index,
    title: '全部 ' + index,
    artist: 'Udit Narayan',
    album: '专辑',
    durationSec: 200,
  })),
  artistAllTotal: 3196,
  artistAllHasMore: true,
  artistAllOffset: 30,
  artistAllLoading: false,
  artistAllError: '',
})
const artistLayer = panel()
assert.ok(textOf(artistLayer).includes('全部歌曲 · Udit Narayan'), 'the layer names the artist')
assert.ok(textOf(artistLayer).includes('3196'), 'the layer carries the platform total')
assert.ok(nodesWithClass(artistLayer, 'mpv3-row').length > 10, 'the layer lists the paged songs')
internals.p3GoBack()
const onlineSource = onlineSrc()
assert.match(onlineSource, /searchHasMore: body\.hasMore === true/, 'the search page learns whether a next page exists')
assert.match(onlineSource, /artistsDetail: Array\.isArray\(track\.artistsDetail\)/, 'recent history keeps the artist ids a song carries')
assert.match(onlineSource, /albumDetail: track\.albumDetail/, 'recent history keeps the album refs a song carries')
assert.match(p3Pages, /props\.online\.searchHasMore === true/, 'search load more is gated by the host')

internals.p3RouteStore.set({ source: 'local', page: 'search', param: null, filter: null, query: 'Artist', history: [], scroll: {} })
const searchTree = panel()
assert.ok(textOf(searchTree).includes('Alpha'), 'local search renders matching tracks')
assert.ok(classesOf(searchTree).has('mpv3-search-artist'), 'local search puts the best artist first')
assert.equal(nodesWithClass(searchTree, 'mpv3-search-artist').length, 1, 'only one artist is shown')
assert.ok(classesOf(searchTree).has('mpv3-hrow'), 'local search renders a horizontal album row')
const searchHeads = nodesWithClass(searchTree, 'mpv3-section-head').map((node) => textOf(node))
assert.ok(searchHeads[0] && searchHeads[0].includes('歌手'), 'artist section is first')
assert.ok(searchHeads[1] && searchHeads[1].includes('专辑'), 'album section is second')
assert.ok(searchHeads[2] && searchHeads[2].includes('歌曲'), 'song section is last')
{
  const initial = internals.libraryStore.get().tracks
  internals.libraryStore.set({ tracks: Array.from({ length: 1000 }, (_, i) => ({
    path: 'song-' + i, title: 'Artist ' + i, album: 'Album' + i, artist: 'Artist',
  })) })
  const many = panel()
  assert.ok(nodesWithClass(many, 'mpv3-vrow').length > 0)
  assert.ok(nodesWithClass(many, 'mpv3-vrow').length < 30)
  assert.equal(nodesWithClass(many, 'mpv3-hcard').length, 12)
  internals.libraryStore.set({ tracks: initial })
}
assert.ok(!classesOf(searchTree).has('mpv3-search-kinds'), 'search no longer shows kind tabs')
assert.ok(!classesOf(searchTree).has('mpv3-tabs'), 'search page hides the library tab strip')
internals.p3RouteStore.set({ source: 'local', page: 'search', param: null, filter: null, query: '', history: [], scroll: {} })
assert.ok(textOf(panel()).includes('返回'), 'empty search page offers a centered back action')

assert.ok(internals.p3Tabs('netease').indexOf('recent') >= 0, 'online sources expose recent')
assert.ok(internals.p3Tabs('netease').indexOf('songs') < 0, 'Chinese platforms do not expose a library songs page')
assert.ok(internals.p3Tabs('netease').indexOf('albums') < 0, 'Chinese platforms do not expose an album browse tab')
assert.ok(internals.p3Tabs('netease').indexOf('artists') < 0, 'Chinese platforms do not expose an artist browse tab')
assert.ok(internals.p3Tabs('navidrome').indexOf('songs') >= 0, 'Navidrome exposes its library songs page')
internals.onlineStore.set({ providers: { navidrome: { loggedIn: true, capabilities: { browseAlbums: true, browseArtists: true, userPlaylists: true } } } })
assert.ok(internals.p3Tabs('navidrome').indexOf('albums') >= 0, 'Navidrome exposes its album browse tab')
assert.ok(internals.p3Tabs('navidrome').indexOf('artists') >= 0, 'Navidrome exposes its artist browse tab')

// 歌词设置：字号交给每个 Folia 样式自己的配置，设置页不再提供全局倍率。
{
  const sheet = internals.SettingsSheet({ open: true, initialTab: 'lyrics' })
  const tree = expand(sheet)
  const text = textOf(tree)
  assert.ok(!text.includes('歌词字号'), 'the global font multiplier row is gone')
  assert.ok(!text.includes('翻译字体缩放'), 'the relative translation size row is gone')
  assert.ok(!text.includes('歌词间距'), 'the dead line-spacing row is gone')
  assert.ok(!text.includes('模糊非当前歌词'), 'the dead blur row is gone')
  assert.ok(!text.includes('歌词对齐方式'), 'the dead alignment row is gone')
  // Folia's groups, with the plugin's own group last.
  for (const group of ['歌词来源', '时间与过滤', '本地歌词文件', '独立编辑 FIA 文件', '格式顺序', '插件']) {
    assert.ok(text.includes(group), 'the lyric page shows the ' + group + ' group')
  }
  for (const row of ['保留平台自带的逐字歌词', '全局时间偏移', '歌词过滤', '格式顺序']) {
    assert.ok(text.includes(row), 'the lyric page shows the ' + row + ' row')
  }
  assert.ok(text.includes('0 ms'), 'the global offset row shows its value')
  const buttonTexts = []
  walk(tree, (node) => {
    if (node.type === 'button') buttonTexts.push(textOf(node))
  })
  assert.ok(buttonTexts.some((label) => label.includes('调整')), 'the offset row opens its window')
  assert.ok(buttonTexts.some((label) => label.includes('编辑')), 'the filter row opens its window')
  internals.prefsStore.set(Object.assign({}, internals.prefsStore.get(), { lyricStyle: 'monet' }))
  const monetText = textOf(expand(internals.SettingsSheet({ open: true, initialTab: 'lyrics' })))
  assert.ok(monetText.includes('莫奈样式自绘译文，不受此开关影响'), '莫奈 explains why the subtitle background does nothing here')
  internals.prefsStore.set(Object.assign({}, internals.prefsStore.get(), { lyricStyle: 'tilt' }))
  const tiltText = textOf(expand(internals.SettingsSheet({ open: true, initialTab: 'lyrics' })))
  assert.ok(tiltText.includes('为底部歌词加柔和背景'), 'a subtitle-overlay style keeps the normal description')
  internals.prefsStore.set(Object.assign({}, internals.prefsStore.get(), { lyricStyle: 'monet' }))
}

// 存储与备份：Folia 的四组 + 危险操作；缓存目录、缓存详情与备份窗口都有入口。
{
  const sheet = internals.SettingsSheet({ open: true, initialTab: 'cache' })
  const tree = expand(sheet)
  const text = textOf(tree)
  assert.ok(text.includes('存储与备份'), 'the page is named after Folia\'s 存储与备份')
  for (const group of ['媒体缓存', '缓存详情', '本地文件夹监视', '备份与导入', '危险操作']) {
    assert.ok(text.includes(group), 'the storage page shows the ' + group + ' group')
  }
  for (const row of ['缓存歌曲', '缓存目录', '缓存上限', '已缓存歌曲', '歌单数据', '歌词', '封面', '媒体文件', '分析数据', '智能平衡数据', '自动扫描已导入文件夹']) {
    assert.ok(text.includes(row), 'the storage page shows the ' + row + ' row')
  }
  const buttons = []
  walk(tree, (node) => {
    if (node.type === 'button') buttons.push(textOf(node))
  })
  assert.ok(buttons.some((label) => label.includes('全部清空')), 'the details group can be cleared at once')
  assert.ok(buttons.some((label) => label.includes('选择文件夹')), 'the cache folder can be chosen')
  assert.ok(buttons.some((label) => label.includes('管理')), 'backup & import has an entry')
}

// 播放控制：Folia 的三个分组，插件自有的项在「插件」组。
{
  const sheet = internals.SettingsSheet({ open: true, initialTab: 'playback' })
  const tree = expand(sheet)
  const text = textOf(tree)
  for (const group of ['Folia 智能过渡', '声音与设备', '播放行为', '插件']) {
    assert.ok(text.includes(group), 'the playback page shows the ' + group + ' group')
  }
  for (const row of [
    '过渡',
    '当前播放声卡',
    'ReplayGain 模式（响度平衡）',
    '暂停/播放淡入淡出',
    '加入队列的默认位置',
    '无法播放时自动跳过',
    '一轮不重复',
    '播放时阻止休眠',
    '语音输入时暂停播放',
  ]) {
    assert.ok(text.includes(row), 'the playback page shows the ' + row + ' row')
  }
  assert.ok(text.includes('播放控制'), 'the tab and page title read 播放控制')
  assert.ok(!text.includes('播放与音频'), 'the old tab name is gone')
}

// The source menu must not list local twice, and must not grow after the provider
// metadata arrives: known platforms are placeholders while the request is in flight.
{
  internals.onlineStore.set({ providers: { local: {}, netease: {}, qq: {}, kugouLite: {}, navidrome: {} }, providersPhase: 'loading' })
  const loadingSources = internals.p3SourceList()
  assert.equal(loadingSources.filter((item) => item.id === 'local').length, 1, 'local appears once')
  assert.ok(loadingSources.some((item) => item.id === 'bodian' && item.pending === true), 'known sources are placeholders while loading')
  internals.onlineStore.set({ providers: { local: {}, netease: {}, qq: {}, kugouLite: {}, navidrome: {}, bodian: {}, qishui: {} }, providersPhase: 'ready' })
  const readySources = internals.p3SourceList()
  assert.equal(readySources.filter((item) => item.id === 'local').length, 1, 'loaded providers never add a second local')
  assert.deepEqual(readySources.map((item) => item.id), ['local', 'netease', 'qq', 'kugouLite', 'navidrome', 'bodian', 'qishui'])
}

// 洛雪的搜索平台是当前脚本的子选项。切换时留在洛雪，沿用搜索词。
{
  const platformInfo = { platform: 'kg', platforms: ['kg', 'wy'], searchKinds: ['song'], capabilities: { explore: true } }
  const bar = () => nodesWithClass(panel(), 'mpv3-topbar')[0]
  const platformTabs = () => nodesWithClass(nodesWithClass(bar(), 'mpv3-lx-platforms')[0], 'mp-segment-tab')
  internals.p3RouteStore.set({ source: 'lxmusic', page: 'explore', param: null, filter: null, query: '' })
  internals.onlineStore.set({ provider: 'lxmusic', providers: { lxmusic: platformInfo }, phase: 'ready' })
  assert.deepEqual(platformTabs().map(textOf), ['酷狗', '网易云'])
  assert.equal(platformTabs()[0].props['aria-selected'], 'true')
  internals.p3RouteStore.set({ page: 'search', query: '晴天' })
  const sent = []
  const original = globalThis.fetch
  try {
    globalThis.fetch = async (url, options) => {
      if (url === 'music/online/lxmusic') {
        sent.push(JSON.parse(options.body))
        return Response.json({ ok: true, enabled: true, activeId: 'sample', platform: 'wy' })
      }
      assert.equal(url, 'music/online/providers')
      return Response.json({ ok: true, providers: { lxmusic: { ...platformInfo, platform: 'wy' } } })
    }
    const buttons = platformTabs()
    buttons[0].props.onClick()
    buttons[1].props.onClick()
    await new Promise(resolve => setImmediate(resolve))
    assert.deepEqual(sent, [{ action: 'setPlatform', value: 'wy' }])
    assert.equal(internals.p3RouteStore.get().query, '晴天')
    assert.equal(internals.onlineStore.get().provider, 'lxmusic')
    assert.equal(platformTabs()[1].props['aria-selected'], 'true')
    assert.equal(nodesWithClass(bar(), 'mpv3-search-box')[0].children.find(child => child?.type === 'input').props.placeholder, '在网易云搜索')
  } finally { globalThis.fetch = original }
  internals.onlineStore.set({ providers: { lxmusic: { ...platformInfo, platforms: ['kg'] } } })
  assert.equal(nodesWithClass(bar(), 'mpv3-lx-platforms').length, 0)
}

internals.p3RouteStore.set({ source: 'netease', page: 'recent', param: null, filter: null, query: '', history: [], scroll: {} })
internals.onlineStore.set({
  provider: 'netease', phase: 'ready', providers: { netease: { loggedIn: true, accountId: 'Tester', nickname: 'Tester', vip: true, vipExpiresAt: '2027-01-01', capabilities: { recent: true, userPlaylists: true, searchAlbums: true, search: true, recommendations: true, userCloud: true, listeningRank: true } } },
})
internals.mpRecordHeard({ seconds: 6 }, { onlineProvider: 'netease', onlineId: '42', title: 'Online Song', artist: 'Online Artist', album: 'Online Album' }, 210)
const onlineTree = panel()
assert.equal(nodesWithClass(onlineTree, 'mpv3-lx-platforms').length, 0)
const onlineText = textOf(onlineTree)
assert.ok(onlineText.includes('Online Song'), 'online history rows render')
assert.ok(classesOf(onlineTree).has('mpv3-source-avatar'), 'platform and account share one avatar control')
assert.ok(classesOf(onlineTree).has('mpv3-source-badge'), 'the platform logo badges the account avatar')
assert.ok(classesOf(onlineTree).has('mp-provider-logo'), 'the platform logo image is rendered')
assert.ok(classesOf(onlineTree).has('mpv3-source-vip'), 'the account VIP badge is shown')
const neteaseTabs = internals.p3Tabs('netease')
assert.ok(neteaseTabs.indexOf('playlists') >= 0, 'online tabs expose playlists')
assert.ok(neteaseTabs.indexOf('playlists') < neteaseTabs.indexOf('recent'), 'playlists come before recent')
assert.ok(neteaseTabs.indexOf('discover') >= 0, 'recommendation-capable sources expose Discover')
assert.ok(neteaseTabs.indexOf('cloud') >= 0, 'cloud-capable sources expose Cloud')
internals.p3SwitchSource('netease')
assert.equal(internals.p3BrowseStore.get().tab, 'playlists', 'online sources default to playlists')
internals.p3SwitchSource('local')
assert.ok(!classesOf(onlineTree).has('mpv3-account-btn'), 'the separate account button is gone')


internals.onlineStore.set({
  provider: 'netease', searchProvider: 'netease', query: 'Online', phase: 'ready', searchTotal: 1, searchPage: 1,
  providers: { netease: { loggedIn: true, capabilities: { recent: true, searchAlbums: true, searchPlaylists: true, search: true } } },
  results: [{ provider: 'netease', id: '42', title: 'Online Song', artist: 'Online Artist', album: 'Online Album', durationSec: 210, coverUrl: '', qualityHint: '' }],
})
internals.p3RouteStore.set({ source: 'netease', page: 'search', param: null, filter: null, query: 'Online', history: [], scroll: {} })
const onlineSearch = panel()
assert.ok(classesOf(onlineSearch).has('mpv3-search-artist'), 'online search puts the best artist first')
assert.ok(textOf(onlineSearch).includes('歌单') && textOf(onlineSearch).includes('专辑'), 'supported search kinds are discoverable')
assert.ok(textOf(onlineSearch).includes('Online Song'), 'online song search renders results')

internals.onlineStore.set({
  query: 'Guest', results: [{ provider: 'netease', id: '77', title: 'Collab', artist: 'Main / Guest',
    artistsDetail: [{id:'1', name:'Main'}, {id:'2', name:'Guest'}] }],
})
internals.p3RouteStore.set({query:'Guest'})
assert.ok(textOf(nodesWithClass(panel(), 'mpv3-search-artist')[0]).includes('Guest'), 'a featured artist can also be the best search match')

// 路由已切换，外壳的 effect 尚未运行。上一来源的歌单、数量和请求状态都不能穿过首帧。
{
  const before = internals.onlineStore.get()
  const signed = { loggedIn: true, status: 'authenticated', capabilities: { userPlaylists: true } }
  const guest = { loggedIn: false, status: 'anonymous', configured: true, capabilities: signed.capabilities }
  const providers = { netease: signed, qq: signed, fnmusic: guest, navidrome: { ...guest, configured: false } }
  const old = { provider: 'netease', id: '1', name: 'Private list', trackCount: 269 }
  const page = source => internals.P3PageSwitch({
    route: { source, page: 'playlists' }, prefs: internals.prefsStore.get(),
    library: internals.libraryStore.get(), online: internals.onlineStore.get(),
  })
  try {
    internals.onlineStore.set({ providers, providersPhase: 'ready', provider: 'netease',
      playlistsProvider: 'netease', playlistsPhase: 'ready', playlists: [old] })
    assert.match(textOf(page('netease')), /Private list/)
    for (const source of ['fnmusic', 'navidrome']) {
      assert.doesNotMatch(textOf(page(source)), /Private list|1 个歌单/)
      assert.match(textOf(page(source)), /登录后查看我的歌单/)
    }
    assert.ok(classesOf(page('qq')).has('mpv3-loading-grid'))
    assert.doesNotMatch(textOf(page('qq')), /Private list|1 个歌单/)
    assert.doesNotMatch(JSON.stringify(internals.navGroupsFor('qq', 0)), /Private list/)
    assert.match(textOf(page('local')), /Commute/)
    internals.onlineStore.set({ playlists: [], playlistsPhase: 'loading' })
    assert.match(textOf(page('fnmusic')), /登录后查看我的歌单/)
    internals.onlineStore.set({ playlistsPhase: 'error', error: 'old provider failed' })
    assert.ok(classesOf(page('qq')).has('mpv3-loading-grid'))
    internals.onlineStore.set({ playlistsProvider: 'fnmusic', playlists: [old], playlistsPhase: 'ready' })
    assert.match(textOf(page('fnmusic')), /登录后查看我的歌单/)
    internals.onlineStore.set({ providers: { ...providers, fnmusic: { ...guest, status: 'unknown', hydration: 'loading' } } })
    assert.ok(classesOf(page('fnmusic')).has('mpv3-loading-grid'))
  } finally {
    internals.onlineStore.set(before)
  }
}

// Exercise the generated client and the actual row + hero callbacks, including a stale
// response from the platform after the write. No live account or platform is used.
{
  const original = globalThis.fetch
  const before = internals.onlineStore.get()
  const songs = [{ provider: 'netease', id: '42', title: 'Liked track' }]
  const liked = { provider: 'netease', id: '99', name: 'Favorites', isLike: true, trackCount: 1 }
  const info = { loggedIn: true, user: { id: 'listener' }, capabilities: { userPlaylists: true, likes: true, likeWrite: true } }
  internals.p3RouteStore.set({ source: 'netease', page: 'playlist', param: 'netease:99', query: '' })
  internals.onlineStore.set({
    provider: 'netease', providers: { netease: info }, playlistsProvider: 'netease', playlists: [liked],
    playlistId: '99', playlistPhase: 'ready', playlistSongs: songs, playlistTrackCount: 1,
  })
  const writes = []
  const reads = []
  let confirm
  const waiting = new Promise(resolve => { confirm = resolve })
  globalThis.fetch = async (url, options) => {
    const path = url.split('?')[0]
    let result
    if (path === 'music/online/like') {
      writes.push(JSON.parse(options.body))
      await waiting
      result = { liked: false }
    } else {
      // 其他面板定时器也可能访问 Host，只统计这张歌单和红心的读取。
      if (path === 'music/online/liked-ids' || path === 'music/online/playlist-songs') reads.push(path)
      result = path === 'music/online/liked-ids' ? { ids: ['online:netease:42'], whole: true } : { songs, trackCount: 1 }
    }
    return { ok: true, json: async () => ({ ok: true, ...result }) }
  }
  const reload = async () => {
    const header = nodesWithClass(panel(), 'mpv3-hero-actions')[0]
    let button
    walk(header, node => {
      if (node.type === 'button' && /重新加载|Reload/.test(textOf(node))) button = node
    })
    assert.ok(button, textOf(header))
    button.props.onClick()
    await new Promise(resolve => setImmediate(resolve))
  }
  const buttons = () => nodesWithClass(nodesWithClass(panel(), 'mpv3-row-acts')[0], 'mp-iconbtn')
  try {
    await reload()
    internals.onlineStore.set({ providers: { netease: { ...info, capabilities: { likes: true } } } })
    assert.equal(buttons()[0].props.disabled, true, 'a read-only source disables the heart')
    internals.onlineStore.set({ providers: { netease: info } })
    assert.equal(buttons()[0].props.disabled, false)
    assert.match(buttons()[0].props.className, /is-on/)
    buttons()[0].props.onClick({ stopPropagation() {} })
    assert.equal(writes.length, 1)
    assert.deepEqual([writes[0].provider, writes[0].song.onlineId, writes[0].on], ['netease', '42', false])
    assert.doesNotMatch(buttons()[0].props.className, /is-on/)
    assert.equal(reads.length, 2, 'no list read races ahead of the write')
    confirm()
    await new Promise(resolve => setImmediate(resolve))
    assert.equal(buttons().length, 0, 'confirmed unlike removes the row')
    assert.equal(internals.onlineStore.get().playlistTrackCount, 0)
    await reload()
    assert.equal(buttons().length, 0, 'old platform data cannot revive a just removed row')
    assert.deepEqual(reads.sort(), ['music/online/liked-ids', 'music/online/liked-ids', 'music/online/playlist-songs', 'music/online/playlist-songs'])
  } finally {
    confirm()
    globalThis.fetch = original
    internals.onlineStore.set(before)
  }
}

internals.p3RouteStore.set({ source: 'local', page: 'songs', filter: null, query: '', history: [], scroll: {} })

// Play the middle track. Folia's queue is the whole queue in order, the playing row marked
// where it stands: everything already played must still be there (the list used to drop it).
internals.player.playList(TRACKS, 1)
const appendPrevious = internals.player.playList(TRACKS.slice(0, 2), 1)
assert.equal(appendPrevious([TRACKS[2]]), true)
assert.equal(internals.player.getSnapshot().index, 1)
internals.player.playList(TRACKS, 1)
assert.equal(appendPrevious([TRACKS[0]]), false, 'late playlist pages never replace the newer queue')
const queueTree = internals.QueuePanel({
  open: true,
  onClose: function () {},
  onLocate: function () {},
})
assert.ok(classesOf(queueTree).has('mpv3-queue'), 'queue popover renders')
const queueRows = nodesWithClass(queueTree, 'mpv3-queue-row')
const rowNames = queueRows.map((row) => textOf(nodesWithClass(row, 'mpv3-queue-name')[0]).trim())
assert.deepEqual(rowNames, ['Alpha', 'Beta', 'Gamma'], 'the whole queue renders in play order, played rows included')
const currentRow = queueRows.filter((row) => String(row.props.className).includes('is-cur'))
assert.equal(currentRow.length, 1, 'exactly one current row')
assert.equal(textOf(nodesWithClass(currentRow[0], 'mpv3-queue-name')[0]).trim(), 'Beta', 'the current row is the one playing')
// Row numbers are the queue positions, so the played rows above keep their place.
const rowIndices = queueRows.map((row) => textOf(nodesWithClass(row, 'mpv3-queue-idx')[0]).trim())
assert.deepEqual(rowIndices, ['1', '', '3'], 'positions stay, the playing row shows a wave instead')
// The playing row's index is live bars, not a number: it says which row is sounding.
const currentIdx = nodesWithClass(currentRow[0], 'mpv3-queue-idx')[0]
const currentWave = nodesWithClass(currentIdx, 'mpv3-queue-wave')[0]
assert.ok(currentWave, 'the playing row shows a wave instead of its number')
const waveBars = (Array.isArray(currentWave.children) ? currentWave.children : []).flat()
assert.equal(waveBars.length, 4, 'the wave has one bar per band')
assert.equal(waveBars[0].type, 'i', 'each band is a bar element')
assert.equal(textOf(currentIdx).trim(), '', 'no number is left behind the wave')
assert.ok(!textOf(queueTree).includes('接下来播放'), 'no split section that hides what was played')
// The player page keeps its own queue popover: opening it must not leave the page,
// and it must be the same queue surface, anchored to the control that opened it.
const npQueueTree = internals.NowPlaying({
  open: true,
  queueOpen: true,
  favoriteSet: new Set(),
  onToggleQueue: function () {},
  onClose: function () {},
  onLocate: function () {},
  onHome: function () {},
  onOpenSettings: function () {},
})
const npQueue = nodesWithClass(npQueueTree, 'mpv3-queue')[0]
assert.ok(npQueue, 'the player page renders the queue')
assert.ok(String(npQueue.props.className).includes('is-floating'), 'it floats over the page')
assert.ok(/px$/.test(String(npQueue.props.style.right)), 'it is anchored at explicit coordinates')
const npClosed = internals.NowPlaying({
  open: true,
  queueOpen: false,
  favoriteSet: new Set(),
  onToggleQueue: function () {},
  onClose: function () {},
  onLocate: function () {},
  onHome: function () {},
  onOpenSettings: function () {},
})
assert.equal(nodesWithClass(npClosed, 'mpv3-queue').length, 0, 'the queue is absent until asked for')

const removeButtons = nodesWithClass(queueTree, 'mpv3-queue-remove')
assert.ok(removeButtons.length > 0, 'queue rows expose a remove action')
const queueBefore = internals.player.getSnapshot().queue.length
removeButtons[0].props.onClick({ stopPropagation: function () {} })
assert.equal(internals.player.getSnapshot().queue.length, queueBefore - 1, 'remove action drops one queue row')

internals.openP3Playlist('create')
const playlistDialog = internals.P3PlaylistDialogHost()
assert.ok(classesOf(playlistDialog).has('mp-overlay'), 'playlist dialog renders through the kit modal')
assert.ok(textOf(playlistDialog).includes('新建歌单'), 'playlist dialog shows its title')
internals.closeP3Playlist()

internals.overlayStore.set({ layers: [{ kind: 'menu', props: { track: TRACKS[0], x: 40, y: 40 } }] })
assert.ok(classesOf(panel()).has('mp-ctx'), 'the context menu renders')

internals.overlayStore.set({ layers: [{ kind: 'settings', props: {} }] })
assert.ok(classesOf(panel()).has('mp-sheet'), 'the settings sheet renders')

// Folia's audio effect window, opened from the control tab's 「音频效果器」 tile.
internals.overlayStore.set({ layers: [{ kind: 'equalizer', props: {} }] })
const eqWindow = panel()
const eqClasses = classesOf(eqWindow)
assert.ok(eqClasses.has('mp-eqwin'), 'the audio effect window renders')
assert.equal(nodesWithClass(eqWindow, 'mp-eqwin-chip').length, 9, 'six built-in presets, the device preset tab and two custom slots')
assert.equal(nodesWithClass(eqWindow, 'mp-eq-fader').length, 10, 'ten band faders')
assert.ok(textOf(eqWindow).includes('频段增益'), 'the band section is titled')
assert.ok(textOf(eqWindow).includes('效果链'), 'the effect chain is titled')
// A chip writes its preset and switches processing on.
nodesWithClass(eqWindow, 'mp-eqwin-chip')[2].props.onClick()
assert.equal(internals.player.getEq().preset, 'radio', 'a chip applies its preset')
assert.equal(internals.player.getEq().enabled, true, 'a chip switches processing on')
// A band edit lands in the first custom slot (Folia's writeCustomDraft).
const fader = nodesWithClass(panel(), 'mp-eq-fader')[0]
const bandInput = (fader.children || []).find((child) => child && child.type === 'input')
assert.ok(bandInput, 'a band fader has its range input')
assert.equal(bandInput.props['aria-orientation'], 'vertical')
assert.match(bandInput.props.className, /\bmp-range\b/)
bandInput.props.onChange({ target: { value: '6' } })
const afterEdit = internals.player.getEq()
assert.equal(afterEdit.preset, 'custom1', 'an edit goes into the first custom slot')
assert.equal(afterEdit.enabled, true, 'an edit switches processing on')
assert.equal(afterEdit.bands[0], 6, 'the band takes the new gain')
// The panel reads prefs: the same store must hold the edit, or the sliders would sit still
// while the engine played the new sound (the two-evaluation case is guarded by the reload).
assert.equal(internals.prefsStore.get().eqBands[0], 6, 'the edit reaches the prefs store the panel reads')
// Reset clears the chosen custom slot only.
const resetButton = nodesWithClass(panel(), 'mp-eqwin-reset')[0]
resetButton.props.onClick()
assert.equal(internals.player.getEq().bands[0], 0, 'reset clears the custom slot')
for (const band of nodesWithClass(panel(), 'mp-eq-fader')) {
  const input = band.children.find(child => child?.type === 'input')
  assert.equal(input.props.style['--mp-fill'], '50%', '0 dB lies at the midpoint of the range')
}
assert.equal(internals.player.getEq().preset, 'custom1', 'reset keeps the chosen custom slot')

internals.overlayStore.set({ layers: [] })

internals.p3SelectBrowseTab('songs')
internals.p3OpenSearch()
internals.p3SetSearchQuery('Alpha')
assert.equal(internals.p3RouteStore.get().page, 'search', 'typing opens the search view')
{
  const info = { capabilities: { search: true }, loggedIn: true }
  assert.deepEqual(internals.p3SearchSources('local', {
    qq: info, hidden: { ...info, enabled: false }, offline: { ...info, configured: false },
    guest: { ...info, loggedIn: false }, partial: { ...info, searchKinds: ['album'] },
    anonymous: { ...info, requiresAccount: false, loggedIn: false }, matching: { ...info, matchingOnly: true },
  }, true), ['local', 'qq', 'anonymous'])
  internals.p3SelectSearchSource('qq')
  assert.equal(internals.p3RouteStore.get().query, 'Alpha')
  internals.p3SetSearchQuery('Beta')
  assert.equal(internals.p3RouteStore.get().source, 'qq')
  internals.p3GoBack()
  assert.equal(internals.p3RouteStore.get().source, 'local')
  internals.p3SetSearchQuery('Alpha')
}
assert.ok(!classesOf(internals.P3Shell()).has('mpv3-tabs'), 'search view hides the library tabs')

internals.p3PushCollection({ type: 'artist', source: 'local', id: 'Artist A', param: 'Artist A', name: 'Artist A', artist: 'Artist A' })
assert.equal(internals.p3RouteStore.get().page, 'artist', 'artist detail is a collection layer')
assert.ok(internals.p3CanGoBack(), 'a collection layer can go back')
assert.ok(!classesOf(internals.P3Shell()).has('mpv3-tabs'), 'detail view hides the library tabs')
const detailBack = nodesWithClass(internals.P3Shell(), 'mpv3-back-btn')[0]
assert.ok(detailBack, 'detail view has a back control')
assert.ok(textOf(detailBack).includes('返回'), 'the back control has a visible label')
assert.notEqual(detailBack.props.disabled, true, 'detail back control is enabled')
internals.p3GoBack()
assert.equal(internals.p3RouteStore.get().page, 'search', 'back from detail restores search')
assert.equal(internals.p3RouteStore.get().query, 'Alpha', 'back from detail keeps the search query')
internals.p3GoBack()
assert.equal(internals.p3RouteStore.get().page, 'songs', 'back from search restores browse')

internals.p3OpenSearch()
internals.p3SetSearchQuery('Alpha')
internals.p3SetSearchQuery('')
assert.equal(internals.p3RouteStore.get().page, 'songs', 'deleting the whole query exits search')
assert.equal(internals.p3SearchStore.get().open, false, 'empty search does not leave a blank overlay')

internals.p3SelectBrowseTab('albums')
assert.ok(textOf(internals.P3Shell()).includes('Album One'), 'albums tab lists every album')
internals.p3PushCollection({ type: 'album', source: 'local', id: 'Artist A|Album One', param: 'Artist A|Album One', name: 'Album One', artist: 'Artist A' })
assert.equal(internals.p3RouteStore.get().page, 'album', 'album detail opens from the albums tab')
assert.ok(!classesOf(internals.P3Shell()).has('mpv3-tabs'), 'album detail hides the library tabs')
internals.p3GoBack()
assert.equal(internals.p3RouteStore.get().page, 'albums', 'album detail returns to the full album grid')

internals.p3OpenSearch()
internals.p3SetSearchQuery('Alpha')
internals.p3PushCollection({ type: 'artist', source: 'local', id: 'Artist A', param: 'Artist A', name: 'Artist A', artist: 'Artist A' })
const savedNav = JSON.parse(window.localStorage.getItem('music.ui.v4'))
assert.equal(savedNav.v, 4, 'navigation snapshot is versioned')
assert.equal(savedNav.collection.origin, 'search', 'collection remembers search as its origin')
assert.equal(savedNav.search.open, true, 'search overlay stays open under a collection')
internals.p3InitNav()
assert.equal(internals.p3RouteStore.get().page, 'artist', 'v4 restores the collection layer')
assert.equal(internals.p3RouteStore.get().query, '', 'collection projection has no search query')
internals.p3GoBack()
assert.equal(internals.p3RouteStore.get().page, 'search', 'restored collection returns to search')
assert.equal(internals.p3RouteStore.get().query, 'Alpha', 'restored search keeps the submitted query')
internals.p3SelectBrowseTab('songs')

let rowPlays = 0
const multiArtistRow = internals.P3Row({
  playTrack() { rowPlays++ },
  track: { path: 'online:test:1', title: 'Multi', artist: '周杰伦 / 李硕 / 张鑫', album: 'Live', durationSec: 120, onlineProvider: 'kugouLite', id: '1' },
  index: 0,
  list: [],
  currentPath: '',
  playing: false,
  favoriteSet: {},
  selected: false,
  tabIndex: -1,
})
assert.equal(nodesWithClass(multiArtistRow, 'mpv3-artist-link').length, 3, 'each artist gets its own hover link')
const pressEnter = (target, extra = {}) => multiArtistRow.props.onKeyDown({
  key: 'Enter', currentTarget: multiArtistRow, target, preventDefault() {}, ...extra,
})
pressEnter(nodesWithClass(multiArtistRow, 'mpv3-artist-link')[0])
pressEnter(nodesWithClass(multiArtistRow, 'mpv3-row-play')[0])
pressEnter(multiArtistRow, { defaultPrevented: true })
assert.equal(rowPlays, 0, 'Enter on a child button must keep its own action')
pressEnter(multiArtistRow)
assert.equal(rowPlays, 1, 'Enter on the row itself still plays the track')

window.localStorage.setItem('music.ui.v3', JSON.stringify({ source: 'local', page: 'album', param: 'Artist A|Album One' }))
window.localStorage.removeItem('music.ui.v4')
internals.p3InitNav()
assert.equal(internals.p3RouteStore.get().page, 'album', 'v3 detail routes migrate into the collection stack')
assert.equal(internals.p3BrowseStore.get().tab, 'albums', 'v3 detail keeps its parent tab')
internals.p3GoBack()
assert.equal(internals.p3RouteStore.get().page, 'albums', 'migrated collection returns to its parent tab')
window.localStorage.removeItem('music.ui.v3')
internals.p3SelectBrowseTab('songs')

// Recent rows expose the existing history removal through the context menu.
const pagesSource = p3PagesSrc()
const coreSource = p3CoreSrc()
const stylesSource = readFileSync(new URL('../../src/client/panel-v3/p3-styles.js', import.meta.url), 'utf8')
assert.match(pagesSource, /onRemove: removeRecent/, 'recent page passes its remove handler to P3List')
assert.match(pagesSource, /removeHistory\(track, owner\)/, 'recent remove uses the shared history store')
assert.match(coreSource, /p3OpenTrackMenu\(track, event, props\.list, props\.onRemove\)/, 'row context menu carries the remove action')
assert.match(coreSource, /onRemove: function \(\) \{ onRemove\(track\) \}/, 'menu action is bound to the row track')
// The virtualizer and the CSS must carry the same 76px row height (90% of 84,
// rounded to a whole pixel for the absolutely positioned virtual rows).
assert.match(coreSource, /var rowHeight = 76/, 'virtual list row height is 76px')
assert.match(stylesSource, /height: 76px;/, 'row CSS height matches the virtualizer')
assert.match(stylesSource, /\.mpv3-row-cover \{ width: 54px; height: 54px;/, 'row cover is scaled with the row')
assert.match(stylesSource, /\.mpv3-row-title \{[^}]*font-size: 18px; line-height: 27px;/, 'row title is scaled with the row')
assert.match(stylesSource, /grid-template-columns: 54px minmax\(0, 1\.6fr\) minmax\(0, 1fr\) 86px 120px;/, 'row grid columns are scaled with the row')
assert.match(stylesSource, /\.mpv3-row-acts \.mp-iconbtn \{ width: 38px; height: 38px;/, 'row actions are scaled with the row')
assert.match(coreSource, /iconSize: 21/, 'row cover icon scales with the cover')
assert.doesNotMatch(stylesSource, /max-width: 1280px/, 'list no longer centres a 1280px island')
assert.doesNotMatch(stylesSource, /scrollbar-gutter: stable/, 'no reserved right gutter')

// 右键 → 详细信息（issue #25）：菜单打开的面板读库里完整记录，而不是只带 path 的
// 收藏/歌单快照；路径、大小、专辑都要真的渲染出来。
internals.overlayStore.set({ layers: [{ kind: 'details', props: { track: { path: 'D:/Music/a.mp3', title: 'Alpha' } } }] })
const detailsTree = panel()
const detailsClasses = classesOf(detailsTree)
assert.ok(detailsClasses.has('mp-detail'), 'the details dialog renders its field list')
assert.ok(detailsClasses.has('mp-detail-row'), 'the field rows render')
assert.ok(detailsClasses.has('mp-detail-link'), 'the path renders as the reveal control')
const detailsText = textOf(detailsTree)
assert.ok(detailsText.includes('D:/Music/a.mp3'), 'the path row shows the file path from the library record')
assert.ok(detailsText.includes('1000 B'), 'the size row comes from the stat, not the snapshot')
assert.ok(detailsText.includes('Album One'), 'the album comes from the library record')
internals.overlayStore.set({ layers: [] })

// 版本检查：面板打开时问一次 Host，有更新才出现顶部角标；客户端缓存避免重复请求。
{
  const updateResponses = []
  const originalFetch = globalThis.fetch
  globalThis.fetch = async (url) => {
    updateResponses.push(String(url))
    return {
      ok: true,
      json: async () => ({
        ok: true,
        current: '0.47.1',
        latest: '0.47.2',
        updateAvailable: true,
        checkedAt: Date.now(),
        failed: false,
        disabled: false,
        source: 'npm',
        intervalHours: 1,
      }),
    }
  }
  internals.p3RouteStore.set({ source: 'local', page: 'songs', param: null, filter: null, query: '', history: [], scroll: {} })
  const updateState = await internals.checkForUpdate({ force: true })
  assert.equal(updateResponses.length, 1, 'the check asks the Host once')
  assert.match(updateResponses[0], /music\/update\?force=1$/)
  assert.equal(updateState.updateAvailable, true)
  assert.equal(internals.updateStore.get().latest, '0.47.2')
  await internals.checkForUpdate()
  assert.equal(updateResponses.length, 1, 'the client cache prevents a second request')
  const withUpdate = panel()
  const pills = nodesWithClass(withUpdate, 'mpv3-update-pill')
  assert.equal(pills.length, 1, 'the top bar shows the update pill')
  assert.ok(textOf(pills[0]).includes('0.47.2'))
  assert.ok(textOf(pills[0]).includes('新版本'))
  internals.updateStore.set({ updateAvailable: false, latest: '' })
  assert.equal(nodesWithClass(panel(), 'mpv3-update-pill').length, 0, 'no pill without an update')
  globalThis.fetch = originalFetch
}

// 设置 → 关于：版本行、手动检查、自动检查与间隔都接到 Host config。
{
const settingsSource = settingsSrc()
  assert.match(settingsSource, /function AboutUpdateCard\(\)/, 'the About page has its own update card')
  assert.match(settingsSource, /'update\.current'/, 'the About card shows the current version')
  assert.match(settingsSource, /'update\.latest'/, 'the About card shows the latest version')
  assert.match(settingsSource, /saveHostConfig\(\{ updateCheck: value \}\)/, 'the auto-check switch writes the Host config')
  assert.match(settingsSource, /saveHostConfig\(\{ updateCheckIntervalHours: Number\(value\) \}\)/, 'the interval writes the Host config')
  // 版本信息走 About 的信息表，操作项走标准设置卡片（卡片体自带 14px 横向留白）。
  assert.match(settingsSource, /key: 'info', className: 'mp-about-rows'/, 'version facts keep the About info table')
  assert.match(settingsSource, /key: 'actions', className: 'mp-set-group'/, 'the check rows use the standard settings card')
  assert.match(settingsSource, /className: 'mp-set-card-body'/, 'the card body provides the horizontal inset')
  const styles = readFileSync(new URL('../../src/client/panel-v3/p3-styles.js', import.meta.url), 'utf8')
  assert.match(styles, /\.mpv3-update-pill\{/, 'the pill has a style')
}

// 启动检查与手动重建都使用同一组媒体库状态。
{
  internals.overlayStore.set({ layers: [{ kind: 'settings', props: { tab: 'library' } }] })
  internals.libraryStore.set({ scanning: false, indexBytes: 266240, progress: { processed: 1, reused: 2, removed: 0 } })
  const text = textOf(panel())
  assert.match(text, /增量更新/)
  assert.match(text, /重建索引/)
  assert.match(text, /复用 2 首/)
  internals.libraryStore.set({ scanning: true, progress: { total: 3, processed: 1 } })
  assert.match(textOf(panel()), /正在更新索引 1\/3/)
  internals.libraryStore.set({ scanning: false, progress: {} })
  internals.overlayStore.set({ layers: [] })
}

// 设置 → 关于页真的能把版本行渲染出来（不依赖网络：store 里已有答案）。
{
  internals.overlayStore.set({ layers: [{ kind: 'settings', props: { tab: 'about' } }] })
  const settingsText = textOf(panel())
  assert.ok(settingsText.includes('当前版本'), 'the About page shows the current version row')
  assert.ok(settingsText.includes('最新版本'), 'the About page shows the latest version row')
  assert.ok(settingsText.includes('检查更新'), 'the About page offers the manual check')
  internals.overlayStore.set({ layers: [] })
}

// 在线页直接渲一遍（不经过壳与导航）：推荐（电台卡片）、探索、每日推荐的页面体
// 在这里真正执行一次，组件里的引用错误（例如依赖数组里写了不存在的变量）会当场抛出。
{
  const baseRoute = { source: 'netease', page: 'discover', param: null, filter: null, query: '', history: [], scroll: {} }
  const pageProps = (page) => ({
    route: { ...baseRoute, page },
    library: internals.libraryStore.get(),
    online: internals.onlineStore.get(),
    prefs: internals.prefsStore.get(),
    currentPath: '',
    playing: null,
    favoriteSet: {},
    selectedSet: {},
  })
  for (const page of ['discover', 'explore', 'daily', 'userAlbums', 'searchAlbums']) {
    // classesOf 会展开函数组件：页面体真的执行一次，不是只看返回的元素对象。
    assert.ok(classesOf(internals.P3PageSwitch(pageProps(page))), 'online page ' + page + ' renders')
  }
}

for (const dispose of registrations.reverse()) if (typeof dispose === 'function') dispose()
console.log('panel.render.test.mjs ok')

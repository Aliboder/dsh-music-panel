/**
 * Queue locate returns to the playlist the listener started from, not Recent.
 * The source playlist travels on the queue item and is persisted with playback state.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { loadFragment } from './helpers/fragment.mjs'
import { playerSrc } from './helpers/player-src.mjs'
import { p3NavSrc } from './helpers/p3-src.mjs'
import { p3PagesSrc } from './helpers/p3-src.mjs'
import { p3ShellSrc } from './helpers/p3-src.mjs'
import { onlineSrc } from './helpers/online-src.mjs'
import { composerSrc } from './helpers/ui-src.mjs'
import { p3CoreSrc } from './helpers/p3-src.mjs'

const ROOT = join(import.meta.dirname, '..', '..')
const core = p3CoreSrc()
const shell = p3ShellSrc()
const player = playerSrc()
const nav = p3NavSrc()
const pages = p3PagesSrc()
const online = onlineSrc()
const composer = composerSrc()

test('playing from a playlist stamps its tracks with the source playlist', () => {
  assert.match(core, /function p3ActivePlaylistContext\(\)/, 'the active playlist page is recognized')
  assert.match(core, /route\.page !== 'playlist'/, 'only playlist pages create a source')
  assert.match(core, /sourcePlaylist: context/, 'the queue item carries the descriptor')
  assert.match(core, /player\.playList\(queue, at\)/, 'the stamped queue is what plays')
})

test('locate resolves the source playlist, including menu-queued tracks', () => {
  assert.match(shell, /var context = p3SourcePlaylistOf\(current\)/, 'locate resolves provenance instead of reading one stale field')
  assert.match(shell, /p3RequestLocate\(current\.path, context, \{/, 'the target playlist receives a scoped locate request')
  assert.match(shell, /p3OpenPlaylist\(context, provider\)/, 'locate reopens the playlist page')
  assert.match(shell, /if \(!same\) p3OpenPlaylist/, 'the same playlist is not pushed twice')
  assert.match(shell, /p3SelectBrowseTab\(current\.onlineProvider \? 'recent' : 'songs'\)/, 'fallback only for tracks without a source playlist')
  assert.match(core, /sourcePlaylist: activePlaylist/, 'menu-enqueued tracks are stamped with the active playlist')
  assert.match(core, /function p3SourcePlaylistOf\(track\)/, 'one resolver owns the provenance fallbacks')
  assert.match(nav, /p3LocateStore/, 'a locate request store survives page navigation')
})

test('online playlist pages load until the locate target exists', () => {
  assert.match(pages, /var locate = useStore\(p3LocateStore\)/, 'the page subscribes to locate requests')
  assert.match(pages, /await loadMoreOnlinePlaylist\(\)/, 'it loads pages until the target can exist')
  assert.match(core, /target\.kind === 'playlist'/, 'the virtual list only consumes a request for its own playlist')
  assert.match(core, /p3LocateRow\(el, index, request\)/, 'only the target list and index can finish the request')
  assert.match(online, /async function loadMoreOnlinePlaylist\(/, 'the page loader is the shared loader')
})

test('定位只滚动目标列表，拒绝未挂载和已复用的行，上轮计时器不会提前撤掉新高亮', () => {
  const timers = []
  const { p3LocateRow } = loadFragment('src/client/panel-v3/shell/queue.js', {
    window: { setTimeout: fn => timers.push(fn) },
  })
  const marks = new Set()
  const row = {
    dataset: { path: 'same' },
    classList: { add: value => marks.add(value), remove: value => marks.delete(value) },
    getBoundingClientRect: () => ({ top: 310, height: 60 }),
  }
  const list = {
    scrollTop: 50, scrollHeight: 1300, clientHeight: 300,
    getBoundingClientRect: () => ({ top: 10, height: 300 }),
    querySelector: selector => selector === '.mpv3-row[data-index="2"]' ? row : null,
    querySelectorAll: () => marks.has('is-located') ? [row] : [],
  }
  assert.equal(p3LocateRow(list, 1, { path: 'same', token: 1 }), false)
  assert.equal(p3LocateRow(list, 2, { path: 'other', token: 1 }), false)
  assert.equal(list.scrollTop, 50)
  assert.equal(p3LocateRow(list, 2, { path: 'same', token: 2 }), true)
  assert.equal(list.scrollTop, 230)
  assert.equal(p3LocateRow(list, 2, { path: 'same', token: 3 }), true)
  timers.shift()()
  assert.ok(marks.has('is-located'))
  timers.shift()()
  assert.equal(marks.size, 0)
})

test('composer locate opens the plugin panel and runs the same locate', () => {
  assert.match(shell, /function p3OpenPanel\(\)/, 'the panel has an explicit open helper')
  assert.match(shell, /querySelector\('\.mp-side-icon'\)/, 'it clicks the real sidebar row, not only a data attribute')
  assert.match(composer, /p3OpenPanel\(\)[\s\S]{0,120}p3LocateCurrent\(snap\)/, 'composer opens the panel before locating')
  assert.doesNotMatch(composer, /onLocate: function \(\) \{[\s\S]{0,200}p3OpenQueue\(\)/, 'composer locate no longer just opens the queue')
})

test('locate from the full-screen player closes it before revealing the panel row', () => {
  const nowPlaying = shell.slice(shell.indexOf("h(NowPlaying"), shell.indexOf("h(OverlayRoot)"))
  assert.match(nowPlaying, /onLocate: function \(\) \{[\s\S]{0,160}setNpOpen\(false\)/, 'the player page closes first')
  assert.match(nowPlaying, /setNpQueueOpen\(false\)/, 'the floating queue closes with it')
})

test('source playlist survives queue persist/restore', () => {
  assert.match(player, /if \(track\.sourcePlaylist && typeof track\.sourcePlaylist === 'object'\) snapshot\.sourcePlaylist = track\.sourcePlaylist/)
  assert.match(player, /sourcePlaylist: entry\.sourcePlaylist/, 'online queue entries restore it')
  assert.match(player, /Object\.assign\(\{\}, local, \{ sourcePlaylist: entry\.sourcePlaylist \}\)/, 'local queue entries restore it')
})

console.log('locate-source-playlist.test.mjs ok')

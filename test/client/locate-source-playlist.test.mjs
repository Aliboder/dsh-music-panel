/**
 * Queue locate returns to the playlist the listener started from, not Recent.
 * The source playlist travels on the queue item and is persisted with playback state.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'

const ROOT = join(import.meta.dirname, '..', '..')
const core = readFileSync(join(ROOT, 'src/client/panel-v3/p3-core.js'), 'utf8')
const shell = readFileSync(join(ROOT, 'src/client/panel-v3/p3-shell.js'), 'utf8')
const player = readFileSync(join(ROOT, 'src/client/services/player/player.js'), 'utf8')
const nav = readFileSync(join(ROOT, 'src/client/panel-v3/p3-nav.js'), 'utf8')
const pages = readFileSync(join(ROOT, 'src/client/panel-v3/p3-pages.js'), 'utf8')
const online = readFileSync(join(ROOT, 'src/client/components/online/online.js'), 'utf8')
const composer = readFileSync(join(ROOT, 'src/client/components/ui/composer.js'), 'utf8')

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
  assert.match(core, /p3LocateRow\(path, 0, function \(\) \{ p3ClearLocate\(request\.token\) \}\)/, 'the row is centered only after mounting')
  assert.match(online, /async function loadMoreOnlinePlaylist\(/, 'the page loader is the shared loader')
})

test('locate scrolls only the list viewport', () => {
  assert.match(shell, /row\.closest\('\.mpv3-scroll'\)/, 'find the panel list scroller')
  assert.match(shell, /scroller\.scrollTop = Math\.min\(max, Math\.max\(0, target\)\)/, 'scroll the list viewport instead of every ancestor')
  assert.match(core, /var locate = useStore\(p3LocateStore\)/, 'the virtual list subscribes to locate requests')
  assert.match(core, /items\[i\]\.path === path/, 'it finds the target index')
  assert.match(core, /el\.scrollTop = Math\.min\(max, Math\.max\(0, top\)\)/, 'it jumps the virtual viewport before p3LocateRow polls')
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

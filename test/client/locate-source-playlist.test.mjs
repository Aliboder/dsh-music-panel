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

test('playing from a playlist stamps its tracks with the source playlist', () => {
  assert.match(core, /function p3ActivePlaylistContext\(\)/, 'the active playlist page is recognized')
  assert.match(core, /route\.page !== 'playlist'/, 'only playlist pages create a source')
  assert.match(core, /sourcePlaylist: context/, 'the queue item carries the descriptor')
  assert.match(core, /player\.playList\(queue, at\)/, 'the stamped queue is what plays')
})

test('locate prefers the source playlist and only falls back to Recent without one', () => {
  assert.match(shell, /var context = current\.sourcePlaylist/)
  assert.match(shell, /p3OpenPlaylist\(context, provider\)/, 'locate reopens the playlist page')
  assert.match(shell, /if \(!same\) p3OpenPlaylist/, 'the same playlist is not pushed twice')
  assert.match(shell, /p3SelectBrowseTab\(current\.onlineProvider \? 'recent' : 'songs'\)/, 'fallback only for tracks without a source playlist')
})

test('locate scrolls only the list viewport', () => {
  assert.match(shell, /row\.closest\('\.mpv3-scroll'\)/, 'find the panel list scroller')
  assert.match(shell, /scroller\.scrollTop = Math\.min\(max, Math\.max\(0, target\)\)/, 'scroll the list viewport instead of every ancestor')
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

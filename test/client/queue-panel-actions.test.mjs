/**
 * Queue panel header: clear confirm stays inside the panel, and the play-order
 * button sits between clear and locate.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { p3ShellSrc } from './helpers/p3-src.mjs'
import { i18nText } from './helpers/i18n-dict.mjs'

const ROOT = join(import.meta.dirname, '..', '..')
const shell = p3ShellSrc()
const queueSrc = readFileSync(join(ROOT, 'src/client/panel-v3/shell/queue.js'), 'utf8')
const styles = readFileSync(join(ROOT, 'src/client/panel-v3/ui/queue-styles.js'), 'utf8')
const strings = i18nText()

test('clear queue confirms inside the queue panel', () => {
  assert.match(shell, /className: 'mpv3-queue-clear'/)
  assert.match(shell, /className: 'mpv3-queue-confirm'/, 'the confirm block renders inside the queue')
  assert.match(shell, /role: 'alertdialog'/, 'the inline confirm is announced')
  // 只看队列文件：view-bar 的多选删除确实用全局确认框，那是另一条路径。
  assert.doesNotMatch(queueSrc, /pushLayer\('confirm'/, 'clearing no longer opens the global dialog')
  assert.match(styles, /\.mpv3-queue-confirm \{/, 'the inline confirm has layout styles')
})

test('play order cycles between clear and locate', () => {
  const clear = shell.indexOf("className: 'mpv3-queue-clear'")
  const mode = shell.indexOf("className: 'mpv3-queue-mode'")
  const locate = shell.indexOf("title: t('page.locateCurrent')", mode)
  assert.ok(clear >= 0 && mode > clear && locate > mode, 'clear → play order → locate')
  assert.match(shell, /cyclePlayMode\(snap\)/, 'the button cycles the player mode')
  assert.match(shell, /playModeIcon\(playModeOf\(snap\)\)/, 'the icon reflects the mode')
  assert.match(strings, /'p3\.playMode': '播放顺序'/)
  assert.match(strings, /'p3\.playMode': 'Play order'/)
})

test('the 「词」 toggle sits left of the volume in the composer queue footer and writes the pref', () => {
  const start = shell.indexOf('function QueueLyricToggle')
  const end = shell.indexOf('function QueuePanel')
  assert.ok(start >= 0 && end > start, 'QueueLyricToggle is declared before QueuePanel')
  const toggle = shell.slice(start, end)
  assert.match(toggle, /setPrefs\(\{ composerLyrics: !on \}\)/, 'it writes the same pref as the settings row')
  assert.match(toggle, /t\('page\.composerLyricsToggle'\)/, 'the button shows the 词 glyph from i18n')
  assert.match(toggle, /'aria-pressed'/, 'the toggle reports its state')
  const footStart = shell.indexOf("className: 'mpv3-queue-foot'")
  const foot = shell.slice(footStart)
  assert.match(foot, /props\.lyricToggle === true \? h\(QueueLyricToggle, null\)/, 'the toggle lives in the footer')
  const toggleAt = foot.indexOf('h(QueueLyricToggle, null)')
  const volumeAt = foot.indexOf('h(VolumeControl, {')
  assert.ok(toggleAt >= 0 && volumeAt > toggleAt, 'the toggle sits left of the volume button')
  assert.doesNotMatch(foot, /showValue: true/, 'no percentage beside the volume in the footer')
  const head = shell.slice(shell.indexOf("className: 'mpv3-queue-head'"), footStart)
  assert.doesNotMatch(head, /QueueLyricToggle/, 'the header no longer carries it')
  assert.match(styles, /\.mpv3-queue-lyric \{/, 'the text button has footer-icon geometry')
  assert.match(strings, /'page\.composerLyricsToggle': '词'/, 'zh and en both carry the glyph')
  const composer = readFileSync(join(ROOT, 'src/client/components/ui/composer/cluster.js'), 'utf8')
  assert.match(composer, /lyricToggle: true/, 'the composer queue opts in')
  assert.doesNotMatch(composer, /page\.composerLyricsHide/, 'the toggle is not in the composer row any more')
})

console.log('queue-panel-actions.test.mjs ok')

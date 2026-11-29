/**
 * Queue panel header: clear confirm stays inside the panel, and the play-order
 * button sits between clear and locate.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'

const ROOT = join(import.meta.dirname, '..', '..')
const shell = readFileSync(join(ROOT, 'src/client/panel-v3/p3-shell.js'), 'utf8')
const styles = readFileSync(join(ROOT, 'src/client/panel-v3/p3-styles.js'), 'utf8')
const strings = readFileSync(join(ROOT, 'src/client/i18n/strings.js'), 'utf8')

test('clear queue confirms inside the queue panel', () => {
  assert.match(shell, /className: 'mpv3-queue-clear'/)
  assert.match(shell, /className: 'mpv3-queue-confirm'/, 'the confirm block renders inside the queue')
  assert.match(shell, /role: 'alertdialog'/, 'the inline confirm is announced')
  assert.doesNotMatch(shell, /pushLayer\('confirm'/, 'clearing no longer opens the global dialog')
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

console.log('queue-panel-actions.test.mjs ok')

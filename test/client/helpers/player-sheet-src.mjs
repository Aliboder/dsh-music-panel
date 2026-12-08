/**
 * 测试读取播放器卡片源码。
 *
 * player-sheet 已按职责拆到 src/client/components/ui/player-sheet/*.js；这里拼接回来，
 * 让「卡片里有/没有某段代码」的断言继续成立。
 */

import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
// 批次 5 从 panes.js 拆出的两个页签。
const ORDER = [
  'queue-list.js', 'tuning.js', 'layout.js',
  'panes/look-pane.js', 'panes/lyrics-pane.js',
  'panes/queue-pane.js', 'panes/audio-pane.js',
  'panes.js', 'index.js',
]

export function playerSheetSrc() {
  return ORDER.map((name) => readFileSync(join(ROOT, 'src/client/components/ui/player-sheet', name), 'utf8')).join('\n')
}

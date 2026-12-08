/**
 * 测试读取设置页源码。
 *
 * settings 已按职责拆到 src/client/components/ui/settings/*.js；这里按原文件顺序拼接，
 * 让「某页签包含/不包含某段代码」的断言继续成立。
 */

import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
// 批次 5 从 tabs.js 拆出的四个页签：在线平台、媒体库、存储与缓存（三个独立文件）。
const ORDER = [
  'lyric-controls.js', 'parts.js', 'hifi.js',
  'appearance-tab.js', 'lyric-dialogs.js',
  'online-tab.js', 'library-tab.js', 'cache-tab.js',
  'tabs.js', 'shell.js', 'playback.js', 'about.js',
]

export function settingsSrc() {
  return ORDER.map((name) => readFileSync(join(ROOT, 'src/client/components/ui/settings', name), 'utf8')).join('\n')
}

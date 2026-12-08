/**
 * 测试读取在线组件源码。
 *
 * online 已按职责拆到 src/client/components/online/*.js；这里拼接回来，
 * 让「在线组件里有/没有某段代码」的断言继续成立。
 */

import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const ORDER = ['store.js', 'history.js', 'search.js', 'playlist.js', 'album.js', 'artist.js', 'login.js', 'navidrome-form.js', 'index.js']

export function onlineSrc() {
  return ORDER.map((name) => readFileSync(join(ROOT, 'src/client/components/online', name), 'utf8')).join('\n')
}

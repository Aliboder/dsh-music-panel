/**
 * 测试读取偏好源码。
 *
 * stores/prefs.js 已拆为 prefs/{defaults,io,store}.js。
 */

import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')

export function prefsSrc() {
  return ['defaults.js', 'io.js', 'store.js']
    .map((name) => readFileSync(join(ROOT, 'src/client/stores/prefs', name), 'utf8'))
    .join('\n')
}

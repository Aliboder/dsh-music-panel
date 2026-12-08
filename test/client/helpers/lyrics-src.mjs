/**
 * 测试读取客户端歌词服务源码。
 *
 * services/lyrics/lyrics.js 已拆为 text/folia-bridge/offset/icu/segmentation/prepare。
 */

import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')

export function lyricsSrc() {
  return ['text.js', 'folia-bridge.js', 'offset.js', 'icu.js', 'segmentation.js', 'prepare.js']
    .map((name) => readFileSync(join(ROOT, 'src/client/services/lyrics', name), 'utf8'))
    .join('\n')
}

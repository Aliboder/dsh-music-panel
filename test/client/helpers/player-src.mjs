/**
 * 测试读取播放器内核源码。
 *
 * 按 manifest 顺序拼接 `src/client/services/player/**` 下的全部片段——而不是手写一份
 * 文件名清单。批次 2/3 把播放器拆进 session/、media/、engine/ 之后，手写清单就漏了
 * 文件，一串「源码里有这句话」的断言随之误报。
 */

import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')

export function playerSrc() {
  const manifest = JSON.parse(readFileSync(join(ROOT, 'src/client/manifest.json'), 'utf8')).fragments
  return manifest
    .filter((file) => file.startsWith('src/client/services/player/') && file.endsWith('.js'))
    .map((file) => readFileSync(join(ROOT, file), 'utf8'))
    .join('\n')
}

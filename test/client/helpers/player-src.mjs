/**
 * 测试读取播放器内核源码。
 *
 * player.js 已拆到 player/{queue,api,media-session,core}.js 与 player/media/artwork.js；
 * 按原顺序拼接（媒体会话的封面流水线在批次 2 独立成文件）。
 */

import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')

export function playerSrc() {
  return ['queue.js', 'api.js', 'media/artwork.js', 'media-session.js', 'wakelock.js', 'session.js', 'core.js']
    .map((name) => readFileSync(join(ROOT, 'src/client/services/player', name), 'utf8'))
    .join('\n')
}

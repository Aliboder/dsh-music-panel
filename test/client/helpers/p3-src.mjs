/**
 * 测试读取 panel-v3 源码。
 *
 * p3-core / p3-shell 已按职责拆到 panel-v3/{model,shell}/*.js；这里按原顺序拼接。
 */

import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')

export function p3CoreSrc() {
  const dir = join(ROOT, 'src/client/panel-v3/model')
  return ['sources.js', 'tracks.js', 'descriptors.js', 'play-actions.js', 'ui.js', 'index.js']
    .map((name) => readFileSync(join(dir, name), 'utf8'))
    .join('\n')
}

export function p3ShellSrc() {
  const dir = join(ROOT, 'src/client/panel-v3/shell')
  return ['shared.js', 'top-bar.js', 'view-bar.js', 'content.js', 'player-bar.js', 'queue.js', 'shell.js']
    .map((name) => readFileSync(join(dir, name), 'utf8'))
    .join('\n')
}

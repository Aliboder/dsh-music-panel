/**
 * 测试读取 panel-v3 源码。
 *
 * p3-core / p3-shell / p3-pages 已按职责拆到 panel-v3/{model,shell,pages}/*.js；按原顺序拼接。
 */

import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')

function joinFiles(dir, names) {
  return names.map((name) => readFileSync(join(ROOT, dir, name), 'utf8')).join('\n')
}

export function p3CoreSrc() {
  return joinFiles('src/client/panel-v3/model', ['sources.js', 'tracks.js', 'descriptors.js', 'play-actions.js', 'ui-menu.js', 'ui-list.js', 'ui.js', 'index.js'])
}

export function p3ShellSrc() {
  return joinFiles('src/client/panel-v3/shell', ['shared.js', 'top-bar.js', 'view-bar.js', 'content.js', 'player-bar.js', 'queue.js', 'shell.js'])
}

export function p3NavSrc() {
  return joinFiles('src/client/panel-v3/nav', ['stores.js', 'page-cache.js', 'route.js', 'storage.js', 'actions.js'])
}

export function p3PagesSrc() {
  return joinFiles('src/client/panel-v3/pages', ['common.js', 'local.js', 'library.js', 'online-discover.js', 'online-daily.js', 'online-cloud.js', 'online-lists.js', 'online.js', 'online-detail.js', 'search.js', 'index.js'])
}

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
  // 批次 6 把视图组件从 model 搬到 panel-v3/ui/（model 不该有 React）。
  const model = joinFiles('src/client/panel-v3/model', ['sources.js', 'tracks.js', 'descriptors.js', 'play-actions.js', 'index.js'])
  const ui = joinFiles('src/client/panel-v3/ui', ['menu.js', 'list.js', 'primitives.js'])
  return model + '\n' + ui
}

export function p3ShellSrc() {
  // 队列面板组件在批次 5 搬到 components/ui/shared/queue-panel.js（曾经住在这里）。
  const shell = joinFiles('src/client/panel-v3/shell', ['shared.js', 'top-bar.js', 'view-bar.js', 'content.js', 'player-bar.js', 'queue.js', 'shell.js'])
  const panel = readFileSync(join(ROOT, 'src/client/components/ui/shared/queue-panel.js'), 'utf8')
  return shell + '\n' + panel
}

export function p3NavSrc() {
  return joinFiles('src/client/panel-v3/nav', ['stores.js', 'page-cache.js', 'route.js', 'storage.js', 'actions.js'])
}

export function p3PagesSrc() {
  // online-detail 在批次 5 拆到 pages/online-detail/ 两个文件。
  const detail = joinFiles('src/client/panel-v3/pages/online-detail', ['playlist.js', 'album-artist.js'])
  const pages = joinFiles('src/client/panel-v3/pages', ['common.js', 'local.js', 'library.js', 'online-discover.js', 'online-daily.js', 'online-cloud.js', 'online-lists.js', 'online.js', 'search.js', 'index.js'])
  return pages + '\n' + detail
}

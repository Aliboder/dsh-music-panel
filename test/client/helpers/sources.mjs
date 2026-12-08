/**
 * 汇总被拆分目录下的源码，供按源码断言的老测试使用。
 */

import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')

function joinDir(rel) {
  return readdirSync(join(ROOT, rel))
    .filter((name) => name.endsWith('.js'))
    .sort()
    .map((name) => readFileSync(join(ROOT, rel, name), 'utf8'))
    .join('\n')
}

export const nowPlayingSrc = () => joinDir('src/client/components/ui/now-playing')
export const playerSheetSrc = () => joinDir('src/client/components/ui/player-sheet')
export const settingsSrc = () => joinDir('src/client/components/ui/settings')
export const foliaStylesSrc = () => joinDir('src/client/render/styles')
export const onlineRoutesSrc = () =>
  readFileSync(join(ROOT, 'src/host/http/routes/online.js'), 'utf8') +
  '\n' +
  joinDir('src/host/http/routes/online')
export const playerSrcAll = () => joinDir('src/client/services/player')

/**
 * 测试读取主题 CSS。
 *
 * theme.js 现在只是拼接点，规则分散在 src/client/styles/theme/*.js；
 * 这里按 manifest 顺序拼回运行时的 THEME_TEXT，断言语义与原来一致。
 */

import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')

export function themeCss() {
  const manifest = JSON.parse(readFileSync(join(ROOT, 'src/client/manifest.json'), 'utf8'))
  const fragments = manifest.fragments.filter((relative) => relative.startsWith('src/client/styles/theme'))
  return fragments.map((relative) => readFileSync(join(ROOT, relative), 'utf8')).join('\n')
}

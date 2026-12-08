/**
 * 测试读取 i18n 字典文本。
 *
 * 词典已按职责拆到 src/client/i18n/dicts/{zh,en}/*.js；这里按 manifest 顺序
 * 拼回运行时 DICTS 的来源，测试里的 key/文案断言保持不变。
 */

import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')

export function i18nText() {
  const manifest = JSON.parse(readFileSync(join(ROOT, 'src/client/manifest.json'), 'utf8'))
  const files = manifest.fragments.filter((relative) => relative.includes('/i18n/'))
  return files.map((relative) => readFileSync(join(ROOT, relative), 'utf8')).join('\n')
}

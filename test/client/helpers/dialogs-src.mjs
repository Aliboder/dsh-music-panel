/**
 * 测试读取对话框源码。
 *
 * dialogs 已按职责拆到 src/client/components/ui/dialogs/*.js；这里按文件名顺序拼接，
 * 供「某个对话框里有/没有某段代码」这类断言使用。
 */

import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')

export function dialogsSrc() {
  const dir = join(ROOT, 'src/client/components/ui/dialogs')
  return readdirSync(dir).sort().map((name) => readFileSync(join(dir, name), 'utf8')).join('\n')
}

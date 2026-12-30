/**
 * 测试读取偏好源码。
 *
 * stores/prefs.js 已拆为 prefs/{defaults,migrations,tuning-normalize,io,store}.js；
 * 迁移与样式归一化各自成文件，拼接顺序要跟 manifest 一致。
 */

import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')

export function prefsSrc() {
  return ['../../render/frame-rate-limiter.js', '../../render/render-quality.js', '../../components/library/tools.bundle.js',
    'defaults.js', 'migrations.js', 'tuning-normalize.js', 'io.js', 'store.js']
    .map((name) => readFileSync(join(ROOT, 'src/client/stores/prefs', name), 'utf8'))
    .join('\n')
}

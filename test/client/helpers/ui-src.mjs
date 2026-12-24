/**
 * 测试读取 UI 目录的源码。
 *
 * 每个目录按原文件顺序拼接，供「某组件里有/没有某段代码」的断言使用。
 */

import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
function joinFiles(dir, names) {
  return names.map((name) => readFileSync(join(ROOT, dir, name), 'utf8')).join('\n')
}
export function primitivesSrc() {
  return joinFiles('src/client/components/ui/primitives', ['hooks.js', 'slider.js', 'controls.js', 'chorus.js', 'player-controls.js', 'modal.js', 'fields.js', 'segmented.js'])
}
export function composerSrc() {
  return joinFiles('src/client/components/ui/composer', ['text.js', 'clock.js', 'lyric-text.js', 'eq.js', 'accent.js', 'lyrics.js', 'queue.js', 'cluster.js'])
}
export function eqPanelSrc() {
  return joinFiles('src/client/components/ui/eq', ['presets.js', 'curves.js', 'panel.js'])
}
export function gallerySrc() {
  return joinFiles('src/client/components/ui/gallery', ['sections.js', 'case.js', 'index.js'])
}

export function lyricMatchSrc() {
  return joinFiles('src/client/components/ui/dialogs', ['lyric-match-model.js', 'lyric-match.js'])
}

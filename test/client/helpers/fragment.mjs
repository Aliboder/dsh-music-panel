/**
 * 把一个客户端片段单独放进上下文执行，取它定义的顶层名字。
 *
 * 客户端片段共享一个作用域、没有 import/export，所以纯策略模块（如
 * services/player/engine/online-failure.js）没法直接 import 来测。用 vm 跑一遍
 * 片段就拿到它的命名空间对象，既不用桩整个 client.js，也不会被别的片段影响。
 */
import vm from 'node:vm'
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')

export function loadFragment(relative, extras = {}) {
  return loadFragments([relative], extras)
}

/** 同一上下文里按顺序跑多个片段（片段之间靠共享作用域互相引用）。 */
export function loadFragments(relatives, extras = {}) {
  const context = vm.createContext({ ...extras })
  for (const relative of relatives) {
    vm.runInContext(readFileSync(join(ROOT, relative), 'utf8'), context, { filename: relative })
  }
  return context
}
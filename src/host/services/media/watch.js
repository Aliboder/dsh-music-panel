/**
 * Node fs.watch 提供文件变化，Folia 筛选下载临时文件并为每个根目录合并事件。
 * 只让发生变化的已配置根目录进入增量扫描队列。
 */
import { watch } from 'node:fs'
import { resolve } from 'node:path'
import { extensionOf } from '../../stores/config.js'
import { createWatchTimers, isRelevantLocalLibraryChange } from '../../vendor/local-library-folia/scan.bundle.mjs'

export function createLibraryWatcher({ getConfig, onChange, observe = watch }) {
  const watches = new Map()
  const pending = new Set()
  const { clearWatchTimers, scheduleWatchFlush } = createWatchTimers(flush)
  let running = false
  let generation = 0
  let retry

  async function flush(item) {
    clearWatchTimers(item)
    if (watches.get(item.root) !== item) return
    pending.add(item.root)
    if (running) return
    running = true
    try {
      while (pending.size) {
        const roots = [...pending]
        pending.clear()
        try { await onChange(roots) } catch { /* Next change or manual refresh retries. */ }
      }
    } finally {
      running = false
    }
  }

  function detach(item) {
    if (watches.get(item.root) !== item) return
    watches.delete(item.root)
    clearWatchTimers(item)
    pending.delete(item.root)
    try { item.observer?.close() } catch { /* already closed */ }
  }

  function retryLater() {
    if (retry) return
    retry = setTimeout(() => { retry = null; void sync(true) }, 30_000)
    retry.unref?.()
  }

  async function sync(reconnect = false) {
    const token = ++generation
    let config
    try { config = await getConfig() } catch { return }
    if (token !== generation) return
    const roots = new Set(config?.watchFolders ? config.roots
      .filter(root => root && !config.hiddenRoots?.includes(root)).map(root => resolve(root)) : [])
    for (const item of watches.values()) if (!roots.has(item.root)) detach(item)
    for (const root of roots) {
      const existing = watches.get(root)
      if (existing) {
        existing.extensions = config.extensions
        continue
      }
      const item = { root, extensions: config.extensions }
      try {
        item.observer = observe(root, { recursive: true }, (type, name) => {
          if (watches.get(root) !== item) return
          const path = String(name || '')
          const record = { type, relativePathComponents: path ? path.split(/[\\/]/) : [] }
          // DSH 允许 .oga、.mp4 等自定义扩展名。
          if (record.relativePathComponents.at(-1) !== '.foliaignore' && !isRelevantLocalLibraryChange(record) && !item.extensions?.includes(extensionOf(path))) return
          scheduleWatchFlush(item)
        })
        watches.set(root, item)
        item.observer.on('error', () => {
          if (watches.get(root) !== item) return
          detach(item)
          retryLater()
        })
        if (reconnect) void flush(item)
      } catch {
        retryLater()
      }
    }
  }

  function stop() {
    generation++
    clearTimeout(retry)
    retry = null
    for (const item of watches.values()) detach(item)
  }

  return { sync, stop }
}

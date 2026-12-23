/**
 * 一份内置模组只持有自己的音源。对应 Folia 的 clientLoader / heldProviders：
 * 同步激活，按实例释放，独立回收启动失败的模组。延迟启用的模组可在就绪后注册或撤回。
 */
export function activateSourceModules({ modules, registry, dir, language, local, log }) {
  const active = new Map()
  const pending = []
  const listeners = new Set()
  let closing

  function report(id, phase, error) {
    log?.warn?.('音源模组' + phase + '失败', { sourceId: id, message: String(error?.message ?? error) })
  }

  function changed(id) {
    for (const listener of listeners) {
      try { listener(id) } catch (error) { report(id, '通知', error) }
    }
  }

  for (const [id, load] of Object.entries(modules)) {
    let held
    let stopped = false
    const cleanups = []
    // 只交给音源本身的注册口。旧实例迟到的回调不能撤下或覆盖新实例。
    const sources = {
      register(source) {
        if (stopped) return
        if (source?.id !== id) throw new Error('模组不能注册其他音源 ' + source?.id)
        if (held || registry.get(id)) throw new Error('音源已注册 ' + id)
        held = source
        registry.register(source)
        changed(id)
      },
      unregister() {
        if (!held) return
        if (registry.get(id) === held) {
          registry.unregister(id)
          changed(id)
        }
        held = undefined
      },
    }
    function stop() {
      if (stopped) return
      stopped = true
      active.delete(id)
      sources.unregister()
      return Promise.all(cleanups.reverse().map(async cleanup => {
        try { await cleanup() } catch (error) { report(id, '卸载', error) }
      }))
    }
    function failed(error) {
      report(id, '加载', error)
      return stop()
    }
    try {
      const mod = load()
      if (mod.id !== id || registry.get(id)) throw new Error('音源标识不匹配或已被占用 ' + id)
      const controller = mod.activate({
        dir, language, local, sources,
        onDispose(fn) { cleanups.push(fn) },
      })
      if (controller?.dispose) cleanups.push(() => controller.dispose())
      if (!held && !mod.offByDefault) throw new Error('模组未同步注册音源 ' + id)
      active.set(id, { controller, stop })
      if (controller?.ready) pending.push(Promise.resolve(controller.ready).catch(failed))
    } catch (error) {
      pending.push(failed(error))
    }
  }

  const ready = Promise.all(pending)
  return {
    ready,
    get: id => active.get(id)?.controller,
    ids: () => [...active.keys()],
    onChange(fn) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
    // 让带有独立存储的模组持锁包住清空操作，清空失败时各自仍保留原状态。
    resetWith(clear) {
      let run = clear
      for (const { controller } of active.values()) {
        if (!controller?.resetWith) continue
        const next = run
        run = () => controller.resetWith(next)
      }
      return run()
    },
    dispose() {
      if (!closing) {
        listeners.clear()
        const stops = [...active.values()].reverse().map(entry => entry.stop())
        closing = Promise.all([ready, ...stops])
      }
      return closing
    },
  }
}

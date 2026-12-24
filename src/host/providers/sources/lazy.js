// DSH 必须同步登记全部音源。能力和方法名由真实模组生成，第一次调用才装载实现。
import { sourceInfo } from './source-info.js'

export function deferredSource(id, load) {
  return () => ({
    id,
    activate(context) {
      let source, stopped = false
      const { methods, ...description } = structuredClone(sourceInfo[id])
      function open() {
        if (stopped) throw new Error('音源已卸载 ' + id)
        if (source) return source
        const mod = load()
        if (mod.id !== id) throw new Error('音源标识不匹配 ' + id)
        const cleanups = []
        let actual
        try {
          mod.activate({
            ...context,
            onDispose(fn) { cleanups.push(fn) },
            sources: { register(value) {
              if (actual || value?.id !== id) throw new Error('音源注册失败 ' + id)
              actual = value
            } },
          })
          if (!actual) throw new Error('未同步登记 ' + id)
          for (const cleanup of cleanups) context.onDispose(cleanup)
          source = actual
          return actual
        } catch (error) {
          for (const cleanup of cleanups.reverse()) void Promise.resolve().then(cleanup).catch(() => {})
          throw error
        }
      }
      const view = { ...description, ensureLoaded: open }
      for (const name of methods) view[name] = (...args) => open()[name](...args)
      // 五个随包源在未初始化时均可用，动态源继续用自己的 availability。
      view.availability = () => source?.availability?.() ?? { configured: true }
      context.onDispose(() => { stopped = true; source = undefined })
      context.sources.register(view)
    },
  })
}

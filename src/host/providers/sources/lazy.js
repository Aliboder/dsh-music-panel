// DSH 必须同步登记全部音源。能力和方法名由真实模组生成，第一次调用才装载实现。
import { sourceInfo } from './source-info.js'

export function deferredSource(id, load, options = {}) {
  return () => ({
    id,
    activate(context) {
      let source, controller, stopped = false, resetting = false
      const { methods, ...description } = structuredClone(sourceInfo[id])
      function open() {
        if (stopped || resetting) throw new Error('音源已卸载 ' + id)
        if (source) return source
        const mod = load()
        if (mod.id !== id) throw new Error('音源标识不匹配 ' + id)
        const cleanups = []
        try {
          controller = mod.activate({
            ...context,
            onDispose(fn) { cleanups.push(fn) },
            sources: {
              register(value) {
                if (stopped || source || value?.id !== id) throw new Error('音源注册失败 ' + id)
                source = value
              },
              unregister() { source = undefined },
            },
          })
          if (!source) throw new Error('未同步登记 ' + id)
          for (const cleanup of cleanups) context.onDispose(cleanup)
          return source
        } catch (error) {
          source = controller = undefined
          for (const cleanup of cleanups.reverse()) void Promise.resolve().then(cleanup).catch(() => {})
          throw error
        }
      }
      const view = { ...description, ensureLoaded: open }
      for (const name of methods) view[name] = (...args) => open()[name](...args)
      if (options.configured) view.configured = options.configured
      // 静态随包源在未初始化时均可用，动态源继续用自己的 availability。
      view.availability = () => source?.availability?.() ?? { configured: true }
      context.onDispose(() => { stopped = true; source = undefined })
      context.sources.register(view)
      if (options.resettable) return {
        // 清空时已启动的桥重新创建会话上下文，未启动的桥无需装载。
        async resetWith(clear) {
          if (resetting) throw Error('音源正在清理')
          resetting = true
          try { return await (controller?.resetWith ? controller.resetWith(clear) : clear()) }
          finally { resetting = false }
        },
      }
    },
  })
}

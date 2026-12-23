/**
 * 四个通用桥接模组共用的启动入口。先登记收尾，再做定义映射，
 * 避免映射失败时遗留 main 已创建的线程或内嵌服务。
 */
export function foliaSourceModule({ id, configure, createSource, reset }) {
  return {
    id,
    activate({ dir, language, sources, onDispose }) {
      const instance = configure({ dir, language })
      onDispose(() => {
        reset(instance)
        return instance.dispose()
      })
      sources.register(createSource())
    },
  }
}

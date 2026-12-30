import assert from 'node:assert/strict'
import React18 from 'react18'
import React19 from 'react'

// 只执行注册表不会触发 React.lazy，镜台的 reconciler 也就不会初始化。
// 每个宿主重新执行发行分包，避免复用上次初始化的模块或 React 实例。
export async function checkFoliaRenderers(chunk) {
  const register = new Function('globalThis', 'window', 'document', 'localStorage', chunk)
  for (const react of [React18, React19]) {
    const loaders = new WeakMap()
    const host = {
      ...react,
      lazy(load) {
        const component = react.lazy(load)
        loaders.set(component, load)
        return component
      },
    }
    let definition
    register({ __MP_REACT__: host }, { __ModuleLoader__: { load(value) { definition = value } } })
    const { styles } = definition.factory()
    const entries = styles.FOLIA_STYLE_ENTRIES
    assert.ok(entries.diorama, '镜台必须随视觉分包提供')
    for (const [mode, entry] of Object.entries(entries)) {
      const label = `React ${react.version} / ${mode}`
      try {
        const load = loaders.get(entry.render({}).type)
        assert.ok(load, '未找到样式的懒加载入口')
        const scene = await load()
        assert.ok(typeof scene.default === 'function' || scene.default?.$$typeof === Symbol.for('react.memo'),
          '未导出渲染组件')
      } catch (error) {
        throw new Error(`${label} 加载失败`, { cause: error })
      }
    }
    console.log(`React ${react.version} 加载 ${Object.keys(entries).length} 个歌词样式通过`)
  }
}

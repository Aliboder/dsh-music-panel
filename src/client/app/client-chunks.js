/**
 * 按需客户端 chunk（DSH 的 lazy-CJS 机制）。
 *
 * 包根 `client.<name>.js` 由构建脚本生成，入口用 `require.async('./client.<name>.js')`
 * 取 exports。启动阶段只登记 JS 侧元数据，重量级视觉包在第一次真正渲染时加载；
 * 没有 `require.async` 的宿主（测试/旧版 DSH）直接降级为 null，不抛错、不阻塞启动。
 * 规则见 A_other/docs/客户端分包方案.md。
 */

/** logical name → package-local chunk file served by DSH under /plugins/<id>/. */
var MP_CHUNK_FILES = {
  visual: 'client.visual.js',
  backgrounds: 'client.backgrounds.js',
  studio: 'client.studio.js',
  pendolo: 'client.pendolo.js',
}

/** name → { status, exports, error, promise } */
var MP_CHUNK_STATE = {}
var MP_CHUNK_LISTENERS = []
var MP_CHUNK_VERSION = 0

function mpChunkNotify() {
  MP_CHUNK_VERSION += 1
  var listeners = MP_CHUNK_LISTENERS.slice()
  for (var index = 0; index < listeners.length; index += 1) {
    try {
      listeners[index](MP_CHUNK_VERSION)
    } catch (error) {
      // 订阅者异常不能打断加载流程。
    }
  }
}

function mpChunkState(name) {
  return MP_CHUNK_STATE[name] || { status: 'idle', exports: null, error: null, promise: null }
}

/** 订阅任意 chunk 的状态变化；返回取消函数。 */
function mpChunkWatch(listener) {
  if (typeof listener !== 'function') return function () {}
  MP_CHUNK_LISTENERS.push(listener)
  return function () {
    MP_CHUNK_LISTENERS = MP_CHUNK_LISTENERS.filter(function (entry) {
      return entry !== listener
    })
  }
}

/**
 * 加载一个 chunk（幂等）。失败只 warn 一次并 resolve null，调用方始终走降级分支。
 */
function mpLoadChunk(name) {
  var file = MP_CHUNK_FILES[name]
  if (typeof file !== 'string') return Promise.resolve(null)
  var known = MP_CHUNK_STATE[name]
  if (known !== undefined) {
    if (known.status === 'ready') return Promise.resolve(known.exports)
    if (known.status === 'failed') return Promise.resolve(null)
    if (known.promise !== null) return known.promise
  }
  var state = { status: 'loading', exports: null, error: null, promise: null }
  MP_CHUNK_STATE[name] = state
  mpChunkNotify()
  var load
  if (typeof require === 'function' && typeof require.async === 'function') {
    load = Promise.resolve()
      .then(function () {
        return require.async('./' + file)
      })
      .catch(function (error) {
        state.error = error
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[dsh-music] client chunk ' + file + ' failed:', error && error.message ? error.message : error)
        }
        return null
      })
  } else {
    // 测试或没有 chunk 能力的宿主：静默降级。
    load = Promise.resolve(null)
  }
  state.promise = load.then(function (exports) {
    state.exports = exports === undefined ? null : exports
    state.status = state.exports === null ? 'failed' : 'ready'
    mpChunkNotify()
    return state.exports
  })
  return state.promise
}

/** 组件用：chunk 变化时重渲染。 */
function useMpChunkVersion() {
  var pair = React.useState(MP_CHUNK_VERSION)
  var version = pair[0]
  var setVersion = pair[1]
  React.useEffect(function () {
    return mpChunkWatch(function (next) {
      setVersion(next)
    })
  }, [])
  return version
}

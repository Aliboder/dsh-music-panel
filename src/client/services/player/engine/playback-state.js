/**
 * 播放状态容器：唯一可写的 state，加上三组订阅（整体 / 时间 / 错误）。
 *
 * 从 player/core.js 提出（批次 3）。之前 36 处 `state = Object.assign({}, state, …)` 与
 * 三张监听表散在 3000 行的闭包里，谁都可能绕过通知直接换对象。收到这里之后：
 *  - 改写只有两条路：merge（不通知，内部状态）与 patch（合并 + 通知一次）；
 *  - 订阅者只能拿到快照，拿不到可写的对象；
 *  - 8 个令牌仍留在 core（它们保护的是加载/淡入的时序，不是状态值本身）。
 *
 * 读仍然走调用方手里的 `state` 别名（保持原代码的读取路径不变），写必须经这里。
 */

/**
 * @param {{initial: Record<string, unknown>}} options
 */
function createPlaybackState(options) {
  var state = options.initial
  var listeners = []
  var timeListeners = []
  var errorListeners = []

  function get() {
    return state
  }

  /** 合并进一份新对象并返回它；**不通知**——内部改写不该触发一次渲染。 */
  function merge(next) {
    state = Object.assign({}, state, next)
    return state
  }

  /** 合并 + 通知一次（含时间订阅者）。返回新的 state，便于调用方更新本地别名。 */
  function patch(next) {
    var wasPlaying = state.playing
    state = Object.assign({}, state, next)
    listeners.forEach(function (fn) {
      fn()
    })
    timeListeners.forEach(function (fn) {
      fn()
    })
    return { state: state, playingChanged: state.playing !== wasPlaying }
  }

  function emit() {
    listeners.forEach(function (fn) {
      fn()
    })
    timeListeners.forEach(function (fn) {
      fn()
    })
  }

  function emitTime() {
    timeListeners.forEach(function (fn) {
      fn()
    })
  }

  function emitError(message) {
    errorListeners.forEach(function (fn) {
      fn(message)
    })
  }

  function subscribe(fn) {
    listeners.push(fn)
    return function () {
      listeners = listeners.filter(function (item) {
        return item !== fn
      })
    }
  }

  function subscribeTime(fn) {
    timeListeners.push(fn)
    return function () {
      timeListeners = timeListeners.filter(function (item) {
        return item !== fn
      })
    }
  }

  function subscribeError(fn) {
    errorListeners.push(fn)
    return function () {
      errorListeners = errorListeners.filter(function (item) {
        return item !== fn
      })
    }
  }

  return {
    get: get,
    merge: merge,
    patch: patch,
    emit: emit,
    emitTime: emitTime,
    emitError: emitError,
    subscribe: subscribe,
    subscribeTime: subscribeTime,
    subscribeError: subscribeError,
  }
}

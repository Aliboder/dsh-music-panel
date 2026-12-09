/**
 * 客户端诊断出口：把本插件自己的 console 行与播放/解码失败批量送到 Host 的诊断日志。
 *
 * 上游 Folia 接管整个渲染进程的 console（`src/utils/consoleLogBuffer.ts`，这里 1:1 镜像）。
 * 本插件是 DSH 的客人：接管后拿到的是宿主和其它插件的日志，所以只有 `[Music…]` 前缀的行、
 * 以及未捕获的异常会离开浏览器。缓冲照旧全收（内存 1000 行、不落盘），过滤发生在送往 Host 的那一刻。
 *
 * 约定：想进诊断日志的行，行首写 `[Music:<模块>]`；别的旧前缀只留在内存缓冲里。
 */
(function () {
  var api = typeof __mpConsoleLogBundle === 'function' ? __mpConsoleLogBundle() : null
  if (api === null || api === undefined) return

  // 与上游 debugModule 同一套节拍：1 秒一批、200 行封顶。
  var BATCH_MS = 1000
  var BATCH_MAX = 200
  // 未捕获异常最多送这么多条：够定位一次崩溃，不至于把别的插件的报错全搬进日志。
  var WINDOW_ERROR_MAX = 20
  var windowErrors = 0
  var queue = []
  var timer = null

  function flush() {
    if (timer !== null) {
      clearTimeout(timer)
      timer = null
    }
    if (queue.length === 0) return
    var lines = queue
    queue = []
    if (typeof postJson !== 'function' || typeof API !== 'string') return
    try {
      postJson(API + 'debug/logs', { lines: lines }).catch(function () {})
    } catch (error) {
      /* 送不出去就算了：诊断不能反过来弄坏播放 */
    }
  }

  function enqueue(line) {
    queue.push(line)
    if (queue.length >= BATCH_MAX) {
      flush()
      return
    }
    if (timer === null) {
      timer = setTimeout(function () {
        timer = null
        flush()
      }, BATCH_MS)
    }
  }

  /** 明确出口：解码失败、元素报错这类现场不必先绕一圈 console。 */
  window.__mpMusicLog = function (level, scope, message, data) {
    var name = typeof scope === 'string' && scope !== '' ? scope : 'Client'
    if (name.indexOf('Music') !== 0) name = 'Music:' + name
    enqueue({
      t: new Date().toISOString(),
      level: typeof level === 'string' ? level : 'info',
      scope: name,
      msg: String(message === undefined ? '' : message),
      data: data,
    })
  }

  api.setConsoleLogSink(function (entry) {
    if (entry === null || entry === undefined || typeof entry.text !== 'string') return
    if (entry.text.indexOf('[Music') === 0) {
      var scope = typeof entry.scope === 'string' && entry.scope !== '' ? entry.scope : 'Music:Console'
      if (scope.indexOf('Music') !== 0) scope = 'Music:' + scope
      enqueue({ t: new Date(entry.at || Date.now()).toISOString(), level: entry.level || 'info', scope: scope, msg: entry.text })
      return
    }
    // 没有前缀的异常（window.onerror / unhandledrejection）同样没人看得到，留前几条给崩溃现场。
    if (entry.level === 'error' && windowErrors < WINDOW_ERROR_MAX) {
      windowErrors += 1
      enqueue({ t: new Date(entry.at || Date.now()).toISOString(), level: 'error', scope: 'Music:Window', msg: entry.text })
    }
  })
  api.installConsoleLogCapture()
})()

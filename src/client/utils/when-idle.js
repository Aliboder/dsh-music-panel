/** Ported from Folia src/utils/whenIdle.ts: run after the page is idle, or after a short timer. */
function mpWhenIdle(run, timeout) {
  if (typeof window === 'undefined') return function () {}
  if (typeof window.requestIdleCallback !== 'function') {
    var timer = window.setTimeout(run, 50)
    return function () { window.clearTimeout(timer) }
  }
  var idle = window.requestIdleCallback(run, { timeout: timeout || 500 })
  return function () { window.cancelIdleCallback(idle) }
}

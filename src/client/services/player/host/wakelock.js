/**
 * 屏幕唤醒锁：播放时阻止休眠；浏览器只在页面可见时发放锁，可见性变化会重新申请。
 */
function createWakeLock(deps) {
// ── screen wake lock (Folia's 播放时阻止休眠) ─────────────────────────
// The browser hands out a screen lock only while a page is visible; the sentinel is
// released by the browser on hide, so a visibility change re-asks for it.
var wakeLock = null
var wakeLockWanted = false
function wakeLockSupported() {
  return typeof navigator !== 'undefined'
    && navigator.wakeLock !== null
    && typeof navigator.wakeLock === 'object'
    && typeof navigator.wakeLock.request === 'function'
}
function releaseWakeLock() {
  wakeLockWanted = false
  if (wakeLock === null) return
  var sentinel = wakeLock
  wakeLock = null
  try {
    Promise.resolve(sentinel.release()).catch(function () {})
  } catch (error) {
    // Already released.
  }
}
function syncWakeLock(playing) {
  var wanted = readPrefs().preventSleepDuringPlayback === true && playing === true
  if (wanted === wakeLockWanted) return
  wakeLockWanted = wanted
  if (!wanted) {
    releaseWakeLock()
    return
  }
  if (!wakeLockSupported()) return
  try {
    navigator.wakeLock.request('screen').then(function (sentinel) {
      if (!wakeLockWanted) {
        Promise.resolve(sentinel.release()).catch(function () {})
        return
      }
      wakeLock = sentinel
      if (sentinel && typeof sentinel.addEventListener === 'function') {
        sentinel.addEventListener('release', function () {
          if (wakeLock === sentinel) wakeLock = null
        })
      }
    }).catch(function () {})
  } catch (error) {
    // A denied lock never blocks playback.
  }
}
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'visible') return
    if (!wakeLockWanted || wakeLock !== null) return
    wakeLockWanted = false
    syncWakeLock(deps.getState().playing === true)
  })
}

  return {
    syncWakeLock: syncWakeLock,
    releaseWakeLock: releaseWakeLock,
  }
}

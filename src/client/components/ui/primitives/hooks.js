/**
 * 基础 hooks：播放器快照/时间、prefs 与倒计时。
 */
/**
 * primitives: the few shared UI atoms plus the player hooks.
 */

function usePlayerSnapshot() {
  var pair = useState(player.getSnapshot())
  useEffect(function () {
    return player.subscribe(function () {
      pair[1](player.getSnapshot())
    })
  }, [])
  return pair[0]
}

function usePlayerTime(enabled) {
  var pair = useState(player.getTime())
  var active = enabled !== false
  useEffect(function () {
    if (!active) return undefined
    return player.subscribeTime(function () {
      pair[1](player.getTime())
    })
  }, [active])
  return pair[0]
}

function usePrefs() {
  return useStore(prefsStore)
}

/** Milliseconds left until `deadline`, ticking once a second while it is set. */
function useCountdown(deadline) {
  var pair = useState(Date.now())
  var now = pair[0]
  var setNow = pair[1]
  useEffect(
    function () {
      if (!deadline || deadline <= Date.now()) return undefined
      var timer = setInterval(function () {
        setNow(Date.now())
      }, 1000)
      return function () {
        clearInterval(timer)
      }
    },
    [deadline],
  )
  return Math.max(0, (Number(deadline) || 0) - now)
}


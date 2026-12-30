/**
 * 跨窗口播放领导权：同一浏览器 profile 只让一个标签页出声。
 *
 * Web Locks 和 localStorage 二选一，不能让续租定时器推翻浏览器的锁。
 */
function createLeaderElection(deps) {
  var leader = true
  var started = false
  var current = null
  var tabId = 'music-' + Math.random().toString(36).slice(2) + '-' + Date.now().toString(36)
  var LEADER_KEY = 'dsh-music-panel.player.leader'
  // ── cross-window leader (one audible player per browser profile) ─────
  function readLease(storage) {
    try {
      var raw = storage.getItem(LEADER_KEY)
      var value = raw === null ? null : JSON.parse(raw)
      return value !== null && typeof value === 'object' ? value : null
    } catch {
      return null
    }
  }

  function startLease(turn) {
    if (current !== turn) return
    var storage
    try { storage = window.localStorage } catch { /* 受限窗口 */ }
    if (!storage) return setLeader(true)
    function claim() {
      if (current !== turn) return
      var now = Date.now()
      var lease = readLease(storage)
      if (lease && lease.id !== tabId && Math.abs(now - Number(lease.at)) < 7000) {
        setLeader(false)
        return
      }
      try { storage.setItem(LEADER_KEY, JSON.stringify({ id: tabId, at: now })) } catch { /* 无写入权限 */ }
      setLeader(true)
    }
    function onStorage(event) {
      if (event.key === LEADER_KEY || event.key === null) claim()
    }
    var timer = setInterval(claim, 2000)
    if (timer && typeof timer.unref === 'function') timer.unref()
    window.addEventListener('storage', onStorage)
    turn.release = function () {
      clearInterval(timer)
      window.removeEventListener('storage', onStorage)
      try {
        if (readLease(storage)?.id === tabId) storage.removeItem(LEADER_KEY)
      } catch { /* 租期到时自动失效 */ }
    }
    claim()
  }

  function acquire() {
    if (!started || current) return
    var turn = current = {}
    try {
      if (typeof navigator === 'undefined' || typeof navigator.locks?.request !== 'function') return startLease(turn)
      var pending = new AbortController()
      turn.release = function () { pending.abort() }
      setLeader(false)
      navigator.locks.request('dsh-music-panel.player', { mode: 'exclusive', signal: pending.signal }, function () {
        if (current !== turn) return
        // 浏览器在回调返回的 Promise 结束时交锁。卸载插件也必须能结束它。
        var held = new Promise(function (resolve) { turn.release = resolve })
        setLeader(true)
        return held
      }).catch(function () {
        if (current === turn) startLease(turn)
      })
    } catch {
      startLease(turn)
    }
  }

  function release() {
    var turn = current
    if (!turn) return
    current = null
    try { setLeader(false) } finally { turn.release?.() }
  }

  function startLeaderElection() {
    if (typeof window === 'undefined' || started) return
    started = true
    window.addEventListener('pagehide', release)
    window.addEventListener('pageshow', acquire)
    acquire()
    return stopLeaderElection
  }

  function stopLeaderElection() {
    if (!started) return
    started = false
    window.removeEventListener('pagehide', release)
    window.removeEventListener('pageshow', acquire)
    release()
  }

  function setLeader(value) {
    var next = value === true
    if (leader === next) return
    leader = next
    if (!leader) deps.yieldPlayback()
    deps.emit()
  }

  return {
    startLeaderElection: startLeaderElection,
    stopLeaderElection: stopLeaderElection,
    setLeader: setLeader,
    isLeader: function () { return leader },
  }
}

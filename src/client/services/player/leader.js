/**
 * 跨窗口播放领导权：同一浏览器 profile 只让一个标签页出声。
 *
 * 从 createPlayer 提出；音频/状态/交叉淡入经 deps 注入。
 */
function createLeaderElection(deps) {
  var leader = true
  var leaderTimer = null
  var tabId = 'music-' + Math.random().toString(36).slice(2) + '-' + Date.now().toString(36)
  var LEADER_KEY = 'dsh-music-panel.player.leader'
  // ── cross-window leader (one audible player per browser profile) ─────
  function readLease() {
    try {
      var raw = window.localStorage.getItem(LEADER_KEY)
      var value = raw === null ? null : JSON.parse(raw)
      return value !== null && typeof value === 'object' ? value : null
    } catch {
      return null
    }
  }

  function claimLeader() {
    if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') return true
    try {
      var now = Date.now()
      var lease = readLease()
      if (lease !== null && lease.id !== tabId && now - Number(lease.at || 0) < 7000) {
        if (leader) {
          leader = false
          var audio = deps.getAudio()
          if (audio !== null) audio.pause()
          if (deps.getState().playing) deps.patch({ playing: false })
          deps.emit()
        }
        return false
      }
      window.localStorage.setItem(LEADER_KEY, JSON.stringify({ id: tabId, at: now }))
      if (!leader) {
        leader = true
        emit()
      }
      return true
    } catch {
      return true
    }
  }

  function releaseLeader() {
    try {
      var lease = readLease()
      if (lease !== null && lease.id === tabId) window.localStorage.removeItem(LEADER_KEY)
    } catch {
      // Best effort.
    }
  }

  function startLeaderElection() {
    if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') return
    claimLeader()
    leaderTimer = setInterval(claimLeader, 2000)
    if (leaderTimer && typeof leaderTimer.unref === 'function') leaderTimer.unref()
    window.addEventListener('beforeunload', releaseLeader)
    window.addEventListener('pagehide', releaseLeader)
  }

  function stopLeaderElection() {
    if (leaderTimer !== null) clearInterval(leaderTimer)
    leaderTimer = null
    if (typeof window !== 'undefined') {
      window.removeEventListener('beforeunload', releaseLeader)
      window.removeEventListener('pagehide', releaseLeader)
    }
    releaseLeader()
  }

  function setLeader(value) {
    var next = value === true
    if (leader === next) return
    leader = next
    if (!leader) {
      deps.clearPendingAutoplay()
      deps.abortCrossfade()
      var audio = deps.getAudio()
      var audioB = deps.getAudioB()
      if (audio !== null) audio.pause()
      if (audioB !== null) audioB.pause()
      if (deps.getState().playing) deps.patch({ playing: false })
    }
    deps.emit()
  }

  return {
    startLeaderElection: startLeaderElection,
    stopLeaderElection: stopLeaderElection,
    setLeader: setLeader,
    isLeader: function () { return leader },
  }
}

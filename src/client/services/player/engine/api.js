/**
 * 播放器 API 契约：版本 key、必需方法/状态与热替换检查。
 */

// One engine per page. Client modules can be re-executed by HMR or by a
// module-table rebuild; a second engine would own a second <audio> and
// play on top of the first.
var PLAYER_KEY = '__dshMusicPlayer'
/** The id of the bundle that is running (scripts/build-client.mjs stamps it). */
function currentClientBuild() {
  return typeof CLIENT_BUILD === 'string' ? CLIENT_BUILD : ''
}
/**
 * What a client bundle needs from the engine. Kept for diagnostics and tests: an engine
 * that predates these methods or state fields is by definition from another evaluation.
 */
var PLAYER_REQUIRED_API = [
  'subscribe',
  'subscribeTime',
  'getSnapshot',
  'attachAudio',
  'ensureAnalyser',
  'setGainMode',
  'getGainState',
  'startRadio',
  'appendTracks',
  'exitRadio',
  'enqueueMany',
  'canAppendMusic',
  'dropProviderSongs',
]
/** The snapshot fields this bundle reads; an older engine's state has no such keys. */
var PLAYER_REQUIRED_STATE = ['gainAppliedDb', 'gainEstimated', 'gainAvailable', 'gainTags', 'quality', 'qualityRequested', 'qualitySource', 'podcastMode']

/** True when an engine object serves every method and state field this bundle reads. */
function playerApiComplete(player) {
  if (player === null || typeof player !== 'object') return false
  for (var i = 0; i < PLAYER_REQUIRED_API.length; i += 1) {
    if (typeof player[PLAYER_REQUIRED_API[i]] !== 'function') return false
  }
  var snapshot = null
  try {
    snapshot = player.getSnapshot()
  } catch (error) {
    snapshot = null
  }
  if (snapshot === null || typeof snapshot !== 'object') return false
  for (var k = 0; k < PLAYER_REQUIRED_STATE.length; k += 1) {
    if (!Object.prototype.hasOwnProperty.call(snapshot, PLAYER_REQUIRED_STATE[k])) return false
  }
  return true
}

/**
 * Rebuild the page so the new bundle gets an engine of its own. An engine already on
 * `window` was made by an earlier evaluation of this module, with its own stores: the new
 * UI's `prefsStore` would never hear the old engine's writes, so controls would sit still
 * while the sound changed. Guarded by the build id, so a reload that did not help cannot loop.
 */
function reloadForPlayerApi(reason) {
  try {
    if (typeof window === 'undefined' || !window.location || typeof window.location.reload !== 'function') return
    var wanted = currentClientBuild() + '|' + PLAYER_REQUIRED_API.concat(PLAYER_REQUIRED_STATE).join(',')
    var storage = null
    try { storage = window.sessionStorage } catch (error) { storage = null }
    if (storage !== null && storage.getItem('music.playerReload') === wanted) return
    if (storage !== null) storage.setItem('music.playerReload', wanted)
    console.warn('[music] a new client bundle met the engine of an older one (' + reason + '); reloading once')
    window.location.reload()
  } catch (error) {
    // No reload available: keep the old engine rather than run two.
  }
}


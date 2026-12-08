/**
 * 面板外壳的共享状态与动作：队列开关 store、插件页上下文、打开面板/队列。
 */
/**
 * panel-v3 shell: top bar, view bar, content, player bar, queue and runtime.
 */

/**
 * One queue panel. Its open state lives here so every entry point asks for the same
 * surface: in-panel buttons toggle it, and from the chat the panel is brought up first
 * because `.mpv3-root` is unmounted while the host keeps the panel hidden.
 */
var p3QueueStore = createStore({ open: false })
/** Last watcher revision seen; 0 until the first poll establishes the baseline. */
var p3LastLibraryRevision = 0

function p3SetQueueOpen(open) {
  p3QueueStore.set({ open: open === true })
}

/** Bring the plugin panel up when the host has it unmounted or hidden (e.g. from chat). */
function p3OpenPanel() {
  if (typeof document === 'undefined') return
  var root = document.querySelector('.mpv3-root')
  // A mounted but hidden panel has no client rects (inactive host tab); click the
  // sidebar row to activate it instead of assuming it is already visible.
  if (root !== null && root.getClientRects().length > 0) return
  var marker = document.querySelector('.mp-side-icon')
  if (marker !== null && typeof marker.click === 'function') {
    // The host row handles the click on an ancestor; a click on the slot bubbles there.
    marker.click()
    return
  }
  var row = document.querySelector('[data-music-panel-row]')
  if (row !== null && typeof row.click === 'function') row.click()
}

/** Open the queue from anywhere, bringing the panel up when it is not mounted. */
function p3OpenQueue() {
  p3SetQueueOpen(true)
  p3OpenPanel()
}

function p3AccountPictureSrc(url) {
  var text = String(url || '')
  if (text === '') return ''
  if (typeof window !== 'undefined' && window.location && window.location.protocol === 'https:') {
    return text.replace(/^http:\/\//i, 'https://')
  }
  return text
}

/** DSH client context, captured in apply(); used to open the plugin's own panel. */
var p3ClientContext = null

/**
 * 让更新角标优先跳到 DSH 的插件面板（dsh-context 的做法：pluginNavigation.openBundle）。
 * 服务不存在或抛错时返回 false，调用方保留原来的外链行为。
 */
function p3OpenPluginPanel() {
  try {
    if (p3ClientContext === null || typeof p3ClientContext.get !== 'function') return false
    var navigation = p3ClientContext.get('pluginNavigation')
    if (navigation === null || navigation === undefined || typeof navigation.openBundle !== 'function') return false
    navigation.openBundle('dsh-music-panel')
    return true
  } catch (error) {
    return false
  }
}

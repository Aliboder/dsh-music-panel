/**
 * 定位当前播放：滚动到正在响的那一行，并在加载中的在线歌单上重试。
 *
 * 队列面板组件本身在 components/ui/shared/queue-panel.js（批次 5 搬出）；这里只剩
 * 与导航/列表 DOM 相关的定位逻辑，属于面板外壳的职责。
 */
function p3LocateRow(path, attempt, onDone) {
  var rows = Array.prototype.slice.call(document.querySelectorAll('.mpv3-row'))
  var row = null
  for (var i = 0; i < rows.length; i += 1) {
    if (rows[i].dataset && rows[i].dataset.path === path) { row = rows[i]; break }
  }
  if (row !== null) {
    // scrollIntoView also scrolls every ancestor, including the host page; that
    // lifted the whole interface by a few pixels after locate. Scroll only the
    // list viewport and leave the outer page untouched.
    var scroller = typeof row.closest === 'function' ? row.closest('.mpv3-scroll') : null
    if (scroller === null) {
      row.scrollIntoView({ block: 'center' })
    } else {
      var box = scroller.getBoundingClientRect()
      var rect = row.getBoundingClientRect()
      var max = Math.max(0, scroller.scrollHeight - scroller.clientHeight)
      var target = scroller.scrollTop + (rect.top - box.top) - Math.max(0, (box.height - rect.height) / 2)
      scroller.scrollTop = Math.min(max, Math.max(0, target))
    }
    row.classList.add('is-located')
    window.setTimeout(function () { row.classList.remove('is-located') }, 1400)
    if (typeof onDone === 'function') onDone(true)
    return
  }
  // 在线歌单加载需要请求，等页面把行渲染出来再定位；最多等约 4 秒。
  if (attempt < 40) {
    window.setTimeout(function () { p3LocateRow(path, attempt + 1, onDone) }, 100)
    return
  }
  showToast(t('p3.locateNotInPlaylist'))
  if (typeof onDone === 'function') onDone(false)
}

function p3ArmLocateTimeout(token, path, timeoutMs) {
  window.setTimeout(function () {
    var request = p3LocateStore.get()
    if (Number(request.token) !== Number(token) || request.path !== path) return
    p3ClearLocate(token)
    showToast(t('p3.locateNotInPlaylist'))
  }, Number(timeoutMs) > 0 ? Number(timeoutMs) : 15000)
}

function p3LocateCurrent(snap) {
  var current = snap.queue[snap.index] || null
  if (!current) { showToast(t('page.noTrack')); return }
  // The queue item carries its source playlist whenever it was started or queued
  // from a playlist. Fall back to the open playlist / local playlist membership for
  // queue rows created before provenance was stamped.
  var context = p3SourcePlaylistOf(current)
  if (context !== null) {
    var provider = context.source === 'local' ? '' : String(context.provider || '')
    var targetSource = provider || 'local'
    var route = p3RouteStore.get()
    var same = route.page === 'playlist' &&
      (p3PlaylistParamMatches(route.param, context.param || context.id)
        || p3PlaylistParamMatches(context.param || context.id, route.param)) &&
      String(route.source || '') === targetSource
    var token = p3RequestLocate(current.path, context, {
      kind: 'playlist',
      id: String(context.id || context.param || ''),
      source: context.source === 'local' ? 'local' : 'online',
      provider: context.source === 'local' ? '' : String(context.provider || ''),
    })
    if (!same) p3OpenPlaylist(context, provider)
    // The destination page and its virtual list consume the request, load missing
    // pages, scroll the target into the render window, then center and highlight it.
    p3ArmLocateTimeout(token, current.path, 30000)
    return
  }
  // 没有来源歌单（例如从最近播放、搜索或手动队列开始）：回退到最近播放/歌曲页，
  // 但仍然要求虚拟列表先把目标行滚进渲染窗口，不能在 DOM 里空等。
  var source = current.onlineProvider || 'local'
  var token = p3RequestLocate(current.path, null, {
    kind: 'browse',
    source: source,
    page: current.onlineProvider ? 'recent' : 'songs',
  })
  if (source !== p3BrowseStore.get().source) p3SwitchSource(source)
  p3SelectBrowseTab(current.onlineProvider ? 'recent' : 'songs')
  p3ArmLocateTimeout(token, current.path, 8000)
}

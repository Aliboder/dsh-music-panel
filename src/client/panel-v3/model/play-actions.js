/**
 * 面板数据层的播放动作：播放全部、播放单曲、右键菜单入口。
 */

function p3UnavailableText(track, badge) {
  if (track && track.unavailableLabel) return track.unavailableLabel
  if (track && track.onlineProvider) return t(track.unavailableReason === 'taken-down' ? 'online.takenDown' : 'online.unplayable')
  return t(badge ? 'index.offline' : 'index.reconnect')
}

function p3PlayList(list, index, skipUnavailable, playlistContext) {
  if (!list || list.length === 0) return
  var at = Math.max(0, Math.min(Number(index) || 0, list.length - 1))
  if (!skipUnavailable && list[at]?.unavailableReason === 'taken-down') return player.offerReplacement(list, at)
  if (list.some(function (item) { return !mpCanPlayTrack(item) })) {
    var start = list[at]
    var kept = 0
    var selected = -1
    list = list.filter(function (item, index) {
      if (!mpCanPlayTrack(item)) return false
      if (index === at) selected = kept
      kept++
      return true
    })
    if (!list.length || (selected < 0 && !skipUnavailable)) return showToast(p3UnavailableText(start))
    at = Math.max(0, selected)
  }
  // 从歌单页开始播放时给每首歌带上来源歌单，定位时回到这张歌单；
  // 队列/播放状态会原样保存这个字段，重启后也能定位。
  var context = playlistContext === undefined ? p3ActivePlaylistContext() : playlistContext
  var queue = context === null
    ? list
    : list.map(function (item) {
        return item && typeof item === 'object' ? Object.assign({}, item, { sourcePlaylist: context }) : item
      })
  var append = player.playList(queue, at)
  if (typeof append === 'function') return function (more) {
    return append(more.filter(function (song) { return mpCanPlayTrack(song) }).map(function (song) {
      return context ? Object.assign({}, song, { sourcePlaylist: context }) : song
    }))
  }
}

function p3PlayTrack(list, track, at) {
  if (!track) return
  if (track.unavailableReason !== 'taken-down' && !mpCanPlayTrack(track)) return showToast(p3UnavailableText(track))
  // 虚拟行给出精确下标。切回未筛选的整张列表时，按 Folia 的规则先找同一行再匹配歌曲。
  var rows = list || []
  var index = Number.isInteger(at) && rows[at] === track ? at : rows.indexOf(track)
  if (index < 0) index = rows.findIndex(function (row) { return row.path === track.path })
  if (index < 0) return p3PlayList([track], 0)
  return p3PlayList(rows, index)
}

function canAddOnlineSelection(source, tracks) {
  return tracks && tracks.length > 0 && p3SourceCaps(source).playlistAdd && p3SourceLoggedIn(source) &&
    tracks.every(function (item) { return item.onlineProvider === source && item.onlineId })
}

// 统计和队列只提供目录跳转，不把浏览中的歌单或多选状态带入。
function p3OpenSongLinks(event, track) {
  if (!track?.onlineProvider || track.kind === 'podcast' || track.unavailable) return
  if (event.type === 'keydown' && event.key !== 'ContextMenu' && !(event.shiftKey && event.key === 'F10')) return
  var actions = p3SongLinks(track)
  if (!actions.length) return
  event.preventDefault()
  event.stopPropagation()
  var trigger = event.currentTarget
  var rect = trigger.getBoundingClientRect()
  var pointer = event.type !== 'keydown' && (event.clientX || event.clientY)
  pushLayer('menu', { trigger: trigger, track: track, catalogActions: actions,
    x: pointer ? event.clientX : rect.left, y: pointer ? event.clientY : rect.bottom })
}

function p3OpenTrackMenu(track, event, list, onRemove) {
  if (!track) return
  // Menu actions like 下一首播放 / 加入队列 insert a single object; stamp the
  // collection provenance here so those queue rows can locate back too.
  var activePlaylist = p3ActivePlaylistContext()
  if (activePlaylist !== null) track = Object.assign({}, track, { sourcePlaylist: activePlaylist })
  var selection = selectionStore.get()
  var selected = []
  if (selection.active && selection.paths.length > 1 && selection.paths.includes(track.path)) {
    var selectedPaths = new Set(selection.paths)
    selected = (list || []).filter(function (item) { return selectedPaths.has(item.path) })
  }
  var trigger = event?.currentTarget
  var x = event?.clientX
  var y = event?.clientY
  if (trigger && (event.type === 'keydown' || event.type === 'click' || (!x && !y))) {
    var rect = (trigger.querySelector('.mpv3-row-title') || trigger).getBoundingClientRect()
    x = rect.left
    y = rect.bottom
  }
  pushLayer('menu', {
    selectedSongs: selected,
    track: track,
    trigger: trigger, x: x, y: y,
    visiblePaths: selected.length > 1 ? list.map(function (item) { return item.path }) : [],
    ...(typeof onRemove === 'function'
      ? { removeLabel: onRemove.label, onRemove: function () { onRemove(track) },
          removeSelected: onRemove.batch && selected.length ? function () { onRemove.batch(selected) } : null }
      : {}),
    playSelected: function () {
      if (selected.length > 0) p3PlayList(selected, 0, true)
    },
  })
}

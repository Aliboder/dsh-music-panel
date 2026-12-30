/**
 * 播放队列与播放模式：洗牌、循环模式、队列查找与比较。
 */
function shuffleTracks(list, currentTrack) {
  var queue = list.slice()
  for (var j = queue.length - 1; j > 0; j -= 1) {
    var k = Math.floor(Math.random() * (j + 1))
    var tmp = queue[j]
    queue[j] = queue[k]
    queue[k] = tmp
  }
  if (currentTrack) {
    var at = queue.indexOf(currentTrack)
    if (at > 0) {
      queue.splice(at, 1)
      queue.unshift(currentTrack)
    }
  }
  return queue
}

// 播放模式：顺序播放 → 单曲循环 → 随机播放 → 顺序播放（一颗按钮轮转）。
// `state.queue` 永远是"正在播放的顺序"；随机模式下它是 `state.baseQueue`（原顺序）的
// 一个排列：当前歌固定第一位、其余随机。切出随机时按 `state.baseQueue` 还原。
var PLAY_MODES = ['sequence', 'one', 'random']
var LOOP_OF_MODE = { sequence: 'none', one: 'one', random: 'all' }

/** 旧存档迁移：早先只有 loop/order 两字段。 */
function storedPlayMode(prefs) {
  if (prefs.playMode === 'sequence' || prefs.playMode === 'one' || prefs.playMode === 'random') return prefs.playMode
  if (prefs.order === 'random') return 'random'
  return prefs.loop === 'one' ? 'one' : 'sequence'
}

function playModeOf(snap) {
  return snap.playMode === 'one' || snap.playMode === 'random' ? snap.playMode : 'sequence'
}

function playModeLabel(mode) {
  return mode === 'one'
    ? t('page.modeOne')
    : mode === 'random'
      ? t('page.modeRandom')
      : t('page.modeSequence')
}

function playModeIcon(mode) {
  return mode === 'one' ? 'repeatOne' : mode === 'random' ? 'shuffle' : 'sequence'
}

function applyPlayMode(mode) {
  player.setPlayMode(mode)
}

function cyclePlayMode(snap) {
  var current = playModeOf(snap)
  applyPlayMode(PLAY_MODES[(PLAY_MODES.indexOf(current) + 1) % PLAY_MODES.length])
}

/** 同一首歌可能复用曲库对象。只复制重复出现的行，让随机表和原表能一一对应。 */
function copyQueueRows(list, previous) {
  var seen = new Set(previous)
  return list.map(function (row) {
    if (row && seen.has(row)) return Object.assign({}, row)
    seen.add(row)
    return row
  })
}

/** 先找同一行，旧存档的独立副本再按路径匹配。 */
function queueIndexOf(list, track) {
  if (!Array.isArray(list) || track === null || track === undefined) return -1
  var exact = list.indexOf(track)
  if (exact >= 0) return exact
  var path = typeof track.path === 'string' ? track.path : ''
  if (path === '') return -1
  for (var i = 0; i < list.length; i += 1) {
    if (list[i] && list[i].path === path) return i
  }
  return -1
}



// ── playback engine (module-level: survives panel unmount) ───────────
// The <audio> element lives here rather than in the React tree, so
// selecting another main panel keeps the current track playing.

function sameQueue(left, right) {
  if (left.length !== right.length) return false
  for (var i = 0; i < left.length; i += 1) {
    if (!right[i] || left[i].path !== right[i].path) return false
  }
  return true
}

/**
 * 队列的纯运算：移动、重排，以及这两件事对「当前播放位置」的影响。
 *
 * 索引算术是队列里最容易写错、又最难在 UI 里复现的一块，所以单独成模块并配单测
 * （test/client/queue-ops.test.mjs）。
 *
 * 约定：所有函数都是纯的，输入非法返回 null，由调用方决定怎么收场。
 */
var PlayerQueueOps = (function () {
  /**
   * 把 from 处的元素挪到 to；索引不合法或原地不动时返回 null。
   * @returns {Array|null} 新数组（原数组不动）
   */
  function move(list, from, to) {
    var length = list.length
    if (!Number.isInteger(from) || !Number.isInteger(to)) return null
    if (from < 0 || from >= length || to < 0 || to >= length || from === to) return null
    var next = list.slice()
    var moved = next.splice(from, 1)[0]
    next.splice(to, 0, moved)
    return next
  }

  /**
   * move 之后「当前播放位置」落在哪。
   *
   * 注意顺序：先处理被拖走导致的前移，再判断目标是否在它之前——和 core
   * 原来的内联写法逐字等价，改顺序就会错一位。
   */
  function indexAfterMove(index, from, to) {
    if (from === index) return to
    var next = index
    if (from < next) next -= 1
    if (to <= next) next += 1
    return next
  }

  /**
   * 按拖拽后的视觉顺序重排：indices 是新顺序里每个位置的原始下标。
   * 长度不符、不是整数、越界或重复即返回 null。
   */
  function reorder(list, indices) {
    var length = list.length
    if (!Array.isArray(indices) || indices.length !== length) return null
    var seen = {}
    for (var at = 0; at < length; at += 1) {
      var from = indices[at]
      if (!Number.isInteger(from) || from < 0 || from >= length || seen[from] === true) return null
      seen[from] = true
    }
    return indices.map(function (from) {
      return list[from]
    })
  }

  /** reorder 之后当前播放位置的新下标；找不到（或本来就没有当前项）返回 -1。 */
  function indexAfterReorder(indices, index) {
    if (!Array.isArray(indices) || index < 0) return -1
    return indices.indexOf(index)
  }

  // 与 Folia 的批量操作一样优先匹配同一对象。先用完所有精确匹配，
  // 再按路径消化旧快照里的独立副本，避免同路径的另一行抢先被删。
  function leftInBase(base, removed) {
    var refs = new Map()
    removed.forEach(function (row) { refs.set(row, (refs.get(row) || 0) + 1) })
    function keep(counts, key) {
      var count = counts.get(key)
      if (!count) return true
      if (count === 1) counts.delete(key)
      else counts.set(key, count - 1)
      return false
    }
    var left = base.filter(function (row) { return keep(refs, row) })
    if (!refs.size) return left
    var paths = new Map()
    refs.forEach(function (count, row) {
      paths.set(row.path, (paths.get(row.path) || 0) + count)
    })
    return left.filter(function (row) { return keep(paths, row.path) })
  }

  function batch(state, targets, action, apply) {
    if (!['next', 'end', 'remove'].includes(action)) return null
    var queue = state.queue.map(function (_, i) { return { id: i } })
    var result = apply({ queue: queue, currentSong: queue[state.index] || null,
      targetIndices: targets, action: action })
    if (!result.changed) return null
    var indices = result.nextQueue.map(function (row) { return row.id })
    var next = indices.map(function (i) { return state.queue[i] })
    var base = next.slice()
    if (state.playMode === 'random') {
      var keep = new Set(indices)
      base = action !== 'remove' ? state.baseQueue : leftInBase(state.baseQueue,
        state.queue.filter(function (_, i) { return !keep.has(i) }))
    }
    return { queue: next, baseQueue: base, index: indices.indexOf(state.index) }
  }

  return { batch: batch, leftInBase: leftInBase, move: move, reorder: reorder, indexAfterMove: indexAfterMove, indexAfterReorder: indexAfterReorder }
})()

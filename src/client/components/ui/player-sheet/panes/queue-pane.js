/**
 * 播放卡「队列」页签：Folia 的行样式 + 虚拟列表，点行跳播、可定位当前。
 *
 * 行组件与虚拟列表来自 player-sheet/
 * queue-list.js（QueueWave / QueueScrollHint / QueueVirtualList 三个共享原语）。
 */

/**
 * @param {{props: object, onClose: Function, track: object|null, snap: object,
 *   index: number, queueListRef: object}} deps
 */
function createQueuePane(deps) {
  var props = deps.props
  var onClose = deps.onClose
  var track = deps.track
  var snap = deps.snap
  var index = deps.index
  var queueListRef = deps.queueListRef

  function cardQueuePane() {
    var queue = Array.isArray(snap.queue) ? snap.queue : []
    var current = Number(snap.index)
    // The queue page fills the card's flexible body; only the list scrolls.
    // The queue's own order is the play order (a shuffle rewrites the queue itself).
    var order = queue.map(function (_, index) { return index })
    function move(index, target) {
      if (!Number.isInteger(index) || index < 0 || index >= queue.length) return
      var indices = queue.map(function (_, at) { return at })
      var from = indices.indexOf(index)
      if (from < 0) return
      var to = Math.max(0, Math.min(indices.length - 1, target))
      if (to === from) return
      var moved = indices.splice(from, 1)[0]
      indices.splice(to, 0, moved)
      player.reorderQueue(indices)
    }
    return h(
      'div',
      { key: 'queue-pane', className: 'mp-queue-pane' },
      h(
        'div',
        { className: 'mpv3-queue-head' },
        h('strong', null, t('page.queue')),
        h('span', null, String(queue.length) + ' ' + t('p3.unitSong') + ' · ' + playModeLabel(playModeOf(snap))),
        h('span', { className: 'mpv3-grow' }),
        h(QueueManagerButton, { snap: snap }),
        queue.length > 0
          ? h(QueueScrollHint, {
              listRef: queueListRef,
              currentPath: queue[current] && queue[current].path ? String(queue[current].path) : '',
              currentIndex: current,
              queueLength: queue.length,
              rowHeight: P3_QUEUE_ROW_H,
            })
          : null,
        queue.length > 0
          ? h(IconButton, {
              icon: 'trash',
              size: 15,
              title: t('p3.clearQueue'),
              onClick: function () {
                pushLayer('confirm', {
                  title: t('p3.clearQueue'),
                  text: t('p3.clearQueueConfirm'),
                  onConfirm: function () { player.clearQueue(); onClose() },
                })
              },
            })
          : null,
        h(IconButton, {
          icon: playModeIcon(playModeOf(snap)),
          size: 15,
          active: playModeOf(snap) !== 'sequence',
          title: t('p3.playMode') + ': ' + playModeLabel(playModeOf(snap)),
          onClick: function () { cyclePlayMode(snap) },
        }),
        h(IconButton, {
          icon: 'target',
          size: 15,
          title: t('page.locateCurrent'),
          onClick: function () {
            // Route through the player page so it closes and the panel row is revealed.
            if (typeof props.onAction === 'function') props.onAction('locate')
          },
        }),
      ),
      queue.length === 0
        ? h('div', { className: 'mpv3-queue-empty' }, icon('playlist', 24), h('span', null, t('p3.queueEmpty')))
        : h('div', { className: 'mp-queue-viewport' },
            h(QueueVirtualList, {
              listRef: queueListRef,
              count: order.length,
              rowHeight: P3_QUEUE_ROW_H,
              renderRow: function (at, position) {
                var track = queue[at]
                if (track === null || typeof track !== 'object') return null
                var active = at === current
                return h(
                  'div',
                  {
                    key: String(track.path || at) + ':' + String(position),
                    className: 'mpv3-queue-row' + (active ? ' is-cur' : ''),
                    'data-current': active ? 'true' : undefined,
                    'data-path': track.path,
                    role: 'button',
                    tabIndex: 0,
                    onClick: function () { player.select(queue, at) },
                    onKeyDown: function (event) {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        player.select(queue, at)
                      }
                    },
                  },
                  h('span', { className: 'mpv3-queue-idx' }, active ? h(QueueWave, { playing: snap.playing }) : String(position + 1)),
                  h('span', { className: 'mpv3-queue-cover' }, h(Cover, { src: trackCoverSrc(track), iconSize: 12 })),
                  h('span', { className: 'mpv3-queue-main' },
                    h('span', { className: 'mpv3-queue-name' }, trackTitleOf(track)),
                    h('span', { className: 'mpv3-queue-artist' }, trackArtistOf(track)),
                  ),
                  h('span', { className: 'mpv3-queue-time' }, fmtClock(track.durationSec || 0)),
                  h(IconButton, { icon: 'playlist', size: 13, title: t('p3.playNext'), className: 'mpv3-queue-remove', onClick: function (event) { event.stopPropagation(); move(at, current + 1) } }),
                  h(IconButton, { icon: 'down', size: 13, title: t('p3.moveToEnd'), className: 'mpv3-queue-remove', onClick: function (event) { event.stopPropagation(); move(at, queue.length - 1) } }),
                  h(IconButton, { icon: 'x', size: 13, title: t('p3.removeFromQueue'), className: 'mpv3-queue-remove', onClick: function (event) { event.stopPropagation(); player.removeQueueAt(at) } }),
                )
              },
            }),
          ),

    )
  }

  return cardQueuePane
}

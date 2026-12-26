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
    return h(
      'div',
      { key: 'queue-pane', className: 'mp-queue-pane' },
      h(
        'div',
        { className: 'mpv3-queue-head' },
        h(QueueHeading, { snap: snap }),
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
              count: queue.length,
              initialIndex: current,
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
                  },
                  h(QueueTrackInfo, {
                    track: track, active: active, playing: snap.playing, index: position,
                    onSelect: function () { player.select(queue, at) },
                  }),
                  h('div', { className: 'mpv3-queue-actions' },
                    h(IconButton, { icon: 'playNext', size: 17, title: t('p3.playNext'), disabled: active || at === current + 1, onClick: function () { player.playNext(at) } }),
                    h(IconButton, { icon: 'down', size: 16, title: t('p3.moveToEnd'), onClick: function () { player.moveQueue(at, queue.length - 1) } }),
                    h(IconButton, { icon: 'x', size: 16, title: t('p3.removeFromQueue'), className: 'mpv3-queue-remove', onClick: function () { player.removeQueueAt(at) } }),
                  ),
                )
              },
            }),
          ),

    )
  }

  return cardQueuePane
}

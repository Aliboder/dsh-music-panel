/**
 * 底部播放条与睡眠定时胶囊。
 */
function P3SleepChip(props) {
  var remaining = useCountdown(props.deadline)
  if (remaining <= 0) return null
  return h('button', {
    type: 'button',
    className: 'mpv3-chip',
    title: t('v2.sleepCancel'),
    onClick: function () { setPrefs({ sleepTimerMinutes: 0, sleepDeadline: 0 }) },
  }, icon('clock', 12), fmtClock(remaining / 1000))
}

function P3PlayerBar(props) {
  var snap = usePlayerSnapshot()
  var prefs = usePrefs()
  var time = usePlayerTime()
  var [preview, setPreview] = useState(null)
  var current = snap.queue[snap.index] || null
  var duration = effectivePlayerDuration(time.duration, current ? current.durationSec : 0, time.preview === true)
  if (!current) {
    return h('footer', { className: 'mpv3-player is-empty' },
      h('div', { className: 'mpv3-player-track' },
        h('div', { className: 'mpv3-player-cover' }, icon('music', 16)),
        h('div', { className: 'mpv3-player-meta' }, h('div', { className: 'mpv3-player-title' }, t('page.noTrack')), h('div', { className: 'mpv3-player-artist' }, t('p3.pickTrack'))),
      ),
      h('div', { className: 'mpv3-player-center' },
        h(IconButton, { icon: 'prev', size: 17, title: t('page.prev'), disabled: true }),
        h('button', { type: 'button', className: 'mpv3-player-play', disabled: true }, icon('play', 15)),
        h(IconButton, { icon: 'next', size: 17, title: t('page.next'), disabled: true }),
      ),
      h('div', { className: 'mpv3-player-right' }, h(P3SleepChip, { deadline: prefs.sleepDeadline })),
    )
  }
  var like = likeStateOf(current, props.favoriteSet)
  return h('footer', {
    className: 'mpv3-player',
    onClick: function (event) {
      if (event.target.closest('button,input,[role="slider"],.mpv3-queue')) return
      props.onOpenPlayer()
    },
  },
    h('div', { className: 'mpv3-player-seek' }, h(SeekBar, { fallbackDuration: current.durationSec || 0, onPreview: setPreview })),
    h('div', { className: 'mpv3-player-track' },
      h('button', { type: 'button', className: 'mpv3-player-cover', onClick: props.onOpenPlayer, title: t('page.openPlayer') },
        h(Cover, { src: trackCoverSrc(current, 128), iconSize: 16 }),
        snap.playing ? h('span', { className: 'mpv3-player-eq' }, h('i'), h('i'), h('i')) : null,
      ),
      h('div', { className: 'mpv3-player-meta' },
        h('div', { className: 'mpv3-player-title', title: trackTitleOf(current) }, trackTitleOf(current)),
        h('div', { className: 'mpv3-player-artist', title: trackArtistOf(current) }, trackArtistOf(current)),
      ),
      h(IconButton, {
        icon: like.isLiked ? 'heartFill' : 'heart',
        size: 15,
        active: like.isLiked,
        disabled: like.disabled === true,
        title: like.disabled === true ? like.reason : like.isLiked ? t('page.unfavorite') : t('page.favorite'),
        onClick: like.onLike,
      }),
    ),
    h('div', { className: 'mpv3-player-center' },
      // 顺序 → 随机 → 单曲，一个按钮轮转（顺序播放是本机默认态，不亮）。
      h(IconButton, {
        icon: playModeIcon(playModeOf(snap)),
        size: 16,
        active: playModeOf(snap) !== 'sequence',
        title: playModeLabel(playModeOf(snap)),
        onClick: function () { cyclePlayMode(snap) },
      }),
      h(IconButton, { icon: 'prev', size: 17, title: t('page.prev'), onClick: function () { player.prev() } }),
      h('button', { type: 'button', className: 'mpv3-player-play', title: snap.playing ? t('page.pause') : t('page.play'), onClick: function () { player.toggle() } }, icon(snap.playing ? 'pause' : 'play', 15)),
      h(IconButton, { icon: 'next', size: 17, title: t('page.next'), onClick: function () { player.next() } }),
    ),
    h('div', { className: 'mpv3-player-right' },
      h('span', { className: 'mpv3-player-time' }, fmtClock(preview !== null ? preview : time.currentTime) + ' / ' + fmtClock(duration)),
      h(P3SleepChip, { deadline: prefs.sleepDeadline }),
      h(IconButton, { icon: 'target', size: 16, className: 'mpv3-player-locate', title: t('page.locateCurrent'), onClick: props.onLocate }),
      h(VolumeControl, {
        className: 'mpv3-player-vol',
        value: snap.volume,
        muted: snap.muted,
        onChange: function (next) { player.setVolume(next) },
        onMutedChange: function (next) { player.setMuted(next) },
      }),
      h(IconButton, { icon: 'playlist', size: 16, active: props.queueOpen, className: 'mpv3-queue-btn', title: t('page.queue'), onClick: props.onToggleQueue }),
      h(IconButton, { icon: 'chevronDown', size: 16, className: 'mpv3-player-expand', title: t('page.openPlayer'), onClick: props.onOpenPlayer }),
    ),
  )
}

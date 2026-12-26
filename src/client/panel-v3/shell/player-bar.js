/** 底部播放条与睡眠定时胶囊。 */
function P3SleepChip(props) {
  var remaining = useCountdown(props.deadline)
  if (remaining <= 0) return null
  return h(Button, {
    variant: 'ghost', className: 'mpv3-player-sleep', title: t('v2.sleepCancel'),
    'aria-label': t('v2.sleepCancel') + ' ' + fmtClock(remaining / 1000),
    onClick: function () { setPrefs({ sleepTimerMinutes: 0, sleepDeadline: 0 }) },
  }, icon('clock', 14), fmtClock(remaining / 1000))
}

// 高频时钟与悬停预览只更新进度行。SeekBar 负责切歌时取消旧拖动。
function P3PlayerTimeline(props) {
  var time = usePlayerTime()
  var [preview, setPreview] = useState(null)
  var duration = effectivePlayerDuration(time.duration, props.duration, time.preview === true)
  return h('div', { className: cx('mpv3-player-seek', duration >= 3600 && 'is-long') },
    h('span', { className: cx('mpv3-player-time', preview !== null && 'is-preview') },
      fmtClock(preview !== null ? preview : time.currentTime)),
    h(SeekBar, { fallbackDuration: props.duration, onPreview: setPreview }),
    h('span', { className: 'mpv3-player-time' }, fmtClock(duration)),
  )
}

function P3PlayerBar(props) {
  var snap = usePlayerSnapshot()
  var prefs = usePrefs()
  var current = snap.queue[snap.index] || null
  var playing = !!current && snap.playing
  var like = current && likeStateOf(current, props.favoriteSet)
  var mode = playModeOf(snap)
  var title = current ? trackTitleOf(current) : t('page.noTrack')
  var artist = current ? trackArtistOf(current) : t('p3.pickTrack')
  var toggleLabel = playing ? t('page.pause') : t('page.play')
  return h('footer', {
    className: cx('mpv3-player', !current && 'is-empty'),
    onClick: function (event) {
      if (!current || event.target.closest('button,input,[role="slider"],.mpv3-player-seek,.mp-volume,.mpv3-queue')) return
      props.onOpenPlayer()
    },
  }, h('div', { className: 'mpv3-player-layout' },
    h('div', { className: 'mpv3-player-track' },
      current ? h(Button, {
        variant: 'ghost', className: 'mpv3-player-cover', onClick: props.onOpenPlayer,
        title: t('page.openPlayer'), 'aria-label': t('page.openPlayer'),
      }, h(Cover, { src: trackCoverSrc(current, 160), iconSize: 22 }))
        : h('div', { className: 'mpv3-player-cover' }, icon('music', 22)),
      h('div', { className: 'mpv3-player-meta' },
        h('div', { className: 'mpv3-player-title', title: title }, title),
        h('div', { className: 'mpv3-player-artist', title: artist },
          playing ? h('span', { className: 'mpv3-player-eq', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')) : null,
          artist),
      ),
      like ? h(IconButton, {
        icon: like.isLiked ? 'heartFill' : 'heart', size: 18, className: 'mpv3-player-like',
        active: like.isLiked, pressed: like.isLiked, disabled: like.disabled === true,
        title: like.disabled === true ? like.reason : like.isLiked ? t('page.unfavorite') : t('page.favorite'),
        onClick: like.onLike,
      }) : null,
    ),
    h('div', { className: 'mpv3-player-center' },
      h(IconButton, {
        icon: playModeIcon(mode), size: 18, disabled: !current, active: mode !== 'sequence',
        className: 'mpv3-player-mode', title: playModeLabel(mode), onClick: function () { cyclePlayMode(snap) },
      }),
      h(IconButton, { icon: 'prev', size: 20, className: 'mpv3-player-skip', disabled: !current,
        title: t('page.prev'), onClick: function () { player.prev() } }),
      h(Button, {
        variant: 'primary', size: 'md', className: 'mpv3-player-play', disabled: !current,
        title: toggleLabel, 'aria-label': toggleLabel, onClick: function () { player.toggle() },
      }, icon(playing ? 'pauseSolid' : 'playSolid', 21)),
      h(IconButton, { icon: 'next', size: 20, className: 'mpv3-player-skip', disabled: !current,
        title: t('page.next'), onClick: function () { player.next() } }),
      h(IconButton, { icon: 'target', size: 18, className: 'mpv3-player-locate', disabled: !current,
        title: t('page.locateCurrent'), onClick: props.onLocate }),
    ),
    current ? h(P3PlayerTimeline, { duration: current.durationSec || 0 }) : null,
    h('div', { className: 'mpv3-player-right' },
      h(P3SleepChip, { deadline: prefs.sleepDeadline }),
      h(VolumeControl, {
        className: 'mpv3-player-vol', showValue: true, iconSize: 19, value: snap.volume, muted: snap.muted,
        onChange: function (next) { player.setVolume(next) },
        onMutedChange: function (next) { player.setMuted(next) },
      }),
      h(Button, {
        variant: 'ghost', className: cx('mpv3-queue-btn', props.queueOpen && 'is-on'),
        title: t('page.queue'), 'aria-label': t('page.queue') + ' · ' + snap.queue.length + ' ' + t('p3.unitSong'),
        'aria-expanded': props.queueOpen, disabled: !snap.queue.length, onClick: props.onToggleQueue,
      }, icon('playlist', 20), h('span', { className: 'mpv3-player-total' }, snap.queue.length)),
      h(IconButton, { icon: 'chevronUp', size: 18, className: 'mpv3-player-expand', disabled: !current,
        title: t('page.openPlayer'), onClick: props.onOpenPlayer }),
    ),
  ))
}

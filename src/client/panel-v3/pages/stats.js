/** 收听统计。总数使用曲目汇总，时段和逐次日志仅使用实际采集的记录。 */
function P3StatsHours(props) {
  var hours = props.hours || []
  var max = Math.max.apply(Math, [0].concat(hours))
  var peak = hours.indexOf(max)
  var hover = useState(-1)
  var selected = hover[0] < 0 ? peak : hover[0]

  function hourLabel(i) {
    return pad2(i) + ':00–' + pad2(i + 1) + ':00'
  }
  function description(i) {
    return hourLabel(i) + ' · ' + p3Duration(hours[i])
  }

  if (!max) return h('div', { className: 'mpv3-stats-note' }, t('stats.noHours'))
  return h('section', { className: 'mpv3-stats-hours', 'aria-label': t('stats.hours') },
    h('div', { className: 'mpv3-stats-line' },
      h('strong', { className: 'mpv3-stats-caption' }, icon('chart', 16), t('stats.hours')),
      h('span', { className: 'mpv3-stats-peak' },
        selected === peak ? t('stats.peak') + ' ' : '',
        h('b', null, hourLabel(selected)), ' · ', p3Duration(hours[selected]),
      ),
    ),
    h('div', { className: 'mpv3-stats-plot', role: 'list', onPointerLeave: function () { hover[1](-1) } },
      hours.map(function (value, hour) {
        return h('div', {
          key: hour, role: 'listitem', 'aria-label': description(hour),
          className: cx('mpv3-stats-hour', selected === hour && 'is-current'),
          onPointerEnter: function () { hover[1](hour) },
        },
          h('div', { className: 'mpv3-stats-column', 'aria-hidden': 'true' },
            h('i', { style: { height: value > 0 ? Math.max(3, 100 * value / max) + '%' : 0 } }),
          ),
          h('span', { 'aria-hidden': 'true' }, hour % 6 === 0 || hour === 23 ? pad2(hour) : ''),
        )
      }),
    ),
  )
}

function p3StatsSongCount(n) {
  return n === 1 ? t('stats.oneSong') : n + ' ' + t('p3.unitSong')
}

function P3StatsSummary(props) {
  var rows = props.entries
  var seconds = rows.reduce(function (sum, row) { return sum + row.seconds }, 0)
  var plays = rows.reduce(function (sum, row) { return sum + row.plays }, 0)
  var first = props.artists[0]
  function metric(symbol, label, value, detail) {
    var content = symbol === 'clock' ? value.split(/([0-9]+)/).map(function (part, i) {
      return i % 2 ? h('span', { key: i }, part) : part
    }) : value
    return h('div', { className: 'mpv3-stats-metric' },
      h('span', { className: 'mpv3-stats-caption' }, icon(symbol, 16), label),
      h('strong', { title: value }, content),
      h('span', null, detail),
    )
  }
  return h('section', { className: 'mpv3-stats-overview' },
    h('div', { className: 'mpv3-stats-metrics' },
      metric('clock', t('p3.totalTime'), p3Duration(seconds), t('stats.sourceHint')),
      metric('play', t('p3.totalPlays'), String(plays), p3StatsSongCount(rows.length)),
      metric('user', t('p3.topArtist'), first ? first.name : '—', first ? p3Duration(first.seconds) : '—'),
    ),
    rows.length ? h(P3StatsHours, { hours: props.hours }) : null,
  )
}

/** 榜单和日志共用一个原生按钮，行内所有区域共享点击和键盘动作。 */
function P3StatsRow(props) {
  var row = props.row
  var track = row.track
  var log = row.log
  var sort = props.sort
  var current = p3StatsCurrent(row, props.current)
  var playing = current && props.playing
  var title = track ? trackTitleOf(track) : row.name
  var date = log ? p3StatsDate(log.startedAt) : ''
  var subtitle = track ? trackArtistOf(track) : p3StatsSongCount(row.songs)
  if (track && !row.available) subtitle += ' · ' + t('stats.unavailable')
  else if (log) subtitle += ' · ' + p3SourceLabel(track.onlineProvider || 'local')
  var duration = p3Duration(log ? log.seconds : row.seconds)
  var plays = row.plays === 1 ? t('stats.onePlay') : t('stats.plays', { n: row.plays })
  var recent = sort === 'lastPlayedAt'
  var action = playing ? 'stats.pauseSong' : current ? 'stats.resumeSong' : 'stats.playSong'
  var label = row.available ? t(action, { title: title }) + ' · ' + trackArtistOf(track) : title + ' · ' + t('stats.unavailable')
  if (log) label += ' · ' + date
  return h('li', {
    className: cx('mpv3-stats-row', log && 'is-log', row.available && 'is-playable',
      track && !row.available && 'is-unavailable', current && 'is-current'),
    'aria-current': current ? 'true' : undefined,
  },
    log
      ? h('time', { className: 'mpv3-stats-date', dateTime: new Date(log.startedAt).toISOString() },
          h('strong', null, date.slice(11)), h('span', null, date.slice(0, 10)))
      : h('span', { className: 'mpv3-stats-place' }, String(props.rank).padStart(2, '0')),
    h(Cover, {
      className: cx('mpv3-stats-cover', !track && 'is-artist'), icon: track ? 'note' : 'user', iconSize: 18,
      src: row.available && !track.onlineProvider ? trackCoverSrc(track, 128) : '',
    }),
    h('div', { className: 'mpv3-stats-name' },
      h('strong', { title: title }, title),
      h('span', { title: subtitle },
        current ? h('span', { className: 'mpv3-stats-status' }, t(playing ? 'p3.nowPlaying' : 'stats.paused'), ' · ') : null,
        subtitle,
      ),
    ),
    props.max ? h('span', { className: 'mpv3-stats-meter', 'aria-hidden': 'true' },
      h('i', { style: { width: (100 * row[sort] / props.max) + '%' } }),
    ) : null,
    h('div', { className: 'mpv3-stats-values' },
      h('strong', null, recent ? p3StatsDate(row.lastPlayedAt) : sort === 'plays' ? plays : duration),
      log ? null : h('span', null, recent ? duration + ' · ' + plays : sort === 'plays' ? duration : plays),
    ),
    track ? h(Button, {
      className: 'mpv3-stats-action', variant: 'ghost', disabled: !row.available, title: label,
      onClick: function () {
        if (!row.available) return
        if (current) player.toggle()
        else props.onPlay(row)
      },
    }, icon(playing ? 'pause' : 'play', 18), h('span', { className: 'mpv3-stats-action-label' }, label)) : null,
  )
}

function P3StatsRanking(props) {
  var limit = useState(30)
  var snap = usePlayerSnapshot()
  var rows = props.rows
  var sort = props.sort
  var showBar = sort !== 'lastPlayedAt' && rows.length && rows[0][sort] > 0
  if (!rows.length) return h(P3Empty, { icon: 'chart', title: t('stats.noArtists') })
  return h('div', null,
    h('ol', { className: 'mpv3-stats-list' }, rows.slice(0, limit[0]).map(function (row, index) {
      return h(P3StatsRow, {
        key: row.track ? row.path : row.name, row: row, rank: index + 1, sort: sort,
        max: showBar ? rows[0][sort] : 0, current: snap.queue[snap.index], playing: snap.playing,
        onPlay: function (entry) { p3PlayStats(rows, entry) },
      })
    })),
    rows.length > limit[0] ? h('div', { className: 'mpv3-stats-pages' },
      h(Button, { onClick: function () { limit[1](limit[0] + 30) } }, t('p3.loadMore')),
    ) : null,
    h('div', { className: 'mpv3-stats-note' }, t('stats.countRule')),
  )
}

function P3StatsHistory(props) {
  var data = props.activity
  var snap = usePlayerSnapshot()
  var rows = useMemo(function () {
    return p3StatsHistoryRows(props.entries, data.history)
  }, [props.entries, data.history])
  var offset = data.offset || 0
  var size = data.pageSize || 30
  var total = data.historyTotal || 0
  var list = useRef(null)
  var previous = useRef(offset)
  useEffect(function () {
    if (previous.current !== offset && list.current) list.current.scrollIntoView({ block: 'start' })
    previous.current = offset
  }, [offset])
  if (!total) return h(P3Empty, { icon: 'chart', title: t('stats.empty'), hint: t('stats.noHours') })
  return h('div', null,
    h('div', { className: 'mpv3-stats-note' }, t('stats.historyHint')),
    h('ol', { ref: list, className: 'mpv3-stats-list' }, rows.map(function (row, index) {
      return h(P3StatsRow, {
        key: offset + index, row: row, current: snap.queue[snap.index], playing: snap.playing,
        onPlay: function (entry) { p3PlayStats(rows, entry) },
      })
    })),
    total > size ? h('div', { className: 'mpv3-stats-pages' },
      h(Button, { disabled: props.busy || !offset, onClick: function () { void loadStats(props.range, offset - size) } }, t('stats.previous')),
      h('span', { 'aria-live': 'polite' }, String(1 + Math.floor(offset / size)) + ' / ' + Math.ceil(total / size)),
      h(Button, { disabled: props.busy || offset + size >= total, onClick: function () { void loadStats(props.range, offset + size) } }, t('stats.next')),
    ) : null,
  )
}

function P3StatsPage(props) {
  var library = props.library
  var range = library.statsRange || 'all'
  var activity = library.statsActivity || {}
  var mode = useState('songs')
  var sort = useState('seconds')
  var busy = library.statsPhase === 'loading' || library.statsPhase === 'idle'
  var entries = useMemo(function () { return p3LocalStats(library) }, [library.tracks, library.stats])
  var artists = useMemo(function () { return p3ArtistStats(entries) }, [entries])
  var ranked = useMemo(function () {
    var rows = mode[0] === 'artists' ? artists : entries
    return sort[0] === 'seconds' ? rows : p3StatsSorted(rows, sort[0])
  }, [entries, artists, sort[0], mode[0]])
  var history = mode[0] === 'history'
  var ranges = h(KitSegmented, {
    id: 'mp-stats-range', label: t('stats.range'), value: range,
    options: [
      { value: 'week', label: t('stats.rangeWeek') }, { value: 'month', label: t('stats.rangeMonth') },
      { value: 'year', label: t('stats.rangeYear') }, { value: 'all', label: t('stats.rangeAll') },
    ],
    onChange: function (next) { void loadStats(next) },
  })

  function content() {
    if (library.statsPhase === 'error') return h(P3Empty, {
      icon: 'chart', title: t('stats.loadFailed'),
      actions: h(Button, { onClick: function () { void loadStats(range) } }, t('stats.retry')),
    })
    if (busy && !entries.length) return h('div', { role: 'status', className: 'mpv3-stats-pages' },
      h(Spinner), t('stats.loading'),
    )
    var summary = h(P3StatsSummary, { entries: entries, artists: artists, hours: activity.hours })
    if (!entries.length) return h('div', null, summary, h(P3Empty, {
      icon: 'chart', title: range === 'all' ? t('p3.noStats') : t('stats.noRange'), hint: t('stats.noHours'),
    }))
    return h('div', null,
      summary,
      h('div', { className: 'mpv3-stats-line mpv3-stats-tools' },
        h(KitSegmentedTabs, {
          label: t('stats.modeRanking'), value: mode[0], onChange: mode[1],
          items: [
            { value: 'songs', label: t('stats.songs') }, { value: 'artists', label: t('stats.artists') },
            { value: 'history', label: t('stats.history') },
          ],
        }),
        history ? h('span', null,
          activity.historyTotal === 1 ? t('stats.oneSession') : t('stats.historyCount', { n: activity.historyTotal || 0 }),
        ) :
          h('div', { className: 'mpv3-stats-controls' },
            mode[0] === 'songs' ? h(Button, {
              variant: 'primary', icon: 'play', disabled: busy || !ranked.some(function (row) { return row.available }),
              onClick: function () { p3PlayStats(ranked) },
            }, t('page.playAll')) : null,
            h(KitSelect, {
              label: t('stats.sort'), value: sort[0], onChange: sort[1],
              options: [
                { value: 'seconds', label: t('stats.sortTime') }, { value: 'plays', label: t('stats.sortPlays') },
                { value: 'lastPlayedAt', label: t('stats.sortRecent') },
              ],
            }),
          ),
      ),
      history
        ? h(P3StatsHistory, { entries: entries, activity: activity, busy: busy, range: range })
        : h(P3StatsRanking, { key: range + mode[0] + sort[0], rows: ranked, sort: sort[0] }),
    )
  }
  return h(P3GridPage, {
    route: props.route, library: library, online: props.online, prefs: props.prefs,
    actions: h(React.Fragment, null, h(SongNotesButton, { all: true }), ranges), className: 'mpv3-listening',
  }, h('div', {
    role: 'tabpanel', id: 'mp-stats-range-' + range + '-panel',
    'aria-labelledby': 'mp-stats-range-' + range, 'aria-busy': busy,
  }, content()))
}

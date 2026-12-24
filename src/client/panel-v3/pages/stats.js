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
      h('strong', null, t('stats.hours')),
      h('span', null, selected === peak ? t('stats.peak') + '  ' : '', description(selected)),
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

function P3StatsSummary(props) {
  var rows = props.entries
  var seconds = rows.reduce(function (sum, row) { return sum + row.seconds }, 0)
  var plays = rows.reduce(function (sum, row) { return sum + row.plays }, 0)
  var first = props.artists[0]
  function metric(label, value, detail) {
    return h('div', { className: 'mpv3-stats-metric' },
      h('span', null, label),
      h('strong', { title: value }, value),
      h('span', null, detail),
    )
  }
  return h('section', { className: 'mpv3-stats-overview' },
    h('div', { className: 'mpv3-stats-metrics' },
      metric(t('p3.totalTime'), p3Duration(seconds), t('stats.sourceHint')),
      metric(t('p3.totalPlays'), String(plays), rows.length + ' ' + t('p3.unitSong')),
      metric(t('p3.topArtist'), first ? first.name : '—', first ? p3Duration(first.seconds) : '—'),
    ),
    rows.length ? h(P3StatsHours, { hours: props.hours }) : null,
  )
}

function P3StatsPlay(props) {
  var entry = props.entry
  if (!entry.available) return null
  return h(IconButton, {
    title: t('stats.playSong', { title: trackTitleOf(entry.track) }), icon: 'play',
    onClick: function () {
      // 直到用户点播放才创建在线取流地址，浏览统计不请求平台。
      var queue = (props.entries || [entry]).filter(function (item) { return item.available }).map(function (item) {
        return item.track.onlineProvider ? onlineTrackOf(item.track) : item.track
      })
      p3PlayTrack(queue, entry.track)
    },
  })
}

function P3StatsRanking(props) {
  var limit = useState(30)
  var rows = props.rows
  var sort = props.sort
  var showBar = sort !== 'lastPlayedAt' && rows.length && rows[0][sort] > 0
  if (!rows.length) return h(P3Empty, { icon: 'chart', title: t('stats.noArtists') })
  return h('div', null,
    h('ol', { className: 'mpv3-stats-list' }, rows.slice(0, limit[0]).map(function (row, index) {
      var artist = !row.track
      var title = artist ? row.name : trackTitleOf(row.track)
      var subtitle = artist ? row.songs + ' ' + t('p3.unitSong') : trackArtistOf(row.track)
      if (!artist && !row.available) subtitle += ' · ' + t('stats.unavailable')
      var duration = p3Duration(row.seconds)
      var plays = t('stats.plays', { n: row.plays })
      var recent = sort === 'lastPlayedAt'
      return h('li', { key: artist ? row.name : row.path, className: 'mpv3-stats-row' },
        h('span', { className: 'mpv3-stats-place' }, String(index + 1)),
        !artist ? h('span', { className: 'mpv3-stats-cover' },
          h(Cover, { src: row.track.hasCover && !row.track.onlineProvider ? trackCoverSrc(row.track) : '', iconSize: 16 }),
        ) : null,
        h('div', { className: 'mpv3-stats-name' },
          h('strong', { title: title }, title),
          h('span', { title: subtitle }, subtitle),
        ),
        showBar ? h('span', { className: 'mpv3-stats-meter', 'aria-hidden': 'true' },
          h('i', { style: { width: (100 * row[sort] / rows[0][sort]) + '%' } }),
        ) : null,
        h('div', { className: 'mpv3-stats-values' },
          h('strong', null, recent ? p3StatsDate(row.lastPlayedAt) : sort === 'plays' ? plays : duration),
          h('span', null, recent ? duration + ' · ' + plays : sort === 'plays' ? duration : plays),
        ),
        artist ? null : h('div', { className: 'mpv3-stats-play' }, h(P3StatsPlay, { entry: row, entries: rows })),
      )
    })),
    rows.length > limit[0] ? h('div', { className: 'mpv3-stats-pages' },
      h(Button, { onClick: function () { limit[1](limit[0] + 30) } }, t('p3.loadMore')),
    ) : null,
    h('div', { className: 'mpv3-stats-note' }, t('stats.countRule')),
  )
}

function P3StatsHistory(props) {
  var data = props.activity
  var byPath = useMemo(function () {
    return new Map(props.entries.map(function (entry) { return [entry.path, entry] }))
  }, [props.entries])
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
    h('ol', { ref: list, className: 'mpv3-stats-list' }, (data.history || []).map(function (log, index) {
      var entry = byPath.get(log.path)
      if (!entry) return null
      var track = entry.track
      var title = trackTitleOf(track)
      var date = p3StatsDate(log.startedAt)
      var source = entry.available ? p3SourceLabel(track.onlineProvider || 'local') : t('stats.unavailable')
      return h('li', { key: offset + index, className: 'mpv3-stats-row is-log' },
        h('time', { className: 'mpv3-stats-date', dateTime: new Date(log.startedAt).toISOString() },
          h('strong', null, date.slice(11)), h('span', null, date.slice(0, 10))),
        h('div', { className: 'mpv3-stats-name' },
          h('strong', { title: title }, title),
          h('span', null, trackArtistOf(track) + ' · ' + source),
        ),
        h('span', { className: 'mpv3-stats-values' }, p3Duration(log.seconds)),
        h('div', { className: 'mpv3-stats-play' }, h(P3StatsPlay, { entry: entry })),
      )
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
        history ? h('span', null, t('stats.historyCount', { n: activity.historyTotal || 0 })) : h(KitSelect, {
          label: t('stats.sort'), value: sort[0], onChange: sort[1],
          options: [
            { value: 'seconds', label: t('stats.sortTime') }, { value: 'plays', label: t('stats.sortPlays') },
            { value: 'lastPlayedAt', label: t('stats.sortRecent') },
          ],
        }),
      ),
      history
        ? h(P3StatsHistory, { entries: entries, activity: activity, busy: busy, range: range })
        : h(P3StatsRanking, { key: range + mode[0] + sort[0], rows: ranked, sort: sort[0] }),
    )
  }
  return h(P3GridPage, {
    route: props.route, library: library, online: props.online, prefs: props.prefs,
    actions: ranges, className: 'mpv3-listening',
  }, h('div', {
    role: 'tabpanel', id: 'mp-stats-range-' + range + '-panel',
    'aria-labelledby': 'mp-stats-range-' + range, 'aria-busy': busy,
  }, content()))
}

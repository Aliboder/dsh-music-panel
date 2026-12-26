/**
 * NetEase podcasts/radio: a plugin page, independent of the Folia mirror.
 *
 * Folia has no podcast capability. NetEase's public DJ-radio endpoints do, so this page
 * keeps its own channel/program model and never puts programmes into the normal song queue.
 * Programme audio is resolved through the normal /online/stream path from mainTrackId.
 */

function P3PodcastPage(props) {
  var [phase, setPhase] = useState('loading')
  var [error, setError] = useState('')
  var [channels, setChannels] = useState([])
  var [query, setQuery] = useState('')
  var [channel, setChannel] = useState(null)
  var [programState, setProgramState] = useState({ phase: 'idle', items: [], total: 0, hasMore: false, nextOffset: 0 })
  var snap = usePlayerSnapshot()
  var requestRef = useRef(0)
  var submitted = useRef('')
  var listPosition = useRef(0)
  var scrollRef = useRef(null)
  useLayoutEffect(function () {
    if (scrollRef.current) scrollRef.current.scrollTop = channel ? 0 : listPosition.current
  }, [channel])

  function requestChannels(value) {
    var text = String(value || '').trim()
    var token = ++requestRef.current
    submitted.current = text
    listPosition.current = 0
    setPhase('loading')
    setError('')
    var mode = text ? 'search&q=' + encodeURIComponent(text) + '&limit=24' : 'recommend&limit=30'
    getJson(API + 'online/podcasts?provider=netease&mode=' + mode)
      .then(function (body) {
        if (requestRef.current !== token) return
        setChannels(Array.isArray(body.channels) ? body.channels : [])
        setPhase('ready')
      })
      .catch(function (problem) {
        if (requestRef.current !== token) return
        setError(errorText(problem))
        setPhase('error')
      })
  }

  function searchChannels() {
    requestChannels(query)
  }

  function openChannel(next) {
    if (!channel && scrollRef.current) listPosition.current = scrollRef.current.scrollTop
    setChannel(next)
    readPrograms(next, null)
  }

  // 首页、翻页和返回共用请求序号，上一频道的慢响应不能覆盖新频道。
  function readPrograms(next, previous) {
    var token = ++requestRef.current
    var offset = previous ? previous.nextOffset : 0
    var held = previous ? previous.items : []
    setProgramState({ phase: previous ? 'loadingMore' : 'loading', items: held, hasMore: !!previous, nextOffset: offset })
    getJson(API + 'online/podcasts/programs?provider=netease&id=' + encodeURIComponent(next.id) + '&limit=30&offset=' + offset)
      .then(function (body) {
        if (requestRef.current !== token) return
        var batch = Array.isArray(body.programs) ? body.programs : []
        var seen = new Set(held.map(programKey))
        var added = batch.filter(function (item) {
          if (!item || seen.has(programKey(item))) return false
          seen.add(programKey(item))
          return true
        })
        var cursor = Number(body.nextOffset) || offset + batch.length
        setProgramState({
          phase: 'ready', items: held.concat(added), total: Number(body.total) || next.programCount || held.length + added.length,
          hasMore: body.hasMore === true && added.length > 0 && cursor > offset, nextOffset: cursor,
        })
      })
      .catch(function (problem) {
        if (requestRef.current !== token) return
        setProgramState(Object.assign({}, previous, { phase: previous ? 'ready' : 'error', items: held, error: errorText(problem) }))
      })
  }

  function programKey(item) {
    return item.id ? 'program:' + item.id : 'track:' + (item.mainTrackId || item.title)
  }

  function loadMorePrograms() {
    if (channel && programState.hasMore && programState.phase !== 'loadingMore') readPrograms(channel, programState)
  }

  useEffect(function () {
    requestChannels('')
    return function () { requestRef.current++ }
  }, [props.route.source])

  function podcastTrackOf(program) {
    var cover = typeof program.cover === 'string' ? program.cover : ''
    return {
      path: 'online:netease:podcast:' + String(program.id || program.mainTrackId || ''),
      title: String(program.title || ''),
      artist: String(program.channelName || '网易云播客'),
      album: String(program.channelName || ''),
      durationSec: Number(program.durationSec) || 0,
      coverUrl: cover,
      hasCover: cover !== '',
      onlineProvider: 'netease',
      onlineId: String(program.mainTrackId || ''),
      kind: 'podcast',
      podcastProgramId: String(program.id || ''),
      podcastChannelId: String(program.channelId || ''),
      podcastChannelName: String(program.channelName || ''),
      podcastPaid: program.paid === true,
      qualityHint: program.paid === true ? t('p3.podcastPaid') : t('p3.podcastFree'),
      sampleRate: 0,
      size: 0,
      mtime: 0,
    }
  }

  function playProgram(program) {
    if (!program || !program.mainTrackId) {
      if (typeof showToast === 'function') showToast(t('p3.podcastPlayFailed'))
      return
    }
    // 付费单集没买过时，网易云只给几秒试听或干脆不给地址：先说明原因，别让用户等完
    // 「加载约 10 秒」再收到一句看不懂的取流失败。
    if (program.paid === true) {
      if (typeof showToast === 'function') showToast(t('p3.podcastPaidHint'))
      return
    }
    if (typeof showToast === 'function') showToast(t('p3.podcastLoadWaitHint'))
    var playable = programState.items.filter(function (item) { return !!item.mainTrackId })
    var at = playable.indexOf(program)
    if (at >= 0) player.playPodcastList(playable.map(podcastTrackOf), at)
  }

  function leavePodcast() {
    requestRef.current++
    setChannel(null)
  }

  if (channel !== null) {
    var programPhase = programState.phase
    var firstPlayable = programState.items.find(function (item) { return item.mainTrackId && !item.paid })
    var body
    if (programPhase === 'loading') body = h(P3Skeleton, { count: 7 })
    else if (programPhase === 'error') body = p3FailureEmpty({ source: 'netease', error: programState.error, retry: function () { openChannel(channel) } })
    else if (programState.items.length === 0) body = h(P3Empty, { icon: 'disc', title: t('p3.podcastNoPrograms') })
    else {
      body = h('div', { className: 'mpv3-plain-list' },
        programState.items.map(function (program) {
          return h('button', {
            key: programKey(program),
            type: 'button',
            className: 'mpv3-entity-row',
            onClick: function () { playProgram(program) },
            title: t('p3.podcastPlay'),
          },
            h('span', { className: 'mpv3-entity-cover' },
              h(P3Artwork, { src: program.cover, size: 20 }),
            ),
            h('span', { className: 'mpv3-entity-main' },
              h('span', { className: 'mpv3-entity-title' }, program.title),
              h('span', { className: 'mpv3-entity-sub' }, [program.channelName, fmtClock(program.durationSec), program.paid === true ? t('p3.podcastPaid') : t('p3.podcastFree')].filter(Boolean).join(' · ')),
            ),
            h('span', { className: 'mpv3-podcast-play' }, icon('play', 16)),
          )
        }),
        programState.error ? h('div', { className: 'mp-set-desc', role: 'status', title: programState.error }, t('p3.loadFailed')) : null,
        programState.hasMore === true
          ? h('div', { className: 'mpv3-more' }, h(Button, { variant: 'ghost', disabled: programPhase === 'loadingMore', onClick: loadMorePrograms }, programPhase === 'loadingMore' ? t('p3.loadingMore') : programState.error ? t('p3.retry') : t('p3.loadMore')))
          : null,
      )
    }
    return h(P3GridPage, { scrollRef: scrollRef, route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      h('div', { className: 'mpv3-podcast-head' },
        h(Button, { variant: 'ghost', onClick: leavePodcast }, icon('back', 14), ' ' + t('p3.podcastBack')),
        h('div', { className: 'mpv3-grow' }),
        snap.podcastMode === true ? h(Button, { variant: 'outline', onClick: function () { player.exitPodcast() } }, t('p3.podcastExit')) : null,
      ),
      h(P3Hero, {
        title: channel.name,
        eyebrow: t('p3.podcasts'),
        coverSrc: channel.cover,
        meta: [channel.host, channel.category, t('p3.podcastProgramCount', { n: String(channel.programCount || 0) })].filter(Boolean).join(' · '),
        actions: h(Button, { variant: 'primary', disabled: !firstPlayable, onClick: function () { playProgram(firstPlayable) } }, icon('play', 14), ' ' + t('p3.podcastPlay')),
      }),
      channel.description ? h('p', { className: 'mpv3-podcast-desc' }, channel.description) : null,
      body,
    )
  }

  var content
  if (phase === 'loading') content = h(P3Skeleton, { grid: true, count: 8 })
  else if (phase === 'error') content = h(P3Empty, {
    icon: 'warning',
    title: t('p3.loadFailed'),
    hint: t('p3.failureHint'), hintTitle: error,
    actions: h(Button, { variant: 'ghost', onClick: function () { requestChannels(submitted.current) } }, t('p3.retry')),
  })
  else if (!channels.length) content = h(P3Empty, { icon: 'disc', title: t('p3.podcastEmpty'), hint: t('p3.podcastEmptyHint') })
  else content = h(P3Grid, {
    items: channels.map(function (item) {
      return { key: item.id, name: item.name, subtitle: [item.host, item.category, item.paid === true ? t('p3.podcastPaid') : ''].filter(Boolean).join(' · '), coverSrc: item.cover, channel: item }
    }),
    onOpen: function (item) { openChannel(item.channel) },
  })
  return h(P3GridPage, Object.assign({}, props, { scrollRef: scrollRef }),
    h('div', { className: 'mpv3-podcast-toolbar' },
      h(KitInput, {
        value: query,
        placeholder: t('p3.podcastSearchPlaceholder'),
        label: t('p3.podcastSearch'),
        onChange: setQuery,
        onKeyDown: function (event) {
          if (event.key === 'Enter' && !event.nativeEvent?.isComposing && !event.isComposing && event.keyCode !== 229) searchChannels()
        },
      }),
      h(Button, { variant: 'primary', onClick: searchChannels, disabled: phase === 'loading' && query.trim() === submitted.current }, t('p3.podcastSearch')),
      query !== '' || submitted.current ? h(Button, { variant: 'ghost', onClick: function () { setQuery(''); requestChannels('') } }, t('p3.podcastAll')) : null,
      snap.podcastMode === true ? h(Button, { variant: 'outline', onClick: function () { player.exitPodcast() } }, t('p3.podcastExit')) : null,
    ),
    content,
  )
}

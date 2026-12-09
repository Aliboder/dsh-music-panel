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
  var [reload, setReload] = useState(0)
  var requestRef = useRef(0)
  var searchRef = useRef(null)
  var snap = usePlayerSnapshot()

  function loadRecommend() {
    var token = requestRef.current + 1
    requestRef.current = token
    setPhase('loading')
    setError('')
    getJson(API + 'online/podcasts?provider=netease&mode=recommend&limit=30')
      .then(function (body) {
        if (requestRef.current !== token) return
        setChannels(Array.isArray(body.channels) ? body.channels : [])
        setPhase('ready')
      })
      .catch(function (problem) {
        if (requestRef.current !== token) return
        try { if (typeof console !== 'undefined') console.warn('[dsh-music-panel] podcast recommend failed', problem) } catch (ignored) {}
        setError(errorText(problem))
        setPhase('error')
      })
  }

  function searchChannels() {
    var text = String(query || '').trim()
    if (text === '') { loadRecommend(); return }
    var token = requestRef.current + 1
    requestRef.current = token
    setPhase('loading')
    setError('')
    getJson(API + 'online/podcasts?provider=netease&mode=search&q=' + encodeURIComponent(text) + '&limit=24')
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

  function openChannel(next) {
    setChannel(next)
    setProgramState({ phase: 'loading', items: [], total: 0, hasMore: false, nextOffset: 0 })
    getJson(API + 'online/podcasts/programs?provider=netease&id=' + encodeURIComponent(next.id) + '&limit=30&offset=0')
      .then(function (body) {
        var items = Array.isArray(body.programs) ? body.programs : []
        setProgramState({ phase: 'ready', items: items, total: Number(body.total) || items.length, hasMore: body.hasMore === true, nextOffset: Number(body.nextOffset) || items.length })
      })
      .catch(function (problem) {
        setProgramState({ phase: 'error', items: [], total: 0, hasMore: false, nextOffset: 0, error: errorText(problem) })
      })
  }

  function loadMorePrograms() {
    if (channel === null || programState.hasMore !== true) return
    var token = requestRef.current
    setProgramState(Object.assign({}, programState, { phase: 'loadingMore' }))
    getJson(API + 'online/podcasts/programs?provider=netease&id=' + encodeURIComponent(channel.id) + '&limit=30&offset=' + String(programState.nextOffset))
      .then(function (body) {
        if (requestRef.current !== token) return
        var more = Array.isArray(body.programs) ? body.programs : []
        setProgramState({
          phase: 'ready',
          items: programState.items.concat(more),
          total: Number(body.total) || programState.total,
          hasMore: body.hasMore === true,
          nextOffset: Number(body.nextOffset) || programState.nextOffset + more.length,
        })
      })
      .catch(function (problem) {
        if (requestRef.current !== token) return
        setProgramState(Object.assign({}, programState, { phase: 'ready', error: errorText(problem) }))
      })
  }

  useEffect(function () { loadRecommend() }, [props.route.source, reload])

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
    var tracks = programState.items.map(podcastTrackOf).filter(function (item) { return item.onlineId !== '' })
    var at = 0
    for (var index = 0; index < programState.items.length; index += 1) {
      if (String(programState.items[index].id) === String(program.id)) { at = index; break }
    }
    player.playPodcastList(tracks, at)
  }

  function leavePodcast() {
    setChannel(null)
    setQuery('')
    setPhase('loading')
    loadRecommend()
  }

  if (channel !== null) {
    var programPhase = programState.phase
    var body
    if (programPhase === 'loading') body = h(P3Skeleton, { count: 7 })
    else if (programPhase === 'error') body = p3FailureEmpty({ source: 'netease', error: programState.error, retry: function () { openChannel(channel) } })
    else if (programState.items.length === 0) body = h(P3Empty, { icon: 'disc', title: t('p3.podcastNoPrograms') })
    else {
      body = h('div', { className: 'mpv3-plain-list' },
        programState.items.map(function (program) {
          return h('button', {
            key: program.id,
            type: 'button',
            className: 'mpv3-entity-row',
            onClick: function () { playProgram(program) },
            title: t('p3.podcastPlay'),
          },
            h('span', { className: 'mpv3-entity-cover' },
              program.cover ? h('img', { src: program.cover, alt: '', loading: 'lazy' }) : h('span', null, icon('disc', 20)),
            ),
            h('span', { className: 'mpv3-entity-main' },
              h('span', { className: 'mpv3-entity-title' }, program.title),
              h('span', { className: 'mpv3-entity-sub' }, [program.channelName, fmtClock(program.durationSec), program.paid === true ? t('p3.podcastPaid') : t('p3.podcastFree')].filter(Boolean).join(' · ')),
            ),
            h('span', { className: 'mpv3-podcast-play' }, icon('play', 16)),
          )
        }),
        programState.hasMore === true
          ? h('div', { className: 'mpv3-more' }, h(Button, { variant: 'ghost', disabled: programPhase === 'loadingMore', onClick: loadMorePrograms }, programPhase === 'loadingMore' ? t('p3.loadingMore') : t('p3.loadMore')))
          : null,
      )
    }
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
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
        actions: h(Button, { variant: 'primary', disabled: programState.items.length === 0, onClick: function () { playProgram(programState.items[0]) } }, icon('play', 14), ' ' + t('p3.podcastPlay')),
      }),
      channel.description ? h('p', { className: 'mpv3-podcast-desc' }, channel.description) : null,
      body,
    )
  }

  var content
  if (phase === 'loading') content = h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }, h(P3Skeleton, { count: 8 }))
  else if (phase === 'error') content = h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
    h(P3Empty, {
      icon: 'warning',
      title: t('p3.loadFailed'),
      hint: error || t('p3.failureHint'),
      actions: h(Button, { variant: 'ghost', onClick: function () { setReload(reload + 1) } }, t('p3.retry')),
    }),
  )
  else content = h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
    h('div', { className: 'mpv3-podcast-toolbar' },
      h(KitInput, {
        value: query,
        placeholder: t('p3.podcastSearchPlaceholder'),
        label: t('p3.podcastSearch'),
        onChange: function (value) { setQuery(value) },
        onKeyDown: function (event) { if (event.key === 'Enter') searchChannels() },
      }),
      h(Button, { variant: 'primary', onClick: searchChannels }, t('p3.podcastSearch')),
      query !== '' ? h(Button, { variant: 'ghost', onClick: function () { setQuery(''); loadRecommend() } }, t('p3.podcastAll')) : null,
      snap.podcastMode === true ? h(Button, { variant: 'outline', onClick: function () { player.exitPodcast() } }, t('p3.podcastExit')) : null,
    ),
    channels.length === 0
      ? h(P3Empty, { icon: 'disc', title: t('p3.podcastEmpty'), hint: t('p3.podcastEmptyHint') })
      : h(P3Grid, {
          items: channels.map(function (item) {
            return { key: item.id, name: item.name, subtitle: [item.host, item.category, item.paid === true ? t('p3.podcastPaid') : ''].filter(Boolean).join(' · '), coverSrc: item.cover, channel: item }
          }),
          onOpen: function (item) { openChannel(item.channel) },
        }),
  )
  return content
}

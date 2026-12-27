/**
 * 歌词匹配对话框。
 */

function LyricMatchDialog(props) {
  var layer = props.layer
  var track = (layer.props && layer.props.track) || {}
  var onApply = (layer.props && (layer.props.onApply || layer.props.onApplied)) || null
  var closeSheet = typeof props.onClose === 'function' ? props.onClose : popLayer

  var sourcesPair = useState([])
  var sources = sourcesPair[0]
  var setSources = sourcesPair[1]
  var sourcePair = useState('netease')
  var source = sourcePair[0]
  var setSource = sourcePair[1]
  var queryPair = useState('')
  var query = queryPair[0]
  var setQuery = queryPair[1]
  var resultsPair = useState([])
  var results = resultsPair[0]
  var setResults = resultsPair[1]
  var selectedPair = useState(null)
  var selected = selectedPair[0]
  var setSelected = selectedPair[1]
  var previewPair = useState(null)
  var preview = previewPair[0]
  var setPreview = previewPair[1]
  var phasePair = useState('idle')
  var phase = phasePair[0]
  var setPhase = phasePair[1]
  var errorPair = useState('')
  var error = errorPair[0]
  var setError = errorPair[1]
  var savingPair = useState(false)
  var saving = savingPair[0]
  var setSaving = savingPair[1]
  var pureSavingPair = useState(false)
  var pureSaving = pureSavingPair[0]
  var setPureSaving = pureSavingPair[1]
  var markedPurePair = useState(track.markedPureMusic === true)
  var markedPureMusic = markedPurePair[0]
  var setMarkedPureMusic = markedPurePair[1]
  var embedPair = useState(true)
  var embedTags = embedPair[0]
  var setEmbedTags = embedPair[1]

  // Folia's three toggles under the cover; they only exist for a local file
  // whose match can also write tags. An online song only picks lyrics.
  var applyToRecord = layer.props && layer.props.applyToRecord === true
  var onlineTrack = layer.props && layer.props.online === true
  var embeddable = onlineTrack !== true && /\.(mp3|flac)$/i.test(String(track.path || ''))
  var coverPair = useState(onlineTrack !== true)
  var useCover = coverPair[0]
  var setUseCover = coverPair[1]
  var metadataPair = useState(false)
  var useMetadata = metadataPair[0]
  var setUseMetadata = metadataPair[1]
  var lyricsPair = useState(onlineTrack || !applyToRecord || !track.sourceInfo ||
    (track.sourceInfo.source !== 'local' && track.sourceInfo.source !== 'embedded'))
  var useLyrics = lyricsPair[0]
  var setUseLyrics = lyricsPair[1]

  var fileName = onlineTrack ? '' : track.path ? String(track.path).split(/[\\/]/).pop() : ''
  var target = {
    title: String(track.title || '').trim() || fileName.replace(/\.[^.]+$/, ''),
    artist: String(track.artist || '').trim(),
    album: String(track.album || '').trim(),
    durationMs: (Number(track.durationSec) || 0) * 1000,
  }
  var songQuery = lyricMatchSongQuery(target)
  var initialQueryRef = useRef(songQuery)

  var FALLBACK_SOURCES = [
    { id: 'netease', label: 'NetEase Cloud Music' },
    { id: 'amll', label: 'AMLLDB' },
    { id: 'qq', label: 'QQ Music' },
    { id: 'kugouLite', label: 'KuGou Music' },
    { id: 'qishui', label: 'Qishui Music' },
  ]

  var searchRequest = useRef(null)
  var previewRequest = useRef(null)
  var resultsRef = useRef(null)
  var frameRef = useRef(null)
  // 与歌词样式面板一样，只有播放器已进入浏览器全屏时才需要换挂载点。
  function fullscreenPlayer() {
    var full = document.fullscreenElement
    return full && full.classList.contains('mp-np') ? full : null
  }
  var fullPair = useState(fullscreenPlayer)
  var fullPlayer = fullPair[0]
  useLayoutEffect(function () {
    if (props.embedded) return
    var previous = document.activeElement
    function syncFullscreen() { fullPair[1](fullscreenPlayer()) }
    document.addEventListener('fullscreenchange', syncFullscreen)
    return function () {
      document.removeEventListener('fullscreenchange', syncFullscreen)
      // 用户已转到 DSH 侧栏时，保留那里的焦点。
      if (previous?.isConnected && (frameRef.current?.contains(document.activeElement) || document.activeElement === document.body)) {
        previous.focus({ preventScroll: true })
      }
    }
  }, [props.embedded])
  useLayoutEffect(function () {
    var input = frameRef.current?.querySelector('.mp-lym-search input')
    if (input) input.focus({ preventScroll: true })
  }, [fullPlayer, props.embedded])
  var tabsRef = useRef(null)
  var compactPair = useState(false)
  var compact = compactPair[0]
  useLayoutEffect(function () {
    var tabs = tabsRef.current
    if (!tabs || typeof ResizeObserver !== 'function') return
    function measure() { compactPair[1](tabs.scrollWidth > tabs.clientWidth + 1) }
    var observer = new ResizeObserver(measure)
    observer.observe(tabs)
    if (tabs.firstElementChild) observer.observe(tabs.firstElementChild)
    measure()
    return function () { observer.disconnect() }
  }, [sources, fullPlayer])
  var backdrop = useRef(false)
  var sourceId = useRef(null)
  if (sourceId.current === null) sourceId.current = 'mp-lym-' + (++MP_SEGMENT_SEQ)
  var navidrome = track.onlineProvider === 'navidrome'
  var busy = saving || pureSaving
  var localOptions = applyToRecord && !onlineTrack
  var selectedHasMetadata = !!selected && selected.source !== 'amll'
  var selectedHasCover = !!selected && !!selected.coverUrl

  function cancelRequest(ref) {
    if (ref.current) ref.current.abort()
    ref.current = null
  }

  // 以 Host 实际提供的来源为准，列表不可用时才用内置项。
  useEffect(function () {
    var available = new AbortController()
    setQuery(initialQueryRef.current)
    getJson(API + 'lyric-match/sources', available)
      .catch(function () { return {} })
      .then(function (body) {
        if (available.signal.aborted) return
        var list = Array.isArray(body.sources) && body.sources.length ? body.sources : FALLBACK_SOURCES
        var first = String(list[0].id)
        setSources(list)
        setSource(first)
        runSearch(initialQueryRef.current, first)
      })
    return function () {
      available.abort()
      cancelRequest(searchRequest)
      cancelRequest(previewRequest)
    }
  }, [])

  function loadPreview(candidate) {
    cancelRequest(previewRequest)
    var request = previewRequest.current = new AbortController()
    setPreview(null)
    getJson(API + 'lyric-match/preview?source=' + encodeURIComponent(candidate.source)
      + '&id=' + encodeURIComponent(candidate.id)
      + (candidate.platform ? '&platform=' + encodeURIComponent(candidate.platform) : ''), request)
      .then(function (body) {
        if (!request.signal.aborted) return mpMatchPreviewData(body, candidate)
      })
      .then(function (data) {
        if (!request.signal.aborted) setPreview(data)
      })
      .catch(function (previewError) {
        if (!request.signal.aborted) setPreview({ error: errorText(previewError), lrc: '', lines: [] })
      })
  }

  function choose(candidate) {
    setUseLyrics(true)
    setSelected(candidate)
    loadPreview(candidate)
  }

  function runSearch(nextQuery, nextSource) {
    var text = String(nextQuery === undefined ? query : nextQuery).trim()
    var activeSource = nextSource || source
    cancelRequest(searchRequest)
    cancelRequest(previewRequest)
    setError('')
    setSelected(null)
    setPreview(null)
    setResults([])
    if (resultsRef.current) resultsRef.current.scrollTop = 0
    if (!text) {
      setPhase('idle')
      return
    }
    var request = searchRequest.current = new AbortController()
    setPhase('loading')
    getJson(
      API +
        'lyric-match/search?source=' +
        encodeURIComponent(activeSource) +
        '&q=' +
        encodeURIComponent(text) +
        '&title=' +
        encodeURIComponent(target.title) +
        '&artist=' +
        encodeURIComponent(target.artist) +
        '&album=' +
        encodeURIComponent(target.album) +
        '&duration=' +
        encodeURIComponent(String(Math.round(target.durationMs / 1000))),
      request,
    )
      .then(function (body) {
        if (request.signal.aborted) return
        var list = Array.isArray(body.candidates) ? body.candidates : []
        setResults(list)
        if (body.error) setError(String(body.error))
        var picked = lyricMatchPickResult(list, track, onlineTrack)
        if (picked) choose(picked)
        setPhase(body.error && !list.length ? 'error' : 'ready')
      })
      .catch(function (searchError) {
        if (request.signal.aborted) return
        setError(errorText(searchError))
        setPhase('error')
      })
  }

  function chooseSource(nextSource) {
    if (busy || !sources.length || nextSource === source) return
    setSource(nextSource)
    var text = onlineTrack ? initialQueryRef.current : query
    if (onlineTrack) setQuery(text)
    runSearch(text, nextSource)
  }

  function dismiss() {
    if (!busy) closeSheet()
  }

  function onFrameKey(event) {
    if (event.defaultPrevented || event.isComposing || event.nativeEvent?.isComposing || event.keyCode === 229) return
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      if (!event.repeat) dismiss()
    } else if (event.key === 'Tab') {
      var controls = Array.from(event.currentTarget.querySelectorAll('button,input,a[href],[tabindex]')).filter(function (el) {
        return el.tabIndex >= 0 && !el.disabled && !el.closest('[aria-hidden="true"]') && el.getClientRects().length
      })
      if (!controls.length || event.target === controls[event.shiftKey ? 0 : controls.length - 1]) {
        event.preventDefault()
        if (controls.length) controls[event.shiftKey ? controls.length - 1 : 0].focus()
      }
    }
  }

  function canSave() {
    if (busy) return false
    if (selected === null) return false
    if (useLyrics && preview && preview.pureMusic && onlineTrack && applyToRecord) return true
    if (useLyrics) return !!preview && !!preview.lrc.trim() && !!preview.lines.length
    return localOptions && ((useMetadata && selectedHasMetadata) || (useCover && selectedHasCover))
  }

  function finishSaved(answer, message) {
    setSaving(false)
    closeSheet()
    var onSaved = layer.props && layer.props.onSaved
    if (typeof onSaved === 'function') onSaved()
    if (typeof showToast === 'function') {
      showToast(answer && answer.warning ? String(answer.warning) : (message || t('page.lyricsSaved')))
    }
  }

  function save() {
    if (!canSave()) return
    setSaving(true)
    setError('')
    var lyricText = preview ? preview.lrc : ''
    if (applyToRecord) {
      postJson(API + 'lyrics/match-apply', {
        path: track.path,
        provider: selected ? String(selected.source || '') : '',
        id: selected ? String(selected.id || '') : '',
        title: selected ? String(selected.title || '') : '',
        artist: selected ? (Array.isArray(selected.artists) ? selected.artists.join(' / ') : '') : '',
        album: selected ? String(selected.album || '') : '',
        coverUrl: selected ? String(selected.coverUrl || '') : '',
        lrc: lyricText,
        embeddedLrc: lyricText,
        embedTags: useLyrics === true && embedTags === true && embeddable === true,
        wordLevel: preview ? preview.wordLevel === true : false,
        pureMusic: onlineTrack && preview && preview.pureMusic === true,
        score: selected ? Number(selected.score) || 0 : 0,
        applyLyrics: useLyrics === true,
        applyMetadata: useMetadata === true && selectedHasMetadata,
        applyCover: useCover === true && selectedHasCover,
        noAutoMatch: false,
        online: onlineTrack === true,
      })
        .then(finishSaved)
        .catch(function (saveError) {
          setSaving(false)
          setError(errorText(saveError))
        })
      return
    }
    if (preview === null || String(preview.lrc || '').trim() === '') {
      setSaving(false)
      return
    }
    if (typeof onApply === 'function') {
      setSaving(false)
      closeSheet()
      onApply(lyricText)
      return
    }
    if (!track.path) {
      setSaving(false)
      setError(t('sheet.noLocalFile'))
      return
    }
    postJson(API + 'lyrics/save', { path: track.path, lrc: lyricText })
      .then(function () {
        setSaving(false)
        closeSheet()
      })
      .catch(function (saveError) {
        setSaving(false)
        setError(errorText(saveError))
      })
  }

  function saveNoMatch() {
    if (busy || (onlineTrack && !navidrome)) return
    setSaving(true)
    setError('')
    postJson(API + 'lyrics/match-apply', {
      path: track.path,
      noAutoMatch: true,
      applyLyrics: false,
      online: onlineTrack,
    })
      .then(function (answer) { finishSaved(answer, t('sheet.matchNoMatchSaved')) })
      .catch(function (saveError) {
        setSaving(false)
        setError(errorText(saveError))
      })
  }

  function togglePureMusic() {
    if (pureSaving || onlineTrack || !track.path) return
    var next = !markedPureMusic
    setPureSaving(true)
    setError('')
    postJson(API + 'lyrics/pure-music', { path: track.path, marked: next })
      .then(function (body) {
        setPureSaving(false)
        setMarkedPureMusic(body && body.pureMusic === true)
        var onSaved = layer.props && layer.props.onSaved
        if (typeof onSaved === 'function') onSaved()
        if (typeof showToast === 'function') {
          showToast(t(next ? 'sheet.matchPureMusic' : 'sheet.matchUnmarkPureMusic'))
        }
      })
      .catch(function (saveError) {
        setPureSaving(false)
        setError(errorText(saveError))
      })
  }

  var showMetadata = selected && (!localOptions || (useMetadata && selectedHasMetadata))
  var showCover = selectedHasCover && (!localOptions || useCover)
  var rightCover = showCover ? selected.coverUrl : (localOptions || navidrome || !selected ? track.coverUrl : '')
  var rightTitle = showMetadata ? String(selected.title || '') : target.title
  var rightArtists = showMetadata ? (Array.isArray(selected.artists) ? selected.artists.join(' / ') : '') : target.artist
  var rightAlbum = showMetadata ? String(selected.album || '') : target.album
  var activeKey = selected && lyricMatchResultKey(selected)

  var header = h('div', { className: 'mp-lym-head' },
    h('div', { className: 'mp-lym-head-main' },
      h('h2', { className: 'mp-lym-title', id: sourceId.current + '-title' },
        t('sheet.matchLyricsTitle') + (navidrome ? ' (Navidrome)' : '')),
      !navidrome && target.title ? h('p', { className: 'mp-lym-song', title: target.title }, target.title) : null,
      fileName ? h('div', { className: 'mp-lym-file', title: fileName },
        icon('note', 12), h('span', null, t('sheet.file')), h('span', { className: 'mp-lym-file-name' }, fileName)) : null,
    ),
    h(IconButton, { icon: 'x', title: t('page.close'), tooltip: false, disabled: busy, onClick: dismiss }),
  )

  var footer = h(
    'div',
    { className: 'mp-lym-foot' },
    applyToRecord && (localOptions || navidrome)
      ? h(
          'div',
          { className: 'mp-lym-foot-left' },
          h(
            Button,
            { variant: 'ghost', icon: 'x', className: 'mp-lym-danger', disabled: busy, onClick: saveNoMatch },
            t('sheet.matchNoMatch'),
          ),
          localOptions ? h(
            Button,
            {
              variant: 'ghost',
              icon: 'note',
              disabled: saving || pureSaving,
              onClick: togglePureMusic,
            },
            t(markedPureMusic ? 'sheet.matchUnmarkPureMusic' : 'sheet.matchPureMusic'),
          ) : null,
        )
      : null,
    localOptions ? h('div', { className: 'mp-lym-embed', title: !embeddable ? t('sheet.matchEmbedTagsUnsupported') : undefined },
      option('sheet.matchEmbedTags', embedTags && embeddable && useLyrics,
        !embeddable || !useLyrics || !preview || !preview.lrc.trim(), setEmbedTags)) : null,
    h('div', { className: 'mp-lym-foot-right' },
      h(Button, { variant: 'ghost', disabled: busy, onClick: dismiss }, t('page.cancel')),
      h(
        Button,
        { variant: 'primary', disabled: !canSave(), onClick: save },
        saving ? t('sheet.saving') : t('page.save'),
      ),
    ),
  )

  var sourceItems = (sources.length > 0 ? sources : FALLBACK_SOURCES).map(function (entry) {
    return { value: String(entry.id), label: lyricMatchSourceLabel(entry),
      id: sourceId.current + '-' + entry.id, panelId: sourceId.current + '-results' }
  })
  var canSearch = !busy && !!sources.length && !!query.trim() && phase !== 'loading'
  function renderCandidate(candidate) {
    var key = lyricMatchResultKey(candidate)
    var isSelected = activeKey === key
    var artists = Array.isArray(candidate.artists) ? candidate.artists.join(' / ') : ''
    var meta = [artists, candidate.album].filter(Boolean).join(' · ')
    var score = String(candidate.score || 0) + '%'
    var durationMatched = !onlineTrack && candidate.durationMatched === true
    return h('div', { key: key, className: cx('mp-lym-result', isSelected && 'is-selected') },
      h(Cover, { className: 'mp-lym-result-cover', src: candidate.coverUrl || '', icon: 'note', iconSize: 16 }),
      h('div', { className: 'mp-lym-result-main' },
        h('div', { className: 'mp-lym-result-title-row' },
          h('span', { className: 'mp-lym-result-title' }, candidate.title),
          h(KitTag, { tone: 'info' }, score),
          durationMatched ? h(KitTag, { tone: 'success' }, t('sheet.durationMatched')) : null,
        ),
        h('div', { className: 'mp-lym-result-meta' }, meta),
      ),
      isSelected ? h('span', { className: 'mp-lym-result-check' }, icon('check', 16)) : null,
      h(Button, {
        variant: 'ghost', className: 'mp-lym-pick', disabled: busy, 'aria-pressed': isSelected,
        'aria-label': [candidate.title, meta, score, durationMatched && t('sheet.durationMatched')].filter(Boolean).join(' · '),
        title: [candidate.title, meta].filter(Boolean).join(' · '),
        onClick: function () { if (!isSelected) choose(candidate) },
      }),
    )
  }

  var leftPanel = h('div', { className: 'mp-lym-left' },
    h('div', { className: 'mp-lym-tools' },
      h('div', { className: 'mp-lym-tabs', ref: tabsRef, 'aria-hidden': compact }, h(KitSegmentedTabs, {
        items: sourceItems, value: source, size: 'sm', label: t('sheet.lyricSourceSection'), onChange: chooseSource,
      })),
      compact ? h('div', { className: 'mp-lym-source' },
        h('span', null, t('sheet.lyricSourceSection')),
        h(KitSelect, { value: source, options: sourceItems, label: t('sheet.lyricSourceSection'),
          onChange: chooseSource, disabled: busy || !sources.length })) : null,
      h('div', { className: 'mp-lym-search' },
        h(KitInput, {
          value: query, className: 'mp-lym-search-input', icon: 'search', disabled: busy,
          placeholder: t('sheet.searchForSong'), label: t('sheet.searchForSong'),
          onChange: function (next) { setQuery(next) },
          onKeyDown: function (event) {
            if (event.key !== 'Enter' || event.isComposing || event.nativeEvent?.isComposing || event.keyCode === 229) return
            event.preventDefault()
            if (canSearch) runSearch()
          },
        }),
        h(Button, { variant: 'outline', size: 'md', disabled: !canSearch, onClick: function () { runSearch() } },
          t('sheet.search')),
      ),
      error ? h('div', { className: 'mp-lym-error', role: 'alert' }, error) : null,
    ),
    h('div', { className: 'mp-lym-results', ref: resultsRef, id: sourceId.current + '-results',
      role: compact ? 'group' : 'tabpanel', 'aria-labelledby': compact ? undefined : sourceId.current + '-' + source,
      'aria-label': compact ? lyricMatchSourceLabel({ id: source }) : undefined },
      !sources.length || phase === 'loading'
        ? h('div', { className: 'mp-lym-state', role: 'status' }, h(Spinner, null), t('sheet.searching'))
        : phase === 'error'
          ? h('div', { className: 'mp-lym-state' }, h(Button, { disabled: !canSearch, onClick: function () { runSearch() } }, t('page.retry')))
          : results.length ? results.map(renderCandidate)
            : h(Empty, { icon: 'note', title: phase === 'idle' ? t('sheet.searchForSong') : t('sheet.noResults') }),
    ),
  )

  function option(key, value, disabled, change) {
    return h('div', { className: 'mp-lym-switch-row' }, h('span', null, t(key)),
      h(Switch, { label: t(key), value: value, disabled: disabled || busy, onChange: change }))
  }

  function previewContent() {
    if (!selected) return h('div', { className: 'mp-lym-message' }, icon('note', 20), t('sheet.previewEmpty'))
    if (!preview) return h('div', { className: 'mp-lym-message', role: 'status' }, h(Spinner, null), t('sheet.previewLoading'))
    if (preview.pureMusic) return h('div', { className: 'mp-lym-message' }, icon('note', 20), t('sheet.srcPureMusic'))
    if (!preview.lines.length) return h('div', { className: 'mp-lym-message', role: 'status' },
      h('span', { title: preview.error || '' }, preview.error ? t('sheet.previewFailed') : t('page.noLyrics')),
      h(Button, { variant: 'outline', disabled: busy, onClick: function () { loadPreview(selected) } }, t('page.retry')))
    return h(LyricMatchPreview, { key: activeKey, path: track.path, offsetMs: track.offsetMs || 0, data: preview })
  }

  var sourceInfo = track.sourceInfo || {}
  var sourceLabel = useLyrics ? lyricMatchSourceLabel({ id: source }) : markedPureMusic ? t('sheet.srcPureMusic')
    : sourceInfo.local ? t('sheet.srcLocal') : sourceInfo.embedded ? t('sheet.srcEmbedded') : t('sheet.srcNone')

  var rightPanel = h('div', { className: 'mp-lym-right' },
    h('div', { className: 'mp-lym-right-scroll', key: activeKey || 'track' },
      h(Cover, { className: 'mp-lym-cover', src: rightCover || '', icon: 'note', iconSize: 28 }),
      localOptions ? h('div', { className: 'mp-lym-switches' },
        option('sheet.matchApplyCover', useCover && selectedHasCover, !selectedHasCover, setUseCover),
        option('sheet.matchApplyMetadata', useMetadata && selectedHasMetadata, !selectedHasMetadata, setUseMetadata),
        option('sheet.matchApplyLyrics', useLyrics, false, setUseLyrics),
      ) : null,
      h('div', { className: 'mp-lym-info' },
        h('h3', { className: 'mp-lym-info-title', title: rightTitle }, rightTitle),
        rightArtists ? h('div', { className: 'mp-lym-info-artist', title: rightArtists }, rightArtists) : null,
        rightAlbum ? h('div', { className: 'mp-lym-info-album', title: rightAlbum }, rightAlbum) : null,
        localOptions ? h('div', { className: 'mp-lym-status' }, t('sheet.lyricSourceSection'),
          h(KitTag, { tone: useLyrics ? 'info' : 'outline' }, sourceLabel)) : null,
        navidrome && selected ? h('div', { className: 'mp-lym-status' },
          t('sheet.lyricSourceSection'), h(KitTag, { tone: 'info' }, lyricMatchSourceLabel({ id: source }))) : null,
      ),
    ),
    h('div', { className: cx('mp-lym-preview', !selected && 'is-empty') }, previewContent()),
  )

  var windowEl = h('div', { className: 'mp-lym-window', role: 'dialog', 'aria-labelledby': sourceId.current + '-title' },
    header, h('div', { className: 'mp-lym-body' }, leftPanel, rightPanel), footer)

  if (props.embedded === true) return h('div', { className: 'mp-lym-layer is-embedded' }, windowEl)
  var frame = h('div', {
    className: 'mp-lym-layer', ref: frameRef, onKeyDown: onFrameKey,
    onPointerDown: function (event) { event.stopPropagation() },
    onMouseDown: function (event) {
      backdrop.current = event.target === event.currentTarget
      if (backdrop.current) event.preventDefault()
    },
    onClick: function (event) {
      event.stopPropagation()
      if (onlineTrack && !navidrome && backdrop.current && event.target === event.currentTarget) dismiss()
      backdrop.current = false
    },
  }, windowEl)
  return fullPlayer ? require('react-dom').createPortal(frame, fullPlayer) : frame
}

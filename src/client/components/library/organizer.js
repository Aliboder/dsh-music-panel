/** 只在本地歌曲页主动打开，关闭即丢弃预览、停止查询。 */
function P3LibraryOrganizer(props) {
  var tools = useMemo(createLibraryTools, [])
  var [initial] = useState(function () {
    // 固定本次预览范围，关闭前不会因其他页面的选区变化悄悄扩大。
    var chosen = new Set(selectionStore.get().paths || [])
    var subset = props.items.filter(function (track) { return chosen.has(track.path) })
    return { version: props.library.labelVersion || '', items: subset.length ? subset : props.items }
  })
  var [mode, setMode] = useState('auto')
  var [name, setName] = useState('')
  var [query, setQuery] = useState('')
  var [page, setPage] = useState(0)
  var [skip, setSkip] = useState(new Set())
  var [confirmed, setConfirmed] = useState(new Set())
  var [saving, setSaving] = useState(false)
  var [error, setError] = useState('')
  var [sources, setSources] = useState([])
  var [source, setSource] = useState('')
  var [match, setMatch] = useState(null)
  var job = useRef(null)
  var downloads = useRef(null)
  var [coverProgress, setCoverProgress] = useState('')
  var [plan, setPlan] = useState({ artist: true, album: true, cover: true, replace: false, allowDifferentAlbum: false, title: false })
  var progress = match && match.progress
  var running = !!(progress && (progress.active || match.paused))
  var stale = (props.library.labelVersion || '') !== initial.version
  var busy = saving || running
  var stack = { display: 'grid', gap: '12px', minWidth: 0 }
  var bar = { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }
  var muted = { color: 'var(--dsw-alias-label-secondary)', overflowWrap: 'anywhere' }
  var scope = useMemo(function () {
    var key = query.trim().toLocaleLowerCase()
    if (!key) return initial.items
    return initial.items.filter(function (track) {
      return [track.title, track.artist, track.album, track.path].some(function (text) {
        return String(text || '').toLocaleLowerCase().includes(key)
      })
    })
  }, [initial, query])
  var suggestions = match && match.suggestions
  var rows = useMemo(function () {
    if (mode === 'online' && !suggestions) return []
    return p3OrganizePreview(scope, mode, name, suggestions, tools)
  }, [scope, mode, name, suggestions, tools])
  function included(row) {
    return row.reviewArtist ? confirmed.has(row.track.path) : !skip.has(row.track.path)
  }
  var count = rows.filter(included).length
  var size = 24
  var pages = Math.ceil(rows.length / size)
  function reset() {
    if (job.current) job.current.dispose()
    job.current = null
    setMatch(null)
    setError('')
    setPage(0)
    setSkip(new Set())
    setConfirmed(new Set())
  }
  useEffect(function () { return function () { if (job.current) job.current.dispose(); if (downloads.current) downloads.current.abort() } }, [])
  useEffect(function () {
    if (mode !== 'online') return
    var controller = new AbortController()
    getJson(API + 'lyric-match/sources', { signal: controller.signal }).then(function (body) {
      if (controller.signal.aborted) return
      var list = (body.sources || []).filter(function (item) { return item.id !== 'amll' })
        .map(function (item) { return { value: item.id, label: sourceLabelOf(item.id) } })
      setSources(list)
      setSource(list.length ? 'auto' : '')
      if (!list.length) setError(t('library.noSource'))
    }).catch(function (reason) { if (!controller.signal.aborted) setError(errorText(reason)) })
    return function () { controller.abort() }
  }, [mode])
  async function apply(undo) {
    if (busy || stale) return
    var changes = undo ? [] : rows.filter(included).map(function (row) { return Object.assign({}, row.change) })
    setSaving(true)
    setError('')
    try {
      var controller = downloads.current = new AbortController()
      var imageCount = changes.filter(function (change) { return change.coverUrl }).length
      if (imageCount) setCoverProgress(t('library.coverProgress', { done: 0, total: imageCount }))
      var failed = await p3ApplyArtwork(tools, changes, controller.signal, function (done, total) {
        if (!controller.signal.aborted) setCoverProgress(t('library.coverProgress', { done: done, total: total }))
      })
      if (controller.signal.aborted) return
      changes.forEach(function (change) { delete change.coverUrl })
      var result = await postJson(API + 'library/organize', { version: initial.version, changes: changes, undo: undo })
      await loadLibrary(false, 'current')
      showToast(t('library.applied', { n: result.count }) + (failed ? ' · ' + t('library.coverFailed', { count: failed }) : ''))
      props.close()
    } catch (reason) {
      setError(errorText(reason))
    } finally { downloads.current = null; setCoverProgress(''); setSaving(false) }
  }
  var labels = { title: t('page.title'), artist: t('page.artist'), album: t('page.album') }
  return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
    h(P3PageHead, { title: t('library.organize'), count: t('library.scope', { n: scope.length }),
      actions: h(Button, { variant: 'ghost', disabled: saving, onClick: props.close }, t('page.back')) }),
    h('div', { style: stack },
      h('span', { style: muted }, t('library.explain')),
      h(KitInput, { value: query, icon: 'search', disabled: busy, label: t('library.filter'), placeholder: t('library.filter'),
        onChange: function (value) { reset(); setQuery(value) } }),
      h('div', { style: bar },
        h(KitSelect, { label: t('library.rule'), value: mode, disabled: busy, options: [
          { value: 'auto', label: t('library.normalize') }, { value: 'artist', label: t('library.setArtist') },
          { value: 'album', label: t('library.setAlbum') }, { value: 'online', label: t('library.onlineFill') },
          { value: 'alias', label: t('library.alias') }, { value: 'splitAlbum', label: t('library.splitAlbum') },
          { value: 'restore', label: t('library.restoreTags') },
        ], onChange: function (value) { reset(); setMode(value); setName('') } }),
        ['artist', 'album', 'alias', 'splitAlbum'].includes(mode) ? h(KitInput, { value: name, disabled: saving,
          label: t('library.named'), placeholder: t('library.named'), onChange: function (value) { reset(); setName(value) } }) : null,
        mode === 'online' && sources.length ? h(KitSelect, { value: source, options: [{ value: 'auto', label: t('library.autoSource') }].concat(sources), disabled: busy, label: t('library.source'),
          onChange: function (value) { reset(); setSource(value) } }) : null,
        mode === 'online' ? h(Button, { variant: 'outline', disabled: saving || !source || stale || !(plan.artist || plan.album || plan.title || plan.cover), onClick: function () {
          if (running) { job.current.cancel(); return }
          reset()
          job.current = p3StartMetadataFill(tools, scope, source === 'auto' ? sources.map(function (row) { return row.value }) : source, setMatch, plan)
        } }, running ? t('page.cancel') : t('library.lookup')) : null,
      ),
      mode === 'online' ? h('div', { style: bar },
        ['artist', 'album', 'cover', 'replace', 'allowDifferentAlbum', 'title'].map(function (field) {
          if (field === 'allowDifferentAlbum' && (!plan.cover || !plan.replace)) return null
          var names = { artist: 'library.fillArtist', album: 'library.fillAlbum', cover: 'library.fillCover', replace: 'library.replaceCover', allowDifferentAlbum: 'library.allowDifferentAlbum', title: 'library.fillTitle' }
          return h('div', { key: field, style: bar }, h('span', null, t(names[field])),
            h(Switch, { label: t(names[field]), value: plan[field], disabled: busy || (field === 'replace' && !plan.cover),
            onChange: function (on) { reset()
              var next = Object.assign({}, plan, { [field]: on })
              if (!next.cover) next.replace = false
              if (!next.replace) next.allowDifferentAlbum = false
              setPlan(next) } }))
        }),
        running ? h(Button, { variant: 'outline', onClick: function () { if (match.paused) job.current.resume(); else job.current.pause() } },
          t(match.paused ? 'library.continueMatch' : 'library.pauseMatch')) : null,
        !running && match?.failed ? h(Button, { variant: 'outline', disabled: saving || stale, onClick: function () {
          setSkip(new Set()); job.current.resume()
        } }, t('library.retryFailed')) : null,
      ) : null,
      coverProgress ? h('div', { role: 'status', style: bar }, coverProgress,
        h(Button, { variant: 'ghost', onClick: function () { downloads.current?.abort() } }, t('page.cancel'))) : null,
      mode === 'auto' ? h('span', { style: muted }, t('library.inferHint')) : null,
      mode === 'online' ? h('span', { style: muted }, t('library.matchHint')) : null,
      progress ? h('div', { role: 'status' }, t('library.progress', { done: progress.completed, total: progress.total, failed: match.failed }),
        progress.pausedUntil ? ' · ' + t('library.paused') : progress.lastEnd === 'unreachable' ? ' · ' + t('library.unreachable') : '') : null,
      stale || error ? h('div', { role: 'alert' }, stale ? t('library.stale') : error) : null,
      h('div', { style: bar },
        h(Button, { variant: 'primary', disabled: !count || busy || stale, onClick: function () { void apply(false) } }, t('library.apply', { n: count })),
        props.library.undoCount ? h(Button, { variant: 'outline', disabled: busy || stale, onClick: function () { void apply(true) } },
          t('library.undo', { n: props.library.undoCount })) : null,
        rows.length ? h(Button, { variant: 'ghost', disabled: busy, onClick: function () {
          setConfirmed(new Set())
          setSkip(skip.size ? new Set() : new Set(rows.map(function (row) { return row.track.path })))
        } }, skip.size ? t('library.toggleAll') : t('library.toggleNone')) : null,
      ),
      running || (mode === 'online' && !match) ? null : h('div', { style: bar },
        h('strong', null, rows.length ? t('library.preview', { n: rows.length }) : t('library.empty')),
        pages > 1 ? h(Button, { variant: 'ghost', disabled: !page, onClick: function () { setPage(page - 1) } }, t('library.prev')) : null,
        pages > 1 ? h('span', null, (page + 1) + ' / ' + pages) : null,
        pages > 1 ? h(Button, { variant: 'ghost', disabled: page + 1 >= pages, onClick: function () { setPage(page + 1) } }, t('library.next')) : null,
      ),
      rows.slice(page * size, (page + 1) * size).map(function (row) {
        var path = row.track.path
        return h('div', { key: path, style: { display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 } },
          h(Switch, { label: row.track.title + ' · ' + path, value: included(row), disabled: saving, onChange: function (include) {
            var next = new Set(row.reviewArtist ? confirmed : skip)
            if (row.reviewArtist ? !include : include) next.delete(path)
            else next.add(path)
            if (row.reviewArtist) setConfirmed(next)
            else setSkip(next)
          } }),
          h('div', { style: { minWidth: 0, overflowWrap: 'anywhere' } },
            h('strong', null, row.track.title), h('div', { style: muted }, path),
            row.reviewArtist ? h('div', null, t('library.reviewArtist', { original: row.track.artist, artist: row.reviewArtist })) : null,
            row.differences.map(function (diff) {
              if (diff.key === 'cover') return h('div', { key: diff.key, style: bar },
                t(row.change.replaceCover ? 'library.replaceCover' : 'library.fillCover'),
                h('img', { width: 48, height: 48, src: API + 'online/cover?url=' + encodeURIComponent(diff.after), alt: '', loading: 'lazy' }))
              return h('div', { key: diff.key }, (diff.key === 'aliases' ? t('library.alias') : labels[diff.key]) + ' · ' + (diff.before || t('library.missing')) + ' → ' + (diff.after || t('library.missing')))
            }),
            row.change.albumGroup ? h('div', null, t('library.setAlbum') + ' · ' + name) :
              row.change.reset && !row.differences.length ? t('library.restoreTags') : null,
          ),
        )
      }),
    ),
  ))
}

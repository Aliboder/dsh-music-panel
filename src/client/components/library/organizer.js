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
  var [saving, setSaving] = useState(false)
  var [error, setError] = useState('')
  var [sources, setSources] = useState([])
  var [source, setSource] = useState('')
  var [match, setMatch] = useState(null)
  var job = useRef(null)
  var progress = match && match.progress
  var running = !!(progress && progress.active)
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
  var count = rows.length - skip.size
  var size = 24
  var pages = Math.ceil(rows.length / size)
  function reset() {
    if (job.current) job.current.dispose()
    job.current = null
    setMatch(null)
    setError('')
    setPage(0)
    setSkip(new Set())
  }
  useEffect(function () { return function () { if (job.current) job.current.dispose() } }, [])
  useEffect(function () {
    if (mode !== 'online') return
    var controller = new AbortController()
    getJson(API + 'lyric-match/sources', { signal: controller.signal }).then(function (body) {
      if (controller.signal.aborted) return
      var list = (body.sources || []).filter(function (item) { return item.id !== 'amll' })
        .map(function (item) { return { value: item.id, label: sourceLabelOf(item.id) } })
      setSources(list)
      setSource(list.length ? list[0].value : '')
      if (!list.length) setError(t('library.noSource'))
    }).catch(function (reason) { if (!controller.signal.aborted) setError(errorText(reason)) })
    return function () { controller.abort() }
  }, [mode])
  async function apply(undo) {
    if (busy || stale) return
    var changes = undo ? [] : rows.filter(function (row) { return !skip.has(row.track.path) }).map(function (row) { return row.change })
    setSaving(true)
    setError('')
    try {
      var result = await postJson(API + 'library/organize', { version: initial.version, changes: changes, undo: undo })
      await loadLibrary(false, 'current')
      showToast(t('library.applied', { n: result.count }))
      props.close()
    } catch (reason) {
      setError(errorText(reason))
      setSaving(false)
    }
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
        mode === 'online' && sources.length ? h(KitSelect, { value: source, options: sources, disabled: busy, label: t('library.source'),
          onChange: function (value) { reset(); setSource(value) } }) : null,
        mode === 'online' ? h(Button, { variant: 'outline', disabled: saving || !source || stale, onClick: function () {
          if (running) { job.current.cancel(); return }
          reset()
          job.current = p3StartMetadataFill(tools, scope, source, setMatch)
        } }, running ? t('page.cancel') : t('library.lookup')) : null,
      ),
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
          h(Switch, { label: row.track.title + ' · ' + path, value: !skip.has(path), disabled: saving, onChange: function (include) {
            var next = new Set(skip)
            if (include) next.delete(path)
            else next.add(path)
            setSkip(next)
          } }),
          h('div', { style: { minWidth: 0, overflowWrap: 'anywhere' } },
            h('strong', null, row.track.title), h('div', { style: muted }, path),
            row.differences.map(function (diff) {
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

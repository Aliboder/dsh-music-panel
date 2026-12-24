function QueueManagerButton(props) {
  var [open, setOpen] = useState(false)
  return h(React.Fragment, null,
    h(IconButton, { icon: 'search', title: t('batch.open'), size: 15, disabled: !props.snap.queue.length,
      onClick: function () { setOpen(true) } }),
    open ? h(QueueManager, { snap: props.snap, onClose: function () { setOpen(false) } }) : null)
}

function QueueManager(props) {
  var queue = props.snap.queue
  var current = props.snap.index
  var [query, setQuery] = useState('')
  var [page, setPage] = useState(0)
  var [selection, setSelection] = useState(null)
  var tools = mpLibraryTools()
  var index = useMemo(function () {
    return tools.buildQueueSearchIndex(queue.map(function (track, i) {
      return { id: i, name: trackTitleOf(track), artist: trackArtistOf(track), album: track.album || '',
        providerId: track.onlineProvider || 'local' }
    }))
  }, [queue])
  var rows = useMemo(function () {
    if (!query.trim()) return index.map(function (e) { return e.queueIndex })
    return tools.evaluateQueueSearch(index, index[current]?.song || null, query)
      .matches.map(function (m) { return m.entry.queueIndex })
  }, [index, query, current])
  var selected = selection && selection.queue === queue ? selection.ids : new Set()
  var ids = Array.from(selected).filter(function (id) { return id !== current })
  var eligible = rows.filter(function (id) { return id !== current })
  var all = eligible.length > 0 && eligible.every(function (id) { return selected.has(id) })
  var pages = Math.max(1, Math.ceil(rows.length / 24))
  var at = Math.min(page, pages - 1)
  function change(list, checked) {
    var next = new Set(ids)
    list.forEach(function (id) { if (checked) next.add(id); else next.delete(id) })
    setSelection({ queue: queue, ids: next })
  }
  function commit(action) {
    if (!player.batchQueue(queue, ids, action)) { showToast(t('batch.changed')); return }
    props.onClose()
  }
  var bar = { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }
  return h(KitModal, { title: t('batch.open'), onClose: props.onClose,
    footer: h('div', { style: bar },
      h('span', { role: 'status' }, t('batch.selected', { n: ids.length })),
      ['next', 'end', 'remove'].map(function (action) {
        return h(Button, { key: action, variant: action === 'next' ? 'primary' : 'ghost',
          disabled: !ids.length, onClick: function () { commit(action) } },
          action === 'next' ? t('batch.next') : action === 'end' ? t('batch.end') : t('batch.remove'))
      })) },
    h('div', { style: { display: 'grid', gap: '10px', minWidth: 0 } },
      h(KitInput, { value: query, icon: 'search', placeholder: t('batch.find'),
        onChange: function (value) { setQuery(value); setPage(0) } }),
      h('div', { style: bar },
        h(KitCheckbox, { checked: all, disabled: !eligible.length, label: t('batch.all') + ' (' + eligible.length + ')',
          onChange: function (value) { change(eligible, value) } }),
        h('span', { style: { color: 'var(--dsw-alias-label-secondary)' } }, t('batch.protect'))),
      h(Button, { variant: 'ghost', disabled: !queue.length, onClick: function () {
        mpExportPortable(t('page.queue'), ids.length ? queue.filter(function (_, i) { return selected.has(i) && i !== current }) : queue)
      } }, (ids.length ? t('transfer.export') : t('transfer.queue'))),
      !rows.length ? h('span', { role: 'status' }, t('batch.empty')) : null,
      h('div', { style: { maxHeight: '43vh', overflow: 'auto', display: 'grid', gap: '6px' }, key: query + '/' + at },
        rows.slice(at * 24, at * 24 + 24).map(function (i) {
          var song = index[i].song
          return h('div', { key: i, style: { display: 'flex', gap: '8px', alignItems: 'center', minWidth: 0 } },
            h(KitCheckbox, { checked: i !== current && selected.has(i), disabled: i === current, label: String(i + 1),
              title: song.name, onChange: function (value) { change([i], value) } }),
            h('div', { style: { minWidth: 0, flex: 1, overflowWrap: 'anywhere' } },
              h('strong', null, song.name),
              h('div', { style: { color: 'var(--dsw-alias-label-secondary)' } }, [song.artist, song.album].filter(Boolean).join(' · '))),
            h(IconButton, { icon: 'play', title: t('page.play') + ' ' + song.name, size: 16,
              onClick: function () { player.select(queue, i); props.onClose() } }))
        })),
      pages > 1 ? h('div', { style: bar },
        h(Button, { disabled: at === 0, onClick: function () { setPage(at - 1) } }, t('library.prev')),
        h('span', null, (at + 1) + ' / ' + pages),
        h(Button, { disabled: at + 1 === pages, onClick: function () { setPage(at + 1) } }, t('library.next'))) : null))
}

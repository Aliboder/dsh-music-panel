function QueueManagerButton(props) {
  var [open, setOpen] = useState(false)
  return h(React.Fragment, null,
    h(IconButton, { icon: 'search', title: t('batch.open'), size: 17, disabled: !props.snap.queue.length,
      haspopup: 'dialog', onClick: props.onOpen || function () { setOpen(true) } }),
    open ? h(QueueManager, { snap: props.snap, onClose: function () { setOpen(false) } }) : null)
}

// 复用本地歌单的跨平台引用，不保存播放地址、账号信息或平台侧车。
function queuePlaylistDraft(queue, providers) {
  var paths = new Set()
  var online = []
  queue.forEach(function (track) {
    var entry = mpPortableEntry(track)
    if (!entry || track.isStage || track.sourceRef?.kind === 'stage' || paths.has(track.path)) return
    if (track.onlineProvider) {
      var ref = entry.song.sourceRef
      if (track.path !== 'online:' + track.onlineProvider + ':' + ref.mediaId) return
      var nas = track.onlineProvider === 'navidrome' || track.onlineProvider === 'fnmusic'
      var scope = nas && (track.libraryScope ?? providers?.[track.onlineProvider]?.libraryScope)
      if (nas && providers && !scope) return
      var blocked = track.unavailable && !['account','source-off','source-missing','navidrome-unconfigured','matching-only'].includes(track.unavailableReason)
      online.push({ ...(blocked ? { unavailable: true, unavailableReason: track.unavailableReason } : {}), ...(scope ? { libraryScope: scope } : {}), provider: track.onlineProvider, id: ref.mediaId, title: track.title || '',
        artist: track.artist || '', album: track.album || '', durationSec: Number(track.durationSec) || 0 })
    }
    paths.add(track.path)
  })
  return { trackPaths: Array.from(paths), onlineEntries: online, skipped: queue.length - paths.size }
}

function SaveQueueDialog(props) {
  var [name, setName] = useState('')
  var [busy, setBusy] = useState(false)
  var draft = useMemo(function () { return queuePlaylistDraft(props.queue, onlineStore.get().providers) }, [props.queue])
  var count = draft.trackPaths.length
  var disabled = busy || !name.trim() || !count || count > 5000
  async function save() {
    if (disabled) return
    setBusy(true)
    try {
      await postJson(API + 'playlists', Object.assign({ name: name.trim() }, draft))
      await loadPlaylists()
      props.onClose()
      showToast(t('settings.saved'))
    } catch (error) { showToast(errorText(error)) }
    finally { setBusy(false) }
  }
  return h(KitModal, { title: t('batch.saveQueue'), small: true, onClose: function () { if (!busy) props.onClose() },
    footer: h(Button, { variant: 'primary', disabled: disabled, onClick: save }, t('page.save')) },
    h(KitInput, { value: name, label: t('v2.playlistName'), placeholder: t('v2.playlistName'), disabled: busy,
      inputProps: { maxLength: 80, autoFocus: true }, onChange: setName, onKeyDown: function (event) {
        if (event.key !== 'Enter' || event.isComposing || event.nativeEvent?.isComposing || event.keyCode === 229) return
        event.preventDefault()
        void save()
      } }),
    h('p', null, count > 5000 ? t('transfer.limit') : t('transfer.summary', {
      local: count - draft.onlineEntries.length, online: draft.onlineEntries.length, skip: draft.skipped,
    })))
}

function QueueManager(props) {
  var queue = props.snap.queue
  var current = props.snap.index
  var [saving, setSaving] = useState(null)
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
  if (saving) return h(SaveQueueDialog, { queue: saving, onClose: function () { setSaving(null) } })
  return h(KitModal, { title: t('batch.open'), className: 'mp-queue-manager', onClose: props.onClose,
    footer: h('div', { style: bar },
      h('span', { role: 'status' }, t('batch.selected', { n: ids.length })),
      ['next', 'end', 'remove'].map(function (action) {
        return h(Button, { key: action, variant: action === 'next' ? 'primary' : 'ghost',
          disabled: !ids.length, onClick: function () { commit(action) } },
          action === 'next' ? t('batch.next') : action === 'end' ? t('batch.end') : t('batch.remove'))
      })) },
    h('div', { style: { display: 'grid', gap: '10px', minWidth: 0 } },
      h(KitInput, { value: query, icon: 'search', placeholder: t('batch.find'),
        inputProps: hostComponent('Modal') ? { 'data-modal-autofocus': true } : { autoFocus: true },
        onChange: function (value) { setQuery(value); setPage(0) } }),
      h('div', { style: bar },
        h(KitCheckbox, { checked: all, disabled: !eligible.length, label: t('batch.all') + ' (' + eligible.length + ')',
          onChange: function (value) { change(eligible, value) } }),
        h('span', { style: { color: 'var(--dsw-alias-label-secondary)' } }, t('batch.protect'))),
      h(Button, { variant: 'outline', disabled: !tools.canSaveQueueAsPlaylist(queue[current], queue),
        onClick: function () { setSaving(queue.slice()) } }, t('batch.saveQueue')),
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

/**
 * trash: restore tracks that were moved out of the library.
 */

function TrashDialog(props) {
  var statePair = useState({ phase: 'loading', entries: [] })
  var state = statePair[0]
  var setState = statePair[1]
  var busyPair = useState('')
  var busy = busyPair[0]
  var setBusy = busyPair[1]

  useEffect(function () {
    var cancelled = false
    getJson(API + 'trash')
      .then(function (body) {
        if (cancelled) return
        setState({ phase: 'ready', entries: Array.isArray(body.entries) ? body.entries : [] })
      })
      .catch(function (error) {
        if (cancelled) return
        setState({ phase: 'error', entries: [], error: errorText(error) })
      })
    return function () {
      cancelled = true
    }
  }, [])

  async function restore(entry) {
    if (busy !== '') return
    setBusy(entry ? entry.id : 'all')
    try {
      var ids = entry ? [entry.id] : state.entries.map(function (item) { return item.id })
      var result = await postJson(API + 'trash/restore', { ids: ids })
      var done = new Set(result.restored.map(function (item) { return item.id }))
      var errors = new Map(result.failed.map(function (item) { return [item.id, item.error] }))
      setState({
        phase: 'ready',
        entries: state.entries.filter(function (item) { return !done.has(item.id) })
          .map(function (item) { return Object.assign({}, item, { error: errors.get(item.id) || item.error }) }),
      })
      if (errors.size) showToast(t('v2.restorePartial', { n: done.size, failed: errors.size }))
      else showToast(entry ? t('v2.restored', { name: entry.name }) : t('v2.restoredCount', { n: done.size }))
      if (done.size) await loadLibrary(true)
    } catch (error) {
      showToast(errorText(error))
    } finally {
      setBusy('')
    }
  }

  function restoreAll() {
    pushLayer('confirm', {
      title: t('v2.restoreAll'),
      text: t('v2.restoreConfirm', { n: state.entries.length }),
      confirmLabel: t('v2.restoreAll'),
      onConfirm: function () { void restore(null) },
    })
  }

  var count = state.phase === 'ready' ? state.entries.length : 0
  var body = h('div', { className: 'mp-set-desc' }, t('v2.trashHint'))
  if (state.phase === 'loading') {
    body = h('div', { className: 'mp-empty', style: { padding: '24px' } }, h(Spinner))
  } else if (state.phase === 'error') {
    body = h('div', { className: 'mp-empty', style: { padding: '24px' } }, state.error || '')
  } else if (state.entries.length === 0) {
    body = h('div', { className: 'mp-empty', style: { padding: '24px' } }, t('v2.trashEmpty'))
  } else {
    body = h(
      'div',
      { className: 'mp-trash-list' },
      state.entries.map(function (entry) {
        return h(
          'div',
          { key: entry.id, className: 'mp-trash-row' },
          h('span', { className: 'mp-trash-icon' }, icon('trash', 14)),
          h(
            'div',
            { className: 'mp-trash-main' },
            h('div', { className: 'mp-ellipsis' }, entry.name),
            entry.error ? h('div', { role: 'alert', className: 'mp-set-desc' }, entry.error) : null,
            h(
              'div',
              { className: 'mp-trash-path' },
              (entry.originalPath || t('v2.trashNoPath')) +
                ' · ' +
                fmtBytes(entry.size) +
                ' · ' +
                new Date(entry.mtime).toLocaleString(),
            ),
          ),
          h(
            Button,
            {
              variant: 'primary',
              disabled: busy !== '',
              onClick: function () {
                restore(entry)
              },
            },
            busy === entry.id ? t('v2.restoring') : t('v2.restore'),
          ),
        )
      }),
    )
  }

  return h(
    KitModal,
    {
      title: t('v2.trash') + (state.phase === 'ready' ? ' · ' + count : ''),
      onClose: function () { if (!busy) popLayer() },
      footer: [
        h(Button, { key: 'close', variant: 'ghost', disabled: !!busy, onClick: function () { popLayer() } }, t('v2.close')),
        count > 1 ? h(Button, { key: 'all', variant: 'primary', disabled: !!busy, onClick: restoreAll },
          busy === 'all' ? t('v2.restoring') : t('v2.restoreAll')) : null,
      ],
    },
    h('div', { className: 'mp-set-desc' }, t('v2.trashHint')),
    body,
  )
}

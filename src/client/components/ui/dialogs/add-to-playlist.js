// Folia components/shared/PlaylistSelectionDialog.tsx 的歌曲摘要、筛选和就地新建。
// DSH 用自身的 Modal、Input、Button 和封面代理，避免引入上游主题和登录运行时。
function PlaylistPickerBody(props) {
  var [query, setQuery] = useState('')
  var [name, setName] = useState(null)
  var container = useRef(null)
  var list = useRef(null)
  var returnToNew = useRef(false)
  var creating = name !== null
  var busy = !!props.busy
  var choices = props.items || []
  var songs = props.songs.filter(Boolean)
  var first = songs[0] || {}
  var title = songs.length > 1 ? t('batch.selected', { n: songs.length }) : first.title || first.name || ''
  var caption = songs.length > 1 ? songs.slice(0, 3).map(function (row) { return row.title || row.name }).filter(Boolean).join(LANG === 'zh' ? '、' : ', ') : first.artist
  var source = props.provider ? sourceLabelOf(props.provider) : t('page.tabLocal')
  var needle = query.trim().toLocaleLowerCase()
  var shown = needle ? choices.filter(function (item) { return item.name.toLocaleLowerCase().includes(needle) }) : choices
  var searchable = choices.length > 6 || query !== ''
  var ready = props.phase === 'ready'
  var covers = Array.from(new Set(songs.slice(0, 3).map(function (song) { return trackCoverSrc(song, 96) }).filter(Boolean)))
  if (!covers.length) covers = ['']
  useLayoutEffect(function () {
    if (list.current) list.current.scrollTop = 0
  }, [query, ready])
  useLayoutEffect(function () {
    if (!ready) return
    var selector = creating ? '.mp-pick-create input' : returnToNew.current ? '.mp-pick-new' : '.mp-pick-filter input'
    returnToNew.current = creating
    container.current?.querySelector(selector)?.focus({ preventScroll: true })
  }, [creating, ready])
  function create() {
    if (busy || !name?.trim()) return
    props.onCreate(name.trim())
  }
  function keys(event) {
    if (busy || event.isComposing || event.nativeEvent?.isComposing || event.keyCode === 229) return
    var key = event.key
    if (key === 'Escape' && (creating || query)) {
      event.preventDefault()
      event.stopPropagation()
      if (creating) {
        setName(null)
      } else {
        setQuery('')
        container.current.querySelector('.mp-pick-filter input')?.focus()
      }
      return
    }
    if (event.target.closest('.mp-pick-create')) {
      if (key === 'Enter' && event.target.tagName === 'INPUT') {
        event.preventDefault()
        create()
      }
      return
    }
    var field = container.current.querySelector('.mp-pick-filter input')
    var row = event.target.closest('.mp-pick-row')
    if (!row && event.target !== field) return
    var fromInput = event.target === field
    if (!['ArrowDown','ArrowUp'].includes(key) && !(fromInput ? key === 'Enter' : key === 'Home' || key === 'End')) return
    event.preventDefault()
    var buttons = Array.from(list.current.querySelectorAll('.mp-pick-row:not(:disabled)'))
    var index = buttons.indexOf(row)
    if (key === 'ArrowUp') index = fromInput ? buttons.length - 1 : index - 1
    else if (key === 'Home') index = 0
    else if (key === 'End') index = buttons.length - 1
    else index++
    if (index < 0 && field) field.focus()
    else buttons[Math.max(0, Math.min(index, buttons.length - 1))]?.focus()
  }
  return h('div', { className: 'mp-picker', ref: container, onKeyDown: keys },
    h('div', { className: 'mp-pick-summary' },
      h('div', { className: 'mp-pick-stack' }, covers.map(function (url, i) {
        return h('span', { key: i, className: 'mp-pick-art' }, h(P3Artwork, { src: url, glyph: 'music', size: 18 }))
      })),
      h('div', { className: 'mp-pick-caption' }, h('strong', { title: title }, title),
        h('span', { title: caption }, [source, caption].filter(Boolean).join(' · ')))),
    props.phase === 'loading' ? h('div', { className: 'mp-pick-notice', role: 'status' }, h(Spinner), t('sheet.loadingPlaylists')) : null,
    props.error ? h('div', { role: 'alert', className: 'mp-pick-problem' }, h('span', null, props.error),
      props.retry ? h(Button, { variant: 'outline', icon: 'refresh', onClick: props.retry }, t('p3.retry')) : null) : null,
    busy && props.progress ? h('div', { role: 'status', className: 'mp-pick-progress' }, props.progress) : null,
    ready && searchable ? h('div', { className: 'mp-pick-filter' },
      h(KitInput, { icon: 'search', value: query, placeholder: t('p3.filterPlaylists'), disabled: busy, onChange: setQuery }),
      query ? h(IconButton, { icon: 'x', title: t('p3.clearSearch'), disabled: busy, onClick: function () {
        setQuery('')
        container.current.querySelector('.mp-pick-filter input')?.focus()
      } }) : null) : null,
    ready ? h('div', { className: 'mp-pick-list', ref: list, 'aria-busy': busy },
      !shown.length ? h('div', { className: 'mp-pick-notice', role: 'status' },
        needle ? t('p3.noPlaylistMatch') : props.provider ? t('sheet.noPlaylists') : t('v2.noPlaylists')) : null,
      shown.map(function (item) {
        var saving = props.busy === String(item.id)
        return h(Button, { key: item.id, variant: 'ghost', className: 'mp-pick-row', title: item.name,
          disabled: busy || item.included || !songs.length, onClick: function () { props.onPick(item.row) } },
          h('span', { className: 'mp-pick-entry' },
            h('span', { className: 'mp-pick-art' }, h(P3Artwork, { src: item.src, glyph: item.row.isLike ? 'heart' : 'music', size: 16 })),
            h('span', { className: 'mp-pick-caption' }, h('strong', null, item.name), h('span', null, p3CountText(item.count))),
            saving ? h('span', { role: 'status', 'aria-label': t('sheet.saving') }, h(Spinner))
              : item.included ? h('span', { className: 'mp-pick-included' }, icon('check', 14), t('p3.alreadyInList'))
                : icon('plus', 16)))
      })) : null,
    ready && props.onCreate ? creating ? h('div', { className: 'mp-pick-create' },
      h(KitInput, { value: name, inputProps: props.provider ? undefined : { maxLength: 80 }, disabled: busy, placeholder: t('v2.playlistName'), onChange: setName }),
      h(Button, { variant: 'primary', disabled: busy || !name.trim(), onClick: create }, props.busy === 'creating' ? t('sheet.saving') : t('batch.createAdd')),
      h(IconButton, { icon: 'x', title: t('page.cancel'), disabled: busy, onClick: function () { setName(null) } }))
      : h(Button, { variant: 'outline', icon: 'plus', className: 'mp-pick-new', disabled: busy, onClick: function () { setName(query.trim()) } }, t('v2.newPlaylist'))
      : null)
}

function AddToPlaylistDialog(props) {
  var library = useStore(libraryStore)
  var layer = props.layer
  var info = layer.props || {}
  var [busy, setBusy] = useState('')
  var writing = useRef(false)
  var tracks = useMemo(function () {
    if (info.tracks) return info.tracks
    if (info.track) return [info.track]
    return (info.paths || []).map(trackByPath).filter(Boolean)
  }, [layer])
  var items = useMemo(function () {
    return (library.playlists || []).map(function (row) {
      var paths = row.trackPaths || []
      var known = tracks.length > 1 ? new Set(paths) : null
      return { id: row.id, name: row.name || '', row: row, count: paths.length, src: p3PlaylistThumb(row),
        included: tracks.length > 0 && tracks.every(function (song) { return known ? known.has(song.path) : paths.includes(song.path) }) }
    })
  }, [tracks, library.playlists, library.tracks, library.collectionCovers])
  async function save(id, name) {
    if (writing.current || !tracks.length) return
    writing.current = true
    setBusy(id ? String(id) : 'creating')
    try {
      if (await savePlaylistTracks(id, name, tracks) && topLayer() === layer) popLayer()
    } finally {
      writing.current = false
      setBusy('')
    }
  }
  return h(KitModal, {
    title: t('library.addLocal'), className: 'mp-playlist-picker', small: true, onClose: popLayer,
  }, h(PlaylistPickerBody, {
    songs: tracks, items: items, phase: 'ready', busy: busy,
    onPick: function (row) { void save(row.id, '') },
    onCreate: function (name) { void save('', name) },
  }))
}

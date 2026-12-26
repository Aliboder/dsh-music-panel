/**
 * panel-v3 playlist dialog: one small kit modal for create / rename / delete.
 */

var p3PlaylistDialogStore = createStore({ open: false, mode: 'create', playlist: null })

function openP3Playlist(mode, playlist) {
  p3PlaylistDialogStore.set({ open: true, mode: mode || 'create', playlist: playlist || null })
}

function closeP3Playlist() {
  p3PlaylistDialogStore.set({ open: false, mode: 'create', playlist: null })
}

// 名称与位置同为草稿，沿用 Folia 排列校验。取消和关闭不写入任何排序。
function P3PlaylistDialog(props) {
  var playlist = props.playlist
  var [name, setName] = useState(playlist?.name || '')
  var [busy, setBusy] = useState(false)
  var [confirmDelete, setConfirmDelete] = useState(false)
  var library = useStore(libraryStore)
  var [ids] = useState(function () {
    return (library.playlists || []).map(function (row) { return row.id })
  })
  var initial = playlist ? ids.indexOf(playlist.id) : -1
  var [position, setPosition] = useState(initial)
  var coverLayer = useStore(overlayStore).layers.at(-1)
  var field = useRef(null)
  var value = name.trim()
  var moved = position !== initial
  var changed = moved || value !== playlist?.name
  var disabled = busy || !value || !changed
  var choosingCover = playlist && coverLayer?.kind === 'collectionCover' && coverLayer.props.target?.playlistId === playlist.id
  useLayoutEffect(function () {
    if (!choosingCover && !confirmDelete) field.current?.querySelector('input')?.focus({ preventScroll: true })
  }, [choosingCover, confirmDelete])
  if (choosingCover) return null
  function close() {
    if (busy) return
    if (confirmDelete) setConfirmDelete(false)
    else props.onClose()
  }
  async function save() {
    if (disabled || confirmDelete) return
    setBusy(true)
    try {
      if (!playlist) {
        var created = await createPlaylist(value)
        if (created && props.current()) {
          props.onClose()
          props.onCreated(created)
        }
        return
      }
      var patch = { name: value, expectedUpdatedAt: playlist.updatedAt }
      if (moved) {
        var order = ids.slice()
        order.splice(initial, 1)
        order.splice(position, 0, playlist.id)
        patch.expectedPlaylistIds = ids
        patch.orderedPlaylistIds = order
      }
      if (await patchPlaylist(playlist.id, patch) && props.current()) {
        props.onClose()
        showToast(t(moved ? 'p3.playlistSaved' : 'p3.playlistRenamed'))
      }
    } finally { setBusy(false) }
  }
  async function remove() {
    if (!playlist || busy || !confirmDelete) return
    setBusy(true)
    try {
      if (!await removePlaylist(playlist.id) || !props.current()) return
      var snapshot = p3CollectionNavStore.get().snapshot
      var top = snapshot && snapshot.stack.at(-1)
      props.onClose()
      if (top?.type === 'playlist' && top.id === playlist.id && top.source === 'local') p3GoBack()
      showToast(t('p3.playlistDeleted'))
    } finally { setBusy(false) }
  }
  function step(delta) {
    var title = t(delta < 0 ? 'library.moveUp' : 'library.moveDown')
    return h(Button, { variant: 'outline', icon: delta < 0 ? 'chevronUp' : 'chevronDown', title: title, 'aria-label': title,
      disabled: busy || !ids[position + delta], onClick: function () { setPosition(position + delta) } })
  }
  var footer = [
    h(Button, { key: 'cancel', variant: 'ghost', onClick: close, disabled: busy }, t('page.cancel')),
    confirmDelete ? h(Button, { key: 'remove', variant: 'primary', onClick: remove, disabled: busy }, t('page.delete'))
      : h(Button, { key: 'save', variant: 'primary', disabled: disabled, onClick: save },
        t(busy ? 'sheet.saving' : playlist ? 'page.save' : 'page.create')),
  ]
  return h(KitModal, {
    title: t(!playlist ? 'v2.newPlaylist' : confirmDelete ? 'p3.playlistDeleteTitle' : 'p3.playlistManage'),
    className: 'mp-playlist-manage', small: true, warning: confirmDelete, onClose: close, footer: footer,
  }, confirmDelete
    ? h('p', { className: 'mp-kit-text' }, t('p3.playlistDeleteConfirm', { name: playlist.name }))
    : h('div', { className: 'mp-playlist-fields', ref: field },
      playlist ? h('div', { className: 'mp-playlist-summary' },
        h('span', { className: 'mp-pick-art' }, h(P3Artwork, { src: p3PlaylistThumb(playlist), glyph: 'playlist' })),
        h('div', { className: 'mp-pick-caption' }, h('strong', { title: playlist.name }, playlist.name), h('span', null, p3CountText(playlist.trackPaths?.length || 0))),
        h(Button, { variant: 'ghost', disabled: busy, onClick: function () {
          p3EditCollectionCover('playlist', playlist.id, playlistTracks(playlist), playlist.name)
        } }, t('page.replaceCover'))) : null,
      h('div', { className: 'mp-playlist-name' },
        playlist ? h('span', null, t('v2.playlistName')) : null,
        h(KitInput, { value: name, label: t('v2.playlistName'), placeholder: t('v2.playlistName'), disabled: busy,
          inputProps: { maxLength: 80, autoComplete: 'off' }, onChange: setName, onKeyDown: function (event) {
            if (event.key !== 'Enter' || event.isComposing || event.nativeEvent?.isComposing || event.keyCode === 229) return
            event.preventDefault()
            void save()
          } })),
      playlist && ids.length > 1 && initial !== -1 ? h('div', { className: 'mp-playlist-position' },
        h('div', { className: 'mp-pick-caption' }, h('strong', null, t('p3.playlistPosition')),
          h('span', { role: 'status' }, t('p3.playlistPositionOf', { index: position + 1, n: ids.length }))),
        step(-1), step(1)) : null,
      playlist ? h(Button, { className: 'mp-playlist-delete', variant: 'ghost', disabled: busy, icon: 'trash',
        onClick: function () { setConfirmDelete(true) } }, t('p3.playlistDeleteTitle')) : null))
}

function P3PlaylistDialogHost() {
  var state = useStore(p3PlaylistDialogStore)
  return state.open ? h(P3PlaylistDialog, {
    key: state.playlist?.id || 'create', playlist: state.playlist,
    current: function () { return p3PlaylistDialogStore.get() === state },
    onClose: closeP3Playlist, onCreated: p3OpenPlaylist,
  }) : null
}

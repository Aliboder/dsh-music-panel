/**
 * Split from src/client/components/ui/dialogs.js.
 */
function AddToPlaylistDialog(props) {
  var library = useStore(libraryStore)
  var layerProps = props.layer.props || {}
  var paths = Array.isArray(layerProps.paths)
    ? layerProps.paths.slice()
    : layerProps.track
      ? [layerProps.track.path]
      : []
  var playlists = Array.isArray(library.playlists) ? library.playlists : []
  var pair = useState('')
  var name = pair[0]
  var setName = pair[1]
  var busyPair = useState(false)
  var busy = busyPair[0]
  var setBusy = busyPair[1]

  function addTo(id) {
    if (busy || paths.length === 0) return
    setBusy(true)
    addToPlaylist(id, paths).then(function (ok) {
      setBusy(false)
      if (ok) {
        popLayer()
        showToast(t('page.addedToPlaylist'))
      }
    })
  }

  function createAndAdd() {
    var value = name.trim()
    if (value === '' || busy) return
    setBusy(true)
    createPlaylist(value).then(function (created) {
      if (created && created.id) return addToPlaylist(created.id, paths)
      return false
    }).then(function (ok) {
      setBusy(false)
      if (ok !== false) {
        popLayer()
        showToast(t('page.addedToPlaylist'))
      }
    })
  }

  return h(
    KitModal,
    {
      title: t('page.addToPlaylist'),
      small: true,
      onClose: popLayer,
    },
    playlists.length === 0
      ? h('p', { className: 'mp-set-desc' }, t('v2.noPlaylists'))
      : h(
          // The list scrolls on its own (Folia's PlaylistSelectionDialog keeps the rows in
          // a scrolling list inside the dialog): before, a library with more playlists
          // than the dialog is tall simply cut the rest off with no way to reach them.
          'div',
          { className: 'mp-pick-list', role: 'list' },
          playlists.map(function (playlist) {
            return h(
              'button',
              {
                key: playlist.id,
                type: 'button',
                role: 'listitem',
                className: 'mp-srow',
                onClick: function () {
                  addTo(playlist.id)
                },
              },
              h('div', { className: 'mp-srow-cover' }, icon('list', 16)),
              h(
                'div',
                { className: 'mp-srow-main' },
                h('div', { className: 'mp-srow-title' }, playlist.name),
                h('div', { className: 'mp-srow-sub' }, (playlist.trackPaths || []).length + ''),
              ),
              icon('chevronRight', 14),
            )
          }),
        ),
    h(
      'div',
      { style: { display: 'flex', gap: '8px', paddingTop: '6px' } },
      h('input', {
        type: 'text',
        value: name,
        autoFocus: true,
        placeholder: t('v2.newPlaylist'),
        className: 'mp-kit-input',
        onChange: function (event) {
          setName(event.target.value)
        },
        onKeyDown: function (event) {
          if (event.key === 'Enter') createAndAdd()
        },
      }),
      h(
        Button,
        { variant: 'primary', icon: 'plus', disabled: busy || name.trim() === '', onClick: createAndAdd },
        t('page.create'),
      ),
    ),
  )
}

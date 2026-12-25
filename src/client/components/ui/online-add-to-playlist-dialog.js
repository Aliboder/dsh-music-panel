/**
 * 收藏到歌单 — the online half of the player card's "add to playlist".
 *
 * Local tracks use the existing local picker; a streaming track needs the account's
 * own playlists, so this dialog lists them from `/online/my-playlists` and adds the
 * song with `/online/playlist-add` (Folia's add-to-playlist store does the same two
 * steps for an online song).
 */

/**
 * What the picker is about: the song it was asked for, and the platform that owns it.
 *
 * The song answers for its own source — Folia's picker does the same
 * (`getPlaybackSourceRef(song)` in useAddToPlaylistStore / AddToPlaylistHost) — so a caller
 * cannot strand the dialog on「当前曲目没有在线平台」by leaving the provider prop out. An
 * explicit `provider` still wins; `track` is the older prop name the context menu used.
 */
function onlineAddTarget(layerProps) {
  var props = layerProps !== null && typeof layerProps === 'object' ? layerProps : {}
  var song = props.song || props.track || (props.songs && props.songs[0]) || null
  return {
    song: song,
    provider: String(props.provider || (song && song.onlineProvider) || ''),
  }
}

/**
 * The playlists「加入歌单」may offer: the Host marks a playlist its provider cannot
 * write as `addable: false` (Folia filters with `mutations.canAddToPlaylist`), so the
 * picker never shows a target that would only answer with an error.
 */
function onlineAddPlaylists(list) {
  return (Array.isArray(list) ? list : []).filter(function (playlist) {
    return playlist !== null && typeof playlist === 'object' && playlist.addable !== false
  })
}

// Folia omni.addSongsToPlaylist 先校验整组，再顺序写入。旧的单曲接口仍供 Navidrome 使用。
async function addOnlineSongs(owner, playlist, rows, report) {
  var provider = owner.provider
  var ids = new Set()
  var tracks = rows.filter(function (row) {
    var id = String(row && (row.onlineId || row.id) || '').trim()
    if (!id || (row.onlineProvider || row.provider) !== provider || playlist.addable === false ||
        (row.provider && row.provider !== provider) || (row.sourceRef && row.sourceRef.sourceId && row.sourceRef.sourceId !== provider)) {
      throw new Error(t('p3.onlineWriteUnsupported'))
    }
    if (ids.has(id)) return false
    ids.add(id)
    return true
  })
  if (!tracks.length) throw new Error(t('p3.onlineWriteUnsupported'))
  var caps = (onlineStore.get().providers[provider] || {}).capabilities || {}
  var size = caps.playlistTrackMutations === true ? 50 : 1
  var sent = 0
  try {
    while (sent < tracks.length) {
      if (!onlineSessionCurrent(owner)) throw new Error(t('batch.accountChanged'))
      var part = tracks.slice(sent, sent + size)
      var body = { provider: provider, playlistId: String(playlist.id) }
      if (part.length === 1) body.song = part[0]
      else body.songs = part
      await postJson(API + 'online/playlist-add', body)
      sent += part.length
      report(sent, tracks.length)
    }
  } finally {
    if (sent) void refreshChangedOnlinePlaylist(owner, playlist)
  }
}

function OnlineNewPlaylistRow(props) {
  var name = useState('')
  var value = name[0].trim()
  return h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } },
    h(KitInput, { value: name[0], label: t('v2.playlistName'), placeholder: t('v2.playlistName'),
      disabled: props.busy, onChange: name[1] }),
    h(Button, { variant: 'outline', size: 'sm', disabled: props.busy || !value,
      onClick: function () { props.create(value) } }, t('batch.createAdd')))
}

function OnlineAddToPlaylistDialog(props) {
  var layer = props.layer || {}
  var target = onlineAddTarget(layer.props)
  var song = target.song
  var provider = target.provider
  var rows = (layer.props && layer.props.songs) || [song]
  var owner = useState(function () { return onlineAccountSession(provider) })[0]
  var writing = useRef(false)
  var progress = useState('')

  var listPair = useState(null)
  var playlists = listPair[0]
  var setPlaylists = listPair[1]
  var phasePair = useState('loading')
  var phase = phasePair[0]
  var setPhase = phasePair[1]
  var errorPair = useState('')
  var error = errorPair[0]
  var setError = errorPair[1]
  var busyPair = useState('')
  var busy = busyPair[0]
  var setBusy = busyPair[1]

  useEffect(
    function () {
      if (provider === '') {
        setPhase('error')
        setError(t('sheet.noProvider'))
        return undefined
      }
      var cancelled = false
      getJson(API + 'online/my-playlists?provider=' + encodeURIComponent(provider))
        .then(function (body) {
          if (cancelled) return
          setPlaylists(onlineAddPlaylists(body.playlists))
          setPhase('ready')
        })
        .catch(function (loadError) {
          if (cancelled) return
          setPhase('error')
          setError(errorText(loadError))
        })
      return function () {
        cancelled = true
      }
    },
    [provider],
  )

  var capabilities = (onlineStore.get().providers[provider] || {}).capabilities || {}
  async function add(playlist, newName) {
    if (!song || writing.current) return
    writing.current = true
    setBusy(newName ? 'creating' : String(playlist.id))
    setError('')
    progress[1]('')
    var confirmed = ''
    var created = false
    try {
      if (newName) {
        if (!onlineSessionCurrent(owner)) throw new Error(t('batch.accountChanged'))
        var made = await postJson(API + 'online/playlist-create', { provider: provider, name: newName })
        if (!onlineSessionCurrent(owner)) throw new Error(t('batch.accountChanged'))
        playlist = made.playlist
        created = true
        setPlaylists([playlist].concat(playlists))
      }
      await addOnlineSongs(owner, playlist, rows, function (sent, total) {
        confirmed = t('batch.addConfirmed', { sent: sent, total: total })
        progress[1](confirmed)
      })
      if (!onlineSessionCurrent(owner)) throw new Error(t('batch.accountChanged'))
      if (topLayer() === layer) popLayer()
      showToast(t('sheet.addedToPlaylist'))
    } catch (addError) {
      var message = (confirmed ? confirmed + ' · ' : '') + errorText(addError)
      if (created && onlineSessionCurrent(owner)) {
        message = t('batch.created', { name: newName }) + ' · ' + message
        if (!confirmed && onlineStore.get().provider === provider) void loadMyPlaylists(provider)
      }
      if (topLayer() !== layer) showToast(message)
      setError(message)
      if (confirmed || !onlineSessionCurrent(owner)) setPhase('error')
    } finally {
      writing.current = false
      setBusy('')
    }
  }

  var body = h(
    'div',
    { className: 'mp-set-card' },
    h(
      'div',
      // Same scrolling list as the local picker: the account can hold more playlists than
      // the dialog is tall (Folia's picker scrolls its list instead of clipping it).
      { className: 'mp-set-card-body mp-pick-list' },
      phase === 'loading'
        ? h('div', { className: 'mp-folder-state' }, h(Spinner), h('span', null, t('sheet.loadingPlaylists')))
        : null,
      phase === 'ready' && capabilities.playlistCreate && capabilities.playlistAdd
        ? h(OnlineNewPlaylistRow, { key: playlists.length, busy: !!busy, create: function (name) { void add(null, name) } })
        : null,
      busy && progress[0] ? h('div', { role: 'status' }, progress[0]) : null,
      error ? h('div', { className: 'mp-online-error' }, error) : null,
      phase === 'ready' && playlists.length === 0
        ? h('div', { className: 'mp-folder-state' }, t('sheet.noPlaylists'))
        : null,
      phase === 'ready'
        ? (playlists || []).map(function (playlist) {
            var playlistId = String(playlist.id)
            var count = Number(playlist.trackCount) || 0
            return h(
              SetRow,
              {
                key: playlistId,
                label: String(playlist.name || ''),
                desc: count + ' ' + t('v2.songs'),
              },
              h(
                Button,
                {
                  variant: 'outline',
                  size: 'sm',
                  disabled: busy !== '',
                  onClick: function () {
                    add(playlist)
                  },
                },
                busy === playlistId ? t('sheet.saving') : t('online.addToCloudPlaylist'),
              ),
            )
          })
        : null,
    ),
  )

  return h(
    KitModal,
    {
      title: t('online.addToCloudPlaylist') + (rows.length > 1 ? ' · ' + t('batch.selected', { n: rows.length }) : ''),
      onClose: popLayer,
      small: true,
      footer: [
        h(Button, { key: 'cancel', variant: 'ghost', onClick: popLayer }, t('page.cancel')),
      ],
    },
    body,
  )
}

// 只操作当前列表中的选中项，保持用户看到的顺序。单曲与多选共用 DSH 菜单和焦点管理。
function p3SelectedTrackActions(layer, tracks) {
  var items = [{ key: 'play', icon: 'play', label: t('page.playSelected'), run: layer.props.playSelected }]
  var paths = tracks.map(function (item) { return item.path })
  var online = tracks.some(function (item) { return item.onlineProvider })
  if (!online) {
    var favorites = new Set(libraryStore.get().favorites)
    var allLiked = paths.every(function (path) { return favorites.has(path) })
    items.push({
      key: 'fav', icon: allLiked ? 'heartFill' : 'heart', label: t(allLiked ? 'page.unfavorite' : 'page.favoriteSelected'),
      run: function () { void setLocalFavorites(paths, !allLiked) },
    })
  }
  items.push({
    key: 'add-local-selected', icon: 'plus', label: t('library.addLocal'),
    run: function () { pushLayer('addTo', { tracks: tracks }) },
  })
  var source = layer.props.track.onlineProvider
  if (source && canAddOnlineSelection(source, tracks)) items.push({
    key: 'add-cloud-selected', icon: 'plus', label: t('online.addToCloudPlaylist'),
    run: function () { pushLayer('onlineAddTo', { provider: source, songs: tracks }) },
  })
  if (!online) items.push({
    key: 'batch', icon: 'edit', label: t('page.batchEdit'),
    run: function () { pushLayer('batchEdit', { paths: paths }) },
  })
  items.push({ key: 'sep-select', separator: true })
  if (layer.props.visiblePaths.length > tracks.length) items.push({
    key: 'select-all', icon: 'checkCircle', label: t('page.selectAll'),
    run: function () { selectAllPaths(layer.props.visiblePaths) },
  })
  items.push({ key: 'select-none', icon: 'x', label: t('p3.clearSelected'), run: clearSelection })
  if (layer.props.removeSelected || !online) items.push(
    { key: 'sep-remove', separator: true },
    { key: 'remove-selected', icon: 'trash', label: layer.props.removeLabel || t('p3.removeOptions'), danger: true,
      run: layer.props.removeSelected || function () { openTrackRemoval(paths) } })
  return items
}

function p3SongLinks(track) {
  var caps = p3SourceCaps(track.onlineProvider)
  var items = []
  if (caps.albums === true && (track.album || track.albumId || caps.songDetail)) {
    items.push({ key: 'openAlbum', icon: 'disc', label: t('online.goAlbum'),
      run: function () { return p3OpenAlbum(track) } })
  }
  if (caps.artists === true) {
    trackArtistNames(track).forEach(function (name, index) {
      items.push({ key: 'openArtist-' + index, icon: 'user', label: t('online.goArtist', { name: name }),
        run: function () { return p3OpenArtist(track, name, index) } })
    })
  }
  return items
}

function p3SingleTrackActions(layer, track) {
  var online = !!track.onlineProvider
  var favorite = libraryStore.get().favorites.includes(track.path)
  var songLike = online ? likeStateOf(track) : null
  var items = []
  if (!track.unavailable) items.push({
    key: 'play',
    icon: 'play',
    label: t('page.play'),
    run: function () {
      if (layer.props.onPlay) layer.props.onPlay(track)
      else player.playList([track], 0)
    },
  })
  var canQueue = !track.unavailable && track.kind !== 'podcast' && !track.podcastProgramId && player.canAppendMusic()
  if (canQueue) items.push({
    key: 'next',
    icon: 'list',
    label: t('page.next'),
    run: function () {
      if (player.enqueueNext(track)) showToast(t('page.addedNext'))
    },
  })
  if (canQueue) items.push({
    key: 'queue',
    icon: 'plus',
    label: t('page.addToQueue'),
    run: function () {
      // Folia's queueDefaultBehavior decides where 「加入队列」 puts it.
      var changed = readPrefs().queueAddBehavior === 'next' ? player.enqueueNext(track) : player.enqueue(track)
      if (changed) showToast(t('page.addedToQueue'))
    },
  })
  if (online) {
    if (!songLike.disabled) items.push({
      key: 'fav',
      icon: songLike.isLiked ? 'heartFill' : 'heart',
      label: songLike.isLiked ? t('page.unfavorite') : t('page.favorite'),
      run: songLike.onLike,
    })
    if (!track.unavailable) items.push({
      key: 'add-local', icon: 'plus', label: t('library.addLocal'),
      run: function () { pushLayer('addTo', { track: track }) },
    })
    if (!track.unavailable && canAddOnlineSelection(track.onlineProvider, [track])) items.push({
      key: 'add-cloud',
      icon: 'plus',
      label: t('online.addToCloudPlaylist'),
      run: function () {
        // Folia's picker reads the source off the song itself (useAddToPlaylistStore +
        // openAddSongsToPlaylist); a bare `track` left every row without its provider, so
        // the dialog could only answer「当前曲目没有在线平台」. Pass the song, the way the
        // player card's star does.
        pushLayer('onlineAddTo', { provider: track.onlineProvider, song: track })
      },
    })
    // Folia 的 recommendations@1.dislikeSong：有推荐能力的平台才给这一项。
    if (!track.unavailable && p3SourceCaps(track.onlineProvider).recommendations === true) {
      items.push({
        key: 'dislike',
        icon: 'trash',
        label: t('online.dislikeSong'),
        run: function () {
          postJson(API + 'online/dislike', { provider: track.onlineProvider, song: track })
            .then(function () { showToast(t('online.dislikeDone')) })
            .catch(function (error) { showToast(errorText(error)) })
        },
      })
    }
  } else if (!track.unavailable) {
    items.push({
      key: 'fav',
      icon: favorite ? 'heartFill' : 'heart',
      label: favorite ? t('page.unfavorite') : t('page.favorite'),
      run: function () {
        void toggleFavorite(track.path)
      },
    })
    items.push({
      key: 'add',
      icon: 'plus',
      label: t('library.addLocal'),
      run: function () {
        pushLayer('addTo', { track: track })
      },
    })
  }
  if (items.length) items.push({ key: 'sep1', separator: true })
  if (!online && !track.unavailable) {
    items.push({
      key: 'tags',
      icon: 'edit',
      label: t('page.editMeta'),
      run: function () {
        pushLayer('tag', { path: track.path })
      },
    })
    items.push({
      key: 'reveal',
      icon: 'folder',
      label: t('page.reveal'),
      run: function () {
        void revealTrackPath(track.path)
      },
    })
  }
  if (!online) {
    items.push({
      key: 'copy',
      icon: 'copy',
      label: t('page.copyPath'),
      run: function () {
        copyTextSafely(track.path)
        showToast(t('page.copied'))
      },
    })
  }
  if (online && track.kind !== 'podcast') items.push.apply(items, p3SongLinks(track))
  // The same panel serves both kinds: a local file's stat and tags, or an online row's
  // provider metadata plus what the media cache holds for it.
  items.push({
    key: 'details',
    icon: 'info',
    label: t('page.details'),
    run: function () {
      pushLayer('details', { track: track })
    },
  })
  if (layer.props.onRemove || (!online && !track.unavailable)) {
    items.push({ key: 'sep-remove', separator: true })
    items.push(layer.props.onRemove ? {
      key: 'remove', icon: 'trash', label: layer.props.removeLabel || t('page.removeTrack'), run: layer.props.onRemove,
    } : {
      key: 'remove-library', icon: 'x', label: t('p3.removeLibrary'), run: function () { openTrackRemoval([track.path]) },
    })
  }
  return items
}

function ContextMenu(props) {
  var layer = props.layer
  var selected = layer.props.selectedSongs || []
  useStore(onlineStore)
  useStore(libraryStore)
  var items = layer.props.catalogActions || (selected.length > 1
    ? p3SelectedTrackActions(layer, selected)
    : p3SingleTrackActions(layer, layer.props.track))
  function close() {
    if (topLayer() === layer) popLayer()
  }
  return h(P3ActionList, {
    open: true, trigger: layer.props.trigger, point: { x: layer.props.x ?? 20, y: layer.props.y ?? 20 },
    items: items, onClose: close,
    onSelect: function (item) {
      if (topLayer() !== layer) return
      popLayer()
      item.run()
    },
  })
}

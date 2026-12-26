/**
 * Split from src/client/components/ui/dialogs.js.
 */
function ContextMenu(props) {
  var layer = props.layer
  var track = layer.props.track
  var online = typeof track.onlineProvider === 'string' && track.onlineProvider !== ''
  var favorite = libraryStore.get().favorites.indexOf(track.path) >= 0
  var items = []
  useStore(onlineStore)
  var songLike = online ? likeStateOf(track) : null

  useEffect(function () {
    function onDown(event) {
      var node = event.target
      if (node && typeof node.closest === 'function' && node.closest('.mp-ctx')) return
      removeLayer('menu')
    }
    function onScroll() {
      removeLayer('menu')
    }
    document.addEventListener('pointerdown', onDown, true)
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', onScroll)
    return function () {
      document.removeEventListener('pointerdown', onDown, true)
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  var selection = selectionStore.get()
  // A single selected row keeps its normal track menu. Batch actions only make
  // sense once more than one track is actually selected.
  var multi =
    selection.active === true &&
    selection.paths.length > 1 &&
    selection.paths.indexOf(track.path) >= 0
  if (multi) {
    var selectedPaths = selection.paths.slice()
    if (layer.props.removeSelected) items.push({
      key: 'remove-selected', icon: 'trash', label: layer.props.removeLabel, run: layer.props.removeSelected,
    })
    if (online || (layer.props.selectedSongs || []).some(function (row) { return row.onlineProvider })) {
      if (typeof layer.props.playSelected === 'function') {
        items.push({
          key: 'play',
          icon: 'play',
          label: t('page.playSelected'),
          run: function () {
            layer.props.playSelected()
          },
        })
      }
      var selectedSongs = layer.props.selectedSongs
      if (selectedSongs && selectedSongs.length) items.push({
        key: 'add-local-selected', icon: 'plus', label: t('library.addLocal'),
        run: function () { pushLayer('addTo', { tracks: selectedSongs }) },
      })
      if (canAddOnlineSelection(track.onlineProvider, selectedSongs)) {
        items.push({
          key: 'add-cloud-selected', icon: 'plus', label: t('online.addToCloudPlaylist'),
          run: function () { pushLayer('onlineAddTo', { provider: track.onlineProvider, songs: selectedSongs }) },
        })
      }
      items.push({
        key: 'select-none',
        icon: 'x',
        label: t('page.selectNone'),
        run: clearSelection,
      })
      items.push({
        key: 'done',
        icon: 'check',
        label: t('page.done'),
        run: function () {
          setSelectionMode(false)
        },
      })
      } else {
    var library = libraryStore.get()
    var favoriteSet = {}
    ;(library.favorites || []).forEach(function (path) {
      favoriteSet[path] = true
    })
    var allFavorite = selectedPaths.every(function (path) {
      return favoriteSet[path] === true
    })
    var selectedTracks = (library.tracks || []).filter(function (item) {
      return selectedPaths.indexOf(item.path) >= 0
    })
    if (Array.isArray(layer.props.visiblePaths) && layer.props.visiblePaths.length > 0) {
      var visiblePaths = layer.props.visiblePaths
      items.push({
        key: 'select-all',
        icon: 'checkCircle',
        label: t('page.selectAll'),
        run: function () {
          selectAllPaths(visiblePaths)
        },
      })
    }
    items.push({
      key: 'select-none',
      icon: 'x',
      label: t('page.selectNone'),
      run: clearSelection,
    })
    items.push({
      key: 'done',
      icon: 'check',
      label: t('page.done'),
      run: function () {
        setSelectionMode(false)
      },
    })
    items.push({ key: 'sep-select', separator: true })
    items.push({
      key: 'play',
      icon: 'play',
      label: t('page.playSelected'),
      run: function () {
        if (selectedTracks.length > 0) player.playList(selectedTracks, 0)
      },
    })
    items.push({
      key: 'fav',
      icon: 'heart',
      label: allFavorite ? t('page.unfavorite') : t('page.favoriteSelected'),
      run: function () {
        var targets = allFavorite
          ? selectedPaths.slice()
          : selectedPaths.filter(function (path) {
              return favoriteSet[path] !== true
            })
        void (async function () {
          try {
            for (var index = 0; index < targets.length; index += 1) await toggleFavorite(targets[index])
            showToast(allFavorite ? t('page.unfavorite') : t('page.favoriteSelected'))
          } catch (error) {
            showToast(errorText(error))
          }
        })()
      },
    })
    items.push({
      key: 'add',
      icon: 'plus',
      label: t('page.addToPlaylist'),
      run: function () {
        pushLayer('addTo', { paths: selectedPaths.slice() })
      },
    })
    items.push({
      key: 'batch',
      icon: 'edit',
      label: t('page.batchEdit'),
      run: function () {
        pushLayer('batchEdit', { paths: selectedPaths.slice() })
      },
    })
    items.push({ key: 'sep-multi', separator: true })
    if (!layer.props.removeSelected) items.push({
      key: 'remove-options',
      icon: 'xCircle',
      label: t('p3.removeOptions'),
      run: function () {
        var visible = layer.props.visiblePaths
        openTrackRemoval(selectedTracks.map(function (item) { return item.path }).filter(function (path) {
          return !Array.isArray(visible) || visible.includes(path)
        }))
      },
    })
    }
  } else {
  if (!track.unavailable) items.push({
    key: 'play',
    icon: 'play',
    label: t('page.play'),
    run: function () {
      if (layer.props.onPlay) layer.props.onPlay(track)
      else player.playList([track], 0)
    },
  })
  if (!track.unavailable) items.push({
    key: 'next',
    icon: 'list',
    label: t('page.next'),
    run: function () {
      player.enqueueNext(track)
      showToast(t('page.addedNext'))
    },
  })
  if (!track.unavailable) items.push({
    key: 'queue',
    icon: 'plus',
    label: t('page.addToQueue'),
    run: function () {
      // Folia's queueDefaultBehavior decides where 「加入队列」 puts it.
      if (readPrefs().queueAddBehavior === 'next') player.enqueueNext(track)
      else player.enqueue(track)
      showToast(t('page.addedToQueue'))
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
    if (!track.unavailable) items.push({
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
      label: t('page.addToPlaylist'),
      run: function () {
        pushLayer('addTo', { track: track })
      },
    })
  }
  if (layer.props.onRemove) {
    items.push({
      key: 'remove',
      icon: 'trash',
      label: layer.props.removeLabel || t('page.removeTrack'),
      run: layer.props.onRemove,
    })
  }
  items.push({ key: 'sep1', separator: true })
  if (!online && !track.unavailable) {
    if (!layer.props.onRemove) items.push({
      key: 'remove-library',
      icon: 'xCircle',
      label: t('p3.removeLibrary'),
      run: function () { openTrackRemoval([track.path]) },
    })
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

    }
var width = 190
  var height = items.length * 32 + 8
  var left = Math.max(8, Math.min(layer.props.x || 0, Math.max(8, window.innerWidth - width - 12)))
  var top = Math.max(8, Math.min(layer.props.y || 0, Math.max(8, window.innerHeight - height - 12)))

  // Host menus anchor to a trigger and fall back to a corner; context menus
  // must follow the pointer, so always use the custom fixed menu here.
  var HostMenu = null
  if (HostMenu !== null) {
    var hostItems = items.map(function (item) {
      if (item.separator) return { type: 'separator', id: item.key }
      return { id: item.key, label: item.label, icon: icon(item.icon, 14) }
    })
    return h(HostMenu, {
      open: true,
      anchor: null,
      items: hostItems,
      contextual: true,
      portal: true,
      side: 'bottom',
      align: 'start',
      getAnchorRect: function () {
        return { left: left, top: top, right: left, bottom: top, width: 0, height: 0, x: left, y: top }
      },
      onSelect: function (id) {
        popLayer()
        var chosen = null
        items.forEach(function (item) {
          if (chosen === null && item.key === id) chosen = item
        })
        if (chosen !== null && typeof chosen.run === 'function') chosen.run()
      },
      onClose: function () {
        popLayer()
      },
    })
  }

  return h(
    'div',
    { className: 'mp-ctx', style: { left: left + 'px', top: top + 'px' }, role: 'menu' },
    items.map(function (item) {
      if (item.separator) return h('hr', { key: item.key })
      return h(
        'button',
        {
          key: item.key,
          type: 'button',
          role: 'menuitem',
          onClick: function () {
            popLayer()
            item.run()
          },
        },
        icon(item.icon, 14),
        item.label,
      )
    }),
  )
}

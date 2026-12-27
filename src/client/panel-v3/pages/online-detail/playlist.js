/**
 * 在线歌单详情页（Folia 的 QueueTab 之外的在线集合页）。
 *
 * 它是详情页里最大的一块（234 行）：
 * 播放全部、定位当前、分页加载与空态都在这里。
 */

function P3OnlinePlaylistPage(props) {
  var locate = useStore(p3LocateStore)
  var collection = p3Collection.get().playlist
  if (!collection && props.route.param) {
    var rawPlaylist = String(props.route.param)
    var playlistId = rawPlaylist.indexOf(':') >= 0 ? rawPlaylist.slice(rawPlaylist.indexOf(':') + 1) : rawPlaylist
    collection = { id: playlistId, name: '' }
  }
  var store = props.online
  var ownLiked = collection && accountLikedPlaylist(props.route.source, collection.id)
  var openedLike = useRef('')
  useEffect(function () {
    if (!collection) return
    var targetProvider = String(props.route.source || '')
    var providerMismatch = targetProvider !== '' && String(store.provider) !== targetProvider
    var likeKey = ownLiked ? playlistCacheKey(targetProvider, collection.id) : ''
    var enteredLiked = likeKey !== '' && openedLike.current !== likeKey
    openedLike.current = likeKey
    if (enteredLiked || providerMismatch || String(store.playlistId) !== String(collection.id) || store.playlistPhase === 'idle' || store.playlistPhase === 'error') {
      // Pass the route provider explicitly: this effect can run before p3-shell's
      // provider-sync effect, and the open request must not fetch the old provider.
      void openOnlinePlaylist(collection, false, targetProvider)
    }
  }, [props.route.param, props.route.source, props.online.provider, props.online.playlistId, !!ownLiked])
  var [descriptionOpen, setDescriptionOpen] = useState(false)
  var description = props.online.playlistDescription || collection?.description || ''
  useEffect(function () { setDescriptionOpen(false) }, [props.route.source, props.route.param])
  var searchPair = useState(props.route.restore?.query || '')
  var searchQuery = searchPair[0]
  var setSearchQuery = searchPair[1]
  var searchLoadPair = useState(false)
  var searchLoading = searchLoadPair[0]
  var setSearchLoading = searchLoadPair[1]
  // 大歌单的搜索要覆盖整张歌单：输入后把剩下的分页补完再过滤。
  useEffect(function () {
    var query = String(searchQuery || '').trim()
    if (!query || !props.online.playlistHasMore || props.online.playlistRefreshing) { setSearchLoading(false); return undefined }
    var cancelled = false
    setSearchLoading(true)
    var timer = setTimeout(function () {
      if (cancelled || !collection || String(onlineStore.get().playlistId) !== String(collection.id)) return
      syncPlaylistPages(null, function () { return cancelled }).finally(function () {
        if (!cancelled) setSearchLoading(false)
      })
    }, 220)
    return function () { cancelled = true; clearTimeout(timer) }
  }, [searchQuery, props.online.playlistHasMore, props.online.playlistRefreshing, props.route.param, props.route.source])
  // A queue locate request owns this page: load pages until the requested row exists,
  // then let p3LocateRow scroll and highlight it. Without this a song beyond the first
  // 100-row page could never be found and locate fell back to a misleading toast.
  useEffect(function () {
    var request = locate
    if (!request || !request.path || !request.playlist) return undefined
    var context = request.playlist
    if (context.source !== 'online') return undefined
    var provider = String(context.provider || context.onlineProvider || props.route.source || '')
    if (provider !== String(props.route.source || '')) return undefined
    if (!collection) return undefined
    var wantedPlaylist = String(context.id || context.param || '')
    if (String(collection.id || '') !== wantedPlaylist
      && !p3PlaylistParamMatches(collection.id, wantedPlaylist)
      && !p3PlaylistParamMatches(wantedPlaylist, collection.id)) return undefined
    var cancelled = false
    var waiting = 0
    function delay(ms) {
      return new Promise(function (resolve) { window.setTimeout(resolve, ms) })
    }
    function finish() {
      if (!cancelled) p3ClearLocate(request.token)
    }
    async function run() {
      while (!cancelled && waiting < 80) {
        var state = onlineStore.get()
        if (String(state.playlistId) !== String(collection.id) || String(state.provider) !== provider) {
          waiting += 1
          await delay(100)
          continue
        }
        if (state.playlistPhase === 'idle' || state.playlistPhase === 'loading' || state.playlistRefreshing === true || state.playlistLoadingMore === true) {
          if (!state.playlistLoadingMore) waiting += 1
          await delay(120)
          continue
        }
        if (state.playlistPhase === 'error') break
        var tracks = p3OnlineTrackList(state.playlistSongs || [])
        var found = false
        for (var i = 0; i < tracks.length; i += 1) {
          if (tracks[i].path === request.path) { found = true; break }
        }
        if (found) return
        if (state.playlistHasMore !== true) break
        if (state.playlistPageError) { finish(); return }
        await loadMoreOnlinePlaylist()
      }
      if (!cancelled) {
        showToast(t('p3.locateNotInPlaylist'))
        finish()
      }
    }
    if (searchQuery !== '') setSearchQuery('')
    run()
    return function () { cancelled = true }
  }, [locate.token, props.route.source, props.route.param])
  var items = p3OnlineTrackList(props.online.playlistSongs)
  var searching = searchQuery.trim() !== ''
  var shownItems = items
  if (searching) {
    var matches = mpLibraryTools().matchTrackIndexes(items.map(function (track) {
      return { name: track.title, aliases: track.aliases, translatedNames: track.translatedNames,
        artists: track.artistsDetail && track.artistsDetail.length ? track.artistsDetail : [{ name: track.artist }], album: { name: track.album } }
    }), searchQuery)
    var hits = new Set(matches || [])
    shownItems = items.filter(function (track, i) { return hits.has(i) || p3TrackMatches(track, searchQuery) })
  }
  var totalCount = Number(props.online.playlistTrackCount) || items.length
  var caps = p3SourceCaps(props.route.source)
  var canRemove = ownLiked ? caps.likeWrite === true : collection && collection.isOwned === true && caps.playlistTrackMutations === true
  var owner = onlineAccountSession(props.route.source)
  var pending = useRef(new Set()).current
  var redraw = useState(0)[1]
  useStore(selectionStore)
  var selected = selectedPathSet()
  var batch = shownItems.filter(function (item) { return selected[item.path] })
  function confirmBatch() {
    pushLayer('confirm', { title: removeTrack.label, text: t('library.cloudRemove', {
      action: removeTrack.label, n: batch.length, name: props.online.playlistName || collection.name,
    }), onConfirm: async function () {
      var done = 0
      for (var row of batch) {
        if (!await removeTrack(row, true)) break
        done++
      }
      if (!onlineSessionCurrent(owner)) return
      if (done && !ownLiked && onlineStore.get().playlistsProvider === owner.provider) void loadMyPlaylists(owner.provider)
      showToast(t('library.removeResult', { n: done, total: batch.length }))
    } })
  }
  removeTrack.batch = confirmBatch
  removeTrack.label = t(ownLiked ? 'page.unfavorite' : 'p3.removeFromPlaylist')
  removeTrack.pending = function (track) { return pending.has(track.path) }
  async function removeTrack(track, group) {
    if (!canRemove || !collection || !onlineSessionCurrent(owner) || pending.has(track.path)) return
    var state = onlineStore.get()
    if (track.onlineProvider !== owner.provider || state.provider !== owner.provider ||
        String(state.playlistId) !== String(collection.id) ||
        !!accountLikedPlaylist(owner.provider, collection.id) !== !!ownLiked) return
    pending.add(track.path)
    redraw(function (n) { return n + 1 })
    try {
      if (ownLiked) {
        var outcome = await toggleLikeTrack(track, false)
        return outcome && outcome.ok && !outcome.liked
      }
      await postJson(API + 'online/playlist-remove', {
        provider: owner.provider, playlistId: collection.id,
        song: { id: track.onlineId, songid: track.onlineId, title: track.title, artist: track.artist,
          album: track.album, fileId: track.fileId, libraryScope: track.libraryScope, collectionRowId: track.collectionRowId },
      })
      if (!onlineSessionCurrent(owner)) return
      if (!group) showToast(t('p3.removedFromPlaylist'))
      await refreshChangedOnlinePlaylist(owner, collection, track, group)
      return true
    } catch (error) {
      if (onlineSessionCurrent(owner)) showToast(errorText(error))
    } finally {
      pending.delete(track.path)
      redraw(function (n) { return n + 1 })
    }
  }
  // 已显示的歌曲可以直接点播。剩下的页只追加到本次创建的队列，永不重启或覆盖后来点的歌曲。
  function playWholePlaylist(shuffle, startTrack) {
    if (!collection || !items.length) return
    // 点击歌曲默认沿用整份队列，筛选状态下的播放、随机按钮只针对匹配项。
    if (searching && (!startTrack || props.prefs?.trackClickPlaysFilteredOnly === true)) {
      if (!shownItems.length) return
      if (startTrack) return p3PlayTrack(shownItems, startTrack)
      return shuffle ? p3ShuffleAll(shownItems) : p3PlayAll(shownItems)
    }
    var at = startTrack ? items.indexOf(startTrack) : 0
    if (at < 0 && startTrack) at = items.findIndex(function (track) { return track.path === startTrack.path })
    if (at < 0) return showToast(t('p3.locateNotInPlaylist'))
    if (startTrack && !mpCanPlayTrack(startTrack)) return p3PlayList(items, at)
    var playable = startTrack ? items : items.filter(function (item) { return mpCanPlayTrack(item) })
    if (!playable.length) {
      if (props.online.playlistHasMore) void syncPlaylistPages()
      return showToast(t('online.noPlayableLoaded'))
    }
    if (shuffle) {
      player.setPlayMode('random')
      at = Math.floor(Math.random() * playable.length)
    }
    var append = p3PlayList(playable, at)
    if (typeof append === 'function') void syncPlaylistPages(append)
  }

  if (props.online.playlistPhase === 'loading' || (collection && (String(props.online.playlistId) !== String(collection.id) ||
      props.online.provider !== props.route.source))) {
    // Same page head as the loaded/error states: a skeleton alone looked like a
    // broken page with no title and no way back.
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }, h(P3Skeleton, { count: 8 }))
  }
  if (props.online.playlistPhase === 'error') return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }, p3FailureEmpty({ source: props.route.source, error: props.online.error, retry: function () { void openOnlinePlaylist(collection, false, props.route.source) } }))
  return h(P3List, {
    items: shownItems,
    header: h('div', null,
      descriptionOpen && description ? h(KitModal, {
        title: props.online.playlistName || t('p3.playlistAbout'), onClose: function () { setDescriptionOpen(false) },
      }, h('div', { style: { whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', maxHeight: '55vh', overflowY: 'auto' } }, description)) : null,
      h(P3Hero, {
        eyebrow: t('v2.playlist'),
        title: props.online.playlistName || (collection && collection.name) || t('v2.playlist'),
        coverSrc: String(collection?.id).startsWith('listening-rank-') && items.some(function (row) { return row.coverUrl })
          ? trackCoverSrc(items.find(function (row) { return row.coverUrl }))
          : collection && (collection.cover || collection.coverUrl) ? p3OnlineCover(collection, props.route.source, 'playlist') : (items[0] ? trackCoverSrc(items[0]) : ''),
        meta: h('span', null, p3CountText(totalCount),
          description ? h(Button, { size: 'sm', variant: 'ghost', onClick: function () { setDescriptionOpen(true) } }, t('p3.playlistAbout')) : null),
        actions: h('div', { className: 'mpv3-hero-actions' },
          h(Button, { variant: 'primary', icon: 'play', disabled: !shownItems.length, onClick: function () { playWholePlaylist(false) } }, t('page.playAll') + (searching ? ' · ' + shownItems.length : '')),
          h(Button, { variant: 'ghost', icon: 'shuffle', disabled: !shownItems.length, onClick: function () { playWholePlaylist(true) } }, t('p3.shuffle') + (searching ? ' · ' + shownItems.length : '')),
          h(Button, { variant: 'ghost', icon: 'refresh', onClick: function () { void openOnlinePlaylist(collection, true, props.route.source) } }, t('p3.reload')),
          collection && items.length && String(props.online.playlistId) === String(collection.id)
            ? h(P3TransferAction, { provider: props.route.source, id: String(collection.id), name: props.online.playlistName || collection.name }) : null,
          canRemove && batch.length ? h(Button, { variant: 'ghost', disabled: pending.size > 0, onClick: confirmBatch },
            removeTrack.label + ' · ' + batch.length) : null,
          props.online.playlistPageError ? h(Button, { variant: 'ghost', disabled: !!props.online.playlistLoadingMore,
            onClick: function () { void loadMoreOnlinePlaylist() } }, t('p3.retry')) : null,
          collection && !String(collection.id).startsWith('listening-rank-') && !ownLiked && collection.isOwned !== true ? h(P3SubscribeButton, { provider: props.route.source, type: 'playlist', id: collection.id }) : null,
          h('div', { className: 'mpv3-hero-search' }, p3PlaylistSearchRow({ value: searchQuery, onChange: setSearchQuery, matched: shownItems.length, total: items.length, loading: searchLoading })),
        ),
      }),
    ),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: selected,
    onRemove: canRemove ? removeTrack : undefined,
    // 同一个入口处理鼠标和回车。
    playTrack: function (list, track) { playWholePlaylist(false, track) },
    hasMore: props.online.playlistHasMore === true,
    loadingMore: props.online.playlistLoadingMore === true,
    loadMoreError: props.online.playlistPageError || '',
    onLoadMore: function () { void loadMoreOnlinePlaylist() },
    resetKey: 'online-playlist:' + props.route.param,
    empty: searching
      ? h(P3Empty, { icon: 'search', title: t('p3.playlistSearchEmpty') })
      : h(P3Empty, { icon: 'list', title: t('p3.playlistEmpty') }),
  })
}

/**
 * 在线歌单详情页（Folia 的 QueueTab 之外的在线集合页）。
 *
 * 它是详情页里最大的一块（234 行）：
 * 播放全部、定位当前、分页加载与空态都在这里。
 */

function P3OnlinePlaylistPage(props) {
  var locate = useStore(p3LocateStore)
  var playAllPair = useState(false)
  var playAllBusy = playAllPair[0]
  var setPlayAllBusy = playAllPair[1]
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
  var searchPair = useState('')
  var searchQuery = searchPair[0]
  var setSearchQuery = searchPair[1]
  var searchLoadPair = useState(false)
  var searchLoading = searchLoadPair[0]
  var setSearchLoading = searchLoadPair[1]
  // 大歌单的搜索要覆盖整张歌单：输入后把剩下的分页补完再过滤。
  useEffect(function () {
    var query = String(searchQuery || '').trim()
    if (query.length < 2) { setSearchLoading(false); return undefined }
    if (props.online.playlistHasMore !== true) { setSearchLoading(false); return undefined }
    var cancelled = false
    setSearchLoading(true)
    ;(async function () {
      var guard = 0
      while (!cancelled && guard < 30) {
        var state = onlineStore.get()
        if (state.playlistHasMore !== true) break
        if (collection && String(state.playlistId) !== String(collection.id)) break
        await loadMoreOnlinePlaylist()
        guard += 1
      }
      if (!cancelled) setSearchLoading(false)
    })()
    return function () { cancelled = true }
  }, [searchQuery, props.online.playlistHasMore])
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
    var guard = 0
    function delay(ms) {
      return new Promise(function (resolve) { window.setTimeout(resolve, ms) })
    }
    function finish() {
      if (!cancelled) p3ClearLocate(request.token)
    }
    async function run() {
      while (!cancelled && guard < 80) {
        guard += 1
        var state = onlineStore.get()
        if (String(state.playlistId) !== String(collection.id) || String(state.provider) !== provider) {
          await delay(100)
          continue
        }
        if (state.playlistPhase === 'idle' || state.playlistPhase === 'loading' || state.playlistRefreshing === true || state.playlistLoadingMore === true) {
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
  var shownItems = searching ? items.filter(function (track) { return p3TrackMatches(track, searchQuery) }) : items
  var totalCount = Number(props.online.playlistTrackCount) || items.length
  var caps = p3SourceCaps(props.route.source)
  var canRemove = ownLiked ? caps.likeWrite === true : collection && collection.isOwned === true && caps.playlistTrackMutations === true
  function removeTrack(track) {
    if (!canRemove || !collection) return
    if (ownLiked) return toggleLikeTrack(track, false)
    postJson(API + 'online/playlist-remove', {
      provider: props.route.source,
      playlistId: collection.id,
      song: {
        id: track.onlineId,
        songid: track.onlineId,
        title: track.title,
        artist: track.artist,
        album: track.album,
        fileId: track.fileId,
      },
    })
      .then(function () {
        showToast(t('p3.removedFromPlaylist'))
        return openOnlinePlaylist(collection, true, props.route.source)
      })
      .catch(function (error) { showToast(errorText(error)) })
  }
  // 大歌单：列表按 100 条一页加载，但「播放全部/随机播放」要整张歌单。
  // Folia 的队列是「集合 + 懒加载页」；本插件播放器是固定数组，所以这里按 Folia 的页语义
  // 一次拿一大页（上游按自己的上限返回：网易云最多 1000、酷狗 100），按歌 id 去重，
  // 直到拿满歌单元数据里的总数或上游说没有了。不再依赖列表分页的 hasMore。
  function playWholePlaylist(shuffle, startTrack) {
    if (playAllBusy) return
    if (!collection || !collection.id) return
    var provider = props.route.source
    var account = ownLiked && onlineLikeAccount(provider)
    var likeRead = account && beginOnlineLikeRead(account)
    var total = Number(props.online.playlistTrackCount) || items.length
    var songs = []
    var seen = {}
    var offset = 0
    var rounds = 0
    setPlayAllBusy(true)
    function add(list) {
      var added = 0
      ;(list || []).forEach(function (song) {
        var key = onlineSongKey(song, provider)
        if (key !== '' && seen[key] === true) return
        if (key !== '') seen[key] = true
        songs.push(song)
        added += 1
      })
      return added
    }
    function finish() {
      setPlayAllBusy(false)
      if (songs.length === 0) songs = (props.online.playlistSongs || []).slice()
      if (account && !likeAccountCurrent(account)) return
      var tracks = p3OnlineTrackList(mergeLikedPage(likeRead, songs))
      if (tracks.length === 0) return
      if (shuffle) {
        p3ShuffleAll(tracks)
        return
      }
      // 从点中的那首开始；没指定就从第一首。
      var at = 0
      if (startTrack) {
        var startKey = onlineSongKey(startTrack, props.route.source)
        for (var index = 0; index < tracks.length; index += 1) {
          if (onlineSongKey(tracks[index], props.route.source) === startKey) { at = index; break }
        }
      }
      p3PlayList(tracks, at)
    }
    function pull() {
      rounds += 1
      if (rounds > 20) { finish(); return }
      getJson(API + 'online/playlist-songs?provider=' + encodeURIComponent(provider) + '&id=' + encodeURIComponent(String(collection.id)) + '&limit=1000&offset=' + offset)
        .then(function (body) {
          var added = add(body && body.songs)
          var nextOffset = Number(body && body.nextOffset) || offset + added
          var more = (body && body.hasMore === true) || (songs.length < total && added > 0)
          if (more && added > 0 && nextOffset > offset) {
            offset = nextOffset
            pull()
            return
          }
          finish()
        })
        .catch(function (error) {
          showToast(errorText(error))
          finish()
        })
    }
    pull()
  }

  if (props.online.playlistPhase === 'loading') {
    // Same page head as the loaded/error states: a skeleton alone looked like a
    // broken page with no title and no way back.
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }, h(P3Skeleton, { count: 8 }))
  }
  if (props.online.playlistPhase === 'error') return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs }, p3FailureEmpty({ source: props.route.source, error: props.online.error, retry: function () { void openOnlinePlaylist(collection, false, props.route.source) } }))
  return h(P3List, {
    items: shownItems,
    header: h('div', null,
      h(P3Hero, {
        eyebrow: t('v2.playlist'),
        title: props.online.playlistName || (collection && collection.name) || t('v2.playlist'),
        coverSrc: collection && (collection.cover || collection.coverUrl) ? p3OnlineCover(collection, props.route.source, 'playlist') : (items[0] ? trackCoverSrc(items[0]) : ''),
        meta: h('span', null, totalCount + ' ' + t('p3.unitSong')),
        actions: h('div', { className: 'mpv3-hero-actions' },
          h(Button, { variant: 'primary', icon: 'play', disabled: playAllBusy, onClick: function () { playWholePlaylist(false) } }, t('page.playAll')),
          h(Button, { variant: 'ghost', icon: 'shuffle', disabled: playAllBusy, onClick: function () { playWholePlaylist(true) } }, t('p3.shuffle')),
          h(Button, { variant: 'ghost', icon: 'refresh', onClick: function () { void openOnlinePlaylist(collection, true, props.route.source) } }, t('p3.reload')),
          collection && !ownLiked && collection.isOwned !== true ? h(P3SubscribeButton, { provider: props.route.source, type: 'playlist', id: collection.id }) : null,
          h('div', { className: 'mpv3-hero-search' }, p3PlaylistSearchRow({ value: searchQuery, onChange: setSearchQuery, matched: shownItems.length, total: items.length, loading: searchLoading })),
        ),
      }),
    ),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: {},
    onRemove: canRemove ? removeTrack : undefined,
    // 点任意一行：取整张歌单后从这首起播（和 Folia 的集合队列一致）。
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

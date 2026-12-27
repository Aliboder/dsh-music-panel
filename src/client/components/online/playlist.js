/**
 * 在线歌单：分页缓存、预取、打开/关闭与滚动加载。
 */

// 对齐 Folia accounts[providerId]。路由在外壳 effect 之前就会渲染，不能直接读上一个平台的歌单。
function playlistAccountReady(state, provider) {
  var info = state.providers[provider]
  return !!info && info.loggedIn === true && info.status !== 'unknown' && info.hydration !== 'loading'
}

// null 表示当前来源尚无可读的歌单快照，[] 表示该来源的列表为空。
function myPlaylistsFor(state, provider) {
  return state.playlistsProvider === provider && playlistAccountReady(state, provider) ? state.playlists : null
}

function clearMyPlaylists() {
  playlistLoadToken += 1
  if (playlistRetryTimer !== null) clearTimeout(playlistRetryTimer)
  playlistRetryTimer = null
  playlistRetryCount = 0
  onlineStore.set({ playlists: [], playlistsPhase: 'idle', playlistsRefreshing: false, playlistsProvider: '', authExpired: '' })
}

async function loadMyPlaylists(provider) {
  var snapshot = onlineStore.get()
  var target = provider || snapshot.provider
  if (snapshot.provider !== target || !playlistAccountReady(snapshot, target)) return
  var owner = onlineAccountSession(target)
  var token = (playlistLoadToken += 1)
  function isCurrent() {
    var state = onlineStore.get()
    return token === playlistLoadToken && state.provider === target && state.playlistsProvider === target && onlineSessionCurrent(owner)
  }
  var keep = snapshot.playlistsProvider === target && snapshot.playlists.length > 0
  onlineStore.set(
    keep
      ? { playlistsPhase: 'ready', playlistsRefreshing: true, playlistsProvider: target, error: '' }
      : { playlistsPhase: 'loading', playlistsRefreshing: false, playlistsProvider: target, playlists: [] },
  )
  try {
    var body = await getJson(API + 'online/my-playlists?provider=' + encodeURIComponent(target))
    if (!isCurrent()) return
    var incoming = Array.isArray(body.playlists) ? body.playlists : []
    playlistRetryCount = 0
    if (playlistRetryTimer !== null) {
      clearTimeout(playlistRetryTimer)
      playlistRetryTimer = null
    }
    var current = onlineStore.get()
    onlineStore.set({
      playlistsPhase: 'ready',
      playlistsRefreshing: false,
      playlistsProvider: target,
      playlists: keep ? mergePlaylists(current.playlists, incoming) : incoming,
      error: '',
      authExpired: '',
    })
  } catch (error) {
    if (!isCurrent()) return
    var state = onlineStore.get()
    if (state.playlistsProvider === target && (state.playlists || []).length > 0) {
      // Stale-while-revalidate: keep the last good list visible.
      var message = errorText(error)
      onlineStore.set({
        playlistsPhase: 'ready',
        playlistsRefreshing: false,
        error: message,
        authExpired: isAuthError(message) ? target : '',
      })
    } else {
      onlineStore.set({
        playlistsPhase: 'error',
        playlistsRefreshing: false,
        playlistsProvider: target,
        playlists: [],
        error: errorText(error),
        authExpired: isAuthError(errorText(error)) ? target : '',
      })
      // At app start the provider's session may still be restoring when the first
      // collection read lands. Retry twice automatically; the manual button remains.
      if (playlistAccountReady(state, target) && playlistRetryTimer === null && playlistRetryCount < 2) {
        playlistRetryCount += 1
        playlistRetryTimer = setTimeout(function () {
          playlistRetryTimer = null
          if (isCurrent()) void loadMyPlaylists(target)
        }, 1200 * playlistRetryCount)
      }
    }
  }
}

function playlistCacheKey(provider, id) {
  return String(provider || '') + ':' + String(id || '')
}

function accountLikedPlaylist(provider, id) {
  var state = onlineStore.get()
  if (state.playlistsProvider !== provider) return null
  return state.playlists.find(function (item) {
    return item.isLike === true && (!item.provider || item.provider === provider) &&
      (id === undefined || String(item.id) === String(id))
  }) || null
}

// 让已经发出的页也失效。完成时只有仍在表中的请求才可以回填缓存。
function invalidatePlaylistPages(provider, id) {
  var prefix = playlistCacheKey(provider, id)
  if (id === undefined) {
    playlistCache.forEach(function (_, key) { if (key.startsWith(prefix)) playlistCache.delete(key) })
  } else {
    playlistCache.delete(prefix)
    prefix += '|'
  }
  playlistInflight.forEach(function (_, key) { if (key.startsWith(prefix)) playlistInflight.delete(key) })
}

// 写入可能晚于切页、关页或换号。只更新原账号的目标，不能把用户带回原来的页面。
function playlistRowKey(song, provider) {
  return song?.collectionRowId != null ? 'row:' + song.collectionRowId : onlineSongKey(song, provider)
}

function playlistSnapshot(hit, provider, stamp) {
  if (!hit || hit.owner !== onlineAccountSession(provider) || hit.stamp !== stamp ||
      (!stamp && Date.now() - hit.at >= PLAYLIST_CACHE_TTL)) return null
  return mpLibraryTools().readCollectionTrackSnapshot(hit.snapshot, stamp || hit.at)
}

function savePlaylistSnapshot(provider, id, state) {
  var hit = playlistCache.get(playlistCacheKey(provider, id))
  if (!hit || hit.owner !== onlineAccountSession(provider) || typeof mpLibraryTools !== 'function') return
  hit.snapshot = mpLibraryTools().createCollectionTrackSnapshot({
    items: state.playlistSongs, nextOffset: state.playlistNextOffset, total: state.playlistTrackCount, hasMore: state.playlistHasMore,
  }, hit.stamp || hit.at)
  hit.trackCount = state.playlistTrackCount
}

function refreshChangedOnlinePlaylist(owner, playlist, removed, deferSummary) {
  if (!onlineSessionCurrent(owner)) return
  var provider = owner.provider
  var key = playlistCacheKey(provider, playlist.id)
  var old = playlistCache.get(key)
  invalidatePlaylistPages(provider, playlist.id)
  var current = onlineStore.get()
  if (current.provider !== provider) return
  if (!deferSummary && current.playlistsProvider === provider) void loadMyPlaylists(provider)
  if (removed && String(current.playlistId) === String(playlist.id) && current.playlistPhase === 'ready') {
    // 云端确认后，已读列表原地更新。作废旧分页请求，按实际删除行数回退游标。
    playlistViewVersion += 1
    playlistResume = null
    var deleted = old?.owner === owner && old.deleted || new Set()
    deleted.add(playlistRowKey(removed, provider))
    var songs = current.playlistSongs.filter(function (row) {
      return !deleted.has(playlistRowKey(row, provider)) && !deleted.has(onlineSongKey(row, provider))
    })
    playlistCache.set(key, { owner: owner, deleted: deleted, at: Date.now(), pages: {}, stamp: old?.stamp || 0 })
    trimPlaylistCache()
    var count = current.playlistSongs.length - songs.length
    onlineStore.set({
      playlistSongs: songs, playlistTrackCount: Math.max(songs.length, (current.playlistTrackCount || 0) - count),
      playlistNextOffset: Math.max(0, (current.playlistNextOffset || 0) - count),
      playlistLoadingMore: false, playlistRefreshing: false, playlistPageError: '',
    })
    savePlaylistSnapshot(provider, playlist.id, onlineStore.get())
    return
  }
  if (String(current.playlistId) === String(playlist.id)) return openOnlinePlaylist(playlist, true, provider)
}

function invalidateProviderPlaylists(provider) {
  invalidatePlaylistPages(provider)
  var state = onlineStore.get()
  if (state.provider === provider) closeOnlinePlaylist()
  if (state.playlistsProvider === provider) clearMyPlaylists()
}

function refreshAccountLikedList(provider) {
  var liked = accountLikedPlaylist(provider)
  var state = onlineStore.get()
  if (!liked) return
  invalidatePlaylistPages(provider, liked.id)
  if (state.provider !== provider) return
  if (String(state.playlistId) === String(liked.id)) void openOnlinePlaylist(liked, true, provider, true)
  void loadMyPlaylists(provider)
}

// 平台确认后就地增删。歌单变动会移动后续分页的边界，不能继续使用旧页和原来的偏移量。
function commitLikedTrack(provider, track, on) {
  var state = onlineStore.get()
  var liked = accountLikedPlaylist(provider)
  invalidatePlaylistPages(provider, liked ? liked.id : undefined)
  if (!liked) return
  var active = state.provider === provider && String(state.playlistId) === String(liked.id)
  var count = Math.max(0, Number(liked.trackCount || 0) + (on ? 1 : -1))
  var patch = {}
  if (active && state.playlistPhase === 'ready') {
    playlistViewVersion += 1
    playlistResume = null
    var id = likeMediaId(provider, track.onlineId || track.path)
    var rows = state.playlistSongs.filter(function (row) { return likeMediaId(provider, onlineSongKey(row, provider)) !== id })
    if (on) rows.unshift(Object.assign({}, track, { id: id, provider: provider }))
    var delta = rows.length - state.playlistSongs.length
    if (!state.playlistHasMore) count = rows.length
    else count = Math.max(count, rows.length)
    patch.playlistSongs = rows
    patch.playlistTrackCount = count
    // 新增可能排在末尾，保留原游标。若排在开头，下一页的重叠项由合并去重。
    patch.playlistNextOffset = Math.max(0, state.playlistNextOffset + Math.min(0, delta))
    patch.playlistLoadingMore = false
    patch.playlistRefreshing = false
    patch.playlistPageError = ''
  }
  playlistLoadToken += 1
  patch.playlistsRefreshing = false
  patch.playlists = state.playlists.map(function (row) {
    return row === liked ? Object.assign({}, row, { trackCount: count }) : row
  })
  onlineStore.set(patch)
  if (active && state.playlistPhase !== 'ready') void openOnlinePlaylist(liked, true, provider)
}

// 分页只能证明页面中出现的歌曲被收藏。删除红心需要完整的 ID 列表或逐首核对。
function mergeLikedPage(read, songs, previous) {
  if (!read || !likeAccountCurrent(read.account)) return songs
  var account = read.account
  var idOf = function (song) { return likeMediaId(account.provider, onlineSongKey(song, account.provider)) }
  applyOnlineLikeRead(read, songs.map(idOf).filter(Boolean), false)
  var rows = songs.filter(function (song) { return account.ids.has(idOf(song)) })
  if (!previous || !previous.length) return rows
  // 首屏重载遇到平台写入延迟时，保留刚刚在本页确认的收藏。窗口同 Folia keptAfterRead 的 PRESS_GRACE_MS。
  var present = new Set(rows.map(idOf))
  var added = previous.filter(function (song) {
    var id = idOf(song)
    return !present.has(id) && account.ids.has(id) && account.presses.touchedSince(id, read.beganAt - 5000)
  })
  return added.concat(rows)
}

// ID 快照有时晚于歌曲详情返回。补上这段时间内从平台确认的取消，保留未被本次读取覆盖的曲目。
function removeMissingLikedRows(account, before) {
  var state = onlineStore.get()
  if (state.provider !== account.provider || state.playlistPhase !== 'ready' ||
    !accountLikedPlaylist(account.provider, state.playlistId)) return
  var rows = state.playlistSongs.filter(function (song) {
    var id = likeMediaId(account.provider, onlineSongKey(song, account.provider))
    return !before.has(id) || account.ids.has(id)
  })
  var removed = state.playlistSongs.length - rows.length
  if (!removed) return
  onlineStore.set({
    playlistSongs: rows,
    playlistTrackCount: Math.max(rows.length, state.playlistTrackCount - removed),
    playlistNextOffset: Math.max(0, state.playlistNextOffset - removed),
  })
}

function trimPlaylistCache() {
  if (playlistCache.size <= 24) return
  var old = []
  playlistCache.forEach(function (value, key) {
    old.push({ key: key, at: value.at || 0 })
  })
  old
    .sort(function (left, right) {
      return left.at - right.at
    })
    .slice(0, playlistCache.size - 24)
    .forEach(function (row) {
      playlistCache.delete(row.key)
    })
}

var PLAYLIST_PAGE_SIZE = 100
/** A page that never lands must not leave the page on skeletons for good (Host is bounded too). */
var PLAYLIST_REQUEST_TIMEOUT_MS = 20000

function playlistPageOf(hit, offset) {
  if (!hit || !hit.pages) return null
  return hit.pages[String(offset)] || null
}

/**
 * One song's identity inside a Host playlist answer.
 *
 * The Host answers shaped rows (`provider` + `id`); a client track carries `path`. The
 * per-page dedupe and the page merge must key on the same thing — the merge used to read
 * `path` off rows that never had one, so a repeated page was appended as if it were new
 * (the duplicated KuGou playlist). React also keys rows by this, so equal keys are a
 * rendering bug on their own.
 */
function onlineSongKey(song, provider) {
  if (!song || typeof song !== 'object') return ''
  if (typeof song.path === 'string' && song.path !== '') return song.path
  var id = String(song.id || song.onlineId || '')
  if (id === '') return ''
  var owner = String(song.provider || provider || '')
  return 'online:' + owner + ':' + id
}

/** One row per song, in upstream order: a playlist row repeated in the answer is one entry. */
function onlineSongsUnique(list, provider) {
  var seen = {}
  var out = []
  ;(list || []).forEach(function (song) {
    var key = playlistRowKey(song, provider)
    if (key !== '') {
      if (seen[key] === true) return
      seen[key] = true
    }
    out.push(song)
  })
  return out
}

/**
 * One page from the Host. The cache stores pages, never a synthetic full list;
 * a playlist of 10k tracks must not allocate 10k rows to paint the first screen.
 */
function fetchPlaylistPage(provider, id, offset, force, stamp) {
  var owner = onlineAccountSession(provider)
  var key = playlistCacheKey(provider, id)
  var inflightKey = key + '|' + owner.serial + '|' + String(offset) + '|' + (stamp || 0)
  if (!force && playlistInflight.has(inflightKey)) return playlistInflight.get(inflightKey)
  var controller = typeof AbortController !== 'undefined' ? new AbortController() : null
  var timer =
    controller === null
      ? null
      : setTimeout(function () {
          controller.abort()
        }, PLAYLIST_REQUEST_TIMEOUT_MS)
  var request = getJson(
    API +
      'online/playlist-songs?provider=' +
      encodeURIComponent(provider) +
      '&id=' +
      encodeURIComponent(id) +
      '&limit=' +
      String(PLAYLIST_PAGE_SIZE) +
      '&offset=' +
      String(offset),
    controller === null ? undefined : { signal: controller.signal },
  )
    .catch(function (error) {
      // An aborted page becomes a visible error with its retry, not an endless skeleton.
      if (error && error.name === 'AbortError') throw new Error(t('p3.requestTimeout'))
      throw error
    })
    .then(function (body) {
      var previous = playlistCache.get(key)
      var hit = previous?.owner === owner ? previous : { owner: owner, pages: {}, at: 0 }
      var raw = Array.isArray(body.songs) ? body.songs : []
      var songs = onlineSongsUnique(raw, provider)
      if (hit.deleted) songs = songs.filter(function (song) {
        return !hit.deleted.has(playlistRowKey(song, provider)) && !hit.deleted.has(onlineSongKey(song, provider))
      })
      var page = {
        songs: songs,
        filtered: raw.length > 0 && !songs.length,
        name: body.name || '',
        description: typeof body.description === 'string' ? body.description.trim() : '',
        cover: body.cover || '',
        trackCount: Number(body.trackCount) || 0,
        hasMore: body.hasMore === true,
        nextOffset: Number(body.nextOffset) || offset + raw.length,
      }
      if (playlistInflight.get(inflightKey) !== request || !onlineSessionCurrent(owner)) return page
      if (!offset) {
        hit.stamp = Number(stamp) || 0
        hit.pages = {}
        hit.snapshot = null
      }
      hit.pages = hit.pages || {}
      hit.pages[String(offset)] = page
      hit.name = page.name || hit.name || ''
      hit.cover = page.cover || hit.cover || ''
      hit.trackCount = page.trackCount || hit.trackCount || 0
      hit.at = Date.now()
      playlistCache.set(key, hit)
      trimPlaylistCache()
      return page
    })
    .finally(function () {
      if (timer !== null) clearTimeout(timer)
      if (playlistInflight.get(inflightKey) === request) playlistInflight.delete(inflightKey)
    })
  playlistInflight.set(inflightKey, request)
  return request
}

/** Warm the first page when the pointer/focus reaches a playlist nav item. */
function prefetchOnlinePlaylist(playlist) {
  if (!playlist || !playlist.id) return
  if (playlist.isLike) return
  var provider = onlineStore.get().provider
  var key = playlistCacheKey(provider, playlist.id)
  var hit = playlistCache.get(key)
  if (hit && hit.owner === onlineAccountSession(provider) && hit.stamp === (Number(playlist.tracksUpdatedAt) || 0)
      && (hit.snapshot || playlistPageOf(hit, 0)) && Date.now() - hit.at < PLAYLIST_CACHE_TTL) return
  if (hit && (hit.owner !== onlineAccountSession(provider) || hit.stamp !== (Number(playlist.tracksUpdatedAt) || 0))) invalidatePlaylistPages(provider, playlist.id)
  void fetchPlaylistPage(provider, playlist.id, 0, false, playlist.tracksUpdatedAt).catch(function () {
    // Prefetch is best effort.
  })
}

async function openOnlinePlaylist(playlist, force, providerOverride, alreadySynced) {
  if (!playlist || !playlist.id) return
  // The page can mount before p3-shell's route effect has synced provider. Fetching
  // with the stale default (netease) and then dropping the answer because the store
  // now says qq left playlistPhase='loading' forever. Adopt the route's provider first.
  var provider = String(
    providerOverride
    || playlist.provider
    || playlist.onlineProvider
    || onlineStore.get().provider
    || '',
  )
  if (provider === '') return
  var previous = onlineStore.get()
  var liked = accountLikedPlaylist(provider, playlist.id)
  var account = liked && onlineLikeAccount(provider)
  var read = account && beginOnlineLikeRead(account)
  playlistResume = null
  var version = ++playlistViewVersion
  var key = playlistCacheKey(provider, playlist.id)
  var reload = force === true || !!liked
  if (reload) invalidatePlaylistPages(provider, playlist.id)
  if (account && !alreadySynced) void loadLikedIds(provider, { force: force === true }).catch(function () {})
  var keep = reload && previous.provider === provider && String(previous.playlistId) === String(playlist.id) && previous.playlistPhase === 'ready'
  var hit = playlistCache.get(key)
  var stamp = Number(playlist.tracksUpdatedAt) || 0
  var owner = onlineAccountSession(provider)
  if (hit && (hit.owner !== owner || hit.stamp !== stamp ||
      (!stamp && playlist.trackCount && hit.trackCount && !hit.deleted && Number(playlist.trackCount) !== hit.trackCount))) {
    invalidatePlaylistPages(provider, playlist.id)
    hit = null
  }
  var snapshot = playlistSnapshot(hit, provider, stamp)
  var first = snapshot ? { songs: snapshot.tracks, nextOffset: snapshot.nextOffset, hasMore: snapshot.hasMore } : playlistPageOf(hit, 0)
  var fresh = !!snapshot || Boolean(first && Date.now() - (hit.at || 0) < PLAYLIST_CACHE_TTL)
  onlineStore.set(keep ? { playlistRefreshing: true, playlistLoadingMore: false, playlistPageError: '' } : {
    ...(onlineStore.get().provider === provider ? {} : { provider: provider }),
    playlistId: playlist.id,
    playlistDescription: first?.description || playlist.description || '',
    playlistName: (first && first.name) || playlist.name || (hit && hit.name) || '',
    playlistPhase: first ? 'ready' : 'loading',
    playlistSongs: first ? first.songs : (hit && Array.isArray(hit.songs) ? hit.songs : []),
    playlistTrackCount: (hit && hit.trackCount) || (playlist && playlist.trackCount) || 0,
    playlistHasMore: first ? first.hasMore === true : false,
    playlistNextOffset: first ? first.nextOffset : 0,
    playlistLoadingMore: false,
    playlistPageError: '',
    playlistRefreshing: false,
  })
  if (fresh && force !== true) return
  if (hit) onlineStore.set({ playlistRefreshing: true })
  try {
    var page = await fetchPlaylistPage(provider, playlist.id, 0, reload, stamp)
    var state = onlineStore.get()
    if (!onlineSessionCurrent(owner) || version !== playlistViewVersion || String(state.playlistId) !== String(playlist.id) || state.provider !== provider) return
    var rows = mergeLikedPage(read, page.songs, keep && previous.playlistSongs)
    onlineStore.set({
      playlistPhase: 'ready',
      playlistRefreshing: false,
      ...(String(playlist.id).startsWith('listening-rank-') ? { playlists: (state.playlists || []).map(function (card) {
        return card.id === playlist.id ? Object.assign({}, card, { cover: page.cover || card.cover, trackCount: rows.length }) : card
      }) } : {}),
      playlistDescription: page.description || playlist.description || '',
      playlistName: page.name || playlist.name || '',
      playlistSongs: rows,
      playlistTrackCount: liked && !page.hasMore ? rows.length : page.trackCount || playlist.trackCount || 0,
      playlistHasMore: page.hasMore === true,
      playlistNextOffset: page.nextOffset,
      playlistLoadingMore: false,
      playlistPageError: '',
      error: '',
    })
    savePlaylistSnapshot(provider, playlist.id, onlineStore.get())
  } catch (error) {
    var current = onlineStore.get()
    if (version !== playlistViewVersion || String(current.playlistId) !== String(playlist.id) || current.provider !== provider) return
    if (first || keep) {
      onlineStore.set({ playlistPhase: 'ready', playlistRefreshing: false, error: errorText(error) })
      if (keep) showToast(errorText(error))
    } else {
      onlineStore.set({ playlistPhase: 'error', playlistRefreshing: false, playlistSongs: [], error: errorText(error) })
    }
  }
}

// 滚动、搜索和点播共用当前视图及其原始游标，旧请求不得回填新歌单。
var playlistMoreFlight = null
var playlistSync = null
var playlistResume = null

async function loadMoreOnlinePlaylist() {
  if (playlistSync && playlistSync.version === playlistViewVersion) return playlistSync.promise
  if (playlistResume && playlistResume.version === playlistViewVersion) return syncPlaylistPages(playlistResume.append)
  if (playlistMoreFlight && playlistMoreFlight.version === playlistViewVersion) return playlistMoreFlight.promise
  var job = { version: playlistViewVersion }
  playlistMoreFlight = job
  job.promise = readNextPlaylistPage().finally(function () {
    if (playlistMoreFlight === job) playlistMoreFlight = null
  })
  return job.promise
}

function syncPlaylistPages(append, cancelled) {
  var state = onlineStore.get()
  if (!state.playlistHasMore || state.playlistRefreshing || state.playlistPhase !== 'ready') return Promise.resolve()
  var version = playlistViewVersion
  var owner = onlineAccountSession(state.provider)
  if (playlistSync && playlistSync.version === version) {
    if (append) playlistSync.append = append
    if (cancelled) playlistSync.cancelled = cancelled
    return playlistSync.promise
  }
  var provider = state.provider
  var id = state.playlistId
  if (!append && playlistResume && playlistResume.version === version) append = playlistResume.append
  playlistResume = null
  var job = { version: version, append: append, cancelled: cancelled }
  var delivered = state.playlistSongs.length
  function stale() {
    var now = onlineStore.get()
    return !onlineSessionCurrent(owner) || version !== playlistViewVersion || now.provider !== provider || now.playlistId !== id ||
      (!job.append && job.cancelled && job.cancelled())
  }
  function deliver(items) {
    if (job.append && items.length > delivered && !job.append(p3OnlineTrackList(items.slice(delivered)))) job.append = null
    delivered = items.length
  }
  playlistSync = job
  job.promise = (async function () {
    if (playlistMoreFlight && playlistMoreFlight.version === version) await playlistMoreFlight.promise
    if (stale()) return
    var current = onlineStore.get()
    deliver(current.playlistSongs)
    if (!current.playlistHasMore) return
    onlineStore.set({ playlistLoadingMore: true, playlistPageError: '' })
    var account = accountLikedPlaylist(provider, id) && onlineLikeAccount(provider)
    var result = await mpLibraryTools().syncRemainingCollectionPages({
      initialItems: current.playlistSongs, startOffset: current.playlistNextOffset,
      total: current.playlistTrackCount || undefined,
      getKey: function (song) { return playlistRowKey(song, provider) },
      isCancelled: stale,
      fetchPage: async function (offset) {
        var read = account && beginOnlineLikeRead(account)
        var page = await fetchPlaylistPage(provider, id, offset, false)
        // 上游同步器会把空页当作中断。被删除记录占满整页时，按原始游标继续。
        while (!stale() && page.filtered && page.hasMore && page.nextOffset > offset) {
          offset = page.nextOffset
          page = await fetchPlaylistPage(provider, id, offset, false)
        }
        return { items: stale() ? [] : mergeLikedPage(read, page.songs),
          hasMore: page.hasMore, nextOffset: page.nextOffset }
      },
      onPage: function (items, offset, more) {
        if (stale()) return
        onlineStore.set({ playlistSongs: items, playlistNextOffset: offset, playlistHasMore: more,
          playlistTrackCount: more ? Math.max(current.playlistTrackCount, items.length) : items.length })
        savePlaylistSnapshot(provider, id, onlineStore.get())
        deliver(items)
      },
    })
    if (stale()) return
    if (result.status === 'failed') throw result.error
    if (!result.whole) throw new Error(t('batch.partialPlaylist'))
    onlineStore.set({ playlistHasMore: false, playlistTrackCount: result.items.length })
    savePlaylistSnapshot(provider, id, onlineStore.get())
  })().catch(function (error) {
    if (stale()) return
    playlistResume = { version: version, append: job.append }
    onlineStore.set({ playlistPageError: errorText(error) })
    showToast(errorText(error))
  }).finally(function () {
    if (playlistSync === job) {
      playlistSync = null
      if (playlistViewVersion === version) onlineStore.set({ playlistLoadingMore: false })
    }
  })
  return job.promise
}

async function readNextPlaylistPage() {
  var state = onlineStore.get()
  if (!state.playlistId || state.playlistPhase !== 'ready' || state.playlistHasMore !== true || state.playlistLoadingMore === true || state.playlistRefreshing) return
  var provider = state.provider
  var id = state.playlistId
  var version = playlistViewVersion
  var account = accountLikedPlaylist(provider, id) && onlineLikeAccount(provider)
  var read = account && beginOnlineLikeRead(account)
  var owner = onlineAccountSession(provider)
  var offset = Number(state.playlistNextOffset) || 0
  onlineStore.set({ playlistLoadingMore: true, playlistPageError: '' })
  try {
    var page = await fetchPlaylistPage(provider, id, offset, false)
    var current = onlineStore.get()
    if (!onlineSessionCurrent(owner) || version !== playlistViewVersion || String(current.playlistId) !== String(id) || current.provider !== provider) return
    // Key on the provider song id (see onlineSongKey): Host rows carry no path, so the old
    // key never matched and a repeated page was appended a second time.
    var seen = {}
    var merged = (current.playlistSongs || []).slice()
    merged.forEach(function (song) { seen[playlistRowKey(song, provider)] = true })
    mergeLikedPage(read, page.songs || []).forEach(function (song) {
      var key = playlistRowKey(song, provider)
      if (key !== '') {
        if (seen[key] === true) return
        seen[key] = true
      }
      merged.push(song)
    })
    // A cursor that does not move forward can only repeat the same page: stop instead of
    // letting the list grow identical rows forever.
    var nextOffset = Number(page.nextOffset) || offset + page.songs.length
    if (nextOffset <= offset) nextOffset = offset + page.songs.length
    onlineStore.set({
      playlistSongs: merged,
      playlistTrackCount: account || playlistCache.get(playlistCacheKey(provider, id))?.deleted ? (page.hasMore ? Math.max(current.playlistTrackCount, merged.length) : merged.length) : page.trackCount || current.playlistTrackCount || merged.length,
      playlistHasMore: page.hasMore === true && nextOffset > offset,
      playlistNextOffset: nextOffset,
      playlistLoadingMore: false,
      playlistPageError: '',
    })
    savePlaylistSnapshot(provider, id, onlineStore.get())
  } catch (error) {
    var latest = onlineStore.get()
    if (version !== playlistViewVersion || String(latest.playlistId) !== String(id) || latest.provider !== provider) return
    onlineStore.set({ playlistLoadingMore: false, playlistPageError: errorText(error) })
  }
}

function closeOnlinePlaylist() {
  playlistViewVersion += 1
  playlistResume = playlistSync = playlistMoreFlight = null
  onlineStore.set({
    playlistId: '',
    playlistName: '',
    playlistDescription: '',
    playlistSongs: [],
    playlistTrackCount: 0,
    playlistHasMore: false,
    playlistNextOffset: 0,
    playlistLoadingMore: false,
    playlistPageError: '',
    playlistPhase: 'idle',
  })
}

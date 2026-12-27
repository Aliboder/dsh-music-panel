/**
 * 面板数据层的歌单上下文与专辑/歌手/歌单描述符。
 */

/* ============================================================
   selection / playback / menus
   ============================================================ */

function p3SelectTrack(list, track, additive, extend) {
  selectTrackIn(list || [], track, additive === true, extend)
}

/**
 * 正在浏览的播放列表（歌单页）的定位信息；不在歌单页时返回 null。
 * 只记歌单页，因为「定位歌曲」要回到用户实际选择的那张歌单，而不是最近播放。
 */
function p3ActivePlaylistContext() {
  var route = p3RouteStore.get()
  if (!route || route.page !== 'playlist') return null
  if (route.source === 'local') {
    var local = playlistById(route.param)
    if (!local) return null
    return p3PlaylistDescriptor(local, '')
  }
  var collection = p3Collection.get().playlist
  var store = onlineStore.get()
  var id = String((collection && collection.id) || store.playlistId || route.param || '')
  if (id === '') return null
  var name = String((collection && collection.name) || store.playlistName || '')
  return p3PlaylistDescriptor({ id: id, name: name }, route.source)
}

function p3PlaylistContextFromTrack(track) {
  var raw = track && track.sourcePlaylist
  if (!raw || typeof raw !== 'object') return null
  if (raw.type && raw.type !== 'playlist') return null
  var id = String(raw.id || raw.param || '')
  if (id === '') return null
  var provider = raw.source === 'online' || raw.provider || raw.onlineProvider
    ? String(raw.provider || raw.onlineProvider || (track && track.onlineProvider) || '')
    : ''
  return p3PlaylistDescriptor(Object.assign({}, raw, { id: id }), provider)
}

/**
 * Resolve the playlist a queue item came from, in order of confidence:
 * 1. the provenance stamped on the queue item;
 * 2. the playlist page currently open, if it contains the item;
 * 3. a local playlist that still contains the item.
 * Online playlists without a stamp cannot be inferred without re-querying the account.
 */
function p3SourcePlaylistOf(track) {
  if (!track || typeof track !== 'object') return null
  var stamped = p3PlaylistContextFromTrack(track)
  if (stamped !== null) return stamped
  var route = p3RouteStore.get()
  if (route && route.page === 'playlist') {
    var active = p3ActivePlaylistContext()
    if (active !== null) {
      var paths = p3CurrentPaths(route, libraryStore.get(), onlineStore.get(), prefsStore.get())
      if (paths.indexOf(track.path) >= 0) return active
    }
  }
  if (!track.onlineProvider || track.libraryScope || track.onlineProvider !== 'navidrome' && track.onlineProvider !== 'fnmusic') {
    var playlists = libraryStore.get().playlists || []
    for (var i = 0; i < playlists.length; i += 1) {
      var playlist = playlists[i]
      if (playlist && Array.isArray(playlist.trackPaths) && playlist.trackPaths.indexOf(track.path) >= 0) {
        if (track.onlineProvider && track.libraryScope) {
          var match = (playlist.onlineEntries || []).find(function (row) {
            return row.provider === track.onlineProvider && row.id === String(track.onlineId) && row.libraryScope === track.libraryScope
          })
          if (!match) continue
        }
        return p3PlaylistDescriptor(playlist, '')
      }
    }
  }
  return null
}

function p3LocalAlbumDescriptor(album) {
  return {
    type: 'album',
    source: 'local',
    id: album.key,
    param: album.key,
    name: album.name || '',
    artist: album.artist || '',
    year: Number(album.year) || 0,
    coverTrack: album.coverTrack || null,
    trackCount: Array.isArray(album.tracks) ? album.tracks.length : 0,
  }
}

function p3LocalAlbumDescriptorForTrack(track) {
  return {
    type: 'album',
    source: 'local',
    id: p3LocalAlbumKey(track),
    param: p3LocalAlbumKey(track),
    name: track.album || t('page.unknownAlbum'),
    artist: track.artist || t('page.unknownArtist'),
    year: Number(track.year) || 0,
    coverTrack: track,
    trackCount: 0,
  }
}

function p3LocalArtistDescriptor(artist) {
  return {
    type: 'artist',
    source: 'local',
    id: artist.id || artist.name,
    param: artist.id || artist.name,
    name: artist.name || '',
    artist: artist.name || '',
    coverTrack: artist.coverTrack || null,
    trackCount: Array.isArray(artist.tracks) ? artist.tracks.length : 0,
  }
}

function p3OnlineAlbumDescriptor(provider, album) {
  var raw = album !== null && typeof album === 'object' ? album : {}
  var id = String(raw.albumId || raw.albummid || raw.id || raw.key || '')
  var name = String(raw.album || raw.name || raw.title || '')
  var artist = String(raw.artist || raw.artistName || raw.singername || '')
  return {
    type: 'album',
    source: 'online',
    provider: provider,
    onlineProvider: provider,
    id: id,
    param: provider + ':' + id,
    albumId: id,
    album: name,
    name: name,
    artist: artist,
    coverUrl: String(raw.coverUrl || raw.cover || raw.picUrl || ''),
    coverArtId: String(raw.coverArtId || ''),
    trackCount: Number(raw.trackCount || raw.songCount || 0) || 0,
  }
}

function p3OnlineArtistDescriptor(provider, artist) {
  var raw = artist !== null && typeof artist === 'object' ? artist : {}
  var name = String(raw.artist || raw.name || '')
  var id = String(raw.artistId || raw.id || '')
  return {
    type: 'artist',
    source: 'online',
    provider: provider,
    onlineProvider: provider,
    id: id || name,
    param: provider + ':' + name,
    artist: name,
    name: name,
    artistId: id,
    coverUrl: String(raw.coverUrl || raw.cover || ''),
  }
}

function p3PlaylistParamMatches(param, id) {
  var value = String(param || '')
  var wanted = String(id || '')
  if (wanted === '') return false
  return value === wanted || value.slice(-(wanted.length + 1)) === ':' + wanted
}

function p3PlaylistDescriptor(playlist, provider) {
  var item = playlist || {}
  var online = provider || item.onlineProvider || item.provider
  if (online && online !== 'local') {
    return {
      type: 'playlist',
      source: 'online',
      provider: online,
      onlineProvider: online,
      id: String(item.id || ''),
      param: String(item.id || ''),
      name: item.name || '',
      cover: item.cover || item.coverUrl || '',
      coverUrl: item.coverUrl || item.cover || '',
      trackCount: Number(item.trackCount) || 0,
      ...(Number(item.tracksUpdatedAt) > 0 ? { tracksUpdatedAt: Number(item.tracksUpdatedAt) } : {}),
      isOwned: item.isOwned === true,
      kind: item.kind || '',
    }
  }
  return {
    type: 'playlist',
    source: 'local',
    id: String(item.id || ''),
    param: String(item.id || ''),
    name: item.name || '',
    cover: item.cover || '',
    trackCount: Number(item.trackCount) || 0,
    ...(Number(item.tracksUpdatedAt) > 0 ? { tracksUpdatedAt: Number(item.tracksUpdatedAt) } : {}),
  }
}

// Folia catalogRefs.ts 使用专辑/歌手引用定位。展示 ID（尤其是 QQ 的数字 ID）不能用作 mid。
function p3CatalogSong(track, provider) {
  function target(kind, raw, name, fallbackId) {
    var id = String(raw?.id || fallbackId || '').trim()
    var valid = id && raw?.ref !== false && !(provider === 'qq' && /^\d+$/.test(id))
    return {
      id: id, name: String(raw?.name || name || ''),
      catalogRef: valid ? { providerId: provider, kind: kind, id: id } : undefined,
    }
  }
  return {
    sourceRef: { kind: 'online', providerId: provider },
    album: target('album', track.albumDetail, track.album, track.albumId),
    artists: (track.artistsDetail || []).map(function (artist) { return target('artist', artist) }),
  }
}

// 一次点击只允许打开一个目标。账号切换、返回、换页或再次点击都会让旧结果失效。
var p3CatalogClick = 0
async function p3OpenSongTarget(track, kind, name) {
  var click = ++p3CatalogClick
  var provider = track.onlineProvider
  var caps = p3SourceCaps(provider)
  var album = kind === 'album'
  if (caps[album ? 'albums' : 'artists'] === false) {
    showToast(t(album ? 'online.albumUnsupported' : 'online.artistUnsupported'))
    return
  }
  var song = p3CatalogSong(track, provider)
  var slot = album ? -1 : song.artists.findIndex(function (artist) { return artist.name.trim() === name.trim() })
  var requested = album ? song.album : song.artists[slot] || { name: name, id: '' }
  var target = requested
  var id = requested.catalogRef?.id || ''
  var invalidRef = album ? track.albumDetail?.ref === false : track.artistsDetail?.[slot]?.ref === false
  var needsRef = invalidRef || provider === 'qq' || provider === 'bodian' || provider === 'qishui'
  var canRead = track.onlineId && (caps.songDetail === true || (provider === 'qq' && caps.songDetail !== false))
  if (!id && canRead) {
    var route = p3RouteStore.get()
    var session = onlineAccountSession(provider)
    var songId = String(track.onlineId)
    function active() {
      return click === p3CatalogClick && route === p3RouteStore.get() && onlineSessionCurrent(session)
    }
    var pending = session.catalogRequest
    try {
      if (!pending || pending.id !== songId) {
        pending = { id: songId, promise: getJson(API + 'online/song-detail?catalog=1&provider=' +
          encodeURIComponent(provider) + '&id=' + encodeURIComponent(songId)) }
        session.catalogRequest = pending
      }
      var body = await pending.promise
      if (!active()) return
      var detail = body.song
      if (body.provider !== provider || detail && (detail.provider !== provider || String(detail.id) !== songId)) {
        showToast(t('online.catalogMissing'))
        return
      }
      if (detail) {
        var resolved = p3CatalogSong(detail, provider)
        var found = mpLibraryTools().catalogRefOf(song, resolved, kind, requested, slot)
        if (found) {
          target = found.target
          id = found.ref.id
        }
      }
    } catch (error) {
      if (active()) showToast(t('online.catalogFailed'))
      return
    } finally {
      if (session.catalogRequest === pending) delete session.catalogRequest
    }
  }
  // 不要求独立 ID 的平台仍可按名称检索；绝不把歌曲 ID 当作专辑 ID。
  if (!id && (needsRef || !target.name)) {
    showToast(t('online.catalogMissing'))
    return
  }
  if (album) {
    p3PushCollection(p3OnlineAlbumDescriptor(provider, {
      albumId: id, album: target.name, artist: track.artist, coverUrl: track.coverUrl, coverArtId: track.coverArtId,
    }))
  } else {
    p3PushCollection(p3OnlineArtistDescriptor(provider, { artist: target.name, artistId: id, coverUrl: track.coverUrl }))
  }
}

function p3OpenAlbum(track) {
  if (!track) return
  if (track.onlineProvider && track.onlineProvider !== 'local') return p3OpenSongTarget(track, 'album')
  p3PushCollection(p3LocalAlbumDescriptorForTrack(track))
}

function p3OpenArtist(track, name, index) {
  if (!track) return
  var artist = name || track.artist || ''
  if (track.onlineProvider && track.onlineProvider !== 'local') return p3OpenSongTarget(track, 'artist', artist)
  var slot = index === undefined ? trackArtistNames(track).indexOf(artist) : index
  p3PushCollection(p3LocalArtistDescriptor({ id: track.artistEntityIds?.[slot], name: artist }))
}

function p3OpenPlaylist(playlist, provider) {
  if (!playlist) return
  // An online playlist must be opened against its own provider. The route effect also
  // syncs this, but the detail page can mount before it runs; without this a locate
  // from another platform would fetch the wrong account's playlist.
  if (provider && provider !== 'local' && onlineStore.get().provider !== provider) {
    onlineStore.set({ provider: provider })
  }
  p3PushCollection(p3PlaylistDescriptor(playlist, provider))
}

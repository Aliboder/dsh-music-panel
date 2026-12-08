/**
 * 导航持久化：滚动位置、序列化、保存/恢复与旧版迁移。
 */

function p3NavScrollTop() {
  var el = document.querySelector('.mpv3-scroll')
  return el ? el.scrollTop : 0
}

function p3NavScrollTo(top) {
  var el = document.querySelector('.mpv3-scroll')
  if (el) el.scrollTop = top || 0
}

function p3NavScrollKey() {
  var snapshot = p3CollectionNavStore.get().snapshot
  if (snapshot && snapshot.stack.length > 0) {
    return 'collection:' + p3CollectionKey(snapshot.stack[snapshot.stack.length - 1])
  }
  if (p3SearchStore.get().open) return 'search'
  return 'browse:' + p3BrowseStore.get().tab
}

function p3NavSaveScroll() {
  var top = p3NavScrollTop()
  var key = p3NavScrollKey()
  var snapshot = p3CollectionNavStore.get().snapshot
  if (snapshot && snapshot.stack.length > 0) {
    var scroll = Object.assign({}, p3CollectionNavStore.get().scroll)
    scroll[key] = top
    p3CollectionNavStore.set({ scroll: scroll })
    return
  }
  if (p3SearchStore.get().open) {
    p3SearchStore.set({ scroll: top })
    return
  }
  var browse = p3BrowseStore.get()
  var next = Object.assign({}, browse.scroll)
  next[browse.tab] = top
  p3BrowseStore.set({ scroll: next })
}

function p3NavRestoreScroll() {
  var key = p3NavScrollKey()
  var top = 0
  var snapshot = p3CollectionNavStore.get().snapshot
  if (snapshot && snapshot.stack.length > 0) top = p3CollectionNavStore.get().scroll[key] || 0
  else if (p3SearchStore.get().open) top = p3SearchStore.get().scroll || 0
  else top = p3BrowseStore.get().scroll[p3BrowseStore.get().tab] || 0
  window.requestAnimationFrame(function () { p3NavScrollTo(top) })
}

function p3SerializeCollection(snapshot) {
  if (!snapshot || snapshot.stack.length === 0) return null
  return {
    origin: snapshot.origin,
    stack: snapshot.stack.map(function (item) {
      return {
        key: p3CollectionKey(item),
        type: item.type,
        source: item.source,
        provider: item.provider || '',
        onlineProvider: item.onlineProvider || item.provider || '',
        id: item.id || '',
        param: item.param || item.id || '',
        name: item.name || '',
        artist: item.artist || '',
        album: item.album || item.name || '',
        albumId: item.albumId || item.id || '',
        artistId: item.artistId || '',
        coverUrl: item.coverUrl || '',
        coverArtId: item.coverArtId || '',
        trackCount: Number(item.trackCount) || 0,
        year: Number(item.year) || 0,
        query: item.query || '',
      }
    }),
  }
}

function p3SaveNav() {
  var snapshot = p3CollectionNavStore.get().snapshot
  storageSet(P3_NAV_KEY, {
    v: 4,
    browse: {
      source: p3BrowseStore.get().source,
      tab: p3BrowseStore.get().tab,
    },
    search: {
      open: p3SearchStore.get().open === true,
      query: p3SearchStore.get().query || '',
      submittedQuery: p3SearchStore.get().submittedQuery || '',
      source: p3SearchStore.get().source || p3BrowseStore.get().source,
      kind: p3SearchKindStore.get() || 'song',
      returnTab: p3SearchStore.get().returnTab || p3BrowseStore.get().tab,
    },
    collection: p3SerializeCollection(snapshot),
  })
}

function p3SyncNav(options) {
  p3SyncRoute()
  p3SaveNav()
  if (!options || options.scroll !== false) p3NavRestoreScroll()
}

function p3ReadStoredNav() {
  var saved = storageGet(P3_NAV_KEY, null)
  if (saved && typeof saved === 'object' && saved.v === 4) {
    var browse = saved.browse && typeof saved.browse === 'object' ? saved.browse : {}
    var search = saved.search && typeof saved.search === 'object' ? saved.search : {}
    var source = typeof browse.source === 'string' && browse.source !== '' ? browse.source : 'local'
    var tab = typeof browse.tab === 'string' && p3NavIsTab(browse.tab) ? browse.tab : p3NavDefaultTab(source)
    // Online sources now open on playlists; an old saved "recent" becomes the new default.
    if (source !== 'local' && tab === 'recent') tab = 'playlists'
    var searchSource = typeof search.source === 'string' && search.source !== '' ? search.source : source
    return {
      browse: { source: source, tab: tab, filter: null, scroll: {} },
      search: {
        open: search.open === true,
        query: typeof search.query === 'string' ? search.query : '',
        submittedQuery: typeof search.submittedQuery === 'string' ? search.submittedQuery : '',
        source: searchSource,
        returnTab: typeof search.returnTab === 'string' && p3NavIsTab(search.returnTab) ? search.returnTab : tab,
        scroll: 0,
      },
      kind: typeof search.kind === 'string' ? search.kind : 'song',
      collection: saved.collection && saved.collection.stack && saved.collection.stack.length > 0
        ? {
            origin: saved.collection.origin === 'search' ? 'search' : 'browse',
            stack: saved.collection.stack.filter(function (item) {
              // Folia's artist_songs layer must survive a restart like album/artist/playlist.
  return item && typeof item.type === 'string' && ['album', 'artist', 'playlist', 'artistSongs', 'daily', 'searchAlbums'].indexOf(item.type) >= 0
            }),
          }
        : null,
    }
  }

  var legacy = storageGet(P3_LEGACY_UI_KEY, null)
  if (legacy && typeof legacy === 'object') {
    var oldSource = typeof legacy.source === 'string' && legacy.source !== '' ? legacy.source : 'local'
    var oldPage = typeof legacy.page === 'string' ? legacy.page : 'songs'
    var oldParam = legacy.param === undefined || legacy.param === null ? '' : String(legacy.param)
    var oldTab = p3NavIsTab(oldPage) ? oldPage : p3NavDefaultTab(oldSource)
    if (oldSource !== 'local' && oldTab === 'recent') oldTab = 'playlists'
    var oldCollection = null
    if (oldPage === 'album' || oldPage === 'artist' || oldPage === 'playlist') {
      oldTab = oldPage === 'album' ? 'albums' : oldPage === 'artist' ? 'artists' : 'playlists'
      oldCollection = {
        origin: 'browse',
        stack: [p3LegacyCollectionDescriptor(oldPage, oldSource, oldParam)],
      }
    }
    return {
      browse: { source: oldSource, tab: oldTab, filter: null, scroll: {} },
      search: {
        open: false,
        query: '',
        submittedQuery: '',
        source: oldSource,
        returnTab: oldTab,
        scroll: 0,
      },
      kind: 'song',
      collection: oldCollection,
    }
  }

  var v2 = storageGet(P3_LEGACY_UI_KEY_V2, null)
  if (v2 && typeof v2 === 'object') {
    var v2Source = typeof v2.source === 'string' && v2.source !== '' ? v2.source : 'local'
    var v2Nav = typeof v2.nav === 'string' ? v2.nav : p3NavDefaultTab(v2Source)
    var v2Playlist = typeof v2.playlistId === 'string' ? v2.playlistId : ''
    var v2Collection = null
    if (v2Nav === 'playlist' && v2Playlist !== '') {
      v2Collection = { origin: 'browse', stack: [p3LegacyCollectionDescriptor('playlist', v2Source, v2Playlist)] }
      v2Nav = 'playlists'
    }
    if (!p3NavIsTab(v2Nav)) v2Nav = p3NavDefaultTab(v2Source)
    if (v2Source !== 'local' && v2Nav === 'recent') v2Nav = 'playlists'
    return {
      browse: { source: v2Source, tab: v2Nav, filter: null, scroll: {} },
      search: {
        open: false,
        query: '',
        submittedQuery: '',
        source: v2Source,
        returnTab: v2Nav,
        scroll: 0,
      },
      kind: 'song',
      collection: v2Collection,
    }
  }

  return {
    browse: { source: 'local', tab: 'songs', filter: null, scroll: {} },
    search: { open: false, query: '', submittedQuery: '', source: 'local', returnTab: 'songs', scroll: 0 },
    kind: 'song',
    collection: null,
  }
}

function p3LegacyCollectionDescriptor(type, source, param) {
  if (type === 'album') {
    if (source === 'local') {
      return { type: 'album', source: 'local', id: param, param: param, name: '', artist: '', album: '' }
    }
    var at = param.indexOf(':')
    var provider = at >= 0 ? param.slice(0, at) : source
    var albumId = at >= 0 ? param.slice(at + 1) : param
    return { type: 'album', source: 'online', provider: provider, id: albumId, param: provider + ':' + albumId, albumId: albumId, name: '', album: '', artist: '' }
  }
  if (type === 'artist') {
    if (source === 'local') {
      return { type: 'artist', source: 'local', id: param, param: param, name: param, artist: param }
    }
    var artistAt = param.indexOf(':')
    var artistProvider = artistAt >= 0 ? param.slice(0, artistAt) : source
    var artistName = artistAt >= 0 ? param.slice(artistAt + 1) : param
    return { type: 'artist', source: 'online', provider: artistProvider, id: artistName, param: artistProvider + ':' + artistName, name: artistName, artist: artistName }
  }
  return { type: 'playlist', source: source === 'local' ? 'local' : 'online', provider: source === 'local' ? '' : source, id: param, param: param, name: '' }
}

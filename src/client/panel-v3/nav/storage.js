/**
 * 导航持久化：滚动位置、序列化、保存/恢复与旧版迁移。
 */

// 只在现有导航栈里保存浏览位置，不把路径和焦点写入 music.ui.v4。
function p3NavPositionFor(route) {
  var snapshot = p3CollectionNavStore.get().snapshot
  var position
  if (snapshot?.stack.length) position = p3CollectionNavStore.get().scroll[p3NavScrollKey()]
  else if (p3SearchStore.get().open) position = p3SearchStore.get().scroll
  else position = p3BrowseStore.get().scroll[route.page]
  if (!position || position.source !== route.source || p3LocateStore.get().path) return null
  if (position.session && position.session !== onlineAccountSession(route.source).serial) return null
  if (position.filter !== JSON.stringify(route.filter || null)) return null
  return position
}

function p3NavCaptureScroll() {
  var view = document.querySelector('.mpv3-content .mpv3-scroll')
  var route = p3RouteStore.get()
  var position = {
    top: view?.scrollTop || 0,
    source: route.source,
    session: route.source !== 'local' ? onlineAccountSession(route.source).serial : 0,
    filter: JSON.stringify(route.filter || null),
    query: view?.querySelector('.mpv3-list-search input')?.value || '',
  }
  var active = document.activeElement
  var shelf = view?.querySelector('.mpv3-hrow')
  if (shelf) {
    var cards = shelf.querySelectorAll('.mpv3-hcard')
    var focused = shelf.contains(active) && active.matches('.mpv3-hcard')
    var start = shelf.getBoundingClientRect().left
    // 只量一张卡的宽度，按等宽列求出当前页起点，避免滚到末尾后遍历所有封面。
    var width = (cards[0]?.offsetWidth || 0) + (parseFloat(getComputedStyle(shelf).columnGap) || 0)
    var card = focused ? active : cards[Math.round(shelf.scrollLeft / (width || 1))]
    position.shelf = {
      count: cards.length, left: shelf.scrollLeft, focused: focused,
      key: card?.querySelector('[data-mp-album]')?.dataset.mpAlbum,
      offset: card ? card.getBoundingClientRect().left - start : 0,
      all: active?.matches('.mpv3-album-all'),
    }
  }
  if (!view?.contains(active)) return position
  var entry = active.closest('.mpv3-row, [data-mp-entry]')
  if (!entry) return position
  var rect = entry.getBoundingClientRect()
  var bounds = view.getBoundingClientRect()
  if (rect.bottom <= bounds.top || rect.top >= bounds.bottom) return position
  position.offset = rect.top - bounds.top
  if (entry.classList.contains('mpv3-row')) {
    position.path = entry.dataset.path
    position.index = Number(entry.dataset.index)
    if (active.matches('.mpv3-artist-link')) position.artist = active.title
    if (active.matches('.mpv3-row-album')) position.album = true
  } else {
    position.entry = entry.dataset.mpEntry
  }
  return position
}

function p3NavScrollKey() {
  var snapshot = p3CollectionNavStore.get().snapshot
  return p3CollectionKey(snapshot.stack.at(-1))
}

function p3NavSaveScroll() {
  var position = p3NavCaptureScroll()
  var collection = p3CollectionNavStore.get()
  if (collection.snapshot?.stack.length) {
    p3CollectionNavStore.set({ scroll: { ...collection.scroll, [p3NavScrollKey()]: position } })
  } else if (p3SearchStore.get().open) {
    p3SearchStore.set({ scroll: position })
  } else {
    var browse = p3BrowseStore.get()
    p3BrowseStore.set({ scroll: { ...browse.scroll, [browse.tab]: position } })
  }
}

function p3VisibleOffset(view, offset, height) {
  return Math.max(0, Math.min(offset, view.clientHeight - height))
}

// 静态网格按卡片身份复位，改变列数后仍看得到打开过的那一张。虚拟歌曲行由 P3List 处理。
function p3RestoreStaticPosition(main, position) {
  if (!main || !position) return
  function apply() {
    var view = main.querySelector('.mpv3-scroll')
    if (!view) return false
    if (!position.entry && view.querySelector('.mpv3-list-header')) return true
    if (view.querySelector('.mpv3-loading-grid, .mpv3-skeleton-list')) return false
    var entry
    if (position.entry) {
      entry = Array.from(view.querySelectorAll('[data-mp-entry]')).find(function (node) { return node.dataset.mpEntry === position.entry })
    } else if (position.path) {
      entry = Array.from(view.querySelectorAll('.mpv3-row')).find(function (node) { return node.dataset.path === position.path })
    }
    view.scrollTop = entry ? view.scrollTop + entry.getBoundingClientRect().top - view.getBoundingClientRect().top - p3VisibleOffset(view, position.offset, entry.offsetHeight) : position.top
    if (entry && position.focus) p3RestoreEntryFocus(entry, position)
    return true
  }
  if (apply() || typeof MutationObserver !== 'function') return
  var observer = new MutationObserver(function () { if (apply()) observer.disconnect() })
  observer.observe(main, { childList: true, subtree: true })
  return function () { observer.disconnect() }
}

// 在线列表可能延迟返回。用户已经继续输入时，不能抢走输入框的焦点。
function p3CanRestoreFocus() {
  return !document.activeElement?.matches('input, textarea, [contenteditable="true"], [role="textbox"]')
}

function p3RestoreEntryFocus(entry, position) {
  if (!p3CanRestoreFocus()) return
  var target
  if (entry.dataset.path === position.path) {
    if (position.artist) target = Array.from(entry.querySelectorAll('.mpv3-artist-link')).find(function (button) { return button.title === position.artist })
    if (position.album) target = entry.querySelector('.mpv3-row-album')
  }
  if (position.entry && !entry.matches('button')) target = entry.querySelector('button')
  if (!target || target.disabled || !target.getClientRects().length) target = entry
  target.focus({ preventScroll: true })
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
  p3SyncRoute(options)
  p3SaveNav()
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

/**
 * 导航动作：初始化、搜索、浏览筛选与集合前进/后退。
 */

function p3InitNav() {
  var nav = p3ReadStoredNav()
  if (nav.search.open && String(nav.search.query || '').trim() === '') nav.search.open = false
  p3BrowseStore.set(nav.browse)
  p3SearchStore.set(nav.search)
  p3SearchKindStore.set(function () { return nav.kind })
  p3CollectionNavStore.set({ snapshot: nav.collection, scroll: {} })
  p3SyncRoute()
}

function p3CanGoBack() {
  return Boolean(p3CollectionNavStore.get().snapshot) || p3SearchStore.get().open === true
}

function p3OpenSearch() {
  var browse = p3BrowseStore.get()
  var search = p3SearchStore.get()
  if (search.open) return
  if (!p3CollectionNavStore.get().snapshot) p3NavSaveScroll()
  if (p3CollectionNavStore.get().snapshot) {
    p3CollectionNavStore.set({ snapshot: null, scroll: {} })
  }
  p3SearchStore.set({
    open: true,
    source: browse.source,
    returnTab: browse.tab,
  })
  p3SyncNav()
}

function p3CloseSearch() {
  if (!p3SearchStore.get().open) return
  if (p3CollectionNavStore.get().snapshot) return
  p3NavSaveScroll()
  p3SearchStore.set({ open: false })
  p3SyncNav()
}

function p3SetSearchQuery(value) {
  var text = String(value === undefined || value === null ? '' : value)
  var search = p3SearchStore.get()
  if (search.open && p3CollectionNavStore.get().snapshot) {
    p3CollectionNavStore.set({ snapshot: null, scroll: {} })
  }
  if (text === '') {
    // Deleting the whole query exits search instead of leaving a blank overlay
    // that hides the small back control.
    if (search.open) {
      p3SearchStore.set({ query: '', submittedQuery: '' })
      p3CloseSearch()
    }
    return
  }
  if (!search.open) {
    p3OpenSearch()
    search = p3SearchStore.get()
  }
  p3SearchStore.set({ query: text, submittedQuery: text, scroll: 0, source: search.source || p3BrowseStore.get().source })
  p3SyncNav({ scroll: false })
}

function p3SelectSearchSource(source) {
  var search = p3SearchStore.get()
  if (!search.open || !source || source === search.source) return
  // 只切换本次搜索。退出后仍回到进入搜索的浏览页。
  onlineSearchToken += 1
  onlineStore.set({ phase: 'idle', query: '', results: [], searchTotal: 0, searchPage: 1,
    searchHasMore: false, searchLoadingMore: false, error: '' })
  p3SearchStore.set({ source: source, scroll: 0 })
  if (!p3SearchOptions(source).includes(p3SearchKindStore.get())) {
    p3SearchKindStore.set(function () { return 'song' })
  }
  p3SyncNav()
}

function p3SetSearchKind(kind) {
  p3SearchStore.set({ scroll: 0 })
  p3SearchKindStore.set(function () { return kind })
  if (p3RouteStore.get().restore) p3SyncRoute({ scroll: false })
  p3SaveNav()
}

function p3SetBrowseFilter(filter) {
  p3NavSaveScroll()
  p3BrowseStore.set({ filter: filter || null })
  p3SyncNav()
}

function p3SelectBrowseTab(tab, options) {
  options = options || {}
  p3NavSaveScroll()
  p3CollectionNavStore.set({ snapshot: null, scroll: {} })
  p3SearchStore.set({ open: false })
  p3BrowseStore.set({
    tab: tab,
    filter: options.filter === undefined ? null : options.filter,
  })
  p3SyncNav()
}

function p3OpenCollection(item, origin) {
  if (!item) return
  var snapshot = p3CollectionNavStore.get().snapshot
  if (!snapshot || snapshot.stack.length === 0) {
    p3NavSaveScroll()
    p3CollectionNavStore.set({
      snapshot: { origin: origin === 'search' || p3SearchStore.get().open ? 'search' : 'browse', stack: [item] },
      scroll: {},
    })
    p3SyncNav()
    return
  }
  var top = snapshot.stack[snapshot.stack.length - 1]
  if (p3CollectionKey(top) === p3CollectionKey(item)) return
  var previous = snapshot.stack.length >= 2 ? snapshot.stack[snapshot.stack.length - 2] : null
  if (previous && p3CollectionKey(previous) === p3CollectionKey(item)) {
    p3PopCollection()
    return
  }
  p3NavSaveScroll()
  p3CollectionNavStore.set({
    snapshot: { origin: snapshot.origin, stack: snapshot.stack.concat([item]) },
    scroll: p3CollectionNavStore.get().scroll,
  })
  p3SyncNav()
}

function p3PushCollection(item) {
  p3OpenCollection(item, p3SearchStore.get().open ? 'search' : 'browse')
}

function p3PopCollection() {
  var snapshot = p3CollectionNavStore.get().snapshot
  if (!snapshot || snapshot.stack.length === 0) return false
  p3NavSaveScroll()
  var stack = snapshot.stack.slice(0, -1)
  p3CollectionNavStore.set({
    snapshot: stack.length > 0 ? { origin: snapshot.origin, stack: stack } : null,
    scroll: p3CollectionNavStore.get().scroll,
  })
  p3SyncNav({ back: true })
  return true
}

function p3GoBack() {
  if (p3CollectionNavStore.get().snapshot) {
    p3PopCollection()
    return
  }
  if (p3SearchStore.get().open) {
    p3CloseSearch()
  }
}

function p3SwitchSource(source) {
  var browse = p3BrowseStore.get()
  var search = p3SearchStore.get()
  var snapshot = p3CollectionNavStore.get().snapshot
  if (browse.source === source && !snapshot && !search.open) return
  p3NavSaveScroll()
  p3CollectionNavStore.set({ snapshot: null, scroll: {} })
  var defaultTab = typeof p3DefaultPage === 'function' ? p3DefaultPage(source) : p3NavDefaultTab(source)
  p3BrowseStore.set({ source: source, tab: defaultTab, filter: null, scroll: {} })
  if (search.open) {
    p3SearchStore.set({ source: source, query: '', submittedQuery: '', returnTab: defaultTab, scroll: 0 })
  }
  p3SyncNav()
}

p3InitNav()


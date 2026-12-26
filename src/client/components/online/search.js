/**
 * 在线搜索：分页合并、结果缓存与 loading/error 状态。
 */
async function searchOnline(text, page, append) {
  var query = String(text || '').trim()
  if (query === '') return
  var targetPage = Math.max(1, Number(page) || 1)
  var more = append === true && targetPage > 1
  var state = onlineStore.get()
  var provider = state.provider
  if (more && (state.phase !== 'ready' || state.query !== query || state.searchProvider !== provider ||
      state.searchLoadingMore || !state.searchHasMore || targetPage !== state.searchPage + 1)) return
  var token = (onlineSearchToken += 1)
  var cacheKey = provider + '|' + query
  if (!more) {
    var cached = searchCache.get(cacheKey)
    if (cached && Date.now() - cached.at < SEARCH_CACHE_TTL) {
      onlineStore.set({
        phase: 'ready',
        query: query,
        searchProvider: provider,
        results: cached.results,
        searchPage: cached.page,
        searchTotal: cached.total,
        searchHasMore: cached.hasMore === true,
        searchLoadingMore: false,
        error: '',
      })
      return
    }
  }
  if (more) {
    onlineStore.set({ searchLoadingMore: true, error: '' })
  } else {
    onlineStore.set({
      phase: 'searching',
      searchProvider: provider,
      query: query,
      error: '',
      results: [],
      searchPage: 1,
      searchTotal: 0,
      searchHasMore: false,
      searchLoadingMore: false,
    })
  }
  try {
    var body = await getJson(
      API +
        'online/search?provider=' +
        encodeURIComponent(provider) +
        '&q=' +
        encodeURIComponent(query) +
        '&page=' +
        String(targetPage),
    )
    if (token !== onlineSearchToken || onlineStore.get().provider !== provider) return
    var incoming = Array.isArray(body.results) ? body.results : []
    var previous = more ? state.results : []
    var results = previous.slice()
    var seen = new Set(previous.map(function (item) { return String(item.id) }))
    incoming.forEach(function (item) {
      if (!item || item.id == null || seen.has(String(item.id))) return
      seen.add(String(item.id))
      results.push(item)
    })
    // Folia useSearchNavigationStore：服务端游标前进且这一页有新内容，才允许自动追页。
    var pageNumber = Number(body.page) || targetPage
    var advanced = results.length > previous.length && (!more || pageNumber > state.searchPage)
    var total = Math.max(results.length, Number(body.total) || (more ? state.searchTotal : 0))
    var next = {
      phase: 'ready',
      results: results,
      searchPage: pageNumber,
      searchTotal: total,
      searchHasMore: body.hasMore === true && advanced,
      searchLoadingMore: false,
      error: '',
    }
    onlineStore.set(next)
    // 保留翻到的页，返回详情前的搜索位置时无需再从第一页开始。
    searchCache.delete(cacheKey)
    if (searchCache.size >= SEARCH_CACHE_LIMIT) searchCache.delete(searchCache.keys().next().value)
    searchCache.set(cacheKey, {
      at: Date.now(), page: pageNumber, results: results, total: total, hasMore: next.searchHasMore,
    })
  } catch (error) {
    if (token !== onlineSearchToken || onlineStore.get().provider !== provider) return
    if (more) {
      onlineStore.set({ searchLoadingMore: false, error: errorText(error) })
    } else {
      onlineStore.set({ phase: 'error', error: errorText(error) })
    }
  }
}

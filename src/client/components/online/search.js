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
  var token = (onlineSearchToken += 1)
  var cacheKey = provider + '|' + query
  if (!more) {
    var cached = searchCache.get(cacheKey)
    if (cached && Date.now() - cached.at < SEARCH_CACHE_TTL) {
      onlineStore.set({
        phase: 'ready',
        query: query,
        results: cached.results,
        searchPage: 1,
        searchTotal: cached.total,
        searchHasMore: cached.hasMore === true,
        searchLoadingMore: false,
        error: '',
      })
      return
    }
  }
  if (more) {
    onlineStore.set({ searchLoadingMore: true })
  } else {
    onlineStore.set({
      phase: 'searching',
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
    if (token !== onlineSearchToken) return
    var incoming = Array.isArray(body.results) ? body.results : []
    var results = more ? (onlineStore.get().results || []).slice() : []
    incoming.forEach(function (item) {
      var path = 'online:' + provider + ':' + item.id
      if (!results.some(function (existing) { return 'online:' + provider + ':' + existing.id === path })) {
        results.push(item)
      }
    })
    onlineStore.set({
      phase: 'ready',
      results: results,
      searchPage: Number(body.page) || targetPage,
      searchTotal: Number(body.total) || results.length,
      // The Host answers whether another page exists: a one-shot search (KuGou's single
      // capped request, a Subsonic list) has none, and the button must not keep asking.
      searchHasMore: body.hasMore === true,
      searchLoadingMore: false,
    })
    if (!more) {
      if (searchCache.size >= SEARCH_CACHE_LIMIT) searchCache.delete(searchCache.keys().next().value)
      searchCache.set(cacheKey, {
        at: Date.now(),
        results: results.slice(),
        total: Number(body.total) || results.length,
        hasMore: body.hasMore === true,
      })
    }
  } catch (error) {
    if (token !== onlineSearchToken) return
    if (more) {
      onlineStore.set({ searchLoadingMore: false })
      showToast(errorText(error))
    } else {
      onlineStore.set({ phase: 'error', error: errorText(error) })
    }
  }
}

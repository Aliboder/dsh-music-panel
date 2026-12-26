/** 云盘和自建库共用 Folia 的重试、去重和原始游标。中断时保留最后一次成功的页。 */
function P3CloudPage(props) {
  return h(P3PagedSongs, Object.assign({}, props, { cloud: true }))
}

function P3PagedSongs(props) {
  var source = props.route.source
  var cloud = props.cloud
  var owner = onlineAccountSession(source)
  var order = cloud ? '' : '&view=' + encodeURIComponent(props.view || '') + '&sort=' + encodeURIComponent(props.prefs.sortBy || 'title') + '&order=' + encodeURIComponent(props.prefs.sortDir || 'asc')
  var key = JSON.stringify([source, owner.serial, cloud, order])
  var [page, setPage] = useState(null)
  var [attempt, setAttempt] = useState(0)
  var current = page && page.key === key ? page : null
  useEffect(function () {
    var controller = new AbortController()
    var cancelled = function () { return controller.signal.aborted || !onlineSessionCurrent(owner) }
    var items = current ? current.items : []
    var offset = current ? current.offset : 0
    var total = current && current.total
    function publish(error) {
      if (cancelled()) return
      setPage({ key: key, items: items, offset: offset, total: total, error: error })
      if (!cloud) onlineStore.set({ songsTotal: total || items.length, songs: items })
    }
    if (items.length) publish('')
    var firstWait = true
    mpLibraryTools().syncRemainingCollectionPages({
      initialItems: items, startOffset: offset, total: total || undefined,
      isCancelled: cancelled, getKey: function (row) { return String(row.id) },
      wait: function (ms) {
        if (firstWait) { firstWait = false; return Promise.resolve() }
        return new Promise(function (resolve) { setTimeout(resolve, ms) })
      },
      fetchPage: async function (from) {
        var url = API + (cloud ? 'online/cloud?' : 'online/songs?') + 'provider=' + encodeURIComponent(source) +
          '&offset=' + from + (cloud ? '' : '&size=' + P3_ONLINE_SONG_PAGE + order)
        var body = await getJson(url, { signal: controller.signal })
        if (body.error) throw Error(body.error)
        var rows = Array.isArray(body.songs) ? body.songs : []
        var next = Number.isSafeInteger(body.nextOffset) ? body.nextOffset : from + rows.length
        if (Number.isFinite(body.total)) total = body.total
        return { items: rows, nextOffset: next, hasMore: cloud ? body.hasMore === true : next < total }
      },
      onPage: function (rows, next) { items = rows; offset = next; publish('') },
    }).then(function (result) {
      if (!cancelled()) publish(result.status === 'failed' ? errorText(result.error) : '')
    }).catch(function (error) { publish(errorText(error)) })
    return function () { controller.abort() }
  }, [key, attempt])
  var rendered = useMemo(function () { return current ? p3OnlineTrackList(current.items) : [] }, [current?.items])
  var retry = function () { setAttempt(function (n) { return n + 1 }) }
  var head = h(P3PageHeadFor, { actions: props.actions, route: props.route, library: props.library, online: props.online, prefs: props.prefs })
  if (!current) return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' }, head, h(P3Skeleton, { count: 8 })))
  if (!current.items.length) return h(P3GridPage, props, current.error
    ? p3FailureEmpty({ source: source, error: current.error, retry: retry })
    : cloud ? h(P3Empty, { icon: 'download', title: t('p3.cloudEmpty'), hint: p3SourceLoggedIn(source) ? t('p3.cloudEmptyHintSignedIn') : t('p3.cloudEmptyHint') })
    : h(P3Empty, { icon: 'music', title: t('page.noResults') }))
  return h(P3List, {
    items: rendered,
    header: h('div', null, head, current.error ? h('div', { role: 'status' }, current.error, h(Button, { variant: 'ghost', onClick: retry }, t('library.retryPage'))) : null),
    currentPath: props.currentPath, playing: props.playing, favoriteSet: props.favoriteSet, selectedSet: props.selectedSet, resetKey: key,
  })
}

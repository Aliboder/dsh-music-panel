/**
 * 探索页：排版照 Folia 的在线探索页（首区大卡 + 其余横滑行，标题 + 细线 + 更多/箭头），
 * 数据来自 Host 的 /online/explore（Folia 的 explore@1 原样接出来），风格全用 DSH token。
 */

function p3ExploreDuration(ms) {
  var seconds = Math.max(0, Math.round((Number(ms) || 0) / 1000))
  var minutes = Math.floor(seconds / 60)
  var rest = seconds % 60
  return minutes + ':' + (rest < 10 ? '0' : '') + rest
}

function p3ExploreFace(item) {
  if (!item || typeof item !== 'object') return null
  if (item.kind === 'song') {
    var song = item.song || {}
    var provider = String(song.provider || song.onlineProvider || '')
    var id = String(song.id || song.onlineId || '')
    var artists = Array.isArray(song.artistsDetail) ? song.artistsDetail.map(function (entry) { return entry && entry.name }).filter(Boolean).join(' / ') : String(song.artist || '')
    return {
      key: 'song:' + provider + ':' + id,
      kind: 'song',
      title: String(song.title || ''),
      subtitle: String(item.subtitle || artists || ''),
      cover: String(song.coverUrl || ''),
      durationMs: Number(song.durationMs) || (Number(song.durationSec) || 0) * 1000,
      wide: typeof item.wideCoverUrl === 'string' && item.wideCoverUrl !== '',
      picture: String(item.wideCoverUrl || song.coverUrl || ''),
      song: song,
    }
  }
  var collection = item.collection || {}
  var type = collection.type === 'album' ? 'album' : collection.type === 'radio' ? 'radio' : 'playlist'
  return {
    key: 'collection:' + String(collection.source || '') + ':' + String(collection.id || ''),
    kind: type,
    title: String(collection.name || ''),
    subtitle: String(item.subtitle || collection.description || collection.creator || (Number(collection.trackCount) > 0 ? collection.trackCount + ' ' + t('p3.unitSong') : '')),
    cover: String(collection.cover || ''),
    durationMs: 0,
    wide: typeof item.wideCoverUrl === 'string' && item.wideCoverUrl !== '',
    picture: String(item.wideCoverUrl || collection.cover || ''),
    collection: collection,
  }
}

// 平台封面走 Host 的代理（和面板其它地方一致）；宽图是上游给的直链，也经同一个代理。
function p3OnlineCoverSrcOf(face, source) {
  var payload = face.song || face.collection || {}
  var url = face.picture || face.cover || ''
  if (url === '') return ''
  return API + 'online/cover?provider=' + encodeURIComponent(source) + '&id=' + encodeURIComponent(String(payload.id || payload.onlineId || '')) + '&url=' + encodeURIComponent(url)
}

function P3ExploreSectionHead(props) {
  var section = props.section
  return h('div', { className: 'mp-explore-head' },
    h('h2', { className: 'mp-explore-title' }, String(section.title || '')),
    h('span', { className: 'mp-explore-rule', 'aria-hidden': 'true' }),
    h('div', { className: 'mp-explore-actions' },
      section.moreCursor ? h(Button, { variant: 'ghost', size: 'sm', disabled: props.moreBusy === true, onClick: props.onMore }, t('p3.more')) : null,
      props.onLeft ? h(IconButton, { icon: 'chevronLeft', size: 16, title: t('p3.scrollLeft'), onClick: props.onLeft }) : null,
      props.onRight ? h(IconButton, { icon: 'chevronRight', size: 16, title: t('p3.scrollRight'), onClick: props.onRight }) : null,
    ),
  )
}

function P3ExploreLead(props) {
  var section = props.section
  var items = (section.items || []).map(p3ExploreFace).filter(Boolean)
  if (items.length === 0) return null
  var main = items[0]
  var rest = items.slice(1, 6)
  return h('div', null,
    h(P3ExploreSectionHead, { section: section, moreBusy: props.moreBusy, onMore: props.onMore }),
    h('div', { className: 'mp-explore-lead' },
      h('button', { type: 'button', className: 'mp-explore-lead-main', onClick: function () { props.onPick(main) } },
        h('div', { className: 'mp-explore-lead-cover' }, main.cover ? h('img', { src: p3OnlineCoverSrcOf(main, props.source), alt: '', loading: 'lazy' }) : null),
        h('div', { className: 'mp-explore-lead-text' },
          h('div', { className: 'mp-explore-lead-title' }, main.title),
          main.subtitle ? h('div', { className: 'mp-explore-lead-sub' }, main.subtitle) : null,
        ),
        h('span', { className: 'mp-explore-lead-play', 'aria-hidden': 'true' }, icon('play', 18)),
      ),
      rest.length > 0 ? h('div', { className: 'mp-explore-list' }, rest.map(function (face) {
        return h('button', { key: face.key, type: 'button', className: 'mp-explore-line', onClick: function () { props.onPick(face) } },
          h('div', { className: 'mp-explore-line-cover' }, face.cover ? h('img', { src: p3OnlineCoverSrcOf(face, props.source), alt: '', loading: 'lazy' }) : null),
          h('div', { className: 'mp-explore-line-text' },
            h('div', { className: 'mp-explore-line-title' }, face.title),
            face.subtitle ? h('div', { className: 'mp-explore-line-sub' }, face.subtitle) : null,
          ),
          face.durationMs > 0 ? h('span', { className: 'mp-explore-line-sub' }, p3ExploreDuration(face.durationMs)) : null,
        )
      })) : null,
    ),
  )
}

function P3ExploreRow(props) {
  var section = props.section
  var items = (section.items || []).map(p3ExploreFace).filter(Boolean)
  var rowRef = useRef(null)
  var scroll = function (direction) {
    var node = rowRef.current
    if (!node) return
    node.scrollBy({ left: direction * node.clientWidth * 0.8, behavior: 'smooth' })
  }
  if (items.length === 0) return null
  return h('div', { className: 'mp-explore-section' },
    h(P3ExploreSectionHead, {
      section: section,
      moreBusy: props.moreBusy,
      onMore: props.onMore,
      onLeft: function () { scroll(-1) },
      onRight: function () { scroll(1) },
    }),
    h('div', { className: 'mp-explore-row', ref: rowRef }, items.map(function (face) {
      return h('button', {
        key: face.key,
        type: 'button',
        className: cx('mp-explore-card', face.wide && 'is-wide'),
        onClick: function () { props.onPick(face) },
        title: face.title,
      },
        h('div', { className: 'mp-explore-card-cover' },
          face.cover ? h('img', { src: p3OnlineCoverSrcOf(face, props.source), alt: '', loading: 'lazy', decoding: 'async' }) : null,
          face.durationMs > 0 ? h('span', { className: 'mp-explore-chip' }, p3ExploreDuration(face.durationMs)) : null,
        ),
        h('div', { className: 'mp-explore-card-title' }, face.title),
        face.subtitle ? h('div', { className: 'mp-explore-card-sub' }, face.subtitle) : null,
      )
    })),
  )
}

function P3ExplorePage(props) {
  var source = props.route.source
  function accountOf() { return mpPlaysAccountOf(source) }

  // Folia 自己的两个分区：最近播放、再听一次（有内容才出现，排在最前）。
  function ownSections() {
    var account = accountOf()
    var recent = mpRecentPlaysOf(source, account)
    var again = mpReplayedSongsOf(source, account)
    var sections = []
    if (recent.length > 0) {
      sections.push({ id: 'own-recent', title: t('p3.exploreRecent'), items: recent.map(function (song) { return { kind: 'song', song: song } }) })
    }
    if (again.length > 0) {
      sections.push({ id: 'own-again', title: t('p3.exploreAgain'), items: again.map(function (song) { return { kind: 'song', song: song } }) })
    }
    return sections
  }

  // 上次抓到的平台分区：切窗口回来重新挂载时直接显示，不再自动重拉。
  var cachedSections = p3PageCacheGet('explore', source)
  var statePair = useState(cachedSections
    ? { phase: 'ready', platform: cachedSections, sections: ownSections().concat(cachedSections), error: '' }
    : { phase: 'loading', platform: [], sections: [], error: '' })
  var state = statePair[0]
  var setState = statePair[1]
  var reloadPair = useState(0)
  var setReload = reloadPair[1]
  var morePair = useState('')
  var moreBusy = morePair[0]
  var setMoreBusy = morePair[1]
  // 顶栏「刷新」按钮的手动刷新信号（版本号变化 → 重读一次）。
  var refreshVersion = useStore(p3PageRefreshStore).version

  useEffect(function () {
    // 有缓存且不是用户点刷新（reload 仍为 0）：沿用上次内容。
    if (reloadPair[0] === 0 && p3PageCacheGet('explore', source)) return undefined
    var cancelled = false
    setState({ phase: 'loading', platform: [], sections: [], error: '' })
    postJson(API + 'online/explore', { provider: source, cursor: '', listened: mpListenedSongsOf(source, accountOf()) })
      .then(function (body) {
        if (cancelled) return
        var platform = Array.isArray(body && body.sections) ? body.sections : []
        p3PageCacheSet('explore', source, platform)
        setState({ phase: 'ready', platform: platform, sections: ownSections().concat(platform), error: '' })
      })
      .catch(function (error) {
        if (cancelled) return
        setState({ phase: 'error', platform: [], sections: [], error: errorText(error) })
      })
    return function () { cancelled = true }
  }, [source, reloadPair[0], refreshVersion])

  // 播了新歌：自己的分区在前面，换掉即可，平台分区不动。
  useEffect(function () {
    return mpWatchRecentPlays(function () {
      setState(function (current) {
        if (current.phase !== 'ready') return current
        return Object.assign({}, current, { sections: ownSections().concat(current.platform || []) })
      })
    })
  }, [source])

  function loadMore(section) {
    if (!section || !section.moreCursor || moreBusy !== '') return
    setMoreBusy(section.id)
    getJson(API + 'online/explore/items?provider=' + encodeURIComponent(source) + '&cursor=' + encodeURIComponent(section.moreCursor))
      .then(function (body) {
        var more = Array.isArray(body && body.items) ? body.items : []
        setState(function (current) {
          if (current.phase !== 'ready' || more.length === 0) return current
          var platform = (current.platform || []).map(function (entry) {
            if (entry.id !== section.id) return entry
            var seen = {}
            var merged = (entry.items || []).concat(more).filter(function (item) {
              var face = p3ExploreFace(item)
              if (!face || seen[face.key]) return false
              seen[face.key] = true
              return true
            })
            return Object.assign({}, entry, { items: merged, moreCursor: (body && body.moreCursor) || '' })
          })
          p3PageCacheSet('explore', source, platform)
          return { phase: 'ready', platform: platform, error: '', sections: ownSections().concat(platform) }
        })
      })
      .catch(function (error) { showToast(errorText(error)) })
      .finally(function () { setMoreBusy('') })
  }

  function pick(face) {
    if (!face) return
    if (face.kind !== 'song') {
      var collection = face.collection || {}
      if (collection.personalFm) {
        getJson(API + 'online/personal-fm?provider=' + encodeURIComponent(source) + '&station=' + encodeURIComponent(String(collection.personalFm.station || '')))
          .then(function (body) { p3PlayAll(p3OnlineTrackList(Array.isArray(body && body.songs) ? body.songs : [])) })
          .catch(function (error) { showToast(errorText(error)) })
        return
      }
      if (face.kind === 'album') {
        p3PushCollection(p3OnlineAlbumDescriptor(source, { onlineProvider: source, albumId: String(collection.id || ''), album: String(collection.name || ''), coverUrl: String(collection.cover || '') }))
        return
      }
      p3OpenPlaylist(collection, source)
      return
    }
    // 以本区歌曲为队列起播。
    var section = (state.sections || []).filter(function (entry) {
      return (entry.items || []).some(function (item) {
        var candidate = p3ExploreFace(item)
        return candidate && candidate.key === face.key
      })
    })[0]
    // 以本区歌曲为队列，从点中的这首开始（以前一律从队列第 0 首起播，点谁都是第一首）。
    var songFaces = section
      ? (section.items || []).map(p3ExploreFace).filter(function (candidate) { return candidate && candidate.kind === 'song' })
      : [{ key: face.key, song: face.song }]
    var queue = songFaces.map(function (candidate) { return candidate.song })
    var at = 0
    for (var index = 0; index < songFaces.length; index += 1) {
      if (songFaces[index].key === face.key) { at = index; break }
    }
    p3PlayList(p3OnlineTrackList(queue), at)
  }

  var head = h(P3PageHeadFor, { route: props.route, library: props.library, online: props.online, prefs: props.prefs })
  // 刷新放在标题旁边（清缓存并让探索页重读）。
  var actions = h('div', { className: 'mpv3-more' },
    h(Button, { variant: 'outline', size: 'sm', icon: 'refresh', className: 'mp-danger-btn', title: t('page.refresh'), onClick: function () { p3PageRefreshAll(source) } }, t('page.refresh')),
  )
  if (state.phase === 'loading') {
    return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner is-static' },
      head,
      h(P3Skeleton, { count: 8 }),
    ))
  }
  if (state.phase === 'error') {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      p3FailureEmpty({ source: source, error: state.error, retry: function () { setReload(function (value) { return value + 1 }) } }),
    )
  }
  if (state.sections.length === 0) {
    return h(P3GridPage, { route: props.route, library: props.library, online: props.online, prefs: props.prefs },
      h(P3Empty, { icon: 'music', title: t('p3.exploreEmpty'), hint: t('p3.exploreEmptyHint') }),
    )
  }
  return h('div', { className: 'mpv3-scroll' }, h('div', { className: 'mpv3-scroll-inner' },
    h('div', { className: 'mpv3-head-bar' }, head, actions),
    state.sections.map(function (section, index) {
      var common = {
        key: section.id || String(index),
        section: section,
        source: source,
        moreBusy: moreBusy === section.id,
        onMore: function () { loadMore(section) },
        onPick: pick,
      }
      return index === 0 ? h(P3ExploreLead, common) : h(P3ExploreRow, common)
    }),
  ))
}

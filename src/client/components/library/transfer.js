// DSH 只读平台歌单，转存与刷新由 Folia 的条目合并规则决定。
function mpTransferScope(provider) {
  var info = onlineStore.get().providers[provider]
  if (!info || info.enabled === false || info.hydration === 'loading') return ''
  var scope = info.libraryScope || String(info.statsScope || '').split(':').pop()
  if (info.loggedIn) return /^[a-f0-9]{64}$/.test(scope) ? scope : ''
  return provider === 'navidrome' || provider === 'fnmusic' ? '' : 'guest'
}

async function mpReadTransfer(provider, id, cancelled, progress, origin) {
  var first = origin?.collectionType === 'album'
    ? await getJson(API + 'online/album?provider=' + encodeURIComponent(provider) + '&id=' + encodeURIComponent(id) + '&name=' + encodeURIComponent(origin.name || ''))
    : await fetchPlaylistPage(provider, id, 0, true)
  if (cancelled()) return null
  var rows = first.songs
  var total = first.trackCount
  if (total > 5000 || rows.length > 5000) throw Error(t('transfer.limit'))
  progress(rows.length)
  if (first.hasMore) {
    var result = await mpLibraryTools().syncRemainingCollectionPages({
      initialItems: rows, startOffset: first.nextOffset, total: total || undefined,
      getKey: function (row) { return onlineSongKey(row, provider) },
      isCancelled: cancelled,
      fetchPage: async function (offset) {
        var page = await fetchPlaylistPage(provider, id, offset, true)
        return { items: page.songs, nextOffset: page.nextOffset, hasMore: page.hasMore }
      },
      onPage: function (items) {
        if (items.length > 5000) throw Error(t('transfer.limit'))
        progress(items.length)
      },
    })
    if (cancelled()) return null
    if (result.status === 'failed') throw result.error
    if (!result.whole) throw Error(t('batch.partialPlaylist'))
    rows = result.items
  }
  var tracks = p3OnlineTrackList(rows)
  if (!tracks.length || tracks.length !== rows.length || tracks.length < total ||
      tracks.some(function (track) { return track.onlineProvider !== provider || !mpPortableEntry(track) })) {
    throw Error(t('batch.partialPlaylist'))
  }
  return tracks
}

function mpTransferDraft(tracks, playlist, existing, choices) {
  var tools = mpLibraryTools()
  var rows = new Map()
  var swaps = new Map()
  var imported = new Set(playlist?.origin?.imported)
  var links = new Map((playlist?.origin?.links || []).map(function (row) { return [row.path, row.key] }))
  function convert(track) {
    var entry = mpPortableEntry(track)
    if (!entry) throw Error(t('batch.partialPlaylist'))
    if (!rows.has(entry.key)) rows.set(entry.key, track)
    return entry
  }
  var original = tracks.map(function (track) {
    var entry = convert(track)
    var target = choices.get(track.path)
    if (target) swaps.set(entry.key, convert(target).song)
    return entry.song
  })
  var previous = (existing || []).map(function (track) {
    var entry = convert(track)
    if (imported.has(track.path)) entry.fromOrigin = true
    if (links.has(track.path)) entry.originalKey = links.get(track.path)
    return entry
  })
  var result = playlist ? tools.refreshFoliaPlaylistEntries(previous, original, swaps)
    : tools.buildFoliaTransferEntries(original, swaps)
  var items = result.entries.map(function (entry) { return rows.get(entry.key) })
  var draft = queuePlaylistDraft(items, onlineStore.get().providers)
  if (!items.length || draft.trackPaths.length !== items.length) throw Error(t('batch.partialPlaylist'))
  if (items.length > 5000) throw Error(t('transfer.limit'))
  draft.imported = []
  draft.links = []
  result.entries.forEach(function (entry, index) {
    var path = items[index].path
    if (entry.fromOrigin) draft.imported.push(path)
    if (entry.originalKey) draft.links.push({ path: path, key: entry.originalKey })
  })
  draft.counts = result.counts
  return draft
}

// 只有洛雪声明了可直接换算的平台 ID。其他音源只提供人工确认的候选，保留版本字样。
function mpSameRecording(a, b) {
  function normalize(value) { return String(value || '').normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim() }
  return !b.unavailable && a.title && a.artist && normalize(a.title) === normalize(b.title) &&
    normalize(a.artist) === normalize(b.artist) && (!a.album || !b.album || normalize(a.album) === normalize(b.album)) &&
    a.durationSec > 0 && b.durationSec > 0 && Math.abs(a.durationSec - b.durationSec) <= 2
}

function mpLxTransferChoice(track, platforms) {
  var song = mpLibraryTools().counterpartOf({
    sourceId: track.onlineProvider === 'kugouLite' ? 'kugou' : track.onlineProvider, id: String(track.onlineId),
    title: track.title, artists: [track.artist], album: track.album, durationMs: track.durationSec * 1000,
  }, platforms)
  if (!song) return null
  return onlineTrackOf({ provider: 'lxmusic', id: song.id, title: track.title, artist: track.artist,
    album: track.album, durationSec: track.durationSec })
}

function P3TransferAction(props) {
  var [opened, setOpened] = useState(null)
  function open() {
    var scope = mpTransferScope(props.provider)
    if (scope && props.playlist?.origin?.scope === 'unconfirmed') {
      var owner = onlineAccountSession(props.provider)
      return pushLayer('confirm', { title: t('library.syncOrigin'),
        text: t('library.originPrompt', { source: props.provider, id: props.id, name: props.playlist.origin.name || props.name }),
        onConfirm: function () {
          if (onlineSessionCurrent(owner) && mpTransferScope(props.provider) === scope) setOpened({ owner: owner, scope: scope })
          else showToast(t('library.sameAccount'))
        } })
    }
    if (!scope || (props.playlist && props.playlist.origin.scope !== scope)) return showToast(t('library.sameAccount'))
    setOpened({ owner: onlineAccountSession(props.provider), scope: scope })
  }
  return h(React.Fragment, null,
    h(Button, { variant: 'ghost', onClick: open }, t(props.playlist ? 'library.syncOrigin' : 'library.saveCopy')),
    opened ? h(P3TransferDialog, Object.assign({}, props, opened, { onClose: function () { setOpened(null) } })) : null)
}

function P3TransferDialog(props) {
  var provider = props.provider
  var [tracks, setTracks] = useState(null)
  var [name, setName] = useState(props.name || '')
  var [error, setError] = useState('')
  var [count, setCount] = useState(0)
  var [busy, setBusy] = useState(false)
  var [choices, setChoices] = useState(new Map())
  var [via, setVia] = useState(props.playlist?.origin?.playVia || '')
  var [index, setIndex] = useState(0)
  var [matches, setMatches] = useState(null)
  var [attempt, retry] = useState(0)
  var online = useStore(onlineStore)
  var providers = online.providers || {}
  var lx = providers.lxmusic || {}
  var platforms = lx.enabled === false ? [] : lx.platforms || []
  var sources = p3SearchSources(provider, providers, tracksNow().length > 0).filter(function (id) {
    return id !== provider && id !== 'lxmusic' && (id === 'local' || providers[id]?.loggedIn)
  })
  if (mpLibraryTools().counterpartSourcesOf(platforms).includes(provider === 'kugouLite' ? 'kugou' : provider)) sources.push('lxmusic')
  var serial = useRef(0)
  var selected = tracks && tracks[index]
  function current() {
    return onlineSessionCurrent(props.owner) && props.scope === mpTransferScope(provider)
  }
  useEffect(function () {
    var active = true
    setError('')
    setCount(0)
    mpReadTransfer(provider, props.id, function () { return !active || !current() }, setCount, props.playlist?.origin)
      .then(function (items) {
        if (!active) return
        if (!items || !current()) setError(t('library.sameAccount'))
        else {
          setTracks(items)
          if (!sources.includes(via)) setVia('')
          else if (via === 'lxmusic') {
            var map = new Map()
            items.forEach(function (track) {
              var match = mpLxTransferChoice(track, platforms)
              if (match) map.set(track.path, match)
            })
            setChoices(map)
          }
        }
      }).catch(function (e) { if (active) setError(errorText(e)) })
    return function () { active = false; serial.current++ }
  }, [attempt])
  function changeTarget(id) {
    serial.current++
    setVia(id)
    setMatches(null)
    var map = new Map()
    if (id === 'lxmusic') tracks.forEach(function (track) {
      var match = mpLxTransferChoice(track, platforms)
      if (match) map.set(track.path, match)
    })
    setChoices(map)
  }
  async function lookup() {
    var ticket = ++serial.current
    var owner = via === 'local' ? null : onlineAccountSession(via)
    setMatches('loading')
    try {
      var list = tracksNow()
      if (owner) {
        var result = await getJson(API + 'online/search?kind=song&provider=' + encodeURIComponent(via) +
          '&q=' + encodeURIComponent(selected.title + ' ' + selected.artist))
        list = p3OnlineTrackList(result.results).filter(function (track) { return track.onlineProvider === via })
      }
      if (ticket !== serial.current) return
      if (owner && !onlineSessionCurrent(owner)) throw Error(t('library.sameAccount'))
      setMatches(list.filter(function (row) { return mpSameRecording(selected, row) }).slice(0, 10))
    } catch (e) { if (ticket === serial.current) { setMatches(null); showToast(errorText(e)) } }
  }
  function choose(row) {
    var map = new Map(choices)
    if (row) {
      var scope = providers[row.onlineProvider]?.libraryScope
      map.set(selected.path, scope ? Object.assign({}, row, { libraryScope: scope }) : row)
    } else map.delete(selected.path)
    setChoices(map)
  }
  var preview = useMemo(function () {
    if (!tracks) return {}
    try { return { draft: mpTransferDraft(tracks, props.playlist, props.items, choices) } }
    catch (e) { return { error: errorText(e) } }
  }, [tracks, props.playlist, props.items, choices])
  var draft = preview.draft
  async function save() {
    if (!draft || busy) return
    if (!current() || (via && !sources.includes(via)) || Array.from(choices.values()).some(function (row) {
      return row.libraryScope && row.libraryScope !== providers[row.onlineProvider]?.libraryScope
    })) return showToast(t('library.sameAccount'))
    setBusy(true)
    try {
      if (props.playlist) {
        if (!await patchPlaylist(props.playlist.id, {
          expectedUpdatedAt: props.playlist.updatedAt, replacePaths: draft.trackPaths, onlineEntries: draft.onlineEntries,
          imported: draft.imported, links: draft.links, refreshScope: props.scope, playVia: via,
        })) return
      } else {
        await postJson(API + 'playlists', { name: name.trim(), trackPaths: draft.trackPaths, onlineEntries: draft.onlineEntries,
          origin: { provider: provider, id: props.id, name: props.name, savedAt: Date.now(), playVia: via, scope: props.scope, imported: draft.imported, links: draft.links } })
        await loadPlaylists()
      }
      showToast(t('settings.saved'))
      props.onClose()
    } catch (e) { showToast(errorText(e)) }
    finally { setBusy(false) }
  }
  function step(delta) {
    setIndex(index + delta)
    setMatches(null)
    serial.current++
  }
  return h(KitModal, { title: t(props.playlist ? 'library.syncOrigin' : 'library.saveCopy'),
    onClose: function () { if (!busy) props.onClose() },
    footer: h(Button, { variant: 'primary', disabled: busy || !draft || !name.trim() || !current(), onClick: save }, t('page.save')) },
    h('p', { className: 'mp-kit-text' }, p3SourceLabel(provider) + ' · ' + props.name + ' · ' + props.id),
    !props.playlist ? h(KitInput, { label: t('v2.playlistName'), value: name, onChange: setName, disabled: busy }) : null,
    error ? h(Button, { variant: 'ghost', onClick: function () { retry(attempt + 1) } }, error + ' · ' + t('p3.retry'))
      : !tracks ? h('p', { role: 'status' }, t('library.readCount', { n: count })) : null,
    tracks && sources.length ? h(P3TransferSelect, { sources: sources, value: via, onChange: changeTarget, disabled: busy }) : null,
    via && selected ? h('div', { className: 'mpv3-dialog-field' },
      h('p', { className: 'mp-kit-text' }, (index + 1) + '/' + tracks.length + ' · ' + selected.title + ' · ' + selected.artist),
      h('div', null,
        h(Button, { variant: 'ghost', disabled: index === 0, onClick: function () { step(-1) } }, t('library.before')),
        h(Button, { variant: 'ghost', disabled: index >= tracks.length - 1, onClick: function () { step(1) } }, t('library.after')),
        via !== 'lxmusic' ? h(Button, { variant: 'ghost', disabled: busy || matches === 'loading', onClick: lookup }, t('library.findCounterpart')) : null),
      matches === 'loading' ? h('span', { role: 'status' }, t('library.matching')) : null,
      Array.isArray(matches) && !matches.length ? h('p', null, t('library.noMatch')) : null,
      Array.isArray(matches) ? matches.map(function (row) {
        return h(Button, { key: row.path, variant: 'ghost', title: row.path, disabled: busy, onClick: function () { choose(row) } },
          row.title + ' · ' + row.artist + ' · ' + row.album + ' · ' + Math.round(row.durationSec) + 's')
      }) : null,
      choices.has(selected.path) ? h(Button, { variant: 'ghost', disabled: busy, onClick: function () { choose(null) } },
        choices.get(selected.path).path + ' · ' + t('library.keepSource')) : null) : null,
    preview.error ? h('p', { role: 'alert' }, preview.error) : null,
    draft ? h('p', { role: 'status' }, t('library.transferPreview', { n: draft.trackPaths.length, added: draft.counts.added ?? draft.trackPaths.length,
      swapped: draft.counts.swapped, detached: draft.counts.detached || 0 })) : null)
}

function P3TransferSelect(props) {
  return h(KitSelect, { label: t('library.playVia'), disabled: props.disabled, value: props.value || 'original',
    onChange: function (value) { props.onChange(value === 'original' ? '' : value) },
    options: [{ value: 'original', label: t('library.keepSource') }].concat(props.sources.map(function (id) {
      return { value: id, label: p3SourceLabel(id) }
    })) })
}

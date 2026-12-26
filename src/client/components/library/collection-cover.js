/** 集合使用 Folia 的稳定实体键。上传和歌曲候选都保存独立快照，不改源文件。 */
function p3CoverTarget(type, id) {
  return { type: type, id: id, playlistId: type === 'playlist' ? id : undefined }
}

function p3CollectionImage(type, id, fallback) {
  var key = mpLibraryTools().localCollectionCoverKey(p3CoverTarget(type, id))
  var saved = libraryStore.get().collectionCovers?.[key]
  return saved ? API + 'library/artwork?id=' + encodeURIComponent(saved) : fallback || ''
}

function p3EditCollectionCover(type, id, songs, name) {
  var target = p3CoverTarget(type, id)
  var key = mpLibraryTools().localCollectionCoverKey(target)
  if (!key) return
  var state = libraryStore.get()
  pushLayer('collectionCover', { key: key, target: target, songs: songs, name: name, version: state.labelVersion || '',
    saved: state.collectionCovers?.[key] })
}

function p3CollectionImageData(blob) {
  return new Promise(function (resolve, reject) {
    if (!blob || blob.size > 8 * 1024 * 1024) return reject(Error(t('library.badImage')))
    var reader = new FileReader()
    reader.onerror = function () { reject(Error(t('library.badImage'))) }
    reader.onload = function () { resolve(String(reader.result).split(',')[1]) }
    reader.readAsDataURL(blob)
  })
}

function P3CollectionCoverDialog(props) {
  var config = props.layer.props
  var [busy, setBusy] = useState(false)
  var [error, setError] = useState('')
  var [limit, setLimit] = useState(24)
  var file = useRef(null)
  var controller = useRef(null)
  useEffect(function () { return function () { controller.current?.abort() } }, [])
  var selection = useMemo(function () {
    var tools = mpLibraryTools()
    var folderOf = function (track) { return p3FolderPath(track.path).split('/').slice(0, -1).join('/') }
    var folder = tools.resolveLocalCollectionPosterFolder(config.target, config.songs.map(function (track) {
      return { folderName: folderOf(track) }
    }))
    var direct = folder && config.songs.find(function (song) { return !song.onlineProvider && folderOf(song) === p3FolderPath(folder) })
    var full = new Map()
    var candidates = config.songs.map(function (song, index) {
      var src = trackCoverSrc(song)
      var key = String(index)
      full.set(key, src)
      var identity = song.artworkId || (song.folderCover ? folderOf(song) + '/' + song.folderCover : song.pictureId) || song.coverUrl || src
      return { id: key, title: song.title, covers: src ? [identity] : [], thumbnail: trackCoverSrc(song, 128) }
    })
    return { picks: tools.buildCoverPicks(candidates), full: full, poster: direct && coverUrl(direct.path) + '&art=poster.png' }
  }, [config])
  async function apply(source) {
    if (busy) return
    setBusy(true)
    setError('')
    var signal = (controller.current = new AbortController()).signal
    try {
      var id = null
      if (source) {
        var blob = source
        if (typeof source === 'string') {
          if (!source.startsWith(API) && !/^(data:image\/|blob:)/.test(source)) throw Error(t('library.badImage'))
          var response = await fetch(source, { signal: signal, credentials: 'same-origin' })
          if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) throw Error(t('library.badImage'))
          blob = await response.blob()
        }
        var image = await p3CollectionImageData(blob)
        var result = await postJson(API + 'library/artwork', { image: image }, { signal: signal })
        if (!result.id) throw Error(t('library.badImage'))
        id = result.id
      }
      await postJson(API + 'library/organize', { version: config.version, collection: { key: config.key, id: id } }, { signal: signal })
      await loadLibrary(false, 'current')
      if (!signal.aborted && overlayStore.get().layers.at(-1) === props.layer) popLayer()
    } catch (reason) { if (!signal.aborted) setError(errorText(reason)) }
    finally { if (!signal.aborted) setBusy(false) }
  }
  var bar = { display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }
  return h(KitModal, { title: t('page.replaceCover') + ' · ' + config.name, onClose: popLayer,
    footer: h(Button, { variant: 'ghost', onClick: popLayer }, t('page.cancel')) },
    h('input', { type: 'file', hidden: true, ref: file, accept: 'image/png,image/jpeg,image/webp,image/avif',
      onChange: function (event) { var pick = event.target.files[0]; event.target.value = ''; if (pick) void apply(pick) } }),
    h('div', { style: bar },
      h(Button, { variant: 'primary', disabled: busy, onClick: function () { file.current.click() } }, t('library.chooseImage')),
      selection.poster ? h(Button, { variant: 'outline', disabled: busy, onClick: function () { void apply(selection.poster) } }, t('library.poster')) : null,
      config.saved ? h(Button, { variant: 'ghost', disabled: busy, onClick: function () { void apply(null) } }, t('library.autoCover')) : null),
    h('p', { role: 'status', className: 'mp-kit-text' }, error || (busy ? t('library.savingCover') : t('library.chooseCover'))),
    h('div', { style: bar }, selection.picks.slice(0, limit).map(function (pick) {
      return h(Button, { key: pick.songId, variant: 'outline', disabled: busy,
        onClick: function () { void apply(selection.full.get(pick.songId)) } },
        h('img', { width: 28, height: 28, src: pick.coverUrl, alt: '', loading: 'lazy' }),
        pick.title + (pick.songCount > 1 ? ' × ' + pick.songCount : ''))
    })),
    selection.picks.length > limit ? h(Button, { variant: 'ghost', onClick: function () { setLimit(limit + 24) } }, t('p3.loadMore')) : null)
}

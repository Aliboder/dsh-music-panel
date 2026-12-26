/** 在独立线程执行 Folia 的路径匹配，歌单内容只作为数据投递。 */
function p3MatchM3u(text, tracks, signal, portable) {
  var code = '(' + createLibraryTools.toString() + ')()'
  var source = 'var tools=' + code + ';onmessage=function(e){var p=tools.parseM3uPlaylist(e.data.text);postMessage({name:p.name,...tools.matchM3uPathsToLocalSongs(p.paths,e.data.songs)})}'
  if (portable) source = 'var tools=' + code + ';var mpReadPortable=' + mpReadPortable.toString() +
    ';onmessage=function(e){postMessage((' + mpPortablePlaylist.toString() + ')(e.data.text,e.data.songs,tools))}'
  return new Promise(function (resolve, reject) {
    var url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }))
    var worker
    function stop() {
      signal.removeEventListener('abort', abort)
      if (worker) worker.terminate()
      URL.revokeObjectURL(url)
    }
    function abort() { stop(); reject(new Error(t('library.matchFailed'))) }
    try {
      if (signal.aborted) return abort()
      worker = new Worker(url)
      signal.addEventListener('abort', abort, { once: true })
      worker.onmessage = function (event) { stop(); resolve(event.data) }
      worker.onerror = abort
      worker.postMessage({ text: text, songs: portable ? tracks.map(mpLocalMatchHint) : tracks.map(function (item) { return { id: item.path, filePath: item.path } }) })
    } catch (error) { stop(); reject(error) }
  })
}

function P3ImportPlaylist(props) {
  var file = useRef(null)
  var task = useRef(null)
  var [preview, setPreview] = useState(null)
  var [busy, setBusy] = useState(false)
  useEffect(function () {
    return function () { if (task.current) task.current.abort() }
  }, [])
  async function importFile(event) {
    var chosen = event.target.files[0]
    event.target.value = ''
    if (!chosen || busy) return
    var portable = /\.json$/i.test(chosen.name)
    if (chosen.size > (portable ? 33554432 : 4194304) || (!portable && !/\.m3u8?$/i.test(chosen.name))) return showToast(t('transfer.limit'))
    var controller = new AbortController()
    task.current = controller
    setBusy(true)
    try {
      var result = await p3MatchM3u(await chosen.text(), props.tracks, controller.signal, portable)
      if (controller.signal.aborted) return
      if (portable) {
        if (!result) return showToast(t('transfer.bad'))
        if (result.trackPaths.length > 5000) return showToast(t('transfer.limit'))
        // Worker 不接触登录状态。预览快照固定目标，确认时再次校验。
        var providers = onlineStore.get().providers
        result.onlineEntries.forEach(function (row) {
          if (row.provider === 'navidrome' || row.provider === 'fnmusic') {
            var info = providers[row.provider]
            if (info?.loggedIn && info.libraryScope) row.libraryScope = info.libraryScope
          }
        })
        return setPreview(result)
      }
      var count = result.matchedSongIds.length
      if (count > 5000) return showToast(t('library.importLimit'))
      if (count) {
        await postJson(API + 'playlists', { name: result.name || chosen.name.replace(/\.m3u8?$/i, ''), trackPaths: result.matchedSongIds })
        await loadPlaylists()
      }
      showToast(t('library.importReport', { count: count, missing: result.unmatchedPaths.length, ambiguous: result.ambiguousPaths.length }))
    } catch (error) {
      if (!controller.signal.aborted) showToast(errorText(error))
    } finally {
      task.current = null
      if (!controller.signal.aborted) setBusy(false)
    }
  }
  return h('div', null,
    preview ? h(KitModal, { title: preview.name || t('transfer.import'), onClose: function () { if (!busy) setPreview(null) },
      footer: h(Button, { variant: 'primary', disabled: !preview.trackPaths.length || busy, onClick: async function () {
        setBusy(true)
        try {
          if (preview.onlineEntries.some(function (row) {
            return row.libraryScope && row.libraryScope !== onlineStore.get().providers[row.provider]?.libraryScope
          })) throw new Error(t('batch.accountChanged'))
          await postJson(API + 'playlists', preview)
          setPreview(null)
          await loadPlaylists()
        } catch (e) { showToast(errorText(e)) } finally { setBusy(false) }
      } }, t('transfer.import')) },
      h('strong', null, t('transfer.summary', { local: preview.trackPaths.length - preview.onlineEntries.length,
        online: preview.onlineEntries.length, skip: preview.skipped })),
      preview.onlineEntries.some(function (row) { return row.provider === 'navidrome' || row.provider === 'fnmusic' })
        ? h('p', null, t('library.bindPreview')) : null,
      h('p', null, t('transfer.hint'))) : null,
    h('input', { ref: file, type: 'file', accept: '.m3u,.m3u8,.json', hidden: true, onChange: importFile }),
    h(Button, { variant: 'ghost', onClick: function () {
      if (busy && task.current) { task.current.abort(); setBusy(false) }
      else file.current.click()
    } }, busy ? t('library.importing') + ' ' + t('page.cancel') : t('transfer.import')),
  )
}

function p3ExportPlaylist(playlist, tracks) {
  var tools = createLibraryTools()
  var entries = playlist.trackPaths.map(function (path) { return { key: 'local:' + path } })
  var songs = tracks.filter(function (track) { return !track.unavailable && !track.onlineProvider && !/[\r\n]/.test(track.path) }).map(function (track) {
    return { id: track.path, filePath: track.path, title: track.title, duration: (track.durationSec || 0) * 1000,
      importedMetadata: { artistNames: tools.splitLocalLibraryArtistNames(track.artist) } }
  })
  var output = tools.serializeFoliaPlaylistToM3u8({ entries: entries, name: playlist.name }, songs)
  if (output.exportedCount) {
    var url = URL.createObjectURL(new Blob([output.content], { type: 'audio/x-mpegurl;charset=utf-8' }))
    try {
      var link = document.createElement('a')
      link.href = url
      link.download = tools.sanitizeDownloadFileName(playlist.name, 'playlist') + '.m3u8'
      link.click()
    } finally { setTimeout(function () { URL.revokeObjectURL(url) }, 3000) }
  }
  showToast(t('library.exported', { count: output.exportedCount, skip: output.skippedCount }))
}

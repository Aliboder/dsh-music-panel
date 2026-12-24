/** 在独立线程执行 Folia 的路径匹配，歌单内容只作为数据投递。 */
function p3MatchM3u(text, tracks, signal) {
  var code = '(' + createLibraryTools.toString() + ')()'
  var source = 'var tools=' + code + ';onmessage=function(e){var p=tools.parseM3uPlaylist(e.data.text);postMessage({name:p.name,...tools.matchM3uPathsToLocalSongs(p.paths,e.data.songs)})}'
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
      worker.postMessage({ text: text, songs: tracks.map(function (item) { return { id: item.path, filePath: item.path } }) })
    } catch (error) { stop(); reject(error) }
  })
}

function P3ImportPlaylist(props) {
  var file = useRef(null)
  var task = useRef(null)
  var [busy, setBusy] = useState(false)
  useEffect(function () {
    return function () { if (task.current) task.current.abort() }
  }, [])
  async function importFile(event) {
    var chosen = event.target.files[0]
    event.target.value = ''
    if (!chosen || busy) return
    if (chosen.size > 4194304 || !/\.m3u8?$/i.test(chosen.name)) return showToast(t('library.importLimit'))
    var controller = new AbortController()
    task.current = controller
    setBusy(true)
    try {
      var result = await p3MatchM3u(await chosen.text(), props.tracks, controller.signal)
      if (controller.signal.aborted) return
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
    h('input', { ref: file, type: 'file', accept: '.m3u,.m3u8', hidden: true, onChange: importFile }),
    h(Button, { variant: 'ghost', onClick: function () {
      if (busy) { task.current.abort(); setBusy(false) }
      else file.current.click()
    } }, busy ? t('library.importing') + ' ' + t('page.cancel') : t('library.import')),
  )
}

function p3ExportPlaylist(playlist, tracks) {
  var tools = createLibraryTools()
  var entries = playlist.trackPaths.map(function (path) { return { key: 'local:' + path } })
  var songs = tracks.filter(function (track) { return !track.onlineProvider && !/[\r\n]/.test(track.path) }).map(function (track) {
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

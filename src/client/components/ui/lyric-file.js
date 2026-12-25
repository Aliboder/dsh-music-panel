/**
 * 导入 / 导出歌词 — Folia's lyric-file window: the text can be edited, imported
 * from a file, exported to a file, and saved back to the song.
 *
 * Folia renders this as its own window with drag-and-drop and format checks; this
 * is the same job with the pieces this plugin has (textarea, file picker, save).
 */

function LyricExportActions(props) {
  var translation = useState(true)
  var romanization = useState(true)
  function download(format) {
    try {
      if (format === 'lrc' && props.entry.lyrics.lines.some(function (line) {
        return Math.round(line.startTime * 1000) >= 6000000 ||
          (line.words || []).some(function (word) { return Math.round(word.startTime * 1000) >= 6000000 })
      })) return props.onError(t('export.long'))
      MPFoliaLyrics.downloadLyricFile(props.entry, format, {
        includeTranslation: translation[0], includeRomanization: romanization[0],
      })
    } catch (error) { props.onError(errorText(error)) }
  }
  return h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' } },
    h('strong', null, t('export.current')),
    h(Button, { variant: 'outline', size: 'sm', onClick: function () { download('fia') } }, t('export.fia')),
    h(Button, { variant: 'outline', size: 'sm', onClick: function () { download('lrc') } }, t('export.enhanced')),
    h(KitCheckbox, { checked: translation[0], onChange: translation[1], label: t('export.translation') }),
    h(KitCheckbox, { checked: romanization[0], onChange: romanization[1], label: t('export.romanization') }))
}

function LyricFileDialog(props) {
  var layer = props.layer || {}
  var path = String((layer.props && layer.props.path) || '')
  var baseName = String((layer.props && layer.props.name) || 'lyrics')
  var entry = layer.props && layer.props.entry
  if (entry) baseName = MPFoliaLyrics.buildLyricFileBaseName(entry)
  var onSaved = layer.props && layer.props.onSaved

  var textPair = useState(String((layer.props && layer.props.text) || ''))
  var text = textPair[0]
  var setText = textPair[1]
  var busyPair = useState(false)
  var busy = busyPair[0]
  var setBusy = busyPair[1]
  var errorPair = useState('')
  var error = errorPair[0]
  var setError = errorPair[1]
  // An online song has no file to write: its imported lyric is kept on its record
  // (Folia's `handleImportOnlineLyrics`).
  var online = layer.props && layer.props.online && typeof layer.props.online === 'object' ? layer.props.online : null

  var fia = MPFoliaLyrics.looksLikeFoliaLyricDocument(text)
  function pick() {
    if (typeof document === 'undefined') return
    var input = document.createElement('input') // dsh-ui-allow 仅打开系统文件选择器，触发入口为宿主 Button
    input.type = 'file'
    input.accept = online ? '.lrc,.txt,.fia,text/plain' : '.lrc,.txt,text/plain'
    input.onchange = function () {
      var file = input.files && input.files[0]
      if (!file) return
      var reader = new FileReader()
      reader.onload = function () {
        var content = String(reader.result || '')
        if (/\.fia$/i.test(file.name) && (!online || !MPFoliaLyrics.parseFoliaLyricDocument(content))) {
          setError(t('export.invalid'))
          return
        }
        setError('')
        setText(content)
      }
      reader.readAsText(file)
    }
    input.click()
  }

  function exportFile() {
    if (typeof document === 'undefined' || text.trim() === '') return
    try {
      var type = fia ? 'application/json' : 'text/plain'
      MPFoliaLyrics.triggerBlobDownload(new Blob([text], { type: type + ';charset=utf-8' }), baseName + (fia ? '.fia' : '.lrc'))
    } catch (error) { setError(errorText(error)) }
  }

  function save() {
    if (busy || (online === null && path === '')) return
    if (fia && (!online || !MPFoliaLyrics.parseFoliaLyricDocument(text))) {
      setError(t('export.invalid'))
      return
    }
    setBusy(true)
    setError('')
    var request = online === null
      ? postJson(API + 'lyrics/save', { path: path, lrc: text })
      : postJson(API + 'online/lyric-import', {
          provider: String(online.provider || ''),
          id: String(online.id || ''),
          text: text,
          name: baseName + (fia ? '.fia' : '.lrc'),
          formatHint: fia ? 'fia' : '',
        })
    request
      .then(function () {
        setBusy(false)
        popLayer()
        if (typeof showToast === 'function') showToast(t('sheet.lyricsImported'))
        if (typeof onSaved === 'function') onSaved()
      })
      .catch(function (saveError) {
        setBusy(false)
        setError(errorText(saveError))
      })
  }

  return h(
    KitModal,
    {
      title: t('sheet.lyricFileTitle'),
      onClose: popLayer,
      className: 'mp-lym-modal',
      footer: [
        h(Button, { key: 'import', variant: 'ghost', onClick: pick }, t('sheet.lyricImport')),
        h(Button, { key: 'export', variant: 'ghost', onClick: exportFile, disabled: !text.trim() }, t('export.editor')),
        h('div', { key: 'gap', style: { flex: '1 1 auto' } }),
        h(Button, { key: 'cancel', variant: 'ghost', onClick: popLayer }, t('sheet.cancel')),
        h(Button, { key: 'save', variant: 'primary', disabled: busy || !text.trim(), onClick: save },
          busy ? t('sheet.saving') : t('sheet.save')),
      ],
    },
    h(
      'div',
      { style: { display: 'flex', flexDirection: 'column', gap: '8px', minHeight: '320px' } },
      entry ? h(LyricExportActions, { entry: entry, onError: setError }) : null,
      entry ? h('div', { style: { color: 'var(--dsw-alias-label-secondary)' } }, t('export.hint')) : null,
      error !== '' ? h('div', { role: 'alert', className: 'mp-online-error' }, error) : null,
      h('textarea', {
        value: text,
        'aria-label': t('sheet.lyricFileTitle'),
        spellCheck: false,
        placeholder: '[00:01.00]…',
        onChange: function (event) {
          setText(event.target.value)
        },
        style: {
          flex: '1 1 auto',
          minHeight: '300px',
          resize: 'vertical',
          padding: '12px',
          borderRadius: '10px',
          border: '0.5px solid var(--dsw-alias-border-l4)',
          background: 'var(--dsw-alias-bg-layer-1)',
          color: 'inherit',
          font: 'inherit',
          fontSize: '12.5px',
          lineHeight: '20px',
          outlineColor: 'var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary))',
          whiteSpace: 'pre',
          overflow: 'auto',
        },
      }),
      h(
        'div',
        { style: { fontSize: '12px', color: 'var(--dsw-alias-label-secondary)' } },
        online ? t('export.onlineHint') : t('sheet.lyricFileHint'),
      ),
    ),
  )
}

function footerBtn(primary) {
  return {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 14px',
    borderRadius: '8px',
    border: '0',
    background: primary ? 'var(--dsw-alias-button-primary-fill)' : 'var(--dsw-alias-bg-layer-2)',
    color: primary ? 'var(--dsw-alias-label-primary-foreground)' : 'var(--dsw-alias-label-primary)',
    font: 'inherit',
    fontSize: '13px',
    cursor: 'pointer',
  }
}

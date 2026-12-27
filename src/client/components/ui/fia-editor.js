// Folia 的 FIA 文件和时间线算法原样运行。编辑只改弹窗草稿，保存走已有的歌曲导入记录。
function fiaTimelineLine(line) {
  if (line.words.length || line.endTime <= line.startTime) return line
  return Object.assign({}, line, { words: MPFoliaLyrics.buildTimedWords(line.fullText, line.startTime, line.endTime) })
}

function fiaChangeLine(doc, row, next, lineOnly) {
  var original = doc.lines[row]
  if (lineOnly && !original.words.length) next = Object.assign({}, next, { words: original.words })
  var lines = doc.lines.slice()
  lines[row] = next
  return Object.assign({}, doc, { lines: lines, isWordByWord: doc.isWordByWord || !!next.words.length })
}

function fiaDocumentText(doc, meta, external) {
  var lines = doc.lines.slice().sort(function (a, b) { return a.startTime - b.startTime })
  var clean = MPFoliaLyrics.buildFoliaLyricDocument(Object.assign({}, doc, { lines: lines }), {
    song: meta.song, source: meta.source, offsetMs: meta.offsetMs,
  })
  return MPFoliaLyrics.serializeFoliaLyricDocument(external
    ? { ...meta, exportedAt: clean.exportedAt, lyrics: clean.lyrics }
    : clean)
}

function FiaEditField(props) {
  var [draft, setDraft] = useState(null)
  function commit(event) {
    var value = event.target.value
    setDraft(null)
    if (value !== String(props.value)) props.commit(value)
  }
  return h('label', { style: { display: 'grid', gap: '4px', minWidth: 0 } },
    h('span', null, props.label),
    h(KitInput, {
      label: props.label, type: props.numeric ? 'number' : 'text', disabled: props.disabled,
      inputProps: props.numeric ? { min: 0, step: 1 } : undefined,
      value: draft === null ? props.value : draft,
      onChange: function (value) { setDraft(value) }, onBlur: commit,
      onKeyDown: function (event) {
        if (event.isComposing || event.nativeEvent?.isComposing) return
        if (event.key === 'Enter') { event.preventDefault(); event.currentTarget.blur() }
        if (event.key === 'Escape') { event.stopPropagation(); setDraft(null) }
      },
    }))
}

// 以按下时的时间与缩放为基准，拖动只预览，松手提交一次，取消时不留下半个修改。
function FiaWordStrip(props) {
  var drag = useRef(null)
  var [preview, setPreview] = useState(null)
  var line = props.line
  var duration = Math.max(0.001, line.endTime - line.startTime)
  function move(event, commit) {
    var held = drag.current
    if (!held || held.id !== event.pointerId) return
    var change = (event.clientX - held.x) * held.secondsPerPixel
    var next = Math.abs(event.clientX - held.x) < 2 ? held.line
      : MPFoliaLyrics.editTiming(held.line, held.index, 'move', held.start + change)
    if (!commit) return setPreview(next)
    drag.current = null
    setPreview(null)
    props.select(held.index)
    if (next !== held.line) props.change(next, false)
  }
  function cancel() { drag.current = null; setPreview(null) }
  var visible = preview || line
  return h('div', { style: { overflowX: 'auto', paddingBlock: '6px' } },
    h('div', { className: 'mp-fia-timeline', style: {
      display: 'flex', gap: '4px', minWidth: Math.min(12000, line.words.length * 60) + 'px',
    } }, visible.words.map(function (word, index) {
      var active = props.selected === index
      return h('div', {
        key: index, style: { minWidth: '60px', flex: Math.max(0.001, word.endTime - word.startTime) + ' 0 0',
          cursor: 'ew-resize', touchAction: 'pan-y', userSelect: 'none' },
        onPointerDown: function (event) {
          if (props.disabled || event.button !== 0 || !event.isPrimary) return
          var width = event.currentTarget.parentElement.scrollWidth
          if (!width) return
          drag.current = { id: event.pointerId, line: line, index: index, start: word.startTime, x: event.clientX, secondsPerPixel: duration / width }
          event.currentTarget.setPointerCapture(event.pointerId)
        },
        onPointerMove: function (event) { move(event, false) },
        onPointerUp: function (event) { move(event, true) },
        onLostPointerCapture: cancel, onPointerCancel: cancel,
        onKeyDown: function (event) {
          if (props.disabled || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
          event.preventDefault()
          event.stopPropagation()
          props.select(index)
          var step = (event.shiftKey ? 0.1 : 0.01) * (event.key === 'ArrowLeft' ? -1 : 1)
          props.change(MPFoliaLyrics.editTiming(line, index, 'move', word.startTime + step), false)
        },
      }, h(Button, { variant: active ? 'primary' : 'outline', disabled: props.disabled,
        title: word.text, 'aria-pressed': active, onClick: function () { props.select(index) } },
        h('span', { className: 'mp-fia-word' }, word.text)),
      h('div', { style: { textAlign: 'center', fontVariantNumeric: 'tabular-nums', color: 'var(--dsw-alias-label-secondary)' } },
        MPFoliaLyrics.ms(word.startTime)))
    })))
}

// 单句试听只控制打开时的队列项。用户切歌或换了队列后，旧计时器不得拖动新歌。
function useFiaPreview(path, line, offsetMs) {
  var [loop, setLoop] = useState(false)
  var [owner] = useState(function () {
    var snap = player.getSnapshot()
    return path && snap.queue[snap.index]?.path === path ? seekTrackKey(snap) : ''
  })
  var [available, setAvailable] = useState(!!owner)
  function ownsTrack() { return !!owner && seekTrackKey(player.getSnapshot()) === owner }
  function position() {
    if (!ownsTrack()) return false
    var clock = player.getPlaybackTime()
    var delta = ((Number(offsetMs) || 0) + (Number(prefsStore.get().lyricGlobalOffsetMs) || 0) - (Number(clock.clipStartMs) || 0)) / 1000
    var start = Math.max(0, line.startTime + delta)
    var end = line.endTime + delta
    if (end <= start || (clock.duration > 0 && start >= clock.duration)) return false
    return { start: start, end: end, now: clock.currentTime }
  }
  function preview(repeat) {
    var segment = position()
    if (!segment) { setLoop(false); return }
    player.seek(segment.start)
    if (!player.getSnapshot().playing) player.toggle()
    setLoop(repeat)
  }
  useEffect(function () {
    if (!owner || typeof player.subscribe !== 'function') return undefined
    return player.subscribe(function () {
      var active = ownsTrack()
      setAvailable(active)
      if (!active || !player.getSnapshot().playing) setLoop(false)
    })
  }, [owner])
  useEffect(function () {
    if (!loop) return undefined
    var pending = false
    function tick() {
      var segment = position()
      if (!segment || !player.getSnapshot().playing) { setLoop(false); return }
      if (segment.now >= segment.start - 0.05 && segment.now < segment.end) pending = false
      else if (!pending) { pending = true; player.seek(segment.start) }
    }
    tick()
    var timer = setInterval(tick, 40)
    return function () { clearInterval(timer) }
  }, [loop, owner, line.startTime, line.endTime, offsetMs])
  return { enabled: available && line.endTime > line.startTime, loop: loop, preview: preview, stop: function () { setLoop(false) } }
}

function FiaEditor(props) {
  var api = MPFoliaLyrics
  var [doc, setDoc] = useState(props.doc)
  var [row, setRow] = useState(function () {
    var snap = player.getSnapshot()
    if (!props.path || snap.queue[snap.index]?.path !== props.path) return 0
    var clock = player.getPlaybackTime()
    var now = lyricClock(clock.currentTime + (Number(clock.clipStartMs) || 0) / 1000, props.meta.offsetMs, prefsStore.get().lyricGlobalOffsetMs)
    return Math.max(0, props.doc.lines.findLastIndex(function (item) { return item.startTime <= now }))
  })
  var [word, setWord] = useState(-1)
  var [history, setHistory] = useState([])
  var line = useMemo(function () { return fiaTimelineLine(doc.lines[row]) }, [doc, row])
  var target = line.words[word] || line
  var range = word >= 0 ? api.wordRanges(line)[word] : null
  var audition = useFiaPreview(props.path, line, props.meta.offsetMs)
  var external = !!props.fileName
  var busy = props.busy
  var group = { display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }
  var choices = useMemo(function () {
    return doc.lines.map(function (item, index) {
      return { value: String(index), label: api.stamp(item.startTime) + '  ' + item.fullText }
    })
  }, [doc.lines])
  function select(index) { setRow(index); setWord(-1) }
  function change(next, lineOnly) {
    if (busy || next === line) return
    setHistory(function (list) { return list.slice(-49).concat([{ row: row, original: doc.lines[row], timed: doc.isWordByWord }]) })
    setDoc(function (held) { return fiaChangeLine(held, row, next, lineOnly) })
  }
  function undo() {
    var item = history.at(-1)
    if (!item) return
    select(item.row)
    setDoc(Object.assign(fiaChangeLine(doc, item.row, item.original, false), { isWordByWord: item.timed }))
    setHistory(history.slice(0, -1))
  }
  function timeField(key, label) {
    return h(FiaEditField, {
      label: label, numeric: true, disabled: busy, value: api.ms(target[key]),
      commit: function (text) {
        if (!/^\d+$/.test(text)) return
        change(api.editTiming(line, word, key, Number(text) / 1000), word < 0)
      },
    })
  }
  function serialized() { return fiaDocumentText(doc, props.meta, external) }
  return h(KitModal, {
    title: t('fia.title'), className: 'mp-lym-modal', onClose: props.close,
    footer: [
      h(Button, { key: 'undo', disabled: busy || !history.length, onClick: undo }, t('fia.undo')),
      h(Button, { key: 'export', variant: external ? 'primary' : 'ghost', onClick: function () { props.download(serialized()) } }, t(external ? 'fia.saveCopy' : 'fia.copy')),
      h(Button, { key: 'cancel', variant: 'ghost', disabled: busy, onClick: props.close }, t('sheet.cancel')),
      !external && h(Button, { key: 'save', variant: 'primary', disabled: busy, onClick: function () { audition.stop(); props.save(serialized()) } },
        busy ? t('sheet.saving') : t('fia.apply')),
    ],
  }, h('div', { className: 'mp-fia-editor', style: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '12px' } },
    external && h('strong', { style: { overflowWrap: 'anywhere' } }, props.fileName),
    props.error && h('div', { role: 'alert' }, props.error),
    h('div', { style: group },
      h(Button, { disabled: busy || row === 0, onClick: function () { select(row - 1) } }, t('fia.prev')),
      h('span', { style: { fontVariantNumeric: 'tabular-nums' } }, (row + 1) + ' / ' + doc.lines.length),
      h(Button, { disabled: busy || row === doc.lines.length - 1, onClick: function () { select(row + 1) } }, t('fia.next')),
      !external && h(Button, { disabled: busy || !audition.enabled, onClick: function () { audition.preview(false) } }, t('fia.listen')),
      !external && h(KitCheckbox, { disabled: busy || !audition.enabled, checked: audition.loop, label: t('fia.loop'),
        onChange: function (on) { if (on) audition.preview(true); else audition.stop() } })),
    h(KitSelect, { label: t('fia.line'), disabled: busy, value: String(row),
      options: choices,
      onChange: function (index) { select(Number(index)) } }),
    h('div', { style: group },
      h(Button, { disabled: busy, variant: word < 0 ? 'primary' : 'outline', 'aria-pressed': word < 0,
        onClick: function () { setWord(-1) } }, t('fia.whole')),
      h('span', { style: { overflowWrap: 'anywhere' } }, line.fullText)),
    line.words.length > 0 && h(FiaWordStrip, { key: row, line: line, selected: word, select: setWord, change: change, disabled: busy }),
    h('div', { key: row + ':' + word, style: { display: 'grid', gap: '10px' } },
      h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' } },
        timeField('startTime', t('fia.start')), timeField('endTime', t('fia.end'))),
      word >= 0 && range && h(FiaEditField, { label: t('fia.word'), disabled: busy, value: range.text,
        commit: function (value) { change(api.editWordText(line, word, value), false) } }),
      h(FiaEditField, { label: t('fia.translation'), value: api.resolveLyricAlternateText(line, 'translation') || '', disabled: busy,
        commit: function (value) { change(api.editTranslation(line, value), true) } })),
    h('div', { style: { color: 'var(--dsw-alias-label-secondary)' } }, t(external ? 'fia.fileHint' : 'fia.hint'))))
}

// 对应 Folia 的 FiaFileTool。独立文件不经过歌曲导入接口，另存时沿用原始文件头。
function FiaFileTool(props) {
  var [file, setFile] = useState(null)
  var [busy, setBusy] = useState(false)
  var [error, setError] = useState('')
  async function read(source) {
    if (!source || busy) return
    setBusy(true)
    setError('')
    try {
      var text = (await source.text()).replace(/^\uFEFF/, '')
      var lyrics = MPFoliaLyrics.parseFoliaLyricDocument(text)
      if (!lyrics?.lines.length) return setError(t('export.invalid'))
      setFile({ name: source.name, document: { ...JSON.parse(text), lyrics: lyrics } })
    } catch {
      setError(t('export.invalid'))
    } finally { setBusy(false) }
  }
  function pick() {
    var input = document.createElement('input') // dsh-ui-allow 仅触发系统文件选择器
    input.type = 'file'
    input.accept = '.fia'
    input.onchange = function () { read(input.files?.[0]) }
    input.click()
  }
  if (file) return h(FiaEditor, {
    doc: file.document.lyrics, meta: file.document, fileName: file.name, error: error,
    close: function () { setFile(null); setError('') },
    download: function (text) {
      try {
        var name = file.name.replace(/\.fia$/i, '') + '.edited.fia'
        MPFoliaLyrics.triggerBlobDownload(new Blob([text], { type: 'application/json' }), name)
        setError('')
      } catch (exception) { setError(errorText(exception)) }
    },
  })
  return h(KitModal, { title: t('fia.external'), onClose: props.close, small: true },
    h('div', {
      className: 'mp-fia-pick', style: { display: 'grid', gap: '12px', paddingBlock: '16px', textAlign: 'center' },
      onDragOver: function (event) { event.preventDefault() },
      onDrop: function (event) { event.preventDefault(); read(event.dataTransfer.files.item(0)) },
    },
    h('div', null, t('fia.drop')),
    error && h('div', { role: 'alert' }, error),
    h(Button, { disabled: busy, variant: 'primary', onClick: pick }, t('fia.choose'))))
}

// Folia note files and playlists intentionally share the exact same song references.
function mpWriteNotes(rows) {
  var tools = mpLibraryTools()
  var tags = new Map()
  var local = []
  var comments = []
  var songs = []
  rows.forEach(function (row) {
    var entry = mpPortableEntry(row.track)
    if (!entry) return
    if (!row.track.onlineProvider) local.push(mpLocalHint(row.track))
    var keys = row.tags.map(function (name) {
      var key = tools.tagKeyOf(name)
      if (!tags.has(key)) tags.set(key, { key: key, name: name, order: tags.size, createdAt: row.updatedAt })
      return key
    })
    songs.push(Object.assign({}, entry, { tags: keys, tagAddedAt: {}, updatedAt: row.updatedAt }))
    row.comments.forEach(function (c) { comments.push(Object.assign({}, c, { songKey: entry.key })) })
  })
  return tools.serializeSongNotesFile({ rows: songs, tags: Array.from(tags.values()), comments: comments }, local)
}

function mpReadNotes(text, tracks) {
  var tools = mpLibraryTools()
  var result = tools.readSongNotesFileText(text)
  if (result.kind !== 'folia') return null
  var byPath = new Map(tracks.map(function (track) { return [track.path, track] }))
  var index = tools.buildFoliaLocalMatchIndex(tracks.map(mpLocalHint))
  var rows = []
  var skip = result.data.invalidCount + result.data.mismatchedIdCount
  for (var entry of result.data.songs) {
    var ref = mpReadPortable(entry.song, index, tools)
    if (!ref) { skip++; continue }
    var track = ref.online ? Object.assign({ path: ref.path, onlineProvider: ref.online.provider,
      onlineId: ref.online.id }, ref.online) : byPath.get(ref.path)
    rows.push({ track: mpNoteTrack(track), tags: entry.tags.map(function (tag) { return tag.name }), comments: entry.comments })
  }
  return { rows: rows, skip: skip }
}

function mpNoteTrack(track) {
  return { path: track.path, title: track.title, artist: track.artist, album: track.album, durationSec: track.durationSec,
    size: track.size, onlineProvider: track.onlineProvider, onlineId: track.onlineId }
}

function SongNotesButton(props) {
  var [focus, setFocus] = useState(null)
  function open() {
    var snap = player.getSnapshot()
    var track = snap.queue[snap.index]
    var time = player.getTime()
    var valid = track && !time.preview && mpPortableEntry(track)
    setFocus({ track: valid ? mpNoteTrack(track) : null, at: valid ? time.currentTime : 0, all: props.all || !valid })
  }
  return h(React.Fragment, null,
    props.all ? h(Button, { variant: 'ghost', onClick: open }, t('notes.title'))
      : h(IconButton, { icon: 'edit', size: props.size || 17, title: t('notes.title'), onClick: open }),
    focus ? h(SongNotesDialog, { focus: focus, onClose: function () { setFocus(null) } }) : null)
}

function SongNotesDialog(props) {
  var tools = mpLibraryTools()
  var [data, setData] = useState(null)
  var [error, setError] = useState('')
  var [busy, setBusy] = useState(false)
  var [file, setFile] = useState(null)
  var [focus, setFocus] = useState(props.focus.all ? null : props.focus.track)
  var [search, setSearch] = useState('')
  var [page, setPage] = useState(0)
  var fileInput = useRef(null)
  var bar = { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }
  function load() {
    setError('')
    getJson(API + 'notes').then(setData).catch(function (e) { setError(errorText(e)) })
  }
  useEffect(function () { load() }, [])
  function close() { if (!busy) props.onClose() }
  async function update(op, rows) {
    if (busy) return false
    setBusy(true)
    try {
      var next = await postJson(API + 'notes', { op: op, rows: rows, revision: data.revision })
      setData(next)
      setFile(null)
      return true
    } catch (e) { showToast(errorText(e)); return false }
    finally { setBusy(false) }
  }
  async function importNotes(event) {
    var chosen = event.target.files[0]
    event.target.value = ''
    if (!chosen || busy) return
    setBusy(true)
    try {
      if (chosen.size > 33554432) return showToast(t('notes.invalid'))
      await ensureLibraryLoaded()
      var preview = mpReadNotes(await chosen.text(), tracksNow())
      if (!preview) return showToast(t('notes.invalid'))
      setFile(preview)
    } catch (e) { showToast(errorText(e)) } finally { setBusy(false) }
  }
  var rows = data ? data.rows : []
  var found = useMemo(function () {
    var q = search.trim().toLowerCase().replace(/^#/, '')
    return rows.filter(function (row) {
      return !q || [row.track.title, row.track.artist].concat(row.tags).join(' ').toLowerCase().includes(q)
        || row.comments.some(function (c) { return c.text.toLowerCase().includes(q) })
    }).sort(function (a, b) { return b.updatedAt - a.updatedAt })
  }, [data, search])
  var start = Math.min(page, Math.max(0, Math.floor((found.length - 1) / 20)))
  var selected = focus && rows.find(function (row) { return row.track.path === focus.path })
  return h(KitModal, { title: t('notes.title'), onClose: close },
    h('div', { style: { display: 'grid', minWidth: 0, gap: '12px' } },
      !data ? (error ? h('div', { role: 'alert' }, error, h(Button, { onClick: load }, t('notes.retry'))) : h(Spinner)) :
      file ? h('div', { style: bar },
        h('span', null, t('notes.confirm', { n: file.rows.length, skip: file.skip })),
        h(Button, { disabled: busy, onClick: function () { setFile(null) } }, t('page.cancel')),
        h(Button, { variant: 'primary', disabled: busy || !file.rows.length, onClick: function () { void update('import', file.rows) } }, t('notes.import'))) :
      focus ? h(SongNoteEditor, { key: focus.path, row: selected, track: focus, bar: bar, busy: busy,
        at: props.focus.track?.path === focus.path ? props.focus.at : null,
        update: update, onClose: close, back: function () { setFocus(null) } }) :
      h(React.Fragment, null,
        h('div', { style: bar },
          props.focus.track ? h(Button, { variant: 'primary', onClick: function () { setFocus(props.focus.track) } }, t('notes.current')) : null,
          h('input', { type: 'file', hidden: true, ref: fileInput, accept: '.json', onChange: importNotes }),
          h(Button, { disabled: busy, onClick: function () { fileInput.current.click() } }, t('notes.import')),
          h(Button, { disabled: busy || !rows.length, onClick: function () {
            var out = mpWriteNotes(rows)
            mpSaveLibraryFile(t('notes.title'), '.folia-notes.json', out.content)
          } }, t('notes.export'))),
        h(KitInput, { value: search, placeholder: t('notes.find'), icon: 'search', onChange: function (value) { setSearch(value); setPage(0) } }),
        !found.length ? h('span', { role: 'status' }, t('notes.empty')) : null,
        h('div', { key: search + '/' + start, style: { maxHeight: '45vh', overflow: 'auto' } },
          found.slice(start * 20, start * 20 + 20).map(function (row) {
            return h('div', { key: row.track.path, style: { display: 'flex', alignItems: 'center', gap: '8px', paddingBlock: '6px' } },
              h('div', { style: { flex: 1, minWidth: 0, overflowWrap: 'anywhere' } },
                h('strong', null, row.track.title), ' · ', row.track.artist,
                h('div', { style: { color: 'var(--dsw-alias-label-secondary)' } },
                  row.tags.map(function (tag) { return '#' + tag }).join(' ') + ' ' + (row.comments.at(-1)?.text || '').slice(0, 90))),
              h(Button, { onClick: function () { setFocus(row.track) } }, t('notes.song') + ' (' + row.comments.length + ')'))
          })),
        found.length > 20 ? h('div', { style: bar },
          h(Button, { disabled: start === 0, onClick: function () { setPage(start - 1) } }, t('library.prev')),
          h(Button, { disabled: (start + 1) * 20 >= found.length, onClick: function () { setPage(start + 1) } }, t('library.next'))) : null)))
}

function SongNoteEditor(props) {
  var tools = mpLibraryTools()
  var track = props.track
  var row = props.row || { tags: [], comments: [] }
  var [text, setText] = useState('')
  var [tags, setTags] = useState(row.tags.join(', '))
  var [at, setAt] = useState(tools.normalizeCommentAt(props.at))
  var [timed, setTimed] = useState(at !== undefined)
  var [armed, setArmed] = useState('')
  var snap = usePlayerSnapshot()
  var here = snap.queue[snap.index]?.path === track.path && !snap.preview
  var sorted = useMemo(function () { return tools.sortComments(row.comments, 'timeline') }, [row.comments])
  var duration = Number(track.durationSec) || (here ? Number(player.getTime().duration) : 0)
  var marks = tools.timelineMarks(sorted, duration)
  async function play(comment) {
    var target = Number(comment.at) || 0
    if (here) {
      player.seek(target)
      if (!snap.playing) player.play()
    } else {
      if (!track.onlineProvider) await ensureLibraryLoaded()
      var item = track.onlineProvider ? onlineTrackOf(track) : trackByPath(track.path)
      if (!item) return showToast(t('notes.offline'))
      player.playMoment(item, target)
    }
    props.onClose()
  }
  async function save() {
    var newTags = tags.split(/[,，#＃]/).map(tools.normalizeTagName).filter(Boolean)
    var comment = { text: text, at: timed ? at : undefined }
    if (await props.update('save', [{ track: track, tags: newTags, comments: [comment] }])) {
      setText('')
      setArmed('')
    }
  }
  return h(React.Fragment, null,
    h('div', { style: props.bar }, h(Button, { disabled: props.busy, onClick: props.back }, t('notes.all')),
      h('strong', { style: { overflowWrap: 'anywhere' } }, track.title), track.artist),
    h(KitInput, { value: text, disabled: props.busy, placeholder: t('notes.content'), onChange: setText }),
    h(KitInput, { value: tags, disabled: props.busy, placeholder: t('notes.tags'), onChange: setTags }),
    h('div', { style: props.bar },
      h(KitCheckbox, { label: t('notes.mark') + (at === undefined ? '' : ' · ' + tools.formatNoteAt(at)),
        checked: timed, disabled: at === undefined, onChange: setTimed }),
      h(Button, { disabled: !here || props.busy, onClick: function () {
        setAt(tools.normalizeCommentAt(player.getTime().currentTime)); setTimed(true)
      } }, t('notes.time')),
      h(Button, { variant: 'primary', disabled: props.busy || (!text.trim() && !timed && tags === row.tags.join(', ')), onClick: save }, t('notes.save'))),
    marks.length ? h('div', { 'aria-hidden': true, style: { position: 'relative', margin: '5px 4px',
      height: '2px', background: 'var(--dsw-alias-border-main)' } }, marks.map(function (mark) {
      return h('span', { key: mark.id, style: { position: 'absolute', top: '-3px', height: '8px', width: '2px',
        background: 'var(--dsw-alias-label-primary)', left: mark.ratio * 100 + '%' } })
    })) : null,
    h('div', { style: { maxHeight: '36vh', overflow: 'auto' } },
      !sorted.length ? h('span', null, t('notes.empty')) : null,
      sorted.map(function (comment) {
        return h('div', { key: comment.id, style: { display: 'flex', alignItems: 'center', gap: '8px', paddingBlock: '4px' } },
          h(Button, { variant: 'ghost', onClick: function () { play(comment).catch(function (e) { showToast(errorText(e)) }) } },
            comment.at === undefined ? t('page.play') : tools.formatNoteAt(comment.at)),
          h('span', { style: { flex: 1, overflowWrap: 'anywhere', whiteSpace: 'pre-wrap' } }, comment.text || t('notes.pin')),
          armed === comment.id ? h(Button, { disabled: props.busy, onClick: function () {
            void props.update('delete', [{ track: track, id: comment.id, tags: row.tags }])
          } }, t('notes.remove')) :
          h(IconButton, { icon: 'trash', size: 14, title: t('notes.remove'), onClick: function () { setArmed(comment.id) } }))
      })))
}

/**
 * Split from src/client/components/ui/dialogs.js.
 */
var TAG_FIELDS = [
  ['title', 'page.metaTitle'],
  ['artist', 'page.artist'],
  ['album', 'page.album'],
  ['albumArtist', 'page.albumArtist'],
  ['year', 'page.year'],
  ['genre', 'page.genre'],
  ['track', 'page.trackNo'],
  ['disc', 'page.discNo'],
  ['composer', 'page.composer'],
  ['lyricist', 'page.lyricist'],
  ['comment', 'page.comment'],
]

// Fields the editor keeps while the match window is open over the panel.
var tagEditorDraft = null

function TagDialog(props) {
  var path = props.layer.props.path
  var tagsPair = useState(null)
  var tags = tagsPair[0]
  var setTags = tagsPair[1]
  var errorPair = useState('')
  var error = errorPair[0]
  var setError = errorPair[1]
  var busyPair = useState(false)
  var busy = busyPair[0]
  var setBusy = busyPair[1]
  var formPair = useState({})
  var form = formPair[0]
  var setForm = formPair[1]
  var coverPair = useState(null)
  var coverPreview = coverPair[0]
  var setCoverPreview = coverPair[1]
  useEffect(
    function () {
      var cancelled = false
      getJson(API + 'tags?path=' + encodeURIComponent(path))
        .then(function (body) {
          if (cancelled) return
          var loaded = body.tags || {}
          setTags(loaded)
          var next = {}
          TAG_FIELDS.forEach(function (entry) {
            var value = loaded[entry[0]]
            next[entry[0]] = value === undefined || value === null ? '' : String(value)
          })
          next.lyrics = typeof loaded.lyrics === 'string' ? loaded.lyrics : ''
          // Coming back from the match window: its lyrics (and whatever was typed
          // before) win over what is on disk.
          if (tagEditorDraft !== null && tagEditorDraft.path === path) {
            var draft = tagEditorDraft
            tagEditorDraft = null
            Object.keys(draft.form).forEach(function (key) {
              next[key] = draft.form[key]
            })
          }
          setForm(next)
        })
        .catch(function (loadError) {
          if (!cancelled) setError(errorText(loadError))
        })
      return function () {
        cancelled = true
      }
    },
    [path],
  )

  function setField(key, value) {
    setForm(function (previous) {
      var next = Object.assign({}, previous)
      next[key] = value
      return next
    })
  }

  function metaField(key, wide) {
    var labelKey = TAG_FIELDS.find(function (entry) { return entry[0] === key })[1]
    return h(
      'label',
      { className: 'mp-meta-field' + (wide === true ? ' is-wide' : '') },
      h('span', { className: 'mp-meta-label' }, t(labelKey)),
      h(KitInput, {
        className: 'mp-meta-input',
        value: form[key] || '',
        disabled: busy,
        onChange: function (value) {
          setField(key, value)
        },
      }),
    )
  }

  function openOnlineLyric() {
    // 匹配歌词 is an independent window inside the plugin panel; the editor is a host
    // modal, so it steps aside and returns with the chosen lyrics.
    tagEditorDraft = { path: path, form: form }
    var wantedPath = path
    var wantedForm = form
    popLayer()
    pushLayer('lyricMatch', {
      track: {
        path: wantedPath,
        title: wantedForm.title || '',
        artist: wantedForm.artist || '',
        album: wantedForm.album || '',
      },
      onApply: function (lrc) {
        tagEditorDraft = {
          path: wantedPath,
          form: Object.assign({}, wantedForm, { lyrics: lrc }),
        }
        pushLayer('tag', { path: wantedPath })
      },
    })
  }

  function save() {
    if (busy) return
    setBusy(true)
    setError('')
    var current = player.getSnapshot()
    var playingThis =
      current.index >= 0 && current.queue[current.index] && current.queue[current.index].path === path
    if (playingThis) player.suspend()
    function restorePlayback() {
      if (playingThis && !player.getSnapshot().playing) player.toggle()
    }
    sendJson('PUT', API + 'tags', {
      path: path,
      tags: form,
      coverUrl: coverPreview || '',
    })
      .then(function () {
        setBusy(false)
        restorePlayback()
        popLayer()
        showToast(t('page.metaSaved'))
        void loadLibrary(true)
      })
      .catch(function (saveError) {
        setBusy(false)
        restorePlayback()
        setError(errorText(saveError))
      })
  }

  var coverSrc =
    coverPreview !== null && coverPreview !== undefined
      ? API + 'online/cover?url=' + encodeURIComponent(coverPreview)
      : API + 'cover?path=' + encodeURIComponent(path)
  var fileName = String(path || '').split(/[\\/]/).pop() || ''
  var lyricLineCount = String(form.lyrics || '')
    .split(/\r?\n/)
    .filter(function (line) {
      return line.trim() !== ''
    }).length

  function section(title, body, extra, className) {
    return h(
      'section',
      { className: 'mp-meta-section' + (className ? ' ' + className : '') },
      h(
        'div',
        { className: 'mp-meta-section-head' },
        h('h3', { className: 'mp-set-label' }, title),
        extra ? h('div', { className: 'mp-meta-section-extra' }, extra) : null,
      ),
      body,
    )
  }

  var loading = tags === null
  var body =
    loading === true
      ? error !== ''
        ? h('div', { className: 'mp-meta-error', role: 'alert' }, error)
        : h('div', { className: 'mp-meta-loading' }, h(Spinner), h('span', null, t('v2.loading')))
      : h(
          'div',
          { className: 'mp-meta-body' },
          error !== '' ? h('div', { className: 'mp-meta-error', role: 'alert' }, error) : null,
          h(
            'div',
            { className: 'mp-meta-hero' },
            h(Cover, { src: coverSrc, className: 'mp-meta-cover', iconSize: 40 }),
            h(
              'div',
              { className: 'mp-meta-identity' },
              h('div', { className: 'mp-meta-title' }, form.title || fileName || t('page.editMeta')),
              h('div', { className: 'mp-meta-artist' }, form.artist || t('page.unknownArtist')),
              h(
                'div',
                { className: 'mp-meta-source' },
                tags && tags.format ? h(KitTag, { tone: 'neutral' }, tags.format) : null,
                h('span', { className: 'mp-meta-file' }, fileName),
              ),
            ),
            h(
              'div',
              { className: 'mp-meta-actions' },
              h(
                Button,
                { icon: 'search', disabled: busy, onClick: openOnlineLyric },
                t('page.onlineLyrics'),
              ),
              coverPreview !== null
                ? h(
                    Button,
                    {
                      variant: 'ghost',
                      icon: 'refresh',
                      disabled: busy,
                      onClick: function () {
                        setCoverPreview(null)
                      },
                    },
                    t('page.resetCover'),
                  )
                : null,
            ),
          ),
          h(
            'div',
            { className: 'mp-meta-work' },
            h(
              'div',
              { className: 'mp-meta-main' },
              section(
                t('page.metaBasic'),
                h(
                  'div',
                  { className: 'mp-meta-grid' },
                  metaField('title'),
                  metaField('artist'),
                  metaField('album'),
                  metaField('albumArtist'),
                ),
              ),
              section(
                t('page.metaDetail'),
                [
                  h(
                    'div',
                    { key: 'release', className: 'mp-meta-grid' },
                    metaField('year'),
                    metaField('genre'),
                    metaField('track'),
                    metaField('disc'),
                  ),
                  h(
                    'div',
                    { key: 'credits', className: 'mp-meta-grid' },
                    metaField('composer'),
                    metaField('lyricist'),
                  ),
                  h(
                    'div',
                    { key: 'comment', className: 'mp-meta-grid' },
                    metaField('comment', true),
                  ),
                ],
              ),
            ),
            section(
              t('page.lyrics'),
              h(
                'label',
                { className: 'mp-meta-field is-wide' },
                h('span', { className: 'mp-meta-label' }, t('page.lyrics')),
                h('textarea', {
                  className: 'mp-meta-textarea',
                  rows: 14,
                  value: form.lyrics || '',
                  placeholder: t('page.lyricsPlaceholder'),
                  disabled: busy,
                  onChange: function (event) {
                    setField('lyrics', event.target.value)
                  },
                }),
              ),
              h('span', { className: 'mp-meta-count' }, t('page.lyricsLineCount', { n: lyricLineCount })),
              'mp-meta-lyrics',
            ),
          ),
          h('p', { className: 'mp-meta-note' }, t('page.metaHint')),
        )

  return h(
    KitModal,
    {
      title: t('page.editMeta'),
      className: 'mp-meta-modal',
      onClose: popLayer,
      footer: h(
        'div',
        { className: 'mp-meta-footer' },
        h(Button, { key: 'cancel', variant: 'ghost', onClick: function () { popLayer() } }, t('page.cancel')),
        h(
          Button,
          {
            key: 'save',
            variant: 'primary',
            disabled: busy || loading,
            onClick: save,
          },
          busy ? t('page.saving') : t('page.save'),
        ),
      ),
    },
    body,
  )
}

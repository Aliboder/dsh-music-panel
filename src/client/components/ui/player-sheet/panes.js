/**
 * 播放器卡片的三个页签：外观、歌词、队列，以及音频区。
 *
 * 从 PlayerSheetInner 提出；曲目/偏好/调参控件经 deps 注入为局部别名。
 */
function createSheetPanes(deps) {
  var props = deps.props
  var onClose = deps.onClose
  var track = deps.track
  var prefs = deps.prefs
  var ui = deps.ui
  var online = deps.online
  var snap = deps.snap
  var localThemeState = deps.localThemeState
  var index = deps.index
  var lookPicker = deps.lookPicker
  var setLookPicker = deps.setLookPicker
  var queueListRef = deps.queueListRef
  var isOnlineTrack = deps.isOnlineTrack
  var isNavidromeTrack = deps.isNavidromeTrack
  var cover = deps.cover
  var title = deps.title
  var artist = deps.artist
  var album = deps.album
  var mpNavRow = deps.mpNavRow
  var mpPanelRow = deps.mpPanelRow
  var cardButton = deps.cardButton
  var mpCard = deps.mpCard
  var mpSection = deps.mpSection
  var STYLE_TUNING_PREF = deps.STYLE_TUNING_PREF
  var resetStyleParams = deps.resetStyleParams
  var segmented = deps.segmented
  var mpScaleStepper = deps.mpScaleStepper
  var classicTuningBlock = deps.classicTuningBlock
  var tiltTuningBlock = deps.tiltTuningBlock
  var partitaTuningBlock = deps.partitaTuningBlock
  var fumeTuningBlock = deps.fumeTuningBlock
  var claddaghTuningBlock = deps.claddaghTuningBlock
  var hanabiTuningBlock = deps.hanabiTuningBlock
  var cadenzaTuningBlock = deps.cadenzaTuningBlock
  var sonnetTuningBlock = deps.sonnetTuningBlock
  var monetTuningBlock = deps.monetTuningBlock
  var machiTuningBlock = deps.machiTuningBlock
  var lumiereTuningBlock = deps.lumiereTuningBlock
  var pendoloTuningBlock = deps.pendoloTuningBlock
  var dioramaTuningBlock = deps.dioramaTuningBlock
  var temperaTuningBlock = deps.temperaTuningBlock
  var metaphorTuningBlock = deps.metaphorTuningBlock
  var nebbiaTuningBlock = deps.nebbiaTuningBlock

  function styleRenderQualityBlock() {
    var style = mpStyleIdOf(prefs.lyricStyle)
    var key = STYLE_TUNING_PREF[style]
    if (key === undefined) return null
    if (['classic', 'tilt', 'partita', 'claddagh', 'cappella'].indexOf(style) >= 0) return null
    var tuning = prefs[key] || {}
    var machi = style === 'machi'
    var current = machi ? (tuning.quality || {}) : (tuning.render || {})
    var rawScale = String(machi ? (current.renderScale || 'global') : (current.scale || 'global'))
    var scale = ['global', '0.5', '0.75', '1', '1.5', '2'].indexOf(rawScale) >= 0 ? rawScale : 'global'
    var rawAntialias = String(current.antialias || 'global')
    var antialias = ['global', 'on', 'off'].indexOf(rawAntialias) >= 0 ? rawAntialias : 'global'
    function set(patch) {
      if (machi) {
        setPrefs({ machiTuning: Object.assign({}, tuning, { quality: Object.assign({}, tuning.quality || {}, patch) }) })
        return
      }
      setPrefs({ [key]: Object.assign({}, tuning, { render: Object.assign({}, current, patch) }) })
    }
    return mpCard('look-render', t('settings.renderQuality'), 'settings', h('div', null,
      mpPanelRow(t('settings.renderScale'), h(KitSelect, {
        value: scale,
        label: t('settings.renderScale'),
        options: [
          { value: 'global', label: t('settings.followGlobalShort') },
          { value: '0.5', label: '0.5×' },
          { value: '0.75', label: '0.75×' },
          { value: '1', label: '1×' },
          { value: '1.5', label: '1.5×' },
          { value: '2', label: '2×' },
        ],
        onChange: function (value) { set({ [machi ? 'renderScale' : 'scale']: value === 'global' ? 'global' : Number(value) }) },
      })),
      mpPanelRow(t('settings.antialiasMode'), segmented([
        { value: 'global', label: t('settings.followGlobalShort') },
        { value: 'on', label: t('settings.antialiasOn') },
        { value: 'off', label: t('settings.antialiasOff') },
      ], String(antialias), function (value) { set({ antialias: value }) })),
    ))
  }

  /**
   * Random lyric style is its own editor, not a concrete style's tuning block. It lists
   * every real style (including 静止), keeps at least one selected, and shows the equal
   * slice each selected style will own for the current song.
   */
  function randomStyleBlock() {
    var catalog = mpStyleCatalog()
    var byId = {}
    catalog.forEach(function (style) { byId[style.id] = style })
    var selected = mpStyleRandomPool(prefs.lyricStyleRandomPool)
    var selectedSet = {}
    selected.forEach(function (id) { selectedSet[id] = true })
    var durationSec = Number(snap.duration) || (track ? Number(track.durationSec) : 0) || 0
    var slice = durationSec > 0 ? durationSec / selected.length : 0
    function save(next) {
      var known = {}
      catalog.forEach(function (style) { known[style.id] = true })
      var ordered = []
      next.forEach(function (id) {
        if (known[id] === true && ordered.indexOf(id) < 0) ordered.push(id)
      })
      setPrefs({ lyricStyleRandomPool: ordered })
    }
    function toggle(id, checked) {
      if (checked === true) {
        if (selectedSet[id] === true) return
        save(selected.concat([id]))
        return
      }
      if (selected.length <= 1) {
        if (typeof showToast === 'function') showToast(t('sheet.randomStyleLast'))
        return
      }
      save(selected.filter(function (item) { return item !== id }))
    }
    function move(id, delta) {
      var at = selected.indexOf(id)
      var to = at + delta
      if (at < 0 || to < 0 || to >= selected.length) return
      var next = selected.slice()
      var held = next[at]
      next[at] = next[to]
      next[to] = held
      save(next)
    }
    function reset() {
      setPrefs({ lyricStyleRandomPool: null })
      if (typeof showToast === 'function') showToast(t('sheet.randomStyleResetDone'))
    }
    var orderedStyles = selected.map(function (id) { return byId[id] }).filter(Boolean)
    var restStyles = catalog.filter(function (style) { return selectedSet[style.id] !== true })
    return mpCard('look-random', t('sheet.randomStyleRange'), 'shuffle',
      h('div', { className: 'mp-random-style-pool' },
        h('p', { className: 'mp-random-style-hint' }, t('sheet.randomStyleHint')),
        h('p', { className: 'mp-random-style-total' },
          durationSec > 0 ? t('sheet.randomStyleEvery', { time: fmtClock(slice) }) : t('sheet.randomStyleNoDuration'),
        ),
        h('div', { className: 'mp-random-style-grid' }, orderedStyles.concat(restStyles).map(function (style) {
          var on = selectedSet[style.id] === true
          var thumb = typeof mpLyricStyleThumb === 'function' ? mpLyricStyleThumb(style.id) : ''
          return h('div', {
            key: style.id,
            className: 'mp-random-style-card' + (on ? ' is-on' : ''),
          },
            h('span', { className: 'mp-random-style-thumb' },
              thumb !== '' ? h('img', { src: thumb, alt: '', loading: 'lazy', decoding: 'async' }) : icon(style.glyph || 'note', 16),
            ),
            h('span', { className: 'mp-random-style-meta' },
              h(KitCheckbox, {
                checked: on,
                disabled: on && selected.length <= 1,
                label: t(style.labelKey),
                title: on && selected.length <= 1 ? t('sheet.randomStyleLast') : undefined,
                onChange: function (next) { toggle(style.id, next) },
              }),
              h('span', { className: 'mp-random-style-time' },
                on ? (durationSec > 0 ? fmtClock(slice) : t('sheet.randomStyleFallback')) : t('sheet.randomStyleOff'),
              ),
            ),
            on ? h('span', { className: 'mp-random-style-actions' },
              h(IconButton, {
                icon: 'up',
                size: 12,
                className: 'mp-random-style-move',
                title: t('sheet.randomStyleMoveUp'),
                disabled: selected.indexOf(style.id) <= 0,
                onClick: function () { move(style.id, -1) },
              }),
              h(IconButton, {
                icon: 'down',
                size: 12,
                className: 'mp-random-style-move',
                title: t('sheet.randomStyleMoveDown'),
                disabled: selected.indexOf(style.id) >= selected.length - 1,
                onClick: function () { move(style.id, 1) },
              }),
            ) : null,
          )
        })),
      ),
      { action: h(Button, { variant: 'ghost', size: 'sm', onClick: reset }, t('sheet.randomStyleReset')) },
    )
  }

  // 外观 tab — the stage's look: background and theme. Sound (including volume) lives on the
  // audio page, so this page only paints.
  function cardLookPane() {
    var tuningBlocks = lyricTuningBlocks()
    var renderBlock = styleRenderQualityBlock()
    return h(
      'div',
      { key: 'look-pane', className: 'mp-sheet-cards' },
      mpCard('look-background', t('sheet.backgroundSection'), 'disc',
        h(
          'div',
          null,
          // Folia's rows: a glyph, the name, the current value and a chevron that opens
          // the same place the old 「打开」 button did.
          mpNavRow(
            t('sheet.background'),
            mpLookLabel(MP_BG_MODES, prefs.bgMode),
            'disc',
            function () {
              setLookPicker(lookPicker === 'bgMode' ? '' : 'bgMode')
            },
          ),
          lookPicker === 'bgMode'
            ? h(
                'div',
                { style: { padding: '2px 4px 10px 44px' } },
                h(LookChoiceGrid, {
                  kind: 'bgMode',
                  value: mpLookId(MP_BG_MODES, prefs.bgMode),
                  cover: cover,
                  onPick: function (next) {
                    setPrefs({ bgMode: next })
                  },
                }),
                mpLookId(MP_BG_MODES, prefs.bgMode) === 'url'
                  ? h(KitInput, {
                      type: 'url',
                      value: typeof prefs.bgUrl === 'string' ? prefs.bgUrl : '',
                      placeholder: 'https://…',
                      label: t('sheet.foliaBgUrl'),
                      onChange: function (value) {
                        setPrefs({ bgUrl: value })
                      },
                    })
                  : null,
              )
            : null,
          h(
            'div',
            {
              key: 'bg-quick',
              style: { display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px', padding: '2px 4px' },
            },
            segmented(
              [
                { value: 'dithering', label: t('sheet.latentDithering') },
                { value: 'mesh', label: t('sheet.latentMesh') },
                { value: 'both', label: t('sheet.latentBoth') },
              ],
              prefs.latentDisplayMode === 'dithering' || prefs.latentDisplayMode === 'mesh' ? prefs.latentDisplayMode : 'both',
              function (next) {
                setPrefs({ latentDisplayMode: next, bgMode: 'latent' })
              },
            ),
            cardButton(t('sheet.bgCoverOnly'), function () {
              setPrefs({ bgCoverOnly: prefs.bgCoverOnly !== true, latentColorSource: prefs.bgCoverOnly === true ? 'cover-theme' : 'cover-only' })
            }),
          ),
        ),
      ),
      mpCard('look-theme', t('sheet.theme'), 'disc',
        h(
          'div',
          null,
          mpPanelRow(
            t('sheet.themeSource'),
            h(
              'div',
              { style: { display: 'flex', alignItems: 'center', gap: '6px' } },
              segmented(
                [
                  { value: 'default', label: t('sheet.sourceDefault') },
                  { value: 'cover', label: t('sheet.sourceAI') },
                  { value: 'custom', label: t('sheet.sourceCustom') },
                ],
                MP_THEME_SOURCES.indexOf(prefs.themeSource) >= 0 ? prefs.themeSource : 'default',
                function (next) {
                  setPrefs({ themeSource: next })
                },
              ),
              cardButton('\u25a4', function () {
                if (typeof props.onAction === 'function') props.onAction('settings')
              }),
            ),
          ),
          mpPanelRow(
            t('sheet.themeName'),
            h(
              'span',
              { style: { fontSize: '12px', opacity: '.75' } },
              (prefs.themeSource === 'custom'
                ? t('sheet.sourceCustom')
                : prefs.themeSource === 'cover'
                  ? t('sheet.sourceAI')
                  : t('sheet.sourceDefault')) +
                ' · ' +
                (prefs.themeSource === 'cover' && localThemeState.theme
                  ? localThemeState.theme.name
                  : t('sheet.themeBuiltin')),
            ),
          ),
          // Local theme: cover palette + lyric mood, generated on this machine. No model,
          // no network; the button is a fresh variation, the page auto-fills on song change.
          mpPanelRow(
            t('sheet.genAI'),
            cardButton(t('sheet.genFromCover'), function () {
              setPrefs({ themeSource: 'cover' })
              if (typeof mpGenerateLocalThemeForSong !== 'function') return
              mpGenerateLocalThemeForSong({
                key: typeof props.lyricsPath === 'string' ? props.lyricsPath : '',
                cover: typeof props.cover === 'string' ? props.cover : '',
                lyricsText: typeof props.lyricsText === 'string' ? props.lyricsText : '',
                songTitle: typeof props.songTitle === 'string' ? props.songTitle : '',
                variation: Date.now(),
              }).then(
                function (theme) {
                  if (theme !== null && typeof showToast === 'function') showToast(t('sheet.themeGenerated'))
                },
                function () {
                  if (typeof showToast === 'function') showToast(t('sheet.themeFailed'))
                },
              )
            }),
          ),
        ),
      ),
      prefs.lyricStyle === 'random' ? randomStyleBlock() : null,
      tuningBlocks.length > 0
        ? mpCard(
            'look-tuning',
            t('sheet.lyricStyleParams'),
            'equalizer',
            h(TuningGrid, null, tuningBlocks),
            {
              collapsible: true,
              summary: mpStyleLabelOf(prefs.lyricStyle),
              action: cardButton(t('sheet.resetStyleParams'), resetStyleParams, t('sheet.resetStyleParams')),
            },
          )
        : null,
      renderBlock,
    )
  }

  /**
   * Where the lyric comes from — Folia's source row for a local file: the file's own
   * lyrics, the matched online lyric, and the instrumental mark. The choice is stored on
   * the song, so the reset control appears only when this song has an explicit one.
   */
  function lyricSourceControl() {
    var info = props.lyricSources || null
    var onlineLabel = track && track.onlineProvider ? sourceLabelOf(track.onlineProvider) : t('sheet.srcOnline')
    var hasEmbedded = info !== null && info.embedded === true
    var hasLocal = info !== null && info.local === true
    var hasOnline = info !== null && info.online === true
    var hasImported = info !== null && info.imported === true
    var options = []
    var active = ''
    var explicit = false
    var resetVisible = false

    if (isOnlineTrack) {
      // Folia's online source row offers the platform's own lyric and an imported
      // one; pure music is a result of the lyric match, never a selectable source.
      if (hasOnline) options.push({ value: 'online', label: onlineLabel })
      if (hasImported) options.push({ value: 'imported', label: t('sheet.srcImported') })
      active = hasImported && info.active === 'imported' ? 'imported' : hasOnline ? 'online' : ''
      explicit = info !== null && (
        info.markedPureMusic === true ||
        (info.source !== null && info.source !== undefined) ||
        hasImported
      )
      resetVisible = explicit
    } else if (isNavidromeTrack) {
      if (hasOnline) options.push({ value: 'online', label: onlineLabel })
      if (hasLocal) options.push({ value: 'local', label: t('sheet.srcLocal') })
      active = hasOnline ? 'online' : hasLocal ? 'local' : ''
    } else {
      // Folia's local row: local file, embedded tag, matched online lyric. A
      // matched lyric is one choice; an instrumental mark is only a label.
      if (hasLocal) options.push({ value: 'local', label: t('sheet.srcLocal') })
      if (hasEmbedded) options.push({ value: 'embedded', label: t('sheet.srcEmbedded') })
      if (hasOnline) options.push({ value: 'online', label: onlineLabel })
      active = info !== null && info.active === 'online' && hasOnline
        ? 'online'
        : info !== null && info.active === 'embedded' && hasEmbedded
          ? 'embedded'
          : hasLocal
            ? 'local'
            : hasEmbedded
              ? 'embedded'
              : hasOnline
                ? 'online'
                : ''
    }

    if (options.length === 0) {
      var label = info !== null && info.markedPureMusic === true
        ? t('sheet.srcPureMusic')
        : (props.lyricSourceLabel || t('sheet.srcNone'))
      return h(
        'span',
        { style: { fontSize: '13px', opacity: '.75', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } },
        label,
      )
    }

    var choice = options.length > 1
      ? segmented(options, active, function (next) {
          if (typeof props.onSwitchLyricSource === 'function') props.onSwitchLyricSource(next)
        })
      : h(
          'span',
          { style: { fontSize: '13px', opacity: '.75', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } },
          options[0].label,
        )

    return h(
      'div',
      { style: { display: 'flex', alignItems: 'center', gap: '6px' } },
      resetVisible
        ? cardButton('\u21ba', function () {
            if (typeof props.onResetLyricSource === 'function') props.onResetLyricSource()
          })
        : null,
      choice,
    )
  }

  /**
   * One line under 音频增益 — Folia's ReplayGainControl: nothing for 关闭, 未检测到 ReplayGain
   * for a tag mode the source gave nothing to, otherwise the mode's name and the gain the
   * engine actually applied (after the peak cap), with 估计 while the balance stands on a
   * stand-in reading.
   */
  function gainHint() {
    var mode = typeof props.gainMode === 'string' ? props.gainMode : 'auto'
    if (mode === 'off') return ''
    if (mode !== 'auto' && props.gainAvailable === false) return t('sheet.gainUnavailable')
    var db = props.gainAppliedDb
    if (typeof db !== 'number' || !isFinite(db)) {
      // 智能平衡 always has a decision, even 0 dB; a missing figure means the engine is older
      // than this panel, and "no tags" would be a false statement about the song.
      return mode === 'auto' ? t('sheet.gainAutoHint') : t('sheet.gainUnavailable')
    }
    var label = mode === 'album' ? t('sheet.gainAlbum') : mode === 'track' ? t('sheet.gainTrack') : t('sheet.gainAuto')
    return (
      label + ' ' + (db > 0 ? '+' : '') + db.toFixed(1) + ' dB' +
      (mode === 'auto' && props.gainAutoEstimated === true ? ' · ' + t('sheet.gainEstimated') : '')
    )
  }

  // 本地 tab — Folia's SourceTab: lyric source, timeline offset, match + lyric file,
  // audio gain, then what is known about the file.
  // 歌词 tab — where the lyric comes from, its timeline, the match and the file, then the
  // word split and the style that paints it.
  function cardLyricsPane() {
    var offset = Number(props.offsetMs) || 0
    // A Navidrome song used to name its server in the tab label; the label is 歌词 now, so
    // the server rides along as the source row's hint instead.
    var navidromeServer =
      isNavidromeTrack && online.providers && online.providers.navidrome
        ? String(online.providers.navidrome.server || '')
        : ''

    function step(delta) {
      if (typeof props.onOffsetChange === 'function') props.onOffsetChange(offset + delta)
    }
    function reset() {
      if (typeof props.onOffsetChange === 'function') props.onOffsetChange(0)
    }

    var offsetStepper = h(
      'div',
      {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          padding: '4px',
          borderRadius: 'var(--dsw-radius-md,12px)',
          background: 'var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.06))',
        },
      },
      h(Button, { variant: 'ghost', size: 'sm', title: '-', onClick: function () { step(-250) } }, '-'),
      h('input', {
        type: 'text',
        inputMode: 'numeric',
        'aria-label': t('sheet.lyricOffset'),
        value: (offset > 0 ? '+' : '') + String(offset),
        onChange: function (event) {
          var next = Number(String(event.target.value || '').replace(/[^0-9+-]/g, ''))
          if (typeof props.onOffsetChange === 'function') props.onOffsetChange(Number.isFinite(next) ? next : 0)
        },
        style: { width: '54px', minWidth: '0', border: '0', outline: '0', background: 'transparent', color: 'inherit', textAlign: 'center', font: 'inherit', fontSize: '12px', fontVariantNumeric: 'tabular-nums' },
      }),
      h('span', { className: 'mp-set-desc', style: { marginTop: 0 } }, 'ms'),
      h(Button, { variant: 'ghost', size: 'sm', title: '+', onClick: function () { step(250) } }, '+'),
    )

    return h(
      'div',
      { key: 'lyrics-pane', className: 'mp-sheet-cards' },
      mpCard('lyrics-source', t('sheet.lyricSourceSection'), 'note',
        mpPanelRow(t('sheet.lyrics'), lyricSourceControl(), navidromeServer !== '' ? navidromeServer : undefined),
      ),
      mpCard('lyrics-sync', t('sheet.lyricSyncSection'), 'clock',
        h('div', null,
          mpPanelRow(t('sheet.lyricOffset'),
            h('div', { style: { display: 'flex', alignItems: 'center', gap: '6px' } },
              offset !== 0 ? h(IconButton, { icon: 'refresh', size: 16, title: t('sheet.offsetReset'), onClick: reset }) : null,
              offsetStepper,
            ),
          ),
          h('div', { style: { display: 'flex', gap: '8px', padding: '8px 0 4px' } },
            h(Button, { variant: 'ghost', size: 'md', icon: 'search', onClick: function () {
              if (typeof props.onAction === 'function') props.onAction('matchOnline')
            } }, t('sheet.matchOnline')),
            h(Button, { variant: 'ghost', size: 'md', icon: 'note', onClick: function () {
              if (typeof props.onOpenLyricFile === 'function') props.onOpenLyricFile()
            } }, t('sheet.lyricFile')),
          ),
          lyricSegRow(),
        ),
      ),
      mpCard('lyrics-style', t('sheet.lyricStyle'), 'note', lyricStyleBlock()),
      mpCard('lyrics-display', t('sheet.lyricDisplay'), 'note', lyricDisplayBlock()),
    )
  }
  /** Which preference object a style's tuning rows write (`lyricTuningBlocks` above). */

  /** 样式参数的重置：当前歌词样式的调参对象回到出厂默认（Folia 的 tuning defaults）。 */

  /** Cappella's Folia tuning plus the listener's own avatar/emoji images. */
  function cappellaTuningBlock() {
    var tuning = Object.assign({ showEmoMessages: true, emojiPackSource: 'builtin', avatarSource: 'cover' }, prefs.cappellaTuning || {})
    var avatars = Array.isArray(prefs.cappellaCustomAvatarImages) ? prefs.cappellaCustomAvatarImages : []
    var emoji = Array.isArray(prefs.cappellaCustomEmojiImages) ? prefs.cappellaCustomEmojiImages : []
    function setTuning(patch) {
      setPrefs({ cappellaTuning: Object.assign({}, tuning, patch) })
    }
    function readImages(files, key, limit) {
      var list = Array.prototype.slice.call(files || []).slice(0, limit)
      if (list.length === 0) return
      Promise.all(list.map(function (file) {
        return new Promise(function (resolve) {
          var reader = new FileReader()
          reader.onload = function () {
            resolve({
              id: key + '-' + String(Date.now()) + '-' + String(Math.random()).slice(2),
              name: String(file.name || 'image').replace(/\.[^.]+$/, ''),
              url: String(reader.result || ''),
            })
          }
          reader.onerror = function () { resolve(null) }
          reader.readAsDataURL(file)
        })
      })).then(function (images) {
        var clean = images.filter(function (image) { return image !== null && image.url !== '' })
        if (clean.length === 0) return
        var patch = {}
        patch[key] = clean
        if (key === 'cappellaCustomAvatarImages') setTuning({ avatarSource: 'custom' })
        if (key === 'cappellaCustomEmojiImages') setTuning({ emojiPackSource: 'custom' })
        setPrefs(patch)
      }).catch(function () {})
    }
    function pickFiles(key, limit) {
      var input = document.createElement('input')
      input.type = 'file'
      input.accept = 'image/*'
      input.multiple = true
      input.style.display = 'none'
      input.onchange = function () {
        readImages(input.files, key, limit)
        input.remove()
      }
      document.body.appendChild(input)
      input.click()
    }
    function assetCount(count) {
      return t('settings.cappellaAssetCount', { count: String(count) })
    }
    return mpSection(
      t('settings.cappellaTuning'),
      h('div', null,
        mpPanelRow(
          t('settings.cappellaAvatarSource'),
          segmented(
            [
              { value: 'cover', label: t('settings.cappellaAvatarCover') },
              { value: 'builtin', label: t('settings.cappellaAvatarBuiltin') },
              { value: 'color', label: t('settings.cappellaAvatarColor') },
              { value: 'custom', label: t('settings.cappellaAvatarCustom') },
            ],
            tuning.avatarSource,
            function (next) { setTuning({ avatarSource: next }) },
          ),
        ),
        mpPanelRow(
          t('settings.cappellaShowEmo'),
          h(Switch, {
            value: tuning.showEmoMessages !== false,
            label: t('settings.cappellaShowEmo'),
            onChange: function (next) { setTuning({ showEmoMessages: next }) },
          }),
        ),
        mpPanelRow(
          t('settings.cappellaEmojiPack'),
          segmented(
            [
              { value: 'builtin', label: t('settings.cappellaEmojiBuiltin') },
              { value: 'custom', label: t('settings.cappellaEmojiCustom') },
            ],
            tuning.emojiPackSource,
            function (next) { setTuning({ emojiPackSource: next }) },
          ),
        ),
        mpPanelRow(
          t('settings.cappellaAvatarImages'),
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '6px' } },
            h('span', { style: { fontSize: '12px', opacity: '.65' } }, assetCount(avatars.length)),
            cardButton(t('settings.cappellaUpload'), function () { pickFiles('cappellaCustomAvatarImages', 8) }),
            avatars.length > 0 ? cardButton(t('settings.cappellaClear'), function () {
              setPrefs({ cappellaCustomAvatarImages: [] })
              setTuning({ avatarSource: 'cover' })
            }) : null,
          ),
        ),
        mpPanelRow(
          t('settings.cappellaEmojiImages'),
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '6px' } },
            h('span', { style: { fontSize: '12px', opacity: '.65' } }, assetCount(emoji.length)),
            cardButton(t('settings.cappellaUpload'), function () { pickFiles('cappellaCustomEmojiImages', 24) }),
            emoji.length > 0 ? cardButton(t('settings.cappellaClear'), function () {
              setPrefs({ cappellaCustomEmojiImages: [] })
              setTuning({ emojiPackSource: 'builtin' })
            }) : null,
          ),
        ),
      ),
    )
  }

  /** The selected style's Folia tuning, rendered in the 外观 tab. */
  function lyricTuningBlocks() {
    var style = mpStyleIdOf(prefs.lyricStyle)
    var blocks = []
    if (style === 'classic') blocks.push(classicTuningBlock())
    if (style === 'tilt') blocks.push(tiltTuningBlock())
    if (style === 'partita') blocks.push(partitaTuningBlock())
    if (style === 'fume') blocks.push(fumeTuningBlock())
    if (style === 'claddagh') blocks.push(claddaghTuningBlock())
    if (style === 'hanabi') blocks.push(hanabiTuningBlock())
    if (style === 'sonnet') blocks.push(sonnetTuningBlock())
    if (style === 'monet') blocks.push(monetTuningBlock())
    if (style === 'machi') blocks.push(machiTuningBlock())
    if (style === 'lumiere') blocks.push(lumiereTuningBlock())
    if (style === 'pendolo') blocks.push(pendoloTuningBlock())
    if (style === 'diorama') blocks.push(dioramaTuningBlock())
    if (style === 'tempera') blocks.push(temperaTuningBlock())
    if (style === 'nebbia') blocks.push(nebbiaTuningBlock())
    if (style === 'metaphor') blocks.push(metaphorTuningBlock())
    if (style === 'cadenza') blocks.push(cadenzaTuningBlock())
    if (style === 'cappella') blocks.push(cappellaTuningBlock())
    return blocks
  }

  /**
   * 音频增益 — Folia's ReplayGainControl: the four modes, then the gain the engine applied
   * (after the peak cap); 智能平衡 keeps its reading even at 0 dB.
   */
  function gainBlock() {
    return h(
      'div',
      { key: 'gain-block' },
      mpPanelRow(
        t('sheet.audioGain'),
        segmented(
          [
            { value: 'off', label: t('sheet.gainOff') },
            { value: 'auto', label: t('sheet.gainAuto') },
            { value: 'track', label: t('sheet.gainTrack') },
            { value: 'album', label: t('sheet.gainAlbum') },
          ],
          typeof props.gainMode === 'string' ? props.gainMode : 'auto',
          function (next) {
            if (typeof props.onGainModeChange === 'function') props.onGainModeChange(next)
          },
        ),
      ),
      h('div', { style: { padding: '0 4px 6px', fontSize: '11px', opacity: '.45' } }, gainHint()),
    )
  }

  /**
   * 歌词分词 — the saved word split, for every song: it is stored per song, so a local file
   * keeps its own split too (the old quality pane only offered it to online tracks).
   */
  function lyricSegRow() {
    return mpPanelRow(
      t('sheet.lyricSegmentation'),
      h(
        'div',
        { style: { display: 'flex', alignItems: 'center', gap: '6px' } },
        h(
          'span',
          { style: { fontSize: '12px', opacity: '.65' } },
          Number(props.lyricSegCount) > 0
            ? t('sheet.lyricSegCount', { count: String(props.lyricSegCount) })
            : t('sheet.lyricSegDefault'),
        ),
        cardButton(t('sheet.lyricSegOpen'), function () {
          if (typeof props.onOpenLyricSegmentation === 'function') props.onOpenLyricSegmentation()
        }),
      ),
    )
  }

  /** A labelled ±% stepper for the lyric display rows (no glyph-only buttons). */

  /** 歌词样式 — the current style row and its picker. */
  function lyricStyleBlock() {
    return h(
      'div',
      { key: 'lyric-style' },
      mpNavRow(
        t('sheet.currentStyle'),
        mpStyleLabelOf(prefs.lyricStyle),
        'note',
        function () {
          setLookPicker(lookPicker === 'lyricStyle' ? '' : 'lyricStyle')
        },
      ),
      lookPicker === 'lyricStyle'
        ? h(
            'div',
            { style: { padding: '2px 4px 10px 44px' } },
            h(LookChoiceGrid, {
              kind: 'lyricStyle',
              value: mpStyleIdOf(prefs.lyricStyle),
              onPick: function (next) {
                setPrefs({ lyricStyle: next, lyricStyleChosen: true })
              },
            }),
          )
        : null,
    )
  }

  /** 歌词显示 — motion, translation and its size; its own card, not a subsection. */
  function lyricDisplayBlock() {
    var intensity = ['calm', 'normal', 'chaotic'].indexOf(prefs.lyricIntensity) >= 0 ? prefs.lyricIntensity : 'normal'
    // 译文字号（Folia 的 subtitleFontScale）：歌词字号归外观页的样式参数管，这里只管译文。
    var subtitleScale = Math.min(140, Math.max(85, Math.round((Number(prefs.subtitleFontScale) || 1) * 100)))
    return h(
      'div',
      { key: 'lyric-display' },
      mpPanelRow(
        t('settings.lyricIntensity'),
        segmented(
          [
            { value: 'calm', label: t('settings.lyricIntensityCalm') },
            { value: 'normal', label: t('settings.lyricIntensityNormal') },
            { value: 'chaotic', label: t('settings.lyricIntensityChaotic') },
          ],
          intensity,
          function (value) {
            setPrefs({ lyricIntensity: value })
          },
        ),
      ),
      mpPanelRow(
        t('sheet.showTranslation'),
        h(Switch, {
          value: prefs.showTranslation === true,
          label: t('sheet.showTranslation'),
          onChange: function (value) {
            setPrefs({ showTranslation: value })
          },
        }),
      ),
      mpPanelRow(
        t('sheet.subtitleFontScale'),
        mpScaleStepper(subtitleScale, 5, function (next) {
          setPrefs({ subtitleFontScale: Math.min(140, Math.max(85, next)) / 100 })
        }),
      ),
    )
  }
  /**
   * 播放列表 — Folia's QueueTab, with the plugin's player actions and DSH rows.
   * The list owns its scrollbar so a long queue can be dragged; a floating hint points
   * at the playing row and scrolls back to it.
   */
  function cardQueuePane() {
    var queue = Array.isArray(snap.queue) ? snap.queue : []
    var current = Number(snap.index)
    // The queue page fills the card's flexible body; only the list scrolls.
    // The queue's own order is the play order (a shuffle rewrites the queue itself).
    var order = queue.map(function (_, index) { return index })
    function move(index, target) {
      if (!Number.isInteger(index) || index < 0 || index >= queue.length) return
      var indices = queue.map(function (_, at) { return at })
      var from = indices.indexOf(index)
      if (from < 0) return
      var to = Math.max(0, Math.min(indices.length - 1, target))
      if (to === from) return
      var moved = indices.splice(from, 1)[0]
      indices.splice(to, 0, moved)
      player.reorderQueue(indices)
    }
    return h(
      'div',
      { key: 'queue-pane', className: 'mp-queue-pane' },
      h(
        'div',
        { className: 'mpv3-queue-head' },
        h('strong', null, t('page.queue')),
        h('span', null, String(queue.length) + ' ' + t('p3.unitSong') + ' · ' + playModeLabel(playModeOf(snap))),
        h('span', { className: 'mpv3-grow' }),
        queue.length > 0
          ? h(P3QueueScrollHint, {
              listRef: queueListRef,
              currentPath: queue[current] && queue[current].path ? String(queue[current].path) : '',
              currentIndex: current,
              queueLength: queue.length,
              rowHeight: P3_QUEUE_ROW_H,
            })
          : null,
        queue.length > 0
          ? h(IconButton, {
              icon: 'trash',
              size: 15,
              title: t('p3.clearQueue'),
              onClick: function () {
                pushLayer('confirm', {
                  title: t('p3.clearQueue'),
                  text: t('p3.clearQueueConfirm'),
                  onConfirm: function () { player.clearQueue(); onClose() },
                })
              },
            })
          : null,
        h(IconButton, {
          icon: playModeIcon(playModeOf(snap)),
          size: 15,
          active: playModeOf(snap) !== 'sequence',
          title: t('p3.playMode') + ': ' + playModeLabel(playModeOf(snap)),
          onClick: function () { cyclePlayMode(snap) },
        }),
        h(IconButton, {
          icon: 'target',
          size: 15,
          title: t('page.locateCurrent'),
          onClick: function () {
            // Route through the player page so it closes and the panel row is revealed.
            if (typeof props.onAction === 'function') props.onAction('locate')
          },
        }),
      ),
      queue.length === 0
        ? h('div', { className: 'mpv3-queue-empty' }, icon('playlist', 24), h('span', null, t('p3.queueEmpty')))
        : h('div', { className: 'mp-queue-viewport' },
            h(P3QueueVirtualList, {
              listRef: queueListRef,
              count: order.length,
              rowHeight: P3_QUEUE_ROW_H,
              renderRow: function (at, position) {
                var track = queue[at]
                if (track === null || typeof track !== 'object') return null
                var active = at === current
                return h(
                  'div',
                  {
                    key: String(track.path || at) + ':' + String(position),
                    className: 'mpv3-queue-row' + (active ? ' is-cur' : ''),
                    'data-current': active ? 'true' : undefined,
                    'data-path': track.path,
                    role: 'button',
                    tabIndex: 0,
                    onClick: function () { player.select(queue, at) },
                    onKeyDown: function (event) {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        player.select(queue, at)
                      }
                    },
                  },
                  h('span', { className: 'mpv3-queue-idx' }, active ? h(P3QueueWave, { playing: snap.playing }) : String(position + 1)),
                  h('span', { className: 'mpv3-queue-cover' }, h(Cover, { src: trackCoverSrc(track), iconSize: 12 })),
                  h('span', { className: 'mpv3-queue-main' },
                    h('span', { className: 'mpv3-queue-name' }, trackTitleOf(track)),
                    h('span', { className: 'mpv3-queue-artist' }, trackArtistOf(track)),
                  ),
                  h('span', { className: 'mpv3-queue-time' }, fmtClock(track.durationSec || 0)),
                  h(IconButton, { icon: 'playlist', size: 13, title: t('p3.playNext'), className: 'mpv3-queue-remove', onClick: function (event) { event.stopPropagation(); move(at, current + 1) } }),
                  h(IconButton, { icon: 'down', size: 13, title: t('p3.moveToEnd'), className: 'mpv3-queue-remove', onClick: function (event) { event.stopPropagation(); move(at, queue.length - 1) } }),
                  h(IconButton, { icon: 'x', size: 13, title: t('p3.removeFromQueue'), className: 'mpv3-queue-remove', onClick: function (event) { event.stopPropagation(); player.removeQueueAt(at) } }),
                )
              },
            }),
          ),

    )
  }
  /** Folia classic's own tuning controls (settings are DSH rows; values are Folia's). */
  /**
   * 音量 — the card's volume row, now on the audio page. It is the keyboard path; the player
   * page's edge rail is the fast one.
   */
  function volumeBlock() {
    var volume = Number(snap.volume)
    if (!isFinite(volume)) volume = 1
    var muted = snap.muted === true
    var heard = muted ? 0 : volume
    return h(
      'div',
      { style: { display: 'flex', alignItems: 'center', gap: '8px' } },
      h(IconButton, {
        icon: muted || heard === 0 ? 'mute' : heard < 0.5 ? 'volumeLow' : 'volume',
        size: 16,
        title: muted ? t('sheet.unmute') : t('sheet.mute'),
        onClick: function () {
          player.setMuted(!muted)
        },
      }),
      h('input', {
        type: 'range',
        className: 'mp-range',
        min: '0',
        max: '1',
        step: '0.01',
        value: String(heard),
        'aria-label': t('sheet.volume'),
        onChange: function (event) {
          player.setVolume(Number(event.target.value))
        },
        style: { width: '96px', minWidth: '0' },
      }),
      h('span', { className: 'mp-set-val', style: { width: '36px' } }, String(Math.round(heard * 100)) + '%'),
    )
  }

  // 音频 tab — quality, volume, how playback flows, the loudness fix and the effects window.
  function cardAudioPane() {
    var providerId = track && track.onlineProvider
      ? String(track.onlineProvider)
      : online && online.provider
        ? String(online.provider)
        : ''
    var providers = online && online.providers ? online.providers : {}
    var qualityLevels = audioQualityLevelsOf(providers, providerId)
    var preference = normalizeAudioQuality(prefs.onlineQuality)
    var litQuality = resolveAudioQuality(providers, providerId, preference)
    var currentQuality = snap && typeof snap.quality === 'string' ? snap.quality : ''
    var currentLabel = currentQuality === 'local'
      ? t('settings.audioQualityLocal')
      : currentQuality
        ? t(audioQualityLabelKey(currentQuality) || 'settings.audioQualityUnknown')
        : t('settings.audioQualityUnknown')
    var nextLabel = t(audioQualityLabelKey(litQuality) || 'settings.audioQualityUnknown')
    var qualityHint = t('settings.audioQualityNextHint')
    if (preference !== litQuality) qualityHint += ' ' + t('settings.audioQualityFallback', { value: nextLabel })
    return h(
      'div',
      { key: 'audio-pane', className: 'mp-sheet-cards' },
      mpCard('audio-quality', t('sheet.audioQualitySection'), 'equalizer',
        h('div', null,
          mpPanelRow(t('settings.onlineQuality'),
            h(KitSelect, {
              value: litQuality,
              label: t('settings.onlineQuality'),
              preferAbove: true,
              options: qualityLevels.map(function (level) {
                return { value: level, label: t(audioQualityLabelKey(level) || 'settings.audioQualityUnknown') }
              }),
              onChange: function (value) {
                if (value !== litQuality) setPrefs({ onlineQuality: normalizeAudioQuality(value) })
              },
            }),
            qualityHint,
          ),
          mpPanelRow(t('settings.audioQualityCurrent'),
            h('span', { className: 'mp-set-val' }, currentLabel),
            currentQuality !== '' && currentQuality !== 'local' && currentQuality !== litQuality
              ? t('settings.onlineQuality') + '：' + nextLabel
              : null,
          ),
        ),
      ),
      mpCard('audio-playback', t('sheet.audioPlaybackSection'), 'volume',
        h('div', null,
          mpPanelRow(t('sheet.volume'), volumeBlock()),
          mpPanelRow(t('sheet.smartFade'), h(Switch, {
            value: crossfadeFadeSeconds(prefs) > 0,
            label: t('sheet.smartFade'),
            onChange: function (value) { setPrefs({ crossfadeEnabled: value }) },
          })),
          gainBlock(),
        ),
      ),
      mpCard('audio-ui', t('sheet.audioUiSection'), 'eye',
        h('div', null,
          mpPanelRow(t('settings.playerChromeMode'),
            segmented(
              [
                { value: 'always-visible', label: t('settings.playerChromeAlwaysVisible') },
                { value: 'auto-hide', label: t('settings.playerChromeAutoHide') },
              ],
              ['always-visible', 'auto-hide'].indexOf(prefs.playerChromeVisibilityMode) >= 0
                ? prefs.playerChromeVisibilityMode
                : (prefs.autoHidePlayerChrome === true ? 'auto-hide' : 'always-visible'),
              function (value) {
                setPrefs({ playerChromeVisibilityMode: value, autoHidePlayerChrome: value === 'auto-hide', playerChromeModeChosen: true })
              },
            ),
            t('settings.autoHidePlayerChromeDesc'),
          ),
          prefs.playerChromeVisibilityMode === 'auto-hide'
            ? mpPanelRow(t('settings.playerChromeAutoHideSeconds'),
                h(KitSelect, {
                  value: String(prefs.playerChromeAutoHideSeconds || 3),
                  label: t('settings.playerChromeAutoHideSeconds'),
                  options: [1, 2, 3, 4, 5].map(function (seconds) {
                    return { value: String(seconds), label: t('settings.playerChromeAutoHideSecondsValue', { n: String(seconds) }) }
                  }),
                  onChange: function (value) { setPrefs({ playerChromeAutoHideSeconds: Number(value) || 3 }) },
                }),
                t('settings.playerChromeAutoHideSecondsDesc'),
              )
            : null,
        ),
      ),
      mpCard('audio-effects', t('sheet.effects'), 'equalizer',
        mpPanelRow(t('sheet.effects'), cardButton(t('sheet.open'), function () { pushLayer('equalizer', {}) }),
          t(normalizeEqPrefs(prefs).enabled ? 'eq.procOn' : 'eq.procOff')),
      ),
    )
  }

  return {
    styleRenderQualityBlock: styleRenderQualityBlock,
    randomStyleBlock: randomStyleBlock,
    cardLookPane: cardLookPane,
    lyricSourceControl: lyricSourceControl,
    gainHint: gainHint,
    cardLyricsPane: cardLyricsPane,
    cappellaTuningBlock: cappellaTuningBlock,
    lyricTuningBlocks: lyricTuningBlocks,
    gainBlock: gainBlock,
    lyricSegRow: lyricSegRow,
    lyricStyleBlock: lyricStyleBlock,
    lyricDisplayBlock: lyricDisplayBlock,
    cardQueuePane: cardQueuePane,
    volumeBlock: volumeBlock,
    cardAudioPane: cardAudioPane,
  }
}

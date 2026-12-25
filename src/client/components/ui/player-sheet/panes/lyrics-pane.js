/**
 * 播放卡「歌词」页签与它的调参块。
 *
 * 歌词页签要判断在线/Navidrome 曲目
 * （决定能不能换源），并把 14 个样式调参块按当前样式挑一个挂上去——那些调参块
 * 由 tuning.js 提供，这里只用不造。
 */

/** @param {object} deps 见下方解构 */
function createLyricsPane(deps) {
  var props = deps.props
  var track = deps.track
  var prefs = deps.prefs
  var online = deps.online
  var lookPicker = deps.lookPicker
  var setLookPicker = deps.setLookPicker
  var isOnlineTrack = deps.isOnlineTrack
  var isNavidromeTrack = deps.isNavidromeTrack
  var cover = deps.cover
  var title = deps.title
  var album = deps.album
  var mpNavRow = deps.mpNavRow
  var mpPanelRow = deps.mpPanelRow
  var cardButton = deps.cardButton
  var mpCard = deps.mpCard
  var mpSection = deps.mpSection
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
  var tuneTuningBlock = deps.tuneTuningBlock
  var metaphorTuningBlock = deps.metaphorTuningBlock
  var nebbiaTuningBlock = deps.nebbiaTuningBlock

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
    if (style === 'tune') blocks.push(tuneTuningBlock())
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
    var patchDisplay = deps.onDisplayChange || setPrefs
    var intensity = ['calm', 'normal', 'chaotic'].indexOf(prefs.lyricIntensity) >= 0 ? prefs.lyricIntensity : 'normal'
    function choices(label, value, ids, update) {
      var title = t('sheet.' + label)
      return mpPanelRow(title, h(KitSegmented, {
        label: title, value: value, onChange: update,
        options: ids.map(function (id) {
          var key = Array.isArray(id) ? id[0] : id
          return { value: key, label: /^\d$/.test(key) ? key : t('sheet.' + (Array.isArray(id) ? id[1] : id)) }
        }),
      }))
    }
    function toggle(label, key, defaultOn) {
      var title = t('sheet.' + label)
      return mpPanelRow(title, h(Switch, {
        label: title, value: defaultOn === false ? prefs[key] === true : prefs[key] !== false, onChange: function (value) { patchDisplay({ [key]: value }) },
      }))
    }
    // 与 Folia 共用行组合校验、去重和缺行回退。时计冷启动也能从公共舞台取得布局工具。
    var tools = typeof FOLIA_BG !== 'undefined' && FOLIA_BG && FOLIA_BG.subtitleLayout
    var saved = tools && tools.parseSubtitleOverlayLayout(prefs.subtitleOverlayLayout)
    var layout = tools && (saved || tools.subtitleOverlayLayoutFromContentMode(prefs.subtitleContentMode))
    var rows = tools ? tools.getSubtitleOverlayRows(layout) : []
    function saveLayout(value) { patchDisplay({ subtitleOverlayLayout: value }) }
    var overlay = tools && prefs.showTranslation !== false ? h(React.Fragment, null,
      choices('overlayRows', saved ? String(rows.length) : 'auto', [['auto', 'autoRows'], '1', '2', '3'], function (value) {
        saveLayout(value === 'auto' ? 'auto' : tools.withSubtitleOverlayRowCount(layout, Number(value)))
      }),
      saved && rows.map(function (row, index) {
        return h(React.Fragment, { key: index }, choices('row' + (index + 1), row,
          index === 0 ? tools.SUBTITLE_OVERLAY_SINGLE_ROWS : tools.SUBTITLE_OVERLAY_FOLLOW_ROWS,
          function (value) { saveLayout(tools.withSubtitleOverlayRow(layout, index, value)) }))
      }),
      saved && mpPanelRow(t('sheet.previewNext'), h(Switch, {
        label: t('sheet.previewNext'), value: tools.subtitleOverlayPreviewsUpcoming(layout),
        onChange: function (value) { saveLayout(tools.withSubtitleOverlayUpcomingPreview(layout, value)) },
      })),
      toggle('upcomingBlur', 'subtitleUpcomingLyricsBlur'),
      mpPanelRow(t('sheet.overlayOpacity'), mpScaleStepper(Math.round((Number(prefs.subtitleOverlayOpacity) || 0.6) * 100), 5, function (value) {
        patchDisplay({ subtitleOverlayOpacity: Math.min(100, Math.max(20, value)) / 100 })
      })),
    ) : null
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
            patchDisplay({ lyricIntensity: value })
          },
        ),
      ),
      toggle('lyricBeat', 'lyricBeatEnabled', false),
      prefs.lyricBeatEnabled && mpPanelRow(t('sheet.lyricBeatStrength'), mpScaleStepper(Math.round((Number(prefs.lyricBeatStrength) || 1) * 100), 5, function (value) {
        patchDisplay({ lyricBeatStrength: Math.min(200, Math.max(25, value)) / 100 })
      })),
      choices('lyricTheme', prefs.lyricColorMode, [['dark', 'lyricDark'], ['light', 'lyricLight']], function (value) { patchDisplay({ lyricColorMode: value }) }),
      choices('lyricTypeface', prefs.lyricFontStyle, [['sans', 'fontSans'], ['serif', 'fontSerif'], ['mono', 'fontMono']], function (value) { patchDisplay({ lyricFontStyle: value }) }),
      choices('lyricIcon', prefs.lyricThemeIcon, [['auto', 'iconAuto'], ['Music', 'iconMusic'], ['Heart', 'iconHeart'], ['Star', 'iconStar'], ['Sparkles', 'iconSparkles']], function (value) { patchDisplay({ lyricThemeIcon: value }) }),
      mpPanelRow(t('sheet.globalLyricsSize'), mpScaleStepper(Math.round((Number(prefs.lyricsFontScale) || 1) * 100), 5, function (value) {
        patchDisplay({ lyricsFontScale: Math.min(140, Math.max(85, value)) / 100 })
      })),
      mpPanelRow(
        t('sheet.showTranslation'),
        h(Switch, {
          value: prefs.showTranslation === true,
          label: t('sheet.showTranslation'),
          onChange: function (value) {
            patchDisplay({ showTranslation: value })
          },
        }),
      ),
      prefs.showTranslation !== false && choices('subtitleContent', prefs.subtitleContentMode, ['translation', 'romanization', 'both'],
        function (value) { patchDisplay({ subtitleContentMode: value }) }),
      mpPanelRow(
        t('sheet.subtitleFontScale'),
        mpScaleStepper(subtitleScale, 5, function (next) {
          patchDisplay({ subtitleFontScale: Math.min(140, Math.max(85, next)) / 100 })
        }),
      ),
      overlay,
      toggle('harmony', 'showHarmonySubtitle'),
      prefs.showHarmonySubtitle !== false && toggle('harmonyBackground', 'harmonySubtitleBackground'),
    )
  }

  return {
    cardLyricsPane: cardLyricsPane,
    lyricSourceControl: lyricSourceControl,
    gainHint: gainHint,
    cappellaTuningBlock: cappellaTuningBlock,
    lyricTuningBlocks: lyricTuningBlocks,
    gainBlock: gainBlock,
    lyricSegRow: lyricSegRow,
    lyricStyleBlock: lyricStyleBlock,
    lyricDisplayBlock: lyricDisplayBlock,
  }
}

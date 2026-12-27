// 沿用 Folia 的存储解析、参数范围与分组。设置控件使用 DSH 组件。
function StageBackgroundControls(props) {
  var prefs = props.prefs
  var patch = props.patch
  var mode = mpLookId(MP_BG_MODES, prefs.bgMode)
  var input = React.useState('')
  var note = React.useState('')
  var color = React.useState(null)
  var pending = useFoliaStylePending('backgrounds')
  if (pending || !FOLIA_BG || mode === 'none') return null
  var config = foliaBackgroundConfig(mode, prefs.bgUrl, false, prefs.latentDisplayMode, prefs.latentColorSource, prefs)
  function label(key) { return t('sheet.bg_' + key) }
  function row(key, child, hint) {
    return h(SetRow, { key: key, label: label(key), desc: hint }, child)
  }
  function button(key, click, disabled) {
    return h(Button, { variant: 'ghost', size: 'sm', onClick: click, disabled: !!disabled }, label(key))
  }
  function select(key, value, options, update) {
    return row(key, h(KitSelect, { label: label(key), value: value, options: options, onChange: update }))
  }
  if (mode === 'url') {
    var saved = config.url.items
    var current = config.url.selectedId
    function save(items, id) {
      patch({ bgUrls: items, bgUrlSelectedId: id, bgUrl: '' })
    }
    return h(React.Fragment, null,
      saved.length > 0 && select('select', current, saved.map(function (item) {
        return { value: item.id, label: item.note }
      }), function (id) { save(saved, id) }),
      saved.length > 0 && button('remove', function () {
        var left = saved.filter(function (item) { return item.id !== current })
        save(left, left.length ? left[0].id : null)
      }),
      h(KitInput, { type: 'url', value: input[0], placeholder: 'https://…', label: t('sheet.foliaBgUrl'), onChange: input[1] }),
      h(KitInput, { value: note[0], placeholder: label('note'), label: label('note'), onChange: note[1] }),
      button('add', function () {
        var item = FOLIA_BG.sanitizeUrlBackgroundItem({ id: 'web-' + Date.now(), url: input[0], note: note[0] })
        if (!item) return showToast(label('invalid'))
        var existing = saved.find(function (entry) { return entry.url === item.url })
        if (existing) item.id = existing.id
        save(saved.filter(function (entry) { return entry.id !== item.id }).concat(item), item.id)
        input[1]('')
        note[1]('')
      }, !input[0].trim()))
  }
  var key = mode + 'BackgroundTuning'
  var tuning = mode === 'common' ? config.common : config[mode].tuning
  function set(name, value) {
    patch({ [key]: Object.assign({}, prefs[key], { [name]: value }) })
  }
  function choice(name, options) {
    return select(name, tuning[name], options.map(function (value) {
      return { value: value, label: name === 'ditheringType' ? value : label(value) }
    }), function (value) { set(name, value) })
  }
  function toggle(name) {
    return row(name, h(Switch, { label: label(name), value: tuning[name], onChange: function (value) { set(name, value) } }))
  }
  function range(name, min, max, step) {
    var control = { props: {
      min: min ?? 0, max: max ?? 1, step: step || 0.01, value: tuning[name],
      onChange: function (event) { set(name, Number(event.target.value)) },
    } }
    return h(SetRow, { key: name, className: 'mp-tuning-range', label: h(TuningLabel, { text: label(name) }) },
      h(TuningRange, { control: control, value: tuning[name] }))
  }
  var parts = []
  if (mode === 'common') parts.push(toggle('useCoverColorBg'), range('opacity'), toggle('disableGeometricBackground'), toggle('disableVignette'))
  if (mode === 'sora') parts.push(toggle('blank'))
  if (mode === 'monet' || mode === 'nomand') {
    var sourceKey = mode === 'monet' ? 'backgroundSource' : 'imageSource'
    if (config.customImage) parts.push(choice(sourceKey, ['cover-derived', 'uploaded-global']))
    parts.push(row('upload', h(React.Fragment, null,
      button('upload', function () {
        mpPickImages('monetBackgroundImage', function (prev) {
          return { [key]: Object.assign({}, prev[key], { [sourceKey]: 'uploaded-global' }) }
        })
      }),
      config.customImage && button('remove', function () {
        void mpChangeImages('monetBackgroundImage', [], function (prev) {
          return {
            monetBackgroundTuning: Object.assign({}, prev.monetBackgroundTuning, { backgroundSource: 'cover-derived' }),
            nomandBackgroundTuning: Object.assign({}, prev.nomandBackgroundTuning, { imageSource: 'cover-derived' }),
          }
        })
      })), config.customImage ? config.customImage.name + ' · ' + label('shared') : label('shared')))
  }
  if (mode === 'monet') {
    parts.push(choice('backgroundLayout', ['full-overlay', 'half-pane-gradient']))
    if (tuning.backgroundLayout === 'half-pane-gradient') parts.push(range('backgroundHalfPaneOffsetX', -40, 40, 1))
    parts.push(range('backgroundBlurPx', 0, 60, 1), range('backgroundOverlayOpacity'), range('backgroundGrayscale'),
      range('backgroundSaturation', 0, 2), range('backgroundWash'), choice('backgroundWashColorMode', ['theme', 'custom']))
    if (tuning.backgroundWashColorMode === 'custom') parts.push(row('backgroundWashCustomColor', h(React.Fragment, null,
      h(KitInput, { value: color[0] ?? tuning.backgroundWashCustomColor, label: label('backgroundWashCustomColor'), onChange: color[1] }),
      button('apply', function () { set('backgroundWashCustomColor', color[0]); color[1](null) }, !/^#?[0-9a-f]{6}$/i.test(color[0] || '')))))
    parts.push(toggle('backgroundDriftEnabled'))
    if (tuning.backgroundDriftEnabled) parts.push(range('backgroundDriftStrength'))
    parts.push(toggle('backgroundStreaksEnabled'))
  }
  if (mode === 'nomand') {
    parts.push(choice('effect', ['dithering', 'fluted-glass', 'paper-texture', 'halftone-dots', 'lens-distortion']))
    if (tuning.effect === 'dithering') parts.push(choice('ditheringType', ['2x2', '4x4', '8x8']),
      range('size', 0.5, 20, 0.5), range('colorSteps', 1, 7, 1), toggle('originalColors'), toggle('inverted'))
    if (tuning.effect === 'fluted-glass') parts.push(range('flutedGlassSize', 0.1), range('flutedGlassDistortion'), range('flutedGlassBlur'))
    if (tuning.effect === 'paper-texture') parts.push(range('paperTextureContrast'), range('paperTextureRoughness'), range('paperTextureFiber'))
    if (tuning.effect === 'halftone-dots') parts.push(range('halftoneDotsSize', 0.1), range('halftoneDotsRadius', 0.1, 2),
      range('halftoneDotsContrast'), toggle('halftoneDotsOriginalColors'), toggle('halftoneDotsInverted'))
    if (tuning.effect === 'lens-distortion') parts.push(range('lensDistortionSpread'), range('lensDistortionBulge', -1), range('lensDistortionDispersion'))
  }
  if (mode === 'latent') {
    parts.push(toggle('dynamicOnlyInPlayer'), toggle('enhancedBeatResponse'))
    if (tuning.displayMode !== 'mesh') parts.push(range('ditheringSpeed', 0, 2), range('ditheringAudioSpeed', 0, 2),
      range('ditheringSize', 0.5, 8), range('ditheringOpacity'))
    if (tuning.displayMode !== 'dithering') parts.push(range('meshSpeed', 0, 2), range('meshAudioSpeed', 0, 2), range('meshDistortion', 0, 2), range('meshSwirl'))
  }
  if (mode === 'latent' || mode === 'nomand') {
    parts.push(toggle('overlayEnabled'))
    if (tuning.overlayEnabled) parts.push(range('overlayOpacity'))
  }
  return h(React.Fragment, null, parts, button('reset', function () {
    color[1](null)
    patch(mode === 'latent' ? { latentBackgroundTuning: {}, latentDisplayMode: 'both', latentColorSource: 'cover-theme', bgCoverOnly: false } : { [key]: {} })
  }))
}

/**
 * 播放卡「外观」页签：渲染质量、随机风格与样式参数。
 *
 * 它只读外观偏好与当前封面/标题，
 * 不碰播放状态；样式参数由 lookPicker 的打开状态驱动。
 */

/** @param {object} deps 见下方解构 */
function createLookPane(deps) {
  var props = deps.props
  var track = deps.track
  var prefs = deps.prefs
  var snap = deps.snap
  var localThemeState = deps.localThemeState
  var lookPicker = deps.lookPicker
  var setLookPicker = deps.setLookPicker
  var cover = deps.cover
  var title = deps.title
  var mpNavRow = deps.mpNavRow
  var mpPanelRow = deps.mpPanelRow
  var cardButton = deps.cardButton
  var mpCard = deps.mpCard
  var STYLE_TUNING_PREF = deps.STYLE_TUNING_PREF
  var resetStyleParams = deps.resetStyleParams
  var segmented = deps.segmented
  var lyricTuningBlocks = deps.lyricTuningBlocks

  function styleRenderQualityBlock() {
    var style = mpStyleIdOf(prefs.lyricStyle)
    var key = STYLE_TUNING_PREF[style]
    if (key === undefined) return null
    if (['classic', 'tilt', 'partita', 'claddagh', 'cappella'].indexOf(style) >= 0) return null
    var tuning = prefs[key] || {}
    var machi = style === 'machi'
    var current = machi ? (tuning.quality || {}) : mpStyleOverride(prefs, style)
    var rawScale = String(machi ? (current.renderScale || 'global') : (current.scale || 'global'))
    var scale = ['global', '0.5', '0.75', '1', '1.5', '2'].indexOf(rawScale) >= 0 ? rawScale : 'global'
    var rawAntialias = String(current.antialias || 'global')
    var antialias = ['global', 'on', 'off'].indexOf(rawAntialias) >= 0 ? rawAntialias : 'global'
    function set(patch) {
      if (machi) {
        setPrefs({ machiTuning: Object.assign({}, tuning, { quality: Object.assign({}, tuning.quality || {}, patch) }) })
        return
      }
      setPrefs(mpStyleQualityPatch(prefs, style, patch))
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
          mpNavRow(t('studio.open'), '', 'note', function () { pushLayer('lyricStudio', { player: true, section: 'background' }) }),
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
              )
            : null,
          mpLookId(MP_BG_MODES, prefs.bgMode) === 'latent' && h(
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
          h(StageBackgroundControls, { key: prefs.bgMode, prefs: prefs, patch: setPrefs }),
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

  return {
    cardLookPane: cardLookPane,
    styleRenderQualityBlock: styleRenderQualityBlock,
    randomStyleBlock: randomStyleBlock,
  }
}

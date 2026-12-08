/**
 * 播放卡「外观」页签：渲染质量、随机风格与样式参数。
 *
 * 从 player-sheet/panes.js 提出（批次 5）。它只读外观偏好与当前封面/标题，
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

  return {
    cardLookPane: cardLookPane,
    styleRenderQualityBlock: styleRenderQualityBlock,
    randomStyleBlock: randomStyleBlock,
  }
}

/**
 * 设置页「外观」页签：主题、背景、圆角与性能检查。
 *
 * 它只读界面偏好并触发一次性能自检，
 * 与其他页签没有共享状态；settingsDisclosure 由装配层传入（歌词页签也在用）。
 */

/**
 * @param {{prefs: object, patchPrefs: Function, perfResult: object, perfSummary: string,
 *   runPerfCheck: Function, settingsDisclosure: Function}} deps
 */
function createAppearanceTab(deps) {
  var prefs = deps.prefs
  var patchPrefs = deps.patchPrefs
  var perfResult = deps.perfResult
  var perfSummary = deps.perfSummary
  var runPerfCheck = deps.runPerfCheck
  var settingsDisclosure = deps.settingsDisclosure

  function appearanceTab() {
    var styleId = typeof mpStyleIdOf === 'function' ? mpStyleIdOf(prefs.lyricStyle) : prefs.lyricStyle
    var bgId = typeof mpLookId === 'function' ? mpLookId(MP_BG_MODES, prefs.bgMode) : prefs.bgMode
    var styleLabel = typeof mpStyleLabelOf === 'function' ? mpStyleLabelOf(prefs.lyricStyle) : ''
    var bgLabel = typeof mpLookLabel === 'function' ? mpLookLabel(MP_BG_MODES, prefs.bgMode) : ''
    var composerRows = [
      h(
        SetRow,
        {
          key: 'composer-list-button',
          label: t('settings.composerListButton'),
          desc: t('settings.composerListButtonDesc'),
        },
        h(Switch, {
          label: t('settings.composerListButton'),
          value: prefs.composerListButton !== false,
          onChange: function (value) {
            patchPrefs({ composerListButton: value })
          },
        }),
      ),
    ]
    function decorationRow(key, label) {
      return h(SetRow, { key: key, label: label }, h(Switch, {
        label: label, value: prefs[key] !== false, onChange: function (value) { patchPrefs({ [key]: value }) },
      }))
    }
    var lookRows = [
      h(SetRow, { key: 'studio', label: t('studio.title'), desc: t('studio.hint') },
        h(Button, { variant: 'ghost', onClick: function () { pushLayer('lyricStudio') } }, t('studio.open'))),
      settingsDisclosure('lyric-style', t('sheet.lyricStyle'), styleLabel,
        h(LookChoiceGrid, {
          kind: 'lyricStyle',
          value: styleId,
          onPick: function (next) { patchPrefs({ lyricStyle: next, lyricStyleChosen: true }) },
        }),
      ),
      decorationRow('lyricWordColors', t('sheet.lyricWordColors')),
      decorationRow('lyricIcons', t('sheet.lyricIcons')),
      settingsDisclosure('bg-mode', t('sheet.background'), bgLabel,
        h(LookChoiceGrid, {
          kind: 'bgMode',
          value: bgId,
          onPick: function (next) { patchPrefs({ bgMode: next }) },
        }),
      ),
      h(
        SetRow,
        { key: 'lyric-intensity', label: t('settings.lyricIntensity'), desc: t('settings.lyricIntensityDesc') },
        h(KitSelect, {
          value: ['calm', 'normal', 'chaotic'].indexOf(prefs.lyricIntensity) >= 0 ? prefs.lyricIntensity : 'normal',
          label: t('settings.lyricIntensity'),
          options: [
            { value: 'calm', label: t('settings.lyricIntensityCalm') },
            { value: 'normal', label: t('settings.lyricIntensityNormal') },
            { value: 'chaotic', label: t('settings.lyricIntensityChaotic') },
          ],
          onChange: function (value) { patchPrefs({ lyricIntensity: String(value) }) },
        }),
      ),
      h(
        SetRow,
        { key: 'theme-source', label: t('sheet.themeSource'), desc: t('settings.themeSourceDesc') },
        h(KitSelect, {
          value: MP_THEME_SOURCES.indexOf(prefs.themeSource) >= 0 ? prefs.themeSource : 'default',
          label: t('sheet.themeSource'),
          options: [
            { value: 'default', label: t('sheet.sourceDefault') },
            { value: 'cover', label: t('sheet.sourceAI') },
            { value: 'custom', label: t('sheet.sourceCustom') },
          ],
          onChange: function (value) { patchPrefs({ themeSource: String(value) }) },
        }),
      ),
      prefs.themeSource === 'custom'
        ? h(
            SetRow,
            { key: 'theme-accent', label: t('settings.themeAccent'), desc: t('settings.themeAccentDesc') },
            h(KitInput, {
              value: typeof prefs.themeAccent === 'string' ? prefs.themeAccent : '',
              placeholder: '#f2607a',
              label: t('settings.themeAccent'),
              onChange: function (value) { patchPrefs({ themeAccent: String(value).trim() }) },
            }),
          )
        : null,
    ]
    var perfRows = [
      h(
        SetRow,
        { key: 'visualizer-frame-rate', label: t('settings.visualizerFrameRate'), desc: t('settings.visualizerFrameRateDesc') },
        h(KitSelect, {
          value: String(prefs.visualizerFrameRate || 'off'),
          label: t('settings.visualizerFrameRate'),
          options: [
            { value: 'off', label: t('settings.frameRateOff') },
            { value: '60', label: '60 fps' },
            { value: '90', label: '90 fps' },
            { value: '120', label: '120 fps' },
          ],
          onChange: function (value) {
            var next = value === 'off' ? 'off' : Number(value)
            patchPrefs({ visualizerFrameRate: next })
            mpSetGlobalFrameRate(next)
          },
        }),
      ),
      h(
        SetRow,
        { key: 'lyric-render-scale', label: t('settings.lyricRenderScale'), desc: t('settings.lyricRenderScaleDesc') },
        h(KitSelect, {
          value: String(mpNormalizeLyricRenderScale(prefs.lyricRenderScale)),
          label: t('settings.lyricRenderScale'),
          options: [
            { value: '0.5', label: '0.5×' },
            { value: '0.75', label: '0.75×' },
            { value: '1', label: '1×' },
            { value: '1.5', label: '1.5×' },
            { value: '2', label: '2×' },
          ],
          onChange: function (value) { patchPrefs({ lyricRenderScale: Number(value) }) },
        }),
      ),
      h(
        SetRow,
        { key: 'lyric-antialias', label: t('settings.lyricAntialias'), desc: t('settings.lyricAntialiasDesc') },
        h(KitSelect, {
          value: mpNormalizeLyricAntialias(prefs.lyricAntialias),
          label: t('settings.lyricAntialias'),
          options: [
            { value: 'auto', label: t('settings.antialiasAuto') },
            { value: 'on', label: t('settings.antialiasOn') },
            { value: 'off', label: t('settings.antialiasOff') },
          ],
          onChange: function (value) { patchPrefs({ lyricAntialias: String(value) }) },
        }),
      ),
      h(StyleQualityRows, { key: 'style-quality', styleId: styleId, prefs: prefs, patch: patchPrefs }),
      h(
        SetRow,
        { key: 'perf-check', label: t('settings.perfCheck'), desc: t('settings.perfCheckDesc') },
        h(Button, { variant: 'outline', size: 'sm', disabled: perfResult && perfResult.running === true, onClick: runPerfCheck }, t('settings.perfCheckRun')),
      ),
      perfResult ? h('div', { key: 'perf-check-result', className: 'mp-set-hint-line' }, perfSummary(perfResult)) : null,
    ]
    return [
      settingsPageHead('settings.tabAppearance', t('settings.appearanceMeta')),
      settingsGroup('composer', 'settings.groupComposer', composerRows, t('settings.composerGroupHint')),
      settingsGroup('performance', 'settings.performance', perfRows),
      settingsGroup('look', 'settings.groupPlayerLook', lookRows, t('settings.appearancePlayerHint')),
      // 聊天背景与待机全屏：舞台本体在 now-playing/ambient-lyrics.js，这里只放开关。
      settingsGroup(
        'ambient',
        'settings.groupAmbient',
        [h(AmbientLyricsSettings, { key: 'ambient-lyrics', prefs: prefs, patchPrefs: patchPrefs })],
        t('settings.groupAmbientHint'),
      ),
    ]
  }

  return appearanceTab
}

function StyleQualityRows(props) {
  var [id, choose] = useState(MP_QUALITY_STYLES.includes(props.styleId) ? props.styleId : 'tune')
  var override = mpStyleOverride(props.prefs, id)
  var follow = { value: 'global', label: t('settings.followGlobal') }
  function edit(key, value) {
    props.patch(mpStyleQualityPatch(props.prefs, id, { [key]: value }))
  }
  function select(label, value, options, change) {
    return h(SetRow, { key: label, label: label }, h(KitSelect, { label: label, value: String(value), options: options, onChange: change }))
  }
  return h(React.Fragment, null,
    select(t('quality.style'), id, MP_QUALITY_STYLES.map(function (item) {
      return { value: item, label: mpStyleLabelOf(item) }
    }), choose),
    select(t('quality.scale'), override.scale, [follow].concat(MP_LYRIC_RENDER_SCALES.map(function (scale) {
      return { value: String(scale), label: scale + '×' }
    })), function (v) { edit('scale', v === 'global' ? v : Number(v)) }),
    select(t('quality.aa'), override.antialias, [follow, { value: 'on', label: t('settings.antialiasOn') },
      { value: 'off', label: t('settings.antialiasOff') }], function (v) { edit('antialias', v) }))
}

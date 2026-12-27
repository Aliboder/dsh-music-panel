/**
 * 歌词样式的调参控件：标签、滑杆与网格。
 */

/** Tuning labels: never truncate silently; scroll the text back and forth only when it cannot fit. */
function TuningLabel(props) {
  var ref = useRef(null)
  var overflowPair = useState(false)
  var overflow = overflowPair[0]
  var setOverflow = overflowPair[1]
  useEffect(function () {
    var el = ref.current
    if (el === null) return undefined
    function measure() {
      var inner = el.firstElementChild
      if (inner === null) return
      var shift = Math.max(0, inner.scrollWidth - el.clientWidth)
      el.style.setProperty('--mp-label-shift', String(shift + 4) + 'px')
      setOverflow(shift > 1)
    }
    measure()
    if (typeof ResizeObserver !== 'function') return undefined
    var observer = new ResizeObserver(measure)
    observer.observe(el)
    return function () { observer.disconnect() }
  }, [props.text])
  return h('span', { ref: ref, className: 'mp-tuning-label' + (overflow ? ' is-overflow' : ''), title: props.text },
    h('span', { className: 'mp-tuning-label-inner' }, props.text),
  )
}

/**
 * The appearance page's tuning slider.
 *
 * Same native range + wheel contract as the bottom bar's volume (primitives.js
 * `useWheelStep`): a notch is 5% of the range, snapped to `step`, and `preventDefault` keeps
 * the card from scrolling. Drag, keyboard and the accessibility tree stay the browser's own.
 *
 * This has to stay a module-level component: React reads the function as the element type, so
 * a component declared inside PlayerSheetInner is a NEW type on every render — React then
 * replaces the <input>, and a native range drag dies after its first step. The bottom bar's
 * VolumeControl is declared once in volume-control.js, which is exactly why its drag works.
 */
function TuningRange(props) {
  var controlProps = props.control && props.control.props ? props.control.props : {}
  var min = Number(controlProps.min)
  var max = Number(controlProps.max)
  var step = Number(controlProps.step)
  if (!isFinite(min)) min = 0
  if (!isFinite(max)) max = 1
  if (!isFinite(step) || step <= 0) step = (max - min) / 100
  var value = Number(controlProps.value)
  if (!isFinite(value)) value = min
  var disabled = controlProps.disabled === true
  var onChange = typeof controlProps.onChange === 'function' ? controlProps.onChange : null
  var rootRef = useRef(null)
  var live = useRef({ value: value, min: min, max: max, step: step, disabled: disabled, onChange: onChange })
  live.current = { value: value, min: min, max: max, step: step, disabled: disabled, onChange: onChange }
  function clean(next) {
    var config = live.current
    var steps = Math.round((next - config.min) / config.step)
    var result = config.min + steps * config.step
    result = Math.min(config.max, Math.max(config.min, result))
    var decimals = (String(config.step).split('.')[1] || '').length
    return Number(result.toFixed(Math.min(6, decimals + 2)))
  }
  function commit(next) {
    var config = live.current
    if (config.disabled || config.onChange === null) return
    var valueNow = clean(next)
    if (valueNow === config.value) return
    config.onChange({ target: { value: String(valueNow) }, currentTarget: { value: String(valueNow) } })
  }
  useWheelStep(rootRef, function (direction) {
    var config = live.current
    if (config.disabled || config.onChange === null) return false
    commit(mpSliderWheelValue(config.value, config.min, config.max, config.step, direction))
    return true
  })
  return h('span', {
    ref: rootRef,
    className: 'mp-tuning-slider' + (disabled ? ' is-disabled' : ''),
    onPointerDown: function (event) { event.stopPropagation() },
    onClick: function (event) { event.stopPropagation() },
  },
    h('input', {
      type: 'range',
      className: 'mp-range mp-tuning-range-input',
      min: String(min),
      max: String(max),
      step: String(step),
      value: String(value),
      disabled: disabled,
      'aria-label': controlProps['aria-label'] || 'slider',
      'aria-valuetext': props.format ? props.format(value) : String(value),
      onChange: onChange === null ? undefined : function (event) { commit(Number(event.target.value)) },
    }),
    h('span', { className: 'mp-tuning-range-value' }, props.format ? props.format(value) : String(value)),
  )
}

function TuningGrid(props) {
  return h('div', { className: 'mp-tuning-grid' }, props.children)
}

function TuneCharacterPicker(props) {
  var ready = useFoliaStylesReady()
  return h('div', { className: 'mp-tune-characters', role: 'group', 'aria-label': t('settings.tuneCharacter') },
    MP_TUNE_CHARACTERS.map(function (character) {
      var label = t('settings.tuneName_' + character)
      var selected = props.value === character
      return h(Button, {
        key: character, title: label, variant: selected ? 'primary' : 'outline', 'aria-pressed': selected,
        onClick: function () { props.onChange(character) },
      }, h('span', { className: 'mp-tune-character' },
        ready && FOLIA_STYLES.TunePortrait ? h(FOLIA_STYLES.TunePortrait, { character: character }) : null,
        h('span', null, label),
      ))
    }),
  )
}

/**
 * 播放器卡片的调参面板：卡片/分区/行封装与每种歌词样式的调参控件。
 *
 * 从 PlayerSheetInner 提出；prefs 与折叠状态经 deps 传入（每次渲染重建，闭包不跨渲染）。
 */
function createSheetTuning(deps) {
  function mpNavRow(label, value, glyph, onOpen) {
    return h(
      'button',
      {
        key: 'nav-' + String(label),
        type: 'button',
        className: 'mp-set-row',
        onClick: onOpen,
        style: {
          width: '100%',
          textAlign: 'left',
          background: 'transparent',
          border: 0,
          borderBottom: '.5px solid var(--dsw-alias-border-l1)',
          color: 'inherit',
          font: 'inherit',
          cursor: 'pointer',
        },
      },
      h('div', { className: 'mp-set-text' }, h('div', { className: 'mp-set-label' }, label)),
      h(
        'div',
        { className: 'mp-set-control' },
        icon(glyph, 16),
        h('span', { className: 'mp-set-val' }, value),
        h('span', { style: { display: 'flex', opacity: '.45' } }, '\u203a'),
      ),
    )
  }

  /** One DSH settings row: .mp-set-row label/desc on the left, the control on the right. */
  function mpPanelRow(label, control, hint) {
    var range = control && control.props && control.props.type === 'range'
    var toggle = control && control.type === Switch
    var segmented = control && control.type === KitSegmented
    var manySegments = segmented && control.props.options && control.props.options.length > 2
    var className = range ? 'mp-tuning-range' : toggle ? 'mp-tuning-toggle' : segmented ? 'mp-tuning-segmented' + (manySegments ? ' mp-tuning-segmented-wide' : '') : ''
    var labelNode = range || toggle ? h(TuningLabel, { text: label }) : label
    var body = range
      ? h(TuningRange, { control: control, value: control.props.value })
      : control
    return h(SetRow, { label: labelNode, desc: hint, className: className }, body)
  }

  function cardButton(label, onClick, title) {
    return h(Button, { variant: 'ghost', size: 'sm', onClick: onClick, title: title }, label)
  }

  /** One sheet card: title row, optional action, and a body of DSH rows. */
  function mpCard(key, title, glyph, children, options) {
    var opts = options || {}
    var open = opts.collapsible !== true || deps.sheetFolds[key] === true
    var action = opts.action || null
    var head = opts.collapsible === true
      ? h(
          'div',
          { className: 'mp-set-card-head mp-sheet-card-head' },
          h(
            'button',
            {
              type: 'button',
              className: 'mp-sheet-card-toggle',
              'aria-expanded': open ? 'true' : 'false',
              onClick: function () {
                var next = Object.assign({}, deps.sheetFolds)
                next[key] = !open
                deps.setSheetFolds(next)
              },
            },
            h('div', { className: 'mp-set-card-title' }, icon(glyph, 13), title),
            opts.summary ? h('span', { className: 'mp-sheet-card-summary' }, opts.summary) : null,
            h('span', { className: 'mp-sheet-card-chev', 'aria-hidden': 'true' }, icon(open ? 'chevronDown' : 'chevronRight', 14)),
          ),
          action,
        )
      : h(
          'div',
          { className: 'mp-set-card-head mp-sheet-card-head' },
          h('div', { className: 'mp-set-card-title' }, icon(glyph, 13), title),
          action,
        )
    return h(
      'section',
      { key: 'sheet-card-' + key, className: 'mp-set-card mp-sheet-card' },
      head,
      open ? h('div', { className: 'mp-set-card-body' }, children) : null,
    )
  }

  function mpSection(title, children, action) {
    return h(
      'div',
      { key: 'section-' + String(title), style: { marginBottom: '2px' } },
      h(
        'div',
        {
          className: 'mp-set-label',
          style: {
            padding: '12px 0 2px',
            opacity: '.9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          },
        },
        h('span', null, title),
        action === undefined || action === null ? null : action,
      ),
      children,
    )
  }

  var STYLE_TUNING_PREF = {
    tune: 'tuneTuning',
    miro: 'miroTuning',
    classic: 'classicTuning',
    tilt: 'tiltTuning',
    partita: 'partitaTuning',
    fume: 'fumeTuning',
    claddagh: 'claddaghTuning',
    hanabi: 'hanabiTuning',
    cadenza: 'cadenzaTuning',
    sonnet: 'sonnetTuning',
    monet: 'monetTuning',
    machi: 'machiTuning',
    lumiere: 'lumiereTuning',
    pendolo: 'pendoloTuning',
    diorama: 'dioramaTuning',
    tempera: 'temperaTuning',
    nebbia: 'nebbiaTuning',
    metaphor: 'metaphorTuning',
    cappella: 'cappellaTuning',
  }

  function resetStyleParams() {
    var style = mpStyleIdOf(deps.prefs.lyricStyle)
    var key = STYLE_TUNING_PREF[style]
    if (key === undefined || typeof prefDefaultOf !== 'function') return
    var defaults = prefDefaultOf(key)
    if (defaults === undefined) return
    setPrefs(Object.assign({ [key]: defaults }, mpStyleQualityPatch(deps.prefs, style, null)))
    if (typeof showToast === 'function') showToast(t('sheet.styleParamsReset'))
  }

  function segmented(options, value, onChange) {
    return h(KitSegmented, { options: options, value: String(value), onChange: onChange })
  }

  function mpScaleStepper(value, step, onChange) {
    return h(
      'div',
      { style: { display: 'flex', alignItems: 'center', gap: '4px' } },
      h(Button, { variant: 'ghost', size: 'sm', title: '-', onClick: function () { onChange(value - step) } }, '\u2212'),
      h('span', { className: 'mp-set-val', style: { minWidth: '42px', textAlign: 'center' } }, value + '%'),
      h(Button, { variant: 'ghost', size: 'sm', title: '+', onClick: function () { onChange(value + step) } }, '+'),
    )
  }

  function miroTuningBlock() {
    var tuning = deps.prefs.miroTuning || PREF_DEFAULTS.miroTuning
    function update(key, value) {
      var next = Object.assign({}, tuning, { [key]: value })
      if (key === 'snowNight' && value) next.transparent = false
      if (key === 'transparent' && value) next.snowNight = false
      setPrefs({ miroTuning: next })
    }
    function option(key, label, hint) {
      return mpPanelRow(label, h(Switch, {
        label: label, value: tuning[key], onChange: function (value) { update(key, value) },
      }), hint)
    }
    return mpSection(t('settings.miroTuning'), h('div', null,
      option('snowNight', t('settings.miroSnowNight')),
      option('swapTranslation', t('settings.miroSwap'), t('settings.miroSwapHint')),
      option('transparent', t('settings.miroTransparent')),
      option('keywordColors', t('sheet.lyricWordColors')),
      !tuning.snowNight && mpPanelRow(t('settings.miroThemeMix'), mpScaleStepper(Math.round(tuning.themeColorMix * 100), 5, function (percent) {
        update('themeColorMix', Math.max(0, Math.min(100, percent)) / 100)
      })),
    ))
  }

  function tuneTuningBlock() {
    var tuning = deps.prefs.tuneTuning || PREF_DEFAULTS.tuneTuning
    function update(patch) {
      setPrefs({ tuneTuning: Object.assign({}, tuning, patch) })
    }
    return mpSection(t('settings.tuneTuning'), h('div', null,
      mpPanelRow(t('settings.tuneScene'), h(KitSegmented, {
        label: t('settings.tuneScene'), value: tuning.scene,
        options: MP_TUNE_SCENES.map(function (value) { return { value: value, label: t('settings.tuneScene_' + value) } }),
        onChange: function (scene) { update({ scene: scene }) },
      }), t('settings.tuneSceneHint')),
      h(SetRow, { label: t('settings.tuneCharacter'), className: 'mp-tuning-segmented-wide' },
        h(TuneCharacterPicker, { value: tuning.character, onChange: function (character) { update({ character: character }) } }),
      ),
      h(SetRow, { label: t('settings.tuneKeywordColors'), desc: t('settings.tuneKeywordColorsHint'), className: 'mp-tune-keywords' },
        h(Switch, { value: tuning.keywordColors, label: t('settings.tuneKeywordColors'), onChange: function (keywordColors) { update({ keywordColors: keywordColors }) } }),
      ),
    ))
  }

  function handwritingRow(key) {
    var current = deps.prefs[key] || PREF_DEFAULTS[key]
    return mpPanelRow(t('settings.handwriting'), h(Switch, {
      value: current.handwriting === true, label: t('settings.handwriting'),
      onChange: function (value) { setPrefs({ [key]: Object.assign({}, current, { handwriting: value }) }) },
    }), t('settings.handwritingHint'))
  }
  function classicTuningBlock() {
    var tuning = Object.assign({ enableWordRotation: true, breathingFloatMultiplier: 1, useLegacyLayout: false, wordSpacing: 0.7, avoidOverlap: false }, deps.prefs.classicTuning || {})
    function range(key, min, max, step) {
      var value = Number(tuning[key])
      if (!isFinite(value)) value = min
      return h('input', {
        type: 'range', className: 'mp-range', min: String(min), max: String(max), step: String(step),
        value: String(value), 'aria-label': t(key === 'breathingFloatMultiplier' ? 'settings.classicBreathing' : 'settings.classicWordSpacing'),
        onChange: function (event) {
          var next = Object.assign({}, tuning)
          next[key] = Number(event.target.value)
          setPrefs({ classicTuning: next })
        },
      })
    }
    var adaptive = tuning.useLegacyLayout !== true
    return mpSection(t('settings.classicTuning'), h('div', null,
      handwritingRow('classicTuning'),
      mpPanelRow(t('settings.classicWordRotation'), h(Switch, {
        value: tuning.enableWordRotation !== false,
        label: t('settings.classicWordRotation'),
        onChange: function (value) { setPrefs({ classicTuning: Object.assign({}, tuning, { enableWordRotation: value }) }) },
      })),
      mpPanelRow(t('settings.classicLegacyLayout'), segmented([
        { value: 'adaptive', label: t('settings.classicLegacyOff') },
        { value: 'legacy', label: t('settings.classicLegacyOn') },
      ], adaptive ? 'adaptive' : 'legacy', function (value) {
        setPrefs({ classicTuning: Object.assign({}, tuning, { useLegacyLayout: value === 'legacy' }) })
      })),
      mpPanelRow(t('settings.classicBreathing'), range('breathingFloatMultiplier', 0, 2, 0.05)),
      adaptive ? mpPanelRow(t('settings.classicWordSpacing'), range('wordSpacing', 0, 2, 0.05)) : null,
      adaptive ? mpPanelRow(t('settings.partitaAvoidOverlap'), h(Switch, {
        value: tuning.avoidOverlap === true,
        label: t('settings.partitaAvoidOverlap'),
        onChange: function (value) { setPrefs({ classicTuning: Object.assign({}, tuning, { avoidOverlap: value }) }) },
      })) : null,
    ))
  }
  /** Folia tilt's tuning: two probabilities plus its colour scheme. */
  function tiltTuningBlock() {
    var tuning = deps.prefs.tiltTuning || {}
    function probability(key, label) {
      var value = Number(tuning[key])
      if (!isFinite(value)) value = 0
      return h('input', {
        type: 'range', className: 'mp-range', min: '0', max: '1', step: '0.05',
        value: String(value), 'aria-label': t(label),
        onChange: function (event) {
          setPrefs({ tiltTuning: Object.assign({}, tuning, { [key]: Number(event.target.value) }) })
        },
      })
    }
    return mpSection(
      t('settings.tiltTuning'),
      h('div', null,
        mpPanelRow(t('settings.tiltSplit'), probability('splitProbability', 'settings.tiltSplit')),
        mpPanelRow(t('settings.tiltStyle'), probability('tiltStyleProbability', 'settings.tiltStyle')),
        mpPanelRow(t('settings.tiltColorScheme'), segmented(
          [
            { value: 'default', label: t('settings.tiltColorDefault') },
            { value: 'swap', label: t('settings.tiltColorSwap') },
            { value: 'accentAll', label: t('settings.tiltColorAccent') },
            { value: 'primaryAll', label: t('settings.tiltColorPrimary') },
          ],
          ['default', 'swap', 'accentAll', 'primaryAll'].indexOf(tuning.colorScheme) >= 0 ? tuning.colorScheme : 'default',
          function (value) { setPrefs({ tiltTuning: Object.assign({}, tuning, { colorScheme: value }) }) },
        )),
      ),
    )
  }
  /** Folia partita tuning: guide lines, semantic layout, stagger range and overlap. */
  function partitaTuningBlock() {
    var tuning = deps.prefs.partitaTuning || {}
    function stagger(key, label) {
      var value = Number(tuning[key])
      if (!isFinite(value)) value = 0
      return h('input', {
        type: 'range', className: 'mp-range', min: '0', max: '180', step: '5',
        value: String(value), 'aria-label': t(label),
        onChange: function (event) {
          setPrefs({ partitaTuning: Object.assign({}, tuning, { [key]: Number(event.target.value) }) })
        },
      })
    }
    return mpSection(
      t('settings.partitaTuning'),
      h('div', null,
        handwritingRow('partitaTuning'),
        mpPanelRow(t('settings.partitaGuides'), h(Switch, { value: tuning.showGuideLines !== false, label: t('settings.partitaGuides'), onChange: function (value) { setPrefs({ partitaTuning: Object.assign({}, tuning, { showGuideLines: value }) }) } })),
        mpPanelRow(t('settings.partitaSemantic'), h(Switch, { value: tuning.useSemanticLayout !== false, label: t('settings.partitaSemantic'), onChange: function (value) { setPrefs({ partitaTuning: Object.assign({}, tuning, { useSemanticLayout: value }) }) } })),
        mpPanelRow(t('settings.partitaStaggerMin'), stagger('staggerMin', 'settings.partitaStaggerMin')),
        mpPanelRow(t('settings.partitaStaggerMax'), stagger('staggerMax', 'settings.partitaStaggerMax')),
        mpPanelRow(t('settings.partitaAvoidOverlap'), h(Switch, { value: tuning.avoidOverlap === true, label: t('settings.partitaAvoidOverlap'), onChange: function (value) { setPrefs({ partitaTuning: Object.assign({}, tuning, { avoidOverlap: value }) }) } })),
      ),
    )
  }
  /** Folia fume tuning: print, geometry, camera and glow. */
  function fumeTuningBlock() {
    var tuning = deps.prefs.fumeTuning || {}
    function numberRow(label, key, min, max, step) {
      var value = Number(tuning[key])
      if (!isFinite(value)) value = min
      return mpPanelRow(t(label), h('input', {
        type: 'range', className: 'mp-range', min: String(min), max: String(max), step: String(step),
        value: String(value), 'aria-label': t(label),
        onChange: function (event) { setPrefs({ fumeTuning: Object.assign({}, tuning, { [key]: Number(event.target.value) }) }) },
      }))
    }
    function switchRow(label, key, fallback) {
      var on = key === 'hidePrintSymbols' ? tuning[key] === true : tuning[key] !== false
      return mpPanelRow(t(label), h(Switch, { value: on, label: t(label), onChange: function (value) { setPrefs({ fumeTuning: Object.assign({}, tuning, { [key]: value }) }) } }))
    }
    return mpSection(
      t('settings.fumeTuning'),
      h('div', null,
        handwritingRow('fumeTuning'),
        switchRow('settings.fumePrint', 'hidePrintSymbols', false),
        switchRow('settings.fumeGeo', 'disableGeometricBackground', true),
        numberRow('settings.fumeBgOpacity', 'backgroundObjectOpacity', 0, 1, 0.05),
        numberRow('settings.fumeHold', 'textHoldRatio', 0, 1, 0.05),
        mpPanelRow(t('settings.fumeCameraMode'), segmented([{ value: 'stepped', label: t('settings.optStepped') }, { value: 'smooth', label: t('settings.optSmooth') }], tuning.cameraTrackingMode === 'stepped' ? 'stepped' : 'smooth', function (value) { setPrefs({ fumeTuning: Object.assign({}, tuning, { cameraTrackingMode: value }) }) })),
        numberRow('settings.fumeCameraSpeed', 'cameraSpeed', 0.55, 1.85, 0.05),
        numberRow('settings.fumeGlow', 'glowIntensity', 0, 1.8, 0.05),
        numberRow('settings.fumeHeroScale', 'heroScale', 0.82, 1.32, 0.02),
      ),
    )
  }
  /** Folia claddagh tuning: ring geometry, text spacing and the translation row. */
  function claddaghTuningBlock() {
    var tuning = deps.prefs.claddaghTuning || {}
    function num(label, key, min, max, step) {
      var value = Number(tuning[key])
      if (!isFinite(value)) value = min
      return mpPanelRow(t(label), h('input', {
        type: 'range', className: 'mp-range', min: String(min), max: String(max), step: String(step),
        value: String(value), 'aria-label': t(label),
        onChange: function (event) { setPrefs({ claddaghTuning: Object.assign({}, tuning, { [key]: Number(event.target.value) }) }) },
      }))
    }
    function sw(label, key, fallback) {
      var value = key === 'showTranslation' ? tuning[key] === true : tuning[key] !== false
      return mpPanelRow(t(label), h(Switch, { value: value, label: t(label), onChange: function (next) { setPrefs({ claddaghTuning: Object.assign({}, tuning, { [key]: next }) }) } }))
    }
    return mpSection(t('settings.claddaghTuning'), h('div', null,
      num('settings.claddaghFocus', 'focusScaleRatio', 0, 1.5, 0.05),
      num('settings.claddaghRadius', 'radiusScale', 0.5, 1.5, 0.05),
      num('settings.claddaghTilt', 'ellipseTiltDeg', 0, 60, 1),
      sw('settings.claddaghAxis', 'showAxisLine', true),
      num('settings.claddaghSpacing', 'letterSpacingOffset', -5, 20, 1),
      num('settings.claddaghPositionX', 'positionX', -40, 40, 1),
      num('settings.claddaghPositionY', 'positionY', -40, 40, 1),
      sw('settings.claddaghTranslation', 'showTranslation', false),
      num('settings.claddaghTranslationScale', 'translationFontScale', 0.5, 2, 0.05),
      num('settings.claddaghTranslationSpacing', 'translationLetterSpacingOffset', -5, 20, 1),
    ))
  }
  /** Folia hanabi tuning: amounts, switches and colour mode. */
  function hanabiTuningBlock() {
    var tuning = deps.prefs.hanabiTuning || {}
    function num(label, key, min, max, step) {
      var value = Number(tuning[key])
      if (!isFinite(value)) value = min
      return mpPanelRow(t(label), h('input', {
        type: 'range', className: 'mp-range', min: String(min), max: String(max), step: String(step),
        value: String(value), 'aria-label': t(label),
        onChange: function (event) { setPrefs({ hanabiTuning: Object.assign({}, tuning, { [key]: Number(event.target.value) }) }) },
      }))
    }
    function sw(label, key, fallback) {
      var value = fallback ? tuning[key] !== false : tuning[key] === true
      return mpPanelRow(t(label), h(Switch, { value: value, label: t(label), onChange: function (next) { setPrefs({ hanabiTuning: Object.assign({}, tuning, { [key]: next }) }) } }))
    }
    return mpSection(t('settings.hanabiTuning'), h('div', null,
      mpPanelRow(t('settings.hanabiColorMode'), segmented([{ value: 'theme', label: t('settings.optTheme') }, { value: 'vivid', label: t('settings.optVivid') }, { value: 'mixed', label: t('settings.optMixed') }], ['theme', 'vivid', 'mixed'].indexOf(tuning.hanabiColorMode) >= 0 ? tuning.hanabiColorMode : 'mixed', function (value) { setPrefs({ hanabiTuning: Object.assign({}, tuning, { hanabiColorMode: value }) }) })),
      num('settings.hanabiSpark', 'sparkAmount', 0, 2, 0.05),
      num('settings.hanabiOrnament', 'ornamentAmount', 0, 2, 0.05),
      num('settings.hanabiTextMotion', 'textMotion', 0, 2, 0.05),
      num('settings.hanabiBlockOpacity', 'blockOpacity', 0, 1, 0.05),
      num('settings.hanabiRise', 'riseSpeed', 0, 2, 0.05),
      num('settings.hanabiSpin', 'spin', 0, 2, 0.05),
      num('settings.hanabiAmbient', 'ambient', 0, 2, 0.05),
      num('settings.hanabiGlow', 'glow', 0, 2, 0.05),
      num('settings.hanabiBloom', 'bloom', 0, 2, 0.05),
      num('settings.hanabiChorusBloom', 'chorusBloom', 0, 2, 0.05),
      sw('settings.hanabiLaunches', 'launches', true),
      sw('settings.hanabiOverlay', 'overlayFrame', true),
      sw('settings.hanabiTextOnly', 'textOnly', false),
      num('settings.hanabiSky', 'sky', 0, 1, 0.05),
      num('settings.hanabiCollage', 'collage', 0, 2, 0.05),
      mpPanelRow(t('settings.hanabiRenderQuality'), segmented([
        { value: 'full', label: t('settings.hanabiFull') },
        { value: 'balanced', label: t('settings.optBalanced') },
        { value: 'low', label: t('settings.optLow') },
      ], tuning.renderQuality === 'balanced' || tuning.renderQuality === 'low' ? tuning.renderQuality : 'full', function (value) { setPrefs({ hanabiTuning: Object.assign({}, tuning, { renderQuality: value }) }) })),
    ))
  }
  /** Folia's Cadenza panel has only its render-quality group; the generic render section covers it. */
  function cadenzaTuningBlock() {
    return mpSection(t('settings.cadenzaTuning'), handwritingRow('cadenzaTuning'))
  }
  /** Folia sonnet tuning: camera, typography, scene switches and post-process. */
  function sonnetTuningBlock() {
    var tuning = deps.prefs.sonnetTuning || {}
    function num(label, key, min, max, step) {
      var value = Number(tuning[key])
      if (!isFinite(value)) value = min
      return mpPanelRow(t(label), h('input', {
        type: 'range', className: 'mp-range', min: String(min), max: String(max), step: String(step),
        value: String(value), 'aria-label': t(label),
        onChange: function (event) { setPrefs({ sonnetTuning: Object.assign({}, tuning, { [key]: Number(event.target.value) }) }) },
      }))
    }
    function sw(label, key) {
      return mpPanelRow(t(label), h(Switch, { value: tuning[key] === true, label: t(label), onChange: function (next) { setPrefs({ sonnetTuning: Object.assign({}, tuning, { [key]: next }) }) } }))
    }
    return mpSection(t('settings.sonnetTuning'), h('div', null,
      num('settings.sonnetCamera', 'cameraIntensity', 0, 2, 0.05),
      num('settings.sonnetTypography', 'typographyMotion', 0, 2, 0.05),
      num('settings.sonnetMgDensity', 'mgDensity', 0, 2, 0.05),
      sw('settings.sonnetOnlyText', 'showOnlyText'),
      sw('settings.sonnetGuide', 'showGuide'),
      sw('settings.sonnetBgMg', 'showBackgroundMg'),
      sw('settings.sonnetFixedGeo', 'showFixedGeo'),
      sw('settings.sonnetGiantText', 'showGiantDecorativeText'),
      sw('settings.sonnetDecor', 'showBackgroundDecor'),
      sw('settings.sonnetTransitions', 'enableTransitions'),
      mpPanelRow(t('settings.sonnetFrame'), segmented([{ value: 'none', label: t('settings.optNone') }, { value: 'frame', label: t('settings.optFrame') }, { value: 'full', label: t('settings.optFull') }], ['none', 'frame', 'full'].indexOf(tuning.outerFrameMode) >= 0 ? tuning.outerFrameMode : 'full', function (value) { setPrefs({ sonnetTuning: Object.assign({}, tuning, { outerFrameMode: value }) }) })),
      num('settings.sonnetTexture', 'textureResolution', 0.5, 4, 0.1),
      sw('settings.sonnetPost', 'postProcessEnabled'),
      num('settings.sonnetGrain', 'postProcessGrain', 0, 1, 0.01),
      num('settings.sonnetContrast', 'postProcessContrast', 0, 1, 0.01),
      num('settings.sonnetRgb', 'postProcessRgbShift', 0, 1, 0.01),
      num('settings.sonnetHalftone', 'postProcessHalftone', 0, 1, 0.01),
      num('settings.sonnetVignette', 'postProcessVignette', 0, 2, 0.01),
      num('settings.sonnetLens', 'postProcessLensDistortion', 0, 2, 0.01),
      num('settings.sonnetDispersion', 'postProcessLensDispersion', 0, 1, 0.01),
    ))
  }
  /** Folia monet tuning: description, audio strip, portrait and mirror. */
  function monetTuningBlock() {
    var tuning = Object.assign({ customDescription: '', descriptionVisibility: 'auto', portraitHangerVisibility: 'auto' }, deps.prefs.monetTuning || {})
    function setTuning(patch) { setPrefs({ monetTuning: Object.assign({}, tuning, patch) }) }
    function num(label, key, min, max, step) {
      var value = Number(tuning[key])
      if (!isFinite(value)) value = min
      return mpPanelRow(t(label), h('input', {
        type: 'range', className: 'mp-range', min: String(min), max: String(max), step: String(step),
        value: String(value), 'aria-label': t(label),
        onChange: function (event) { setTuning({ [key]: Number(event.target.value) }) },
      }))
    }
    function sw(label, key) {
      return mpPanelRow(t(label), h(Switch, { value: tuning[key] === true, label: t(label), onChange: function (next) { setTuning({ [key]: next }) } }))
    }
    function visibility(key, label) {
      return mpPanelRow(t(label), segmented([
        { value: 'auto', label: t('settings.monetVisibilityAuto') },
        { value: 'always', label: t('settings.monetVisibilityAlways') },
        { value: 'hidden', label: t('settings.monetVisibilityHidden') },
      ], tuning[key] === 'always' || tuning[key] === 'hidden' ? tuning[key] : 'auto', function (value) { setTuning({ [key]: value }) }))
    }
    function editPortrait(remove) {
      function patch(prefs) {
        return { monetTuning: Object.assign({}, prefs.monetTuning, { portraitSource: remove ? 'cover' : 'custom' }) }
      }
      if (remove) void mpChangeImages('monetPortraitImage', [], patch)
      else mpPickImages('monetPortraitImage', patch)
    }
    return mpSection(t('settings.monetTuning'), h('div', null,
      num('settings.monetFontScale', 'fontScale', 0.7, 1.5, 0.05),
      sw('settings.monetMirror', 'mirrorLayout'),
      sw('settings.monetKeyword', 'keywordColoringEnabled'),
      sw('settings.monetShowDescription', 'showDescription'),
      visibility('descriptionVisibility', 'settings.monetDescription'),
      mpPanelRow(t('settings.monetCustomDescription'), h(KitInput, {
        type: 'text',
        value: String(tuning.customDescription || ''),
        placeholder: t('settings.monetCustomDescriptionPlaceholder'),
        label: t('settings.monetCustomDescription'),
        onChange: function (value) { setTuning({ customDescription: String(value).slice(0, 80) }) },
      })),
      mpPanelRow(t('settings.monetAudio'), h(Switch, { value: tuning.showAudioVisualization === true, label: t('settings.monetAudio'), onChange: function (value) { setTuning({ showAudioVisualization: value }) } })),
      mpPanelRow(t('settings.monetAudioStyle'), segmented([{ value: 'bar', label: t('settings.optBar') }, { value: 'line', label: t('settings.optLine') }], tuning.audioStyle === 'line' ? 'line' : 'bar', function (value) { setTuning({ audioStyle: value }) })),
      mpPanelRow(t('settings.monetPortrait'), segmented([
        { value: 'cover', label: t('settings.optCover') },
        { value: 'custom', label: t('settings.monetPortraitCustom') },
        { value: 'none', label: t('settings.optNone') },
      ], tuning.portraitSource === 'custom' || tuning.portraitSource === 'none' ? tuning.portraitSource : 'cover', function (value) { setTuning({ portraitSource: value }) })),
      mpPanelRow(t('settings.monetUploadPortrait'), h('div', { style: { display: 'flex', gap: '6px' } },
        cardButton(t('settings.monetUploadPortrait'), function () { editPortrait(false) }),
        deps.prefs.monetPortraitImage ? cardButton(t('settings.monetClearPortrait'), function () { editPortrait(true) }) : null,
      )),
      mpPanelRow(t('settings.monetPortraitStyle'), segmented([{ value: 'square', label: t('settings.optSquare') }, { value: 'rectangular', label: t('settings.optRect') }], tuning.portraitStyle === 'rectangular' ? 'rectangular' : 'square', function (value) { setTuning({ portraitStyle: value }) })),
      num('settings.monetPortraitOffset', 'portraitOffsetX', -150, 0, 1),
      sw('settings.monetPortraitDragHanger', 'showPortraitDragHanger'),
      visibility('portraitHangerVisibility', 'settings.monetHanger'),
    ))
  }
  /** Folia machi tuning: scene, view, lens and quality. */
  function machiTuningBlock() {
    var defaults = {
      scene: 'auto', timeOfDay: 'auto', weather: 'auto', camera: 'default',
      views: { konbini: {}, station: {}, kowloon: {} },
      motion: false, motionSpeed: 1, aperture: 8, dof: 1, dofRange: 1, tiltShift: 0.3,
      focus: 'center', focusOffset: 0, simulatedBeat: true,
      quality: { renderScale: 'global', antialias: 'global', shadows: 'high', reflections: 'high', glow: true, adaptive: true },
    }
    var tuning = Object.assign({}, defaults, deps.prefs.machiTuning || {})
    var views = Object.assign({}, defaults.views, tuning.views || {})
    var quality = Object.assign({}, defaults.quality, tuning.quality || {})
    var viewScene = deps.machiViewScene === 'auto' ? (tuning.scene === 'auto' ? 'konbini' : tuning.scene) : deps.machiViewScene
    var view = Object.assign({ azimuth: 0, elevation: 0, zoom: 1, panX: 0, panZ: 0 }, views[viewScene] || {})
    function setTuning(patch) { setPrefs({ machiTuning: Object.assign({}, tuning, patch) }) }
    function setView(key, value) {
      var next = Object.assign({}, views)
      next[viewScene] = Object.assign({}, view, { [key]: value })
      setTuning({ views: next, camera: 'custom' })
    }
    function setQuality(patch) { setTuning({ quality: Object.assign({}, quality, patch) }) }
    function num(label, key, min, max, step) {
      var value = Number(tuning[key])
      if (!isFinite(value)) value = defaults[key]
      return mpPanelRow(t(label), h('input', {
        type: 'range', className: 'mp-range', min: String(min), max: String(max), step: String(step),
        value: String(value), 'aria-label': t(label),
        onChange: function (event) { setTuning({ [key]: Number(event.target.value) }) },
      }))
    }
    function viewNum(label, key, min, max, step) {
      return mpPanelRow(t(label), h('input', {
        type: 'range', className: 'mp-range', min: String(min), max: String(max), step: String(step),
        value: String(Number(view[key]) || 0), 'aria-label': t(label),
        onChange: function (event) { setView(key, Number(event.target.value)) },
      }))
    }
    function choice(label, key, options) {
      var current = options.some(function (item) { return item.value === tuning[key] }) ? tuning[key] : options[0].value
      return mpPanelRow(t(label), segmented(options, current, function (value) { setTuning({ [key]: value }) }))
    }
    function qualityChoice(label, key, options) {
      var current = options.some(function (item) { return String(item.value) === String(quality[key]) }) ? quality[key] : options[0].value
      return mpPanelRow(t(label), segmented(options, current, function (value) {
        setQuality({ [key]: key === 'renderScale' && value !== 'global' ? Number(value) : value })
      }))
    }
    return mpSection(t('settings.machiTuning'), h('div', null,
      deps.integrated && FOLIA_STYLES && FOLIA_STYLES.openMachiCameraBar
        ? mpPanelRow(t('options.machiCameraBar'), h(Button, {
            onClick: function () {
              deps.onClose()
              FOLIA_STYLES.openMachiCameraBar()
            },
          }, t('settings.machiOpenBar')))
        : null,
      choice('settings.machiScene', 'scene', [{ value: 'auto', label: t('settings.optAuto') }, { value: 'konbini', label: t('settings.machiSceneKonbini') }, { value: 'station', label: t('settings.machiSceneStation') }, { value: 'kowloon', label: t('settings.machiSceneKowloon') }]),
      choice('settings.machiTime', 'timeOfDay', [{ value: 'auto', label: t('settings.optAuto') }, { value: 'day', label: t('settings.optDay') }, { value: 'dusk', label: t('settings.optDusk') }, { value: 'night', label: t('settings.optNight') }]),
      choice('settings.machiWeather', 'weather', [{ value: 'auto', label: t('settings.optAuto') }, { value: 'clear', label: t('settings.optClear') }, { value: 'rain', label: t('settings.optRain') }, { value: 'snow', label: t('settings.optSnow') }, { value: 'fog', label: t('settings.machiWeatherFog') }]),
      choice('settings.machiCamera', 'camera', [{ value: 'default', label: t('settings.optDefault') }, { value: 'custom', label: t('settings.optCustom') }]),
      mpPanelRow(t('settings.deps.machiViewScene'), segmented([{ value: 'auto', label: t('settings.optAuto') }, { value: 'konbini', label: t('settings.machiSceneKonbini') }, { value: 'station', label: t('settings.machiSceneStation') }, { value: 'kowloon', label: t('settings.machiSceneKowloon') }], deps.machiViewScene, deps.setMachiViewScene)),
      viewNum('settings.machiViewAzimuth', 'azimuth', -75, 75, 1),
      viewNum('settings.machiViewElevation', 'elevation', -12, 40, 1),
      viewNum('settings.machiViewZoom', 'zoom', 0.5, 2.8, 0.05),
      viewNum('settings.machiViewPanX', 'panX', -5, 5, 0.1),
      viewNum('settings.machiViewPanZ', 'panZ', -5, 5, 0.1),
      mpPanelRow(t('settings.machiViewReset'), cardButton(t('settings.machiViewReset'), function () {
        var next = Object.assign({}, views)
        next[viewScene] = { azimuth: 0, elevation: 0, zoom: 1, panX: 0, panZ: 0 }
        setTuning({ views: next, camera: 'default' })
      })),
      mpPanelRow(t('settings.machiMotion'), h(Switch, { value: tuning.motion === true, label: t('settings.machiMotion'), onChange: function (value) { setTuning({ motion: value }) } })),
      num('settings.machiMotionSpeed', 'motionSpeed', 0.25, 3, 0.05),
      num('settings.machiAperture', 'aperture', 1.4, 16, 0.1),
      num('settings.machiDof', 'dof', 0, 2, 0.05),
      num('settings.machiDofRange', 'dofRange', 0.3, 3, 0.05),
      num('settings.machiTilt', 'tiltShift', 0, 1, 0.01),
      choice('settings.machiFocus', 'focus', [{ value: 'center', label: t('settings.optCenter') }, { value: 'lyrics', label: t('settings.optLyrics') }, { value: 'manual', label: t('settings.optManual') }]),
      num('settings.machiFocusOffset', 'focusOffset', -10, 10, 0.1),
      mpPanelRow(t('settings.machiBeat'), h(Switch, { value: tuning.simulatedBeat !== false, label: t('settings.machiBeat'), onChange: function (value) { setTuning({ simulatedBeat: value }) } })),
      mpPanelRow(t('settings.machiQuality'), segmented([
        { value: 'high', label: t('settings.machiQualityHigh') },
        { value: 'balanced', label: t('settings.machiQualityBalanced') },
        { value: 'low', label: t('settings.machiQualityLow') },
      ], quality.preset || 'high', function (value) {
        var presets = {
          high: { renderScale: 'global', antialias: 'global', shadows: 'high', reflections: 'high', glow: true },
          balanced: { renderScale: 'global', antialias: 'fxaa', shadows: 'low', reflections: 'low', glow: true },
          low: { renderScale: 0.75, antialias: 'off', shadows: 'off', reflections: 'off', glow: false },
        }
        setQuality(Object.assign({}, presets[value] || presets.high, { preset: value }))
      })),
      qualityChoice('settings.machiRenderScale', 'renderScale', [{ value: 'global', label: t('settings.followGlobal') }, { value: 1, label: '1×' }, { value: 0.75, label: '0.75×' }, { value: 0.5, label: '0.5×' }]),
      qualityChoice('settings.machiAntialias', 'antialias', [{ value: 'global', label: t('settings.followGlobal') }, { value: 'off', label: t('settings.optOff') }, { value: 'fxaa', label: t('settings.machiAntialiasFxaa') }, { value: 'smaa', label: t('settings.machiAntialiasSmaa') }, { value: 'ssaa', label: t('settings.machiAntialiasSsaa') }]),
      qualityChoice('settings.machiShadows', 'shadows', [{ value: 'high', label: t('settings.levelHigh') }, { value: 'low', label: t('settings.levelLow') }, { value: 'off', label: t('settings.optOff') }]),
      qualityChoice('settings.machiReflections', 'reflections', [{ value: 'high', label: t('settings.levelHigh') }, { value: 'low', label: t('settings.levelLow') }, { value: 'off', label: t('settings.optOff') }]),
      mpPanelRow(t('settings.machiGlow'), h(Switch, { value: quality.glow !== false, label: t('settings.machiGlow'), onChange: function (value) { setQuality({ glow: value }) } })),
      mpPanelRow(t('settings.machiAdaptive'), h(Switch, { value: quality.adaptive !== false, label: t('settings.machiAdaptive'), onChange: function (value) { setQuality({ adaptive: value }) } })),
    ))
  }

  /** Folia lumiere tuning: light field, effects and switches. */
  function lumiereTuningBlock() {
    var tuning = deps.prefs.lumiereTuning || {}
    function num(label, key, min, max, step) {
      var value = Number(tuning[key])
      if (!isFinite(value)) value = min
      return mpPanelRow(t(label), h('input', {
        type: 'range', className: 'mp-range', min: String(min), max: String(max), step: String(step),
        value: String(value), 'aria-label': t(label),
        onChange: function (event) { setPrefs({ lumiereTuning: Object.assign({}, tuning, { [key]: Number(event.target.value) }) }) },
      }))
    }
    function sw(label, key) {
      return mpPanelRow(t(label), h(Switch, { value: tuning[key] === true, label: t(label), onChange: function (next) { setPrefs({ lumiereTuning: Object.assign({}, tuning, { [key]: next }) }) } }))
    }
    return mpSection(t('settings.lumiereTuning'), h('div', null,
      num('settings.lumiereLight', 'lightIntensity', 0.3, 2, 0.05),
      num('settings.lumiereAudio', 'audioResponse', 0, 2, 0.05),
      num('settings.lumiereFog', 'fogDensity', 0, 2, 0.05),
      num('settings.lumiereDark', 'darkField', 0, 1, 0.01),
      num('settings.lumiereMote', 'moteAmount', 0, 2, 0.05),
      num('settings.lumiereBloom', 'bloom', 0, 2, 0.05),
      num('settings.lumiereTextBloom', 'textBloom', 0, 2, 0.05),
      num('settings.lumiereUnlit', 'unlitOpacity', 0.05, 0.6, 0.01),
      num('settings.lumiereNeighbors', 'windowNeighbors', 1, 2, 1),
      num('settings.lumiereDecay', 'decay', 0, 2, 0.05),
      num('settings.lumiereEcho', 'echo', 0, 2, 0.05),
      num('settings.lumiereFogOctaves', 'fogOctaves', 1, 8, 1),
      sw('settings.lumiereLineArt', 'lineArt'),
      sw('settings.lumiereBokeh', 'frontBokeh'),
      sw('settings.lumiereTrails', 'trails'),
      sw('settings.lumiereHideTrails', 'hideTrails'),
      sw('settings.lumiereSeamless', 'seamlessTransitions'),
      sw('settings.lumiereFrame', 'overlayFrame'),
      sw('settings.lumiereTextOnly', 'textOnly'),
      sw('settings.lumiereKeyword', 'keywordColors'),
      sw('settings.lumiereIcons', 'themeIcons'),
      num('settings.lumiereMix', 'themeColorMix', 0, 1, 0.01),
      mpPanelRow(t('settings.lumiereTuning'), segmented([{ value: 'full', label: t('settings.lumiereFull') }, { value: 'balanced', label: t('settings.optBalanced') }, { value: 'low', label: t('settings.optLow') }], ['full', 'balanced', 'low'].indexOf(tuning.renderQuality) >= 0 ? tuning.renderQuality : 'full', function (value) { setPrefs({ lumiereTuning: Object.assign({}, tuning, { renderQuality: value }) }) })),
    ))
  }
  /** Folia pendolo tuning: geometry, camera, decor and presets. */
  function pendoloTuningBlock() {
    var defaults = (typeof FOLIA_STYLES !== 'undefined' && FOLIA_STYLES && FOLIA_STYLES.DEFAULT_PENDOLO_TUNING) || {
      arcRadius: 0.42, arcAngleDeg: 100, wheelCenterX: 0, wheelCenterY: 0.5, tickSnappiness: 2,
      activeScale: 1.25, showGearDecor: 'subtle', showCenterGradient: true, showCoverOnWatchFace: false,
      enableLineGlow: false, mirrorLayout: false, tiltDeg: 0, tiltAxisDeg: 0, parallaxDepth: 1,
      hubView: false, hubViewHeight: 1.4, hubViewBack: 1.2,
    }
    var tuning = Object.assign({}, defaults, deps.prefs.pendoloTuning || {})
    function setTuning(patch) { setPrefs({ pendoloTuning: Object.assign({}, tuning, patch) }) }
    function num(label, key, min, max, step) {
      var value = Number(tuning[key])
      if (!isFinite(value)) value = defaults[key]
      return mpPanelRow(t(label), h('input', {
        type: 'range', className: 'mp-range', min: String(min), max: String(max), step: String(step),
        value: String(value), 'aria-label': t(label),
        onChange: function (event) { setTuning({ [key]: Number(event.target.value) }) },
      }))
    }
    function sw(label, key) {
      return mpPanelRow(t(label), h(Switch, {
        value: tuning[key] === true,
        label: t(label),
        onChange: function (next) { setTuning({ [key]: next }) },
      }))
    }
    var presets = {
      default: {},
      p1: { arcRadius: 0.5, wheelCenterX: 0.3, tickSnappiness: 1.8, tiltDeg: 40, tiltAxisDeg: -10, parallaxDepth: 2 },
      p2: { arcRadius: 0.5, wheelCenterX: 0.3, tiltDeg: -53, tiltAxisDeg: 66, parallaxDepth: 1.65 },
      p3: { hubView: true, hubViewHeight: 1.4, hubViewBack: 1.2, parallaxDepth: 1 },
    }
    var presetActions = h('div', { style: { display: 'flex', gap: '4px' } },
      cardButton(t('settings.pendoloPresetDefault'), function () { setTuning(Object.assign({}, defaults, { mirrorLayout: tuning.mirrorLayout })) }),
      cardButton(t('settings.pendoloPreset1'), function () { setTuning(Object.assign({}, defaults, { mirrorLayout: tuning.mirrorLayout }, presets.p1)) }),
      cardButton(t('settings.pendoloPreset2'), function () { setTuning(Object.assign({}, defaults, { mirrorLayout: tuning.mirrorLayout }, presets.p2)) }),
      cardButton(t('settings.pendoloPreset3'), function () { setTuning(Object.assign({}, defaults, { mirrorLayout: tuning.mirrorLayout }, presets.p3)) }),
    )
    return mpSection(t('settings.pendoloTuning'), h('div', null,
      mpPanelRow(t(tuning.mirrorLayout ? 'settings.pendoloMirror' : 'settings.pendoloMirror'), h(Switch, { value: tuning.mirrorLayout === true, label: t('settings.pendoloMirror'), onChange: function (value) { setTuning({ mirrorLayout: value }) } })),
      num(tuning.mirrorLayout ? 'settings.pendoloCenterXMirrored' : 'settings.pendoloCenterX', 'wheelCenterX', -0.2, 0.4, 0.01),
      num('settings.pendoloArcRadius', 'arcRadius', 0.25, 0.8, 0.01),
      num('settings.pendoloArcAngle', 'arcAngleDeg', 40, 160, 5),
      mpPanelRow(t('settings.pendoloHubView'), h(Switch, { value: tuning.hubView === true, label: t('settings.pendoloHubView'), onChange: function (value) { setTuning({ hubView: value }) } })),
      tuning.hubView === true
        ? h('div', null,
            num('settings.pendoloHubHeight', 'hubViewHeight', 0.4, 3, 0.05),
            num('settings.pendoloHubBack', 'hubViewBack', 0.2, 3, 0.05),
          )
        : h('div', null,
            num('settings.pendoloTilt', 'tiltDeg', -70, 70, 1),
            num('settings.pendoloTiltAxis', 'tiltAxisDeg', -90, 90, 1),
          ),
      num('settings.pendoloParallax', 'parallaxDepth', 0, 2, 0.05),
      num('settings.pendoloSnappiness', 'tickSnappiness', 0.5, 2, 0.1),
      num('settings.pendoloActiveScale', 'activeScale', 1, 1.6, 0.05),
      mpPanelRow(t('settings.pendoloGearDecor'), segmented([
        { value: 'none', label: t('settings.decorNone') },
        { value: 'subtle', label: t('settings.decorSubtle') },
        { value: 'full', label: t('settings.decorFull') },
      ], tuning.showGearDecor, function (value) { setTuning({ showGearDecor: value }) })),
      sw('settings.pendoloCenterGradient', 'showCenterGradient'),
      sw('settings.pendoloCoverOnFace', 'showCoverOnWatchFace'),
      sw('settings.pendoloLineGlow', 'enableLineGlow'),
    ), presetActions)
  }
  /** Folia diorama tuning: camera, particles and follow-singing effects. */
  function dioramaTuningBlock() {
    var tuning = deps.prefs.dioramaTuning || {}
    function num(label, key, min, max, step) {
      var value = Number(tuning[key])
      if (!isFinite(value)) value = min
      return mpPanelRow(t(label), h('input', {
        type: 'range', className: 'mp-range', min: String(min), max: String(max), step: String(step),
        value: String(value), 'aria-label': t(label),
        onChange: function (event) { setPrefs({ dioramaTuning: Object.assign({}, tuning, { [key]: Number(event.target.value) }) }) },
      }))
    }
    function sw(label, key, fallback) {
      var value = fallback ? tuning[key] !== false : tuning[key] === true
      return mpPanelRow(t(label), h(Switch, { value: value, label: t(label), onChange: function (next) { setPrefs({ dioramaTuning: Object.assign({}, tuning, { [key]: next }) }) } }))
    }
    var geometry = Object.assign({ enabled: true, mode: 'clouds', strands: true, blobs: true, ribbons: true, rings: true }, tuning.geometryVisibility || {})
    function setGeometry(patch) { setPrefs({ dioramaTuning: Object.assign({}, tuning, { geometryVisibility: Object.assign({}, geometry, patch) }) }) }
    function geometrySwitch(label, key) {
      return mpPanelRow(t(label), h(Switch, { value: geometry[key] !== false, label: t(label), onChange: function (next) { setGeometry({ [key]: next }) } }))
    }
    return mpSection(t('settings.dioramaTuning'), h('div', null,
      mpPanelRow(t('settings.dioramaGeometry'), h(Switch, { value: geometry.enabled !== false, label: t('settings.dioramaGeometry'), onChange: function (value) { setGeometry({ enabled: value }) } })),
      mpPanelRow(t('settings.dioramaGeometryMode'), segmented([{ value: 'clouds', label: t('settings.dioramaGeometryClouds') }, { value: 'corridor', label: t('settings.dioramaGeometryCorridor') }], geometry.mode === 'corridor' ? 'corridor' : 'clouds', function (value) { setGeometry({ mode: value }) })),
      geometry.mode !== 'corridor' ? geometrySwitch('settings.dioramaGeometryStrands', 'strands') : null,
      geometry.mode !== 'corridor' ? geometrySwitch('settings.dioramaGeometryBlobs', 'blobs') : null,
      geometry.mode !== 'corridor' ? geometrySwitch('settings.dioramaGeometryRibbons', 'ribbons') : null,
      geometry.mode !== 'corridor' ? geometrySwitch('settings.dioramaGeometryRings', 'rings') : null,
      num('settings.dioramaCamera', 'cameraSpeed', 0.55, 1.85, 0.05),
      num('settings.dioramaMotion', 'motionAmount', 0.4, 1.6, 0.05),
      num('settings.dioramaAudio', 'audioReactivity', 0, 1.5, 0.05),
      num('settings.dioramaDensity', 'particleDensity', 96, 1536, 24),
      num('settings.dioramaScale', 'particleScale', 0.5, 2, 0.05),
      sw('settings.dioramaParticleGlow', 'particleGlowEnabled', true),
      num('settings.dioramaParticleGlowIntensity', 'particleGlowIntensity', 0, 1.5, 0.05),
      sw('settings.dioramaParticles', 'showParticles', true),
      num('settings.dioramaBgCircumference', 'backgroundParticleCircumference', 4, 64, 1),
      num('settings.dioramaBgRadial', 'backgroundParticleRadial', 1, 8, 1),
      sw('settings.dioramaGlow', 'glowEnabled', true),
      num('settings.dioramaGlowIntensity', 'glowIntensity', 0.1, 1.5, 0.05),
      sw('settings.dioramaSoul', 'soulEnabled', true),
      num('settings.dioramaSoulIntensity', 'soulIntensity', 0.1, 1.5, 0.05),
      sw('settings.dioramaSoulActive', 'soulActiveEnabled', false),
      sw('settings.dioramaGradient', 'gradientEnabled', false),
      num('settings.dioramaGradientIntensity', 'gradientIntensity', 0.1, 1.5, 0.05),
      sw('settings.dioramaKeyword', 'keywordColoringEnabled', true),
    ))
  }
  /** Folia tempera tuning: camera, colour mode and print passes. */
  function temperaTuningBlock() {
    var tuning = deps.prefs.temperaTuning || {}
    function num(label, key, min, max, step) {
      var value = Number(tuning[key])
      if (!isFinite(value)) value = min
      return mpPanelRow(t(label), h('input', {
        type: 'range', className: 'mp-range', min: String(min), max: String(max), step: String(step),
        value: String(value), 'aria-label': t(label),
        onChange: function (event) { setPrefs({ temperaTuning: Object.assign({}, tuning, { [key]: Number(event.target.value) }) }) },
      }))
    }
    function sw(label, key, fallback) {
      var value = fallback ? tuning[key] !== false : tuning[key] === true
      return mpPanelRow(t(label), h(Switch, { value: value, label: t(label), onChange: function (next) { setPrefs({ temperaTuning: Object.assign({}, tuning, { [key]: next }) }) } }))
    }
    function setTuning(patch) { setPrefs({ temperaTuning: Object.assign({}, tuning, patch) }) }
    function editLayers(remove) {
      function patch(prefs, added) {
        var current = prefs.temperaTuning
        var placements = remove ? [] : (current.layerImages || []).concat(added.map(function (image) {
          return { id: image.id, name: image.name, align: 'free', verticalAlign: 'bottom', scale: 0.7, opacity: 1 }
        }))
        return { temperaTuning: Object.assign({}, current, { layerImages: placements }) }
      }
      if (remove) void mpChangeImages('temperaLayerImageAssets', [], patch)
      else mpPickImages('temperaLayerImageAssets', patch)
    }
    return mpSection(t('settings.temperaTuning'), h('div', null,
      mpPanelRow(t('settings.temperaImagePool'), h('div', { style: { display: 'flex', alignItems: 'center', gap: '6px' } },
        h('span', { style: { fontSize: '12px', opacity: '.65' } }, String((tuning.layerImages || []).length) + ' / 16'),
        cardButton(t('settings.temperaAddImage'), function () { editLayers(false) }),
        (tuning.layerImages || []).length > 0 ? cardButton(t('settings.temperaClearImages'), function () { editLayers(true) }) : null,
      )),
      num('settings.temperaImageFrequency', 'layerImageFrequency', 0, 1, 0.05),
      mpPanelRow(t('settings.temperaImageDepth'), segmented([{ value: 'back', label: t('settings.temperaImageBack') }, { value: 'front', label: t('settings.temperaImageFront') }], tuning.layerImageDepth === 'front' ? 'front' : 'back', function (value) { setTuning({ layerImageDepth: value }) })),
      (tuning.layerImages || []).map(function (image) {
        function update(patch) {
          setTuning({ layerImages: (tuning.layerImages || []).map(function (item) { return item.id === image.id ? Object.assign({}, item, patch) : item }) })
        }
        return h('div', { key: image.id, style: { borderTop: '.5px solid var(--dsw-alias-border-l1,rgba(255,255,255,.08))', paddingTop: '4px' } },
          h('div', { className: 'mp-set-label', style: { paddingTop: '8px' } }, image.name || image.id),
          mpPanelRow(t('settings.temperaImageAlign'), segmented([
            { value: 'left', label: t('settings.temperaAlignLeft') },
            { value: 'center', label: t('settings.temperaAlignCenter') },
            { value: 'right', label: t('settings.temperaAlignRight') },
            { value: 'free', label: t('settings.temperaAlignFree') },
          ], image.align || 'free', function (value) { update({ align: value }) })),
          mpPanelRow(t('settings.temperaImageVertical'), segmented([
            { value: 'top', label: t('settings.temperaVerticalTop') },
            { value: 'center', label: t('settings.temperaVerticalCenter') },
            { value: 'bottom', label: t('settings.temperaVerticalBottom') },
            { value: 'free', label: t('settings.temperaAlignFree') },
          ], image.verticalAlign || 'free', function (value) { update({ verticalAlign: value }) })),
          mpPanelRow(t('settings.temperaImageScale'), h('input', {
            type: 'range', className: 'mp-range', min: '0.2', max: '2', step: '0.05', value: String(Number(image.scale) || 0.7), 'aria-label': t('settings.temperaImageScale'),
            onChange: function (event) { update({ scale: Number(event.target.value) }) },
          })),
          mpPanelRow(t('settings.temperaImageOpacity'), h('input', {
            type: 'range', className: 'mp-range', min: '0', max: '1', step: '0.01', value: String(Number(image.opacity) === 0 ? 0 : Number(image.opacity) || 1), 'aria-label': t('settings.temperaImageOpacity'),
            onChange: function (event) { update({ opacity: Number(event.target.value) }) },
          })),
        )
      }),
      num('settings.temperaCamera', 'cameraIntensity', 0, 2, 0.05),
      num('settings.temperaGlyphMotion', 'glyphMotion', 0, 2, 0.05),
      sw('settings.temperaWholeLine', 'wholeLineLyrics', false),
      num('settings.temperaStretch', 'glyphSettleStretch', 0, 1, 0.01),
      num('settings.temperaDof', 'depthOfField', 0, 2, 0.05),
      num('settings.temperaDepthPan', 'depthPan', 0, 2, 0.05),
      num('settings.temperaGlyphDepth', 'glyphDepth', 0, 2, 0.05),
      mpPanelRow(t('settings.temperaColorMode'), segmented([{ value: 'duo', label: t('settings.optDuo') }, { value: 'mono', label: t('settings.optMono') }, { value: 'gradient', label: t('settings.optGradient') }], tuning.temperaColorMode === 'mono' || tuning.temperaColorMode === 'gradient' ? tuning.temperaColorMode : 'duo', function (value) { setPrefs({ temperaTuning: Object.assign({}, tuning, { temperaColorMode: value }) }) })),
      sw('settings.temperaBlocks', 'showBlocks', true),
      sw('settings.temperaDecor', 'showDecor', true),
      sw('settings.temperaCorners', 'showCornerMarks', true),
      sw('settings.temperaInversion', 'textInversion', true),
      sw('settings.temperaTransitions', 'enableTransitions', true),
      num('settings.temperaTexture', 'textureResolution', 0.5, 4, 0.1),
      sw('settings.temperaPost', 'postProcessEnabled', true),
      sw('settings.temperaCompression', 'postProcessTextureCompression', false),
      num('settings.temperaGrain', 'postProcessGrain', 0, 1, 0.01),
      num('settings.temperaContrast', 'postProcessContrast', 0, 1, 0.01),
      num('settings.temperaRgb', 'postProcessRgbShift', 0, 1, 0.01),
      num('settings.temperaVignette', 'postProcessVignette', 0, 2, 0.01),
      num('settings.temperaLens', 'postProcessLensDistortion', 0, 2, 0.01),
    ))
  }
  /** Folia metaphor tuning: camera cutting, the ink and the inversions. */
  function metaphorTuningBlock() {
    var tuning = deps.prefs.metaphorTuning || {}
    function num(label, key, min, max, step) {
      var value = Number(tuning[key])
      if (!isFinite(value)) value = min
      return mpPanelRow(t(label), h('input', {
        type: 'range', className: 'mp-range', min: String(min), max: String(max), step: String(step),
        value: String(value), 'aria-label': t(label),
        onChange: function (event) { setPrefs({ metaphorTuning: Object.assign({}, tuning, { [key]: Number(event.target.value) }) }) },
      }))
    }
    function sw(label, key, fallback) {
      var value = fallback ? tuning[key] !== false : tuning[key] === true
      return mpPanelRow(t(label), h(Switch, { value: value, label: t(label), onChange: function (next) { setPrefs({ metaphorTuning: Object.assign({}, tuning, { [key]: next }) }) } }))
    }
    return mpSection(t('settings.metaphorTuning'), h('div', null,
      num('settings.metaphorCutPace', 'cutPace', 0.4, 2, 0.05),
      num('settings.metaphorCameraMotion', 'cameraMotion', 0, 2, 0.05),
      num('settings.metaphorFlow', 'flow', 0, 2, 0.05),
      num('settings.metaphorBlobs', 'blobs', 0, 2, 0.05),
      num('settings.metaphorHalftone', 'halftone', 0.5, 2.5, 0.05),
      num('settings.metaphorGrain', 'grain', 0, 2, 0.05),
      sw('settings.metaphorNegative', 'negative', true),
      sw('settings.metaphorFlip', 'flip', false),
      sw('settings.metaphorKeywordColors', 'keywordColors', false),
      sw('settings.metaphorTransitions', 'transitions', true),
    ))
  }
  /** Folia nebbia tuning: window/glass and the handwriting core. */
  function nebbiaTuningBlock() {
    var tuning = deps.prefs.nebbiaTuning || {}
    function num(label, key, min, max, step) {
      var value = Number(tuning[key])
      if (!isFinite(value)) value = min
      return mpPanelRow(t(label), h('input', {
        type: 'range', className: 'mp-range', min: String(min), max: String(max), step: String(step),
        value: String(value), 'aria-label': t(label),
        onChange: function (event) { setPrefs({ nebbiaTuning: Object.assign({}, tuning, { [key]: Number(event.target.value) }) }) },
      }))
    }
    function choice(label, key, options) {
      var current = options.some(function (item) { return item.value === tuning[key] }) ? tuning[key] : options[0].value
      return mpPanelRow(t(label), segmented(options, current, function (value) { setPrefs({ nebbiaTuning: Object.assign({}, tuning, { [key]: value }) }) }))
    }
    function listRow(label, key, options, minOne) {
      var current = Array.isArray(tuning[key]) ? tuning[key] : []
      return h('div', { key: key },
        h('div', { className: 'mp-set-label', style: { paddingTop: '8px' } }, t(label)),
        options.map(function (item) {
          var on = current.indexOf(item.value) >= 0
          return mpPanelRow(item.text, h(Switch, {
            value: on,
            label: item.text,
            onChange: function (next) {
              var list = current.filter(function (value) { return value !== item.value })
              if (next) list.push(item.value)
              if (minOne && list.length === 0) return
              setPrefs({ nebbiaTuning: Object.assign({}, tuning, { [key]: list }) })
            },
          }))
        }),
      )
    }
    return mpSection(t('settings.nebbiaTuning'), h('div', null,
      mpPanelRow(t('settings.nebbiaDirectWrite'), h(Switch, {
        label: t('settings.nebbiaDirectWrite'), value: tuning.directWrite === true,
        onChange: function (value) { setPrefs({ nebbiaTuning: Object.assign({}, tuning, { directWrite: value }) }) },
      }), t('settings.nebbiaDirectWriteHint')),
      !tuning.directWrite && listRow('settings.nebbiaAppear', 'appear', [{ value: 'write', text: t('settings.nebbiaAppearWrite') }, { value: 'fade', text: t('settings.nebbiaAppearFade') }, { value: 'breath', text: t('settings.nebbiaAppearBreath') }], true),
      !tuning.directWrite && listRow('settings.nebbiaFade', 'fade', [{ value: 'fog', text: t('settings.nebbiaFadeFog') }, { value: 'fingers', text: t('settings.nebbiaFadeFingers') }], true),
      listRow('settings.nebbiaLayouts', 'layouts', [{ value: 'ribbon', text: t('settings.nebbiaLayoutRibbon') }, { value: 'lines2', text: t('settings.nebbiaLayoutLines2') }, { value: 'lines3', text: t('settings.nebbiaLayoutLines3') }, { value: 'cross', text: t('settings.nebbiaLayoutCross') }, { value: 'pillar', text: t('settings.nebbiaLayoutPillar') }, { value: 'header', text: t('settings.nebbiaLayoutHeader') }, { value: 'badge', text: t('settings.nebbiaLayoutBadge') }, { value: 'columns', text: t('settings.nebbiaLayoutColumns') }, { value: 'orbit', text: t('settings.nebbiaLayoutOrbit') }], true),
      listRow('settings.nebbiaScenery', 'scenery', [{ value: 'spot', text: t('settings.nebbiaScenerySpot') }, { value: 'buildings', text: t('settings.nebbiaSceneryBuildings') }, { value: 'lights', text: t('settings.nebbiaSceneryLights') }, { value: 'cars', text: t('settings.nebbiaSceneryCars') }, { value: 'road', text: t('settings.nebbiaSceneryRoad') }], false),
      choice('settings.nebbiaBehind', 'behind', [{ value: 'night', label: t('settings.nebbiaBehindNight') }, { value: 'snowNight', label: t('settings.nebbiaBehindSnow') }, { value: 'aquarium', label: t('settings.nebbiaBehindAquarium') }, { value: 'backdrop', label: t('settings.nebbiaBehindBackdrop') }]),
      !tuning.directWrite && choice('settings.nebbiaGlass', 'glass', [{ value: 'rain', label: t('settings.nebbiaGlassRain') }, { value: 'dew', label: t('settings.nebbiaGlassDew') }, { value: 'snow', label: t('settings.nebbiaGlassSnow') }]),
      !tuning.directWrite && choice('settings.nebbiaRain', 'rain', [{ value: 'slant', label: t('settings.nebbiaRainSlant') }, { value: 'straight', label: t('settings.nebbiaRainStraight') }, { value: 'off', label: t('settings.nebbiaRainOff') }]),
      mpPanelRow(t('settings.nebbiaCredits'), h(Switch, { value: tuning.credits !== false, label: t('settings.nebbiaCredits'), onChange: function (value) { setPrefs({ nebbiaTuning: Object.assign({}, tuning, { credits: value }) }) } })),
      num('settings.nebbiaJitter', 'jitter', 0, 1.5, 0.05),
      num('settings.nebbiaWarp', 'warp', 0, 1.5, 0.05),
      num('settings.nebbiaMist', 'mist', 0.2, 1, 0.01),
      num('settings.nebbiaHold', 'hold', 0, 6, 0.1),
      num('settings.nebbiaRefog', 'refog', 0.5, 12, 0.1),
      num('settings.nebbiaStroke', 'strokeWidth', 0.04, 0.16, 0.005),
      num('settings.nebbiaWriteSpeed', 'writeSpeed', 0.4, 2.5, 0.05),
      num('settings.nebbiaDoodle', 'doodle', 0, 1, 0.05),
      num('settings.nebbiaBusSpeed', 'busSpeed', 0, 3, 0.05),
      num('settings.nebbiaNeon', 'neon', 0, 2, 0.05),
      num('settings.nebbiaSpot', 'spot', 0, 2, 0.05),
      num('settings.nebbiaSpotX', 'spotX', 0, 1, 0.01),
      num('settings.nebbiaRainHit', 'rainHit', 0, 3, 0.05),
      num('settings.nebbiaRainBig', 'rainBig', 0, 2, 0.05),
      num('settings.nebbiaBump', 'bump', 0, 2.5, 0.05),
      num('settings.nebbiaJellies', 'jellies', 0, 24, 1),
      num('settings.nebbiaJellySize', 'jellySize', 0.5, 1.8, 0.05),
      num('settings.nebbiaBubbles', 'bubbles', 0, 1, 0.01),
      num('settings.nebbiaDew', 'dew', 0, 1.5, 0.01),
      num('settings.nebbiaDewSize', 'dewSize', 0.5, 2, 0.05),
      num('settings.nebbiaDewGlint', 'dewGlint', 0, 2, 0.05),
      num('settings.nebbiaSnow', 'snow', 0, 3, 0.05),
      num('settings.nebbiaSnowSize', 'snowSize', 0.5, 2, 0.05),
      num('settings.nebbiaSnowMelt', 'snowMelt', 0.25, 3, 0.05),
      num('settings.nebbiaSnowGroundMelt', 'snowGroundMelt', 0.2, 3, 0.05),
      num('settings.nebbiaSnowGroundLight', 'snowGroundLight', 0, 1, 0.05),
    ))
  }

  return {
    mpNavRow: mpNavRow,
    mpPanelRow: mpPanelRow,
    cardButton: cardButton,
    mpCard: mpCard,
    mpSection: mpSection,
    STYLE_TUNING_PREF: STYLE_TUNING_PREF,
    resetStyleParams: resetStyleParams,
    segmented: segmented,
    mpScaleStepper: mpScaleStepper,
    classicTuningBlock: classicTuningBlock,
    tiltTuningBlock: tiltTuningBlock,
    partitaTuningBlock: partitaTuningBlock,
    fumeTuningBlock: fumeTuningBlock,
    claddaghTuningBlock: claddaghTuningBlock,
    hanabiTuningBlock: hanabiTuningBlock,
    cadenzaTuningBlock: cadenzaTuningBlock,
    sonnetTuningBlock: sonnetTuningBlock,
    monetTuningBlock: monetTuningBlock,
    machiTuningBlock: machiTuningBlock,
    lumiereTuningBlock: lumiereTuningBlock,
    pendoloTuningBlock: pendoloTuningBlock,
    dioramaTuningBlock: dioramaTuningBlock,
    temperaTuningBlock: temperaTuningBlock,
    miroTuningBlock: miroTuningBlock,
    tuneTuningBlock: tuneTuningBlock,
    metaphorTuningBlock: metaphorTuningBlock,
    nebbiaTuningBlock: nebbiaTuningBlock,
  }
}

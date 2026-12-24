/**
 * 音频效果面板与均衡器面板。
 */
var AUDIO_FX_VIEWS = [
  { id: 'audio', labelKey: 'page.volume' },
  { id: 'eq', labelKey: 'eq.title' },
]

function AudioEffectsPanel(props) {
  var snap = props.snap || {}
  var prefs = props.prefs || {}
  var track = props.track || null
  var view = props.view === 'eq' ? 'eq' : 'audio'
  var volume = clamp(Number(snap.volume), 0, 1)
  if (!isFinite(volume)) volume = 1
  var muted = snap.muted === true
  var crossfadeOn = crossfadeFadeSeconds(prefs) > 0

  function show(next) {
    if (typeof props.onView === 'function') props.onView(next)
  }

  function toggleCrossfade(value) {
    // The switch and the maximum are separate values; the engine decides the real overlap.
    setPrefs({ crossfadeEnabled: value })
  }

  var body =
    view === 'audio'
      ? h(
          'div',
          { className: 'mp-fx-body' },
          h(
            'div',
            { className: 'mp-fx-row' },
            h('span', { className: 'mp-fx-label' }, t('page.volume')),
            h('span', { className: 'mp-fx-value' }, Math.round((muted ? 0 : volume) * 100) + '%'),
          ),
          h('input', {
            type: 'range',
            className: 'mp-range mp-fx-range',
            min: 0,
            max: 1,
            step: 0.01,
            value: volume,
            'aria-label': t('page.volume'),
            onChange: function (event) {
              player.setVolume(Number(event.target.value))
            },
          }),
          h(
            'div',
            { className: 'mp-np-extra-row' },
            h('span', null, t('settings.volumeNormalize')),
            h(Switch, {
              // The switch is 智能平衡 / 关闭 — the same mode the 音频增益 row shows
              // (Folia has no separate normalization flag).
              value: prefs.replayGainMode === 'auto',
              onChange: function (value) {
                if (player && typeof player.setGainMode === 'function') player.setGainMode(value ? 'auto' : 'off')
                else setPrefs({ replayGainMode: value ? 'auto' : 'off', normalizeVolume: value })
              },
            }),
          ),
          h(
            'div',
            { className: 'mp-np-extra-row', title: t(prefs.automixEnabled ? 'settings.automixHint' : 'settings.crossfadeHint') },
            h('span', null, t('settings.crossfade')),
            h(Switch, {
              value: crossfadeOn,
              label: t('settings.crossfade'),
              onChange: toggleCrossfade,
            }),
          ),
          // Pinned to the bottom of the fixed-height card so the panel reads as
          // a filled card instead of controls floating in empty space.
          h(
            'div',
            { className: 'mp-fx-hint' },
            track && track.qualityHint ? track.qualityHint : t('online.qualityStandard'),
          ),
        )
      : h(EqPanel, { prefs: prefs })

  return h(
    'div',
    { className: 'mp-np-extra-pop is-effects' },
    h(
      'div',
      { className: 'mp-fx-head' },
      h('span', { className: 'mp-fx-title' }, t('page.audioEffects')),
      h(
        'div',
        { className: 'mp-fx-seg', role: 'tablist' },
        AUDIO_FX_VIEWS.map(function (item) {
          return h(
            'button',
            {
              key: item.id,
              type: 'button',
              role: 'tab',
              'aria-selected': view === item.id,
              className: cx('mp-fx-seg-btn', view === item.id && 'is-on'),
              onClick: function () {
                show(item.id)
              },
            },
            t(item.labelKey),
          )
        }),
      ),
    ),
    body,
  )
}

function EqPanel(props) {
  var subscribedPrefs = usePrefs()
  // The now-playing bar already keeps a live prefs snapshot (the volume view
  // reads it). Prefer that snapshot when the parent provides one: this pane is
  // the only one with its own subscription, and a dropped subscription made it
  // show stale EQ state while the sound and every other view were current.
  var prefs =
    props && props.prefs && props.prefs.eqBands !== undefined ? props.prefs : subscribedPrefs
  var eq = normalizeEqPrefs(prefs)
  var initialTab = props.initialTab
  var tabPair = useState(
    initialTab === 'device' || initialTab === 'mine' || initialTab === 'edit' ? initialTab : 'presets',
  )
  var tab = tabPair[0]
  var setTab = tabPair[1]
  var slots = normalizeEqSlots(eq.slots)
  var available = player.getEq().available
  function soundPresetForBands(bands) {
    for (var index = 0; index < FOLIA_SOUND_PRESET_IDS.length; index += 1) {
      var id = FOLIA_SOUND_PRESET_IDS[index]
      var preset = FOLIA_SOUND_PRESETS[id]
      if (preset && eqBandsEqual(preset.gains, bands)) return id
    }
    return ''
  }
  var activePreset =
    eq.preset === 'device'
      ? 'device'
      : FOLIA_SOUND_PRESET_IDS.indexOf(eq.preset) >= 0
        ? eq.preset
        : soundPresetForBands(eq.bands) || eqPresetForBands(eq.bands)

  function usePreset(presetId) {
    var preset = FOLIA_SOUND_PRESETS[presetId]
    if (!preset) return
    player.setEq({
      preset: presetId,
      bands: preset.gains,
      effects: preset.effects,
      enabled: true,
    })
  }

  function changeBand(index, value) {
    var bands = eq.bands.slice()
    bands[index] = clamp(Number(value) || 0, -EQ_MAX_DB, EQ_MAX_DB)
    player.setEq({ bands: bands, preset: eqPresetForBands(bands), enabled: true })
  }

  function useSlot(index) {
    var slot = normalizeEqSlots(eq.slots)[index]
    player.setEq({
      preset: 'custom' + (index + 1),
      bands: slot.bands,
      effects: slot.effects,
      enabled: true,
    })
  }

  function saveSlot(index) {
    var next = normalizeEqSlots(eq.slots)
    next[index] = {
      bands: eq.bands.slice(),
      effects: normalizeEqEffects(eq.effects),
    }
    player.setEq({
      slots: next,
      preset: 'custom' + (index + 1),
      bands: next[index].bands,
      effects: next[index].effects,
      enabled: true,
    })
    showToast(t('eq.saved'))
  }

  var body = null
  if (tab === 'presets') {
    var soundIds = FOLIA_SOUND_PRESET_IDS.length > 0
      ? FOLIA_SOUND_PRESET_IDS
      : EQ_PRESETS.map(function (preset) { return preset.id })
    body = h(
      'div',
      { className: 'mp-eq-grid' },
      soundIds.map(function (presetId) {
        var sound = FOLIA_SOUND_PRESETS[presetId]
        var labelKey = FOLIA_SOUND_PRESET_LABELS[presetId]
        return h(EqPresetTile, {
          key: presetId,
          name: labelKey ? t(labelKey) : eqPresetName(eqPresetById(presetId)),
          bands: sound ? sound.gains : eqBandsForPreset(presetId),
          active: activePreset === presetId && eq.enabled,
          onClick: function () {
            usePreset(presetId)
          },
        })
      }),
    )
  } else if (tab === 'device') {
    body = h(EqDeviceBrowser, {
      value: eq.preset === 'device' ? eq.device : '',
      onChange: function (entry) {
        player.setEq({
          bands: entry.bands,
          preset: 'device',
          device: entry.id,
          enabled: true,
        })
      },
    })
  } else if (tab === 'mine') {
    body = h(
      'div',
      { className: 'mp-eq-mine' },
      h(
        'div',
        { className: 'mp-eq-slots' },
        EQ_CUSTOM_SLOT_IDS.map(function (id, index) {
          var slot = slots[index]
          return h(
            'div',
            { key: id, className: cx('mp-eq-slot', eq.enabled && eq.preset === id && 'is-on') },
            h(
              'button',
              {
                type: 'button',
                className: 'mp-eq-slot-main',
                'aria-pressed': eq.enabled && eq.preset === id,
                onClick: function () {
                  useSlot(index)
                },
              },
              h('span', { className: 'mp-eq-slot-name' }, t('eq.slotN', { n: index + 1 })),
              h(EqMiniBars, { bands: slot.bands }),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'mp-eq-slot-save',
                onClick: function () {
                  saveSlot(index)
                },
              },
              t('eq.saveHere'),
            ),
          )
        }),
      ),
      h('div', { className: 'mp-eq-hint' }, t('eq.slotHint')),
    )
  } else {
    body = h(
      'div',
      { className: 'mp-eq-edit' },
      h(EqCurve, { bands: eq.bands }),
      h(
        'div',
        { className: 'mp-eq-faders' },
        EQ_FREQS.map(function (freq, index) {
          return h(EqFader, {
            key: freq,
            label: eqFrequencyLabel(freq),
            value: eq.bands[index],
            offset: eq.bands[index],
            onChange: function (value) {
              changeBand(index, value)
            },
          })
        }),
      ),
      h(
        'div',
        { className: 'mp-eq-effects' },
        h('div', { className: 'mp-eq-effects-title' }, t('eq.effects')),
        EQ_EFFECT_CONTROLS.map(function (control) {
          return h(EqEffectRow, {
            key: control.id,
            control: control,
            value: normalizeEqEffects(eq.effects)[control.id],
            effects: eq.effects,
          })
        }),
      ),
      h('div', { className: 'mp-eq-hint' }, t('eq.fxHint')),
      h(
        'div',
        { className: 'mp-eq-actions' },
        h(
          'button',
          {
            type: 'button',
            className: 'mp-eq-action',
            onClick: function () {
              player.setEq({
                preset: 'flat',
                bands: zeroEqBands(),
                effects: normalizeEqEffects({}),
              })
            },
          },
          t('eq.reset'),
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'mp-eq-action',
            onClick: function () {
              setTab('mine')
            },
          },
          t('eq.saveCurrent'),
        ),
      ),
    )
  }

  return h(
    'div',
    { className: 'mp-eqp' },
    h(
      'div',
      { className: 'mp-eq-tabs-row' },
      h(
        'div',
        { className: 'mp-eq-tabs', role: 'tablist' },
        EQ_TABS.map(function (item) {
          return h(
            'button',
            {
              key: item.id,
              type: 'button',
              role: 'tab',
              'aria-selected': tab === item.id,
              className: cx('mp-eq-tab', tab === item.id && 'is-on'),
              onClick: function () {
                setTab(item.id)
              },
            },
            t(item.labelKey),
          )
        }),
      ),
      h(Switch, {
        value: eq.enabled,
        label: t('eq.enable'),
        title: t('eq.enable'),
        onChange: function (value) {
          player.setEq({ enabled: value })
        },
      }),
    ),
    eq.enabled && !available ? h('div', { className: 'mp-eq-warn' }, t('eq.unavailable')) : null,
    h('div', { className: 'mp-eq-body' }, body),
  )
}

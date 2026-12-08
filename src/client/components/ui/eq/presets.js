/**
 * 均衡器页签、音色预设与预设卡。
 */
/**
 * eq-panel: the equalizer surface inside the audio-effects popover.
 *
 * Three tabs, mirroring how desktop players organise this: factory presets,
 * the user's saved curves, and the editor (response curve + faders + effects).
 * All state lives in prefs through `player.setEq`, so the panel stays a pure
 * view of a single source of truth.
 */

var EQ_TABS = [
  { id: 'presets', labelKey: 'eq.tabPresets' },
  { id: 'device', labelKey: 'eq.tabDevices' },
  { id: 'mine', labelKey: 'eq.tabMine' },
  { id: 'edit', labelKey: 'eq.tabEdit' },
]

/** Folia's six sound presets; the bundle owns the gains and effects. */
var FOLIA_AUDIO_API = typeof __mpAudioBundle === 'function' ? __mpAudioBundle() : null
var FOLIA_SOUND_PRESETS =
  FOLIA_AUDIO_API !== null && FOLIA_AUDIO_API.AUDIO_SOUND_PRESETS
    ? FOLIA_AUDIO_API.AUDIO_SOUND_PRESETS
    : {}
var FOLIA_SOUND_PRESET_IDS =
  FOLIA_AUDIO_API !== null && Array.isArray(FOLIA_AUDIO_API.AUDIO_SOUND_PRESET_IDS)
    ? FOLIA_AUDIO_API.AUDIO_SOUND_PRESET_IDS
    : []
var FOLIA_SOUND_PRESET_LABELS = {
  flat: 'eq.presetFlat',
  lofi: 'eq.presetLofi',
  radio: 'eq.presetRadio',
  hall: 'eq.presetHall',
  vocal: 'eq.presetVocal',
  bass: 'eq.presetBass',
}

function eqFormatDb(value) {
  var db = Number(value) || 0
  if (Math.abs(db) < 0.05) return '0'
  var rounded = Math.round(db)
  // AutoEQ gains land on tenths; show them instead of pretending to be whole.
  var text = Math.abs(db - rounded) < 0.05 ? String(Math.abs(rounded)) : Math.abs(db).toFixed(1)
  return (db > 0 ? '+' : '-') + text
}

function eqFrequencyLabel(freq) {
  return freq >= 1000 ? String(freq / 1000) + 'k' : String(freq)
}



function EqPresetTile(props) {
  return h(
    'button',
    {
      type: 'button',
      className: cx('mp-eq-preset', props.active === true && 'is-on'),
      onClick: props.onClick,
      title: props.title || props.name,
    },
    h('span', { className: 'mp-eq-preset-name' }, props.name),
    props.caption ? h('span', { className: 'mp-eq-preset-caption' }, props.caption) : null,
    h(EqMiniBars, { bands: props.bands }),
  )
}



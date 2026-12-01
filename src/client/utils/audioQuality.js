/**
 * Audio quality levels, in Folia's order and fallback semantics.
 *
 * Ported from Folia:
 *   src/services/onlineMusic/omni.ts (AUDIO_QUALITY_LEVELS / resolveAudioQuality)
 *   src/stores/useAudioSettingsStore.ts (stored quality normalisation)
 *
 * Plugin difference: the stored default is 'standard', not Folia's 'high'.
 *
 * The preference is global; a provider only lights the nearest level it supports.
 * The preference is read when the next song is loaded, not retroactively.
 */

var AUDIO_QUALITY_LEVELS = ['standard', 'high', 'ultra', 'lossless', 'hires']
var UNLISTED_AUDIO_QUALITY_LEVELS = ['standard', 'high', 'lossless', 'hires']
var AUDIO_QUALITY_LABEL_KEYS = {
  standard: 'sheet.qStandard',
  high: 'sheet.qHigh',
  ultra: 'sheet.qUltra',
  lossless: 'sheet.qLossless',
  hires: 'sheet.qHires',
  original: 'settings.audioQualityOriginal',
}

/** The levels a provider tells apart; an unknown provider gets Folia's unlisted set. */
function audioQualityLevelsOf(providers, providerId) {
  var provider = providers && providerId ? providers[providerId] : null
  var listed = provider && Array.isArray(provider.qualityLevels) ? provider.qualityLevels : null
  if (!listed || listed.length === 0) return UNLISTED_AUDIO_QUALITY_LEVELS.slice()
  var ordered = AUDIO_QUALITY_LEVELS.filter(function (level) { return listed.indexOf(level) >= 0 })
  // Folia's provider contract lists levels it tells apart. A provider with only a
  // private label (the plugin's legacy 'original') is treated as unlisted instead of
  // leaving the picker empty.
  return ordered.length > 0 ? ordered : UNLISTED_AUDIO_QUALITY_LEVELS.slice()
}

/** The nearest supported level at or below the preference, as Folia's omni does. */
function resolveAudioQuality(providers, providerId, preference) {
  var levels = audioQualityLevelsOf(providers, providerId)
  var wanted = normalizeAudioQuality(preference)
  var rank = AUDIO_QUALITY_LEVELS.indexOf(wanted)
  var resolved = null
  for (var index = levels.length - 1; index >= 0; index -= 1) {
    if (AUDIO_QUALITY_LEVELS.indexOf(levels[index]) <= rank) {
      resolved = levels[index]
      break
    }
  }
  return resolved || levels[0] || 'standard'
}

/** Valid stored preference; the plugin default is standard (Folia uses high). */
function normalizeAudioQuality(value) {
  return AUDIO_QUALITY_LEVELS.indexOf(String(value || '')) >= 0 ? String(value) : 'standard'
}

function audioQualityLabelKey(value) {
  return AUDIO_QUALITY_LABEL_KEYS[String(value || '')] || ''
}

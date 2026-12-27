/** Lyric canvas quality, ported from Folia src/utils/lyricRenderQuality.ts. */
var MP_LYRIC_RENDER_SCALES = [0.5, 0.75, 1, 1.5, 2]
var MP_LYRIC_ANTIALIAS_MODES = ['auto', 'on', 'off']
var MP_MAX_LYRIC_PIXEL_RATIO = 3

function mpNormalizeLyricRenderScale(value) {
  return MP_LYRIC_RENDER_SCALES.indexOf(Number(value)) >= 0 ? Number(value) : 1
}

function mpNormalizeLyricAntialias(value) {
  return MP_LYRIC_ANTIALIAS_MODES.indexOf(value) >= 0 ? value : 'auto'
}

function mpLyricPixelRatio(base, scale) {
  var safeBase = isFinite(base) && base > 0 ? base : 1
  var factor = mpNormalizeLyricRenderScale(scale)
  return factor > 1 ? Math.max(safeBase, Math.min(safeBase * factor, MP_MAX_LYRIC_PIXEL_RATIO)) : safeBase * factor
}

function mpLyricAntialias(styleDefault) {
  var mode = 'auto'
  try { mode = mpNormalizeLyricAntialias(prefsStore.get().lyricAntialias) } catch (error) {}
  return mode === 'auto' ? styleDefault : mode === 'on'
}

function mpLyricRenderScale() {
  try { return mpNormalizeLyricRenderScale(prefsStore.get().lyricRenderScale) } catch (error) { return 1 }
}

var mpLibraryFunctions
function mpLibraryTools() {
  if (!mpLibraryFunctions) mpLibraryFunctions = createLibraryTools()
  return mpLibraryFunctions
}

var MP_QUALITY_STYLES = ['tune', 'miro', 'cadenza', 'hanabi', 'fume', 'lumiere', 'nebbia', 'metaphor', 'diorama', 'monet', 'pendolo', 'tempera', 'sonnet']
function mpStyleOverride(prefs, id) {
  var overrides = prefs.lyricStyleQuality || {}
  var previous = prefs[id + 'Tuning']
  return mpLibraryTools().normalizeLyricRenderOverride(overrides[id] || (previous && previous.render))
}
function mpStyleQualityPatch(prefs, id, patch) {
  var map = Object.assign({}, prefs.lyricStyleQuality)
  if (patch === null) delete map[id]
  else map[id] = mpLibraryTools().normalizeLyricRenderOverride(Object.assign({}, mpStyleOverride(prefs, id), patch))
  return { lyricStyleQuality: map }
}
function mpStyleQuality(prefs, id) {
  var tools = mpLibraryTools()
  var base = tools.normalizeLyricRenderQuality({ scale: prefs.lyricRenderScale, antialias: prefs.lyricAntialias })
  return tools.resolveLyricRenderQuality(base, mpStyleOverride(prefs, id))
}

// Folia style bundle reads this through its lyricRenderQualityPin shim.
if (typeof window !== 'undefined') {
  window.__mpTuneQuality = function () {
    var quality = mpStyleQuality(prefsStore.get(), 'tune')
    return { density: mpLyricPixelRatio(Math.min(2, window.devicePixelRatio || 1), quality.scale), aa: quality.antialias === 'on' }
  }
  window.__mpGlobalLyricRenderQuality = function () {
    var antialias = 'auto'
    try { antialias = mpNormalizeLyricAntialias(prefsStore.get().lyricAntialias) } catch (error) {}
    return { scale: mpLyricRenderScale(), antialias: antialias }
  }
  window.__mpLyricRenderQuality = function () {
    var antialias = 'auto'
    try { antialias = mpNormalizeLyricAntialias(prefsStore.get().lyricAntialias) } catch (error) {}
    return { scale: mpLyricRenderScale(), antialias: antialias }
  }
}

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

// Folia style bundle reads this through its lyricRenderQualityPin shim.
if (typeof window !== 'undefined') {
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

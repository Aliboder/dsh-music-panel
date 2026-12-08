/**
 * 均衡器滤波系数与曲线采样。
 */

function eqSections(bands, sampleRate) {
  var list = normalizeEqBands(bands)
  var rate = isFinite(sampleRate) && sampleRate > 0 ? sampleRate : 44100
  var sections = []
  var last = EQ_FREQS.length - 1
  for (var band = 0; band < EQ_FREQS.length; band += 1) {
    if (EQ_FREQS[band] >= rate / 2) continue
    if (Math.abs(list[band]) < 0.01) continue
    if (band === 0) {
      sections.push(eqLowShelfCoefficients(EQ_FREQS[band], list[band], rate))
    } else if (band === last) {
      sections.push(eqHighShelfCoefficients(EQ_FREQS[band], list[band], rate))
    } else {
      sections.push(eqPeakingCoefficients(EQ_FREQS[band], EQ_Q[band], list[band], rate))
    }
  }
  return sections
}

/**
 * Low-shelf coefficients (RBJ cookbook, S=1). Web Audio's lowshelf is the
 * same transfer function; its Q is not the shelf slope.
 */
function eqLowShelfCoefficients(freq, gainDb, sampleRate) {
  var rate = isFinite(sampleRate) && sampleRate > 0 ? sampleRate : 44100
  var f0 = clamp(freq, 10, rate / 2 - 1)
  var A = Math.pow(10, (Number(gainDb) || 0) / 40)
  var omega = (2 * Math.PI * f0) / rate
  var cos = Math.cos(omega)
  var alpha = (Math.sin(omega) / 2) * Math.SQRT2
  var sqrtA2alpha = 2 * Math.sqrt(A) * alpha
  return [
    A * (A + 1 - (A - 1) * cos + sqrtA2alpha),
    2 * A * (A - 1 - (A + 1) * cos),
    A * (A + 1 - (A - 1) * cos - sqrtA2alpha),
    A + 1 + (A - 1) * cos + sqrtA2alpha,
    -2 * (A - 1 + (A + 1) * cos),
    A + 1 + (A - 1) * cos - sqrtA2alpha,
  ]
}

/** High-shelf coefficients (RBJ cookbook, S=1). */
function eqHighShelfCoefficients(freq, gainDb, sampleRate) {
  var rate = isFinite(sampleRate) && sampleRate > 0 ? sampleRate : 44100
  var f0 = clamp(freq, 10, rate / 2 - 1)
  var A = Math.pow(10, (Number(gainDb) || 0) / 40)
  var omega = (2 * Math.PI * f0) / rate
  var cos = Math.cos(omega)
  var alpha = (Math.sin(omega) / 2) * Math.SQRT2
  var sqrtA2alpha = 2 * Math.sqrt(A) * alpha
  return [
    A * (A + 1 + (A - 1) * cos + sqrtA2alpha),
    -2 * A * (A - 1 + (A + 1) * cos),
    A * (A + 1 + (A - 1) * cos - sqrtA2alpha),
    A + 1 - (A - 1) * cos + sqrtA2alpha,
    2 * (A - 1 - (A + 1) * cos),
    A + 1 - (A - 1) * cos - sqrtA2alpha,
  ]
}

/**
 * Peaking-filter coefficients, matching the Web Audio `BiquadFilterNode`
 * definition (RBJ audio EQ cookbook). Returned as [b0, b1, b2, a0, a1, a2].
 */
function eqPeakingCoefficients(freq, q, gainDb, sampleRate) {
  var rate = isFinite(sampleRate) && sampleRate > 0 ? sampleRate : 44100
  var f0 = clamp(freq, 10, rate / 2 - 1)
  var amplitude = Math.pow(10, (Number(gainDb) || 0) / 40)
  var omega = (2 * Math.PI * f0) / rate
  var alpha = Math.sin(omega) / (2 * Math.max(0.0001, Number(q) || 1))
  var cos = Math.cos(omega)
  return [
    1 + alpha * amplitude,
    -2 * cos,
    1 - alpha * amplitude,
    1 + alpha / amplitude,
    -2 * cos,
    1 - alpha / amplitude,
  ]
}

/** |H(e^{jw})| for one biquad section, in decibels. */
function eqSectionDb(coefficients, freq, sampleRate) {
  var rate = isFinite(sampleRate) && sampleRate > 0 ? sampleRate : 44100
  var omega = (2 * Math.PI * clamp(freq, 1, rate / 2)) / rate
  var cos1 = Math.cos(-omega)
  var sin1 = Math.sin(-omega)
  var cos2 = Math.cos(-2 * omega)
  var sin2 = Math.sin(-2 * omega)
  var numReal = coefficients[0] + coefficients[1] * cos1 + coefficients[2] * cos2
  var numImag = coefficients[1] * sin1 + coefficients[2] * sin2
  var denReal = coefficients[3] + coefficients[4] * cos1 + coefficients[5] * cos2
  var denImag = coefficients[4] * sin1 + coefficients[5] * sin2
  var numerator = Math.sqrt(numReal * numReal + numImag * numImag)
  var denominator = Math.sqrt(denReal * denReal + denImag * denImag)
  if (!(denominator > 0)) return 0
  return 20 * Math.log10(numerator / denominator)
}

/**
 * Sampled magnitude response of the whole chain (bands + preamp + headroom),
 * log-spaced across the audible range. Used to draw the editor curve.
 */
function eqCurveSamples(bands, preampDb, count, sampleRate) {
  var list = normalizeEqBands(bands)
  var rate = isFinite(sampleRate) && sampleRate > 0 ? sampleRate : 44100
  var points = Math.max(2, Math.floor(Number(count) || EQ_CURVE_POINTS))
  var sections = eqSections(list, rate)
  var total = clamp(Number(preampDb) || 0, -EQ_PREAMP_MAX, EQ_PREAMP_MAX)
  var output = []
  var lowLog = Math.log(EQ_MIN_HZ)
  var highLog = Math.log(Math.min(EQ_MAX_HZ, rate / 2))
  for (var index = 0; index < points; index += 1) {
    var ratio = points === 1 ? 0 : index / (points - 1)
    var freq = Math.exp(lowLog + (highLog - lowLog) * ratio)
    var db = total
    for (var section = 0; section < sections.length; section += 1) {
      db += eqSectionDb(sections[section], freq, rate)
    }
    output.push({ freq: freq, db: db })
  }
  return output
}

/** Frequency marks drawn under the curve. */
function eqCurveTicks() {
  return [70, 180, 320, 600, 1000, 3000, 6000, 12000, 16000]
}


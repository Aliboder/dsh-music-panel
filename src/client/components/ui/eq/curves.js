/**
 * 曲线、频段滑杆与效果行。
 */

/** Tiny ten-bar thumbnail of a curve, used in the preset and saved lists. */
function EqMiniBars(props) {
  var bands = props.bands || []
  return h(
    'span',
    { className: 'mp-eq-bars', 'aria-hidden': 'true' },
    EQ_FREQS.map(function (_, index) {
      var db = clamp(Number(bands[index]) || 0, -EQ_MAX_DB, EQ_MAX_DB)
      return h('i', { key: index, style: { height: Math.round(50 + (db / EQ_MAX_DB) * 50) + '%' } })
    }),
  )
}

/** Real magnitude response of the current chain, drawn as a line. */
function EqCurve(props) {
  var bands = props.bands || []
  var samples = eqCurveSamples(bands, 0, 72, 44100)
  var width = 300
  var height = 64
  var span = EQ_MAX_DB + 6
  var lowLog = Math.log(EQ_MIN_HZ)
  var highLog = Math.log(EQ_MAX_HZ)
  var points = samples.map(function (sample) {
    var x = ((Math.log(sample.freq) - lowLog) / (highLog - lowLog)) * width
    var y = height / 2 - (sample.db / span) * (height / 2)
    return x.toFixed(1) + ',' + clamp(y, 0, height).toFixed(1)
  })
  return h(
    'svg',
    {
      className: 'mp-eq-curve',
      viewBox: '0 0 ' + width + ' ' + height,
      preserveAspectRatio: 'none',
      'aria-hidden': 'true',
    },
    h('line', {
      x1: 0,
      y1: height / 2,
      x2: width,
      y2: height / 2,
      className: 'mp-eq-curve-zero',
      vectorEffect: 'non-scaling-stroke',
    }),
    h('polyline', {
      points: points.join(' '),
      className: 'mp-eq-curve-line',
      vectorEffect: 'non-scaling-stroke',
    }),
  )
}

function EqFader(props) {
  return h(
    'div',
    { className: cx('mp-eq-fader', (Number(props.value) || 0) !== 0 && 'is-active') },
    h('span', { className: 'mp-eq-fader-value' }, eqFormatDb(props.value)),
    h('input', {
      type: 'range',
      min: -EQ_MAX_DB,
      max: EQ_MAX_DB,
      step: 0.5,
      value: Number(props.value) || 0,
      'aria-label': props.label + ' Hz',
      title: props.label + ' Hz',
      onChange: function (event) {
        props.onChange(Number(event.target.value))
      },
      onDoubleClick: function () {
        props.onChange(0)
      },
    }),
    h('span', { className: 'mp-eq-fader-label' }, props.label),
  )
}

var EQ_EFFECT_LABEL_KEYS = {
  highpass: 'eq.fxHighpass',
  lowpass: 'eq.fxLowpass',
  drive: 'eq.fxDrive',
  crush: 'eq.fxCrush',
  wow: 'eq.fxWow',
  noise: 'eq.fxNoise',
  width: 'eq.fxWidth',
  space: 'eq.fxSpace',
  punch: 'eq.fxPunch',
}

function eqEffectReadout(control, value) {
  if (control.unit === 'hz') {
    return value >= 1000 ? (value / 1000).toFixed(1) + ' kHz' : Math.round(value) + ' Hz'
  }
  return Math.round(value * 100) + '%'
}

/** One Folia post-EQ effect slider. */
function EqEffectRow(props) {
  var control = props.control
  var value = Number(props.value)
  return h(
    'div',
    { className: 'mp-eq-fx-row' },
    h('span', { className: 'mp-eq-fx-label' }, t(EQ_EFFECT_LABEL_KEYS[control.id])),
    h('input', {
      type: 'range',
      min: control.min,
      max: control.max,
      step: control.step,
      value: isFinite(value) ? value : control.neutral,
      className: 'mp-range',
      'aria-label': t(EQ_EFFECT_LABEL_KEYS[control.id]),
      onChange: function (event) {
        var next = normalizeEqEffects(props.effects)
        next[control.id] = Number(event.target.value)
        player.setEq({ effects: next, enabled: true })
      },
    }),
    h('span', { className: 'mp-eq-fx-value' }, eqEffectReadout(control, isFinite(value) ? value : control.neutral)),
  )
}

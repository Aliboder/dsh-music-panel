/**
 * 输入框频谱条与 EQ 指示。
 */

/** 频谱 → 4 个条的高度（0..1）。低频更响，做一点压缩让四条都动得起来。 */
function composerBands(wave) {
  var count = wave ? wave.length : 0
  if (count === 0) return [0, 0, 0, 0]
  var ranges = [[0.0, 0.04], [0.04, 0.12], [0.12, 0.28], [0.28, 0.55]]
  return ranges.map(function (range) {
    var from = Math.floor(range[0] * count)
    var to = Math.max(from + 1, Math.floor(range[1] * count))
    var sum = 0
    for (var i = from; i < to; i += 1) sum += wave[i] || 0
    var value = (sum / (to - from)) / 255
    return Math.min(1, Math.max(0, Math.pow(value, 0.72) * 1.2))
  })
}

/** 输入框前的波形：逐帧读播放器频谱，暂停/无频谱时落平。 */
function ComposerEq(props) {
  var barsRef = useRef([])
  var frameRef = useRef(0)
  var playing = props.playing === true
  useEffect(function () {
    var levels = [0, 0, 0, 0]
    function paint() {
      for (var i = 0; i < levels.length; i += 1) {
        var bar = barsRef.current[i]
        if (bar) bar.style.height = (3 + levels[i] * 9).toFixed(1) + 'px'
      }
    }
    if (!playing) {
      paint()
      return undefined
    }
    var reduced = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      levels = [0.3, 0.3, 0.3, 0.3]
      paint()
      return undefined
    }
    var stopped = false
    function tick() {
      if (stopped) return
      var wave = null
      try { wave = typeof player.getWave === 'function' ? player.getWave() : null } catch (error) { wave = null }
      var bands = composerBands(wave)
      for (var i = 0; i < levels.length; i += 1) levels[i] = levels[i] * 0.55 + bands[i] * 0.45
      paint()
      frameRef.current = window.requestAnimationFrame(tick)
    }
    frameRef.current = window.requestAnimationFrame(tick)
    return function () {
      stopped = true
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
      frameRef.current = 0
    }
  }, [playing])
  return h('span', { className: 'mp-composer-eq' + (playing ? '' : ' is-paused'), 'aria-hidden': 'true' },
    [0, 1, 2, 3].map(function (index) {
      return h('i', { key: index, ref: function (element) { barsRef.current[index] = element } })
    }),
  )
}

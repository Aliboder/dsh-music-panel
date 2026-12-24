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

/** 频谱和歌词共用帧订阅。只变换柱高，避免反复触发布局。 */
function ComposerEq(props) {
  var barsRef = useRef([])
  var clock = props.clock
  useLayoutEffect(function () {
    var levels = [0, 0, 0, 0]
    function paint() {
      var wave = null
      var moving = clock.playing && !clock.reduced && !clock.typing
      if (moving) {
        try { wave = typeof player.getWave === 'function' ? player.getWave() : null } catch (error) { wave = null }
      }
      var bands = moving ? composerBands(wave) : null
      for (var i = 0; i < levels.length; i += 1) {
        levels[i] = moving ? levels[i] * 0.55 + bands[i] * 0.45 : clock.playing ? 0.33 : 0
        var bar = barsRef.current[i]
        var transform = 'scaleY(' + ((3 + levels[i] * 6) / 9).toFixed(3) + ')'
        if (bar && bar.style.transform !== transform) bar.style.transform = transform
      }
    }
    return clock.subscribe(paint)
  }, [clock])
  return h('span', { className: 'mp-composer-eq', 'aria-hidden': 'true' },
    [0, 1, 2, 3].map(function (index) {
      return h('i', { key: index, ref: function (element) { barsRef.current[index] = element } })
    }),
  )
}

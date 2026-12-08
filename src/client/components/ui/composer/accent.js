/**
 * 歌词 accent 取色与 hook。
 */
var MP_COMPOSER_ACCENT_FALLBACK = '#7aaaff'

/** 设置里的颜色 → CSS 颜色；'' 表示跟随主题默认。 */
function composerLyricAccent(value, accent) {
  var setting = typeof value === 'string' ? value : ''
  if (/^#[0-9a-fA-F]{6}$/.test(setting)) return setting
  if (setting !== 'follow' || accent === null || typeof accent !== 'object') return ''
  var hue = Number(accent.h)
  var sat = Number(accent.s)
  var light = Number(accent.l)
  if (!isFinite(hue) || !isFinite(sat) || !isFinite(light)) return ''
  // 深色底上保证可读：饱和度 45–90、亮度 60–78。
  sat = Math.max(45, Math.min(90, sat))
  light = Math.max(60, Math.min(78, light))
  return 'hsl(' + Math.round((hue % 360 + 360) % 360) + ' ' + Math.round(sat) + '% ' + Math.round(light) + '%)'
}

/** 跟随歌曲：取当前封面的主题色（与播放页同一个取色实现）。 */
function useComposerLyricAccent(coverUrl, enabled) {
  var pair = useState(null)
  useEffect(function () {
    if (enabled !== true || coverUrl === '' || typeof Image === 'undefined' || typeof coverAccentFromUrl !== 'function') {
      pair[1](null)
      return undefined
    }
    var cancelled = false
    var img = new Image()
    img.onload = function () {
      if (cancelled) return
      coverAccentFromUrl(coverUrl, img).then(function (accent) {
        if (!cancelled) pair[1](accent)
      })
    }
    img.onerror = function () { if (!cancelled) pair[1](null) }
    img.src = coverUrl
    return function () {
      cancelled = true
      img.onload = null
      img.onerror = null
    }
  }, [coverUrl, enabled])
  return pair[0]
}

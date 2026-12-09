/**
 * Folia 样式的封面取色与主题缓存。
 */

var MP_FOLIA_THEME_CACHE = {}

function mpThemeHash(text) {
  var value = 2166136261
  var source = String(text || '')
  for (var index = 0; index < source.length; index += 1) {
    value ^= source.charCodeAt(index)
    value = Math.imul(value, 16777619)
  }
  return value >>> 0
}

function mpSeededRandom(seed) {
  var state = mpThemeHash(seed) || 1
  return function () {
    state = (state + 0x6d2b79f5) >>> 0
    var t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function mpMergeFoliaTheme(base, coverTheme) {
  if (coverTheme === null || coverTheme === undefined) return base
  return Object.assign({}, base, {
    name: coverTheme.name || base.name,
    description: coverTheme.description || base.description,
    backgroundColor: coverTheme.backgroundColor || base.backgroundColor,
    primaryColor: coverTheme.primaryColor || base.primaryColor,
    secondaryColor: coverTheme.secondaryColor || base.secondaryColor,
    accentColor: coverTheme.accentColor || base.accentColor,
    wordColors: coverTheme.wordColors || base.wordColors || [],
    lyricsIcons: coverTheme.lyricsIcons || base.lyricsIcons || [],
    fontStyle: base.fontStyle,
    fontWeight: base.fontWeight,
    fontFamily: base.fontFamily,
    fontFamilyStack: base.fontFamilyStack,
    animationIntensity: base.animationIntensity,
  })
}

/**
 * 封面主题 + 就绪状态。
 *
 * 打包成按需 chunk 之后，`FOLIA_STYLES` 与封面取色都不再是启动时就绪的：首帧到这里时
 * 主题还是 null。旧实现直接返回 Folia 的保底主题（primaryColor #f4f4f5，近白），于是
 * 舞台先按近白画一版、取色落地后再换——莫奈的立绘框发白、行间阴影/遮罩颜色错乱、
 * 切歌时整块重绘，都是这一层来的。pending=true 时调用方应等一帧，而不是拿保底色去画。
 */
function useFoliaCoverThemeState(coverUrl, seed, accent) {
  // 同一个 accent 只有一份保底主题：否则每次渲染都是新对象，样式里以主题为依赖的
  // 材质/纹理会被反复重建。
  var fallback = React.useMemo(function () { return foliaPendoloTheme(accent) }, [accent])
  var prefs = usePrefs()
  // A locally generated theme (see folia-local-theme.js) wins while the source is the
  // local one; the cover-derived theme below stays as its fallback until it lands.
  var localState = useMpLocalTheme(seed)
  var localSource = prefs.themeSource === 'cover' && localState.theme ? localState.theme : null
  var localTheme = React.useMemo(
    function () { return localSource === null ? null : mpMergeFoliaTheme(fallback, localSource) },
    [fallback, localSource],
  )
  var pair = React.useState(null)
  var theme = pair[0]
  var setTheme = pair[1]
  // 取色按封面缓存。`settledCover` 记录这张封面已经问过（成功或失败），
  // 用来把「还在取色」与「取不到色」分开——后者要落到保底主题，不能一直等。
  var settledPair = React.useState('')
  var settledCover = settledPair[0]
  var setSettledCover = settledPair[1]
  var cover = typeof coverUrl === 'string' ? coverUrl : ''
  var currentTheme = React.useMemo(
    function () { return theme === null ? fallback : theme },
    [theme, fallback],
  )

  React.useEffect(
    function () {
      var cancelled = false
      var cover = typeof coverUrl === 'string' ? coverUrl : ''
      if (cover === '' || FOLIA_STYLES === null || typeof FOLIA_STYLES.extractColors !== 'function') {
        setTheme(null)
        setSettledCover('')
        return function () {
          cancelled = true
        }
      }
      if (MP_FOLIA_THEME_CACHE[cover]) {
        setTheme(MP_FOLIA_THEME_CACHE[cover])
        setSettledCover(cover)
        return function () {
          cancelled = true
        }
      }
      FOLIA_STYLES.extractColors(cover, 5)
        .then(function (colors) {
          if (cancelled) return
          try {
            var dual = FOLIA_STYLES.generateBuiltinDualTheme({
              coverColors: Array.isArray(colors) ? colors : [],
              random: mpSeededRandom(seed || cover),
            })
            var next = mpMergeFoliaTheme(fallback, dual && dual.dark)
            MP_FOLIA_THEME_CACHE[cover] = next
            setTheme(next)
          } catch (error) {
            setTheme(null)
          }
          setSettledCover(cover)
        })
        .catch(function () {
          if (cancelled) return
          setTheme(null)
          setSettledCover(cover)
        })
      return function () {
        cancelled = true
      }
    },
    [coverUrl, seed, accent],
  )

  var pending = localTheme === null && cover !== '' && FOLIA_STYLES !== null && settledCover !== cover
  return { theme: localTheme !== null ? localTheme : currentTheme, pending: pending === true }
}

/** 只要主题本身的调用方（背景、pendolo）：与上面同一个实现，不关心就绪状态。 */
function useFoliaCoverTheme(coverUrl, seed, accent) {
  return useFoliaCoverThemeState(coverUrl, seed, accent).theme
}

/**
 * Folia's findLatestActiveLineIndex: the last line whose start has passed and whose
 * render window still contains `time`; gaps between lines are -1, not the previous line.
 */

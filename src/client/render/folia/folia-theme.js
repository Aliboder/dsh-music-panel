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

function useFoliaCoverTheme(coverUrl, seed, accent, prefs) {
  var daylight = prefs.lyricColorMode === 'light'
  var source = FOLIA_BG || FOLIA_STYLES
  var fallback = foliaPendoloTheme(accent)
  if (daylight && source) fallback = Object.assign({}, fallback, source.DAYLIGHT_THEME)
  // A locally generated theme (see folia-local-theme.js) wins while the source is the
  // local one; the cover-derived theme below stays as its fallback until it lands.
  var localState = useMpLocalTheme(seed)
  var localTheme = prefs.themeSource === 'cover' && localState.theme ? localState.theme : null
  var pair = React.useState(null)
  var theme = pair[0]
  var setTheme = pair[1]
  var palette = theme && theme.cover === coverUrl ? theme.palette : null
  var currentTheme = localTheme ? (daylight ? localTheme.light : localTheme) : palette && (daylight ? palette.light : palette.dark)

  React.useEffect(
    function () {
      var cancelled = false
      var cover = typeof coverUrl === 'string' ? coverUrl : ''
      if (cover === '' || !source || typeof source.extractColors !== 'function') {
        setTheme(null)
        return function () {
          cancelled = true
        }
      }
      if (MP_FOLIA_THEME_CACHE[cover]) {
        setTheme({ cover: cover, palette: MP_FOLIA_THEME_CACHE[cover] })
        return function () {
          cancelled = true
        }
      }
      source.extractColors(cover, 5)
        .then(function (colors) {
          if (cancelled) return
          try {
            var dual = source.generateBuiltinDualTheme({
              coverColors: Array.isArray(colors) ? colors : [],
              random: mpSeededRandom(seed || cover),
            })
            MP_FOLIA_THEME_CACHE[cover] = dual
            setTheme({ cover: cover, palette: dual })
          } catch (error) {
            setTheme(null)
          }
        })
        .catch(function () {
          if (!cancelled) setTheme(null)
        })
      return function () {
        cancelled = true
      }
    },
    [coverUrl, seed, source],
  )

  return mpMergeFoliaTheme(fallback, currentTheme)
}

/**
 * Folia's findLatestActiveLineIndex: the last line whose start has passed and whose
 * render window still contains `time`; gaps between lines are -1, not the previous line.
 */

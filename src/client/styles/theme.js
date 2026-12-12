/**
 * theme: one plugin-prefixed stylesheet.
 *
 * Every colour is a `--dsw-*` token with a neutral fallback, so the panel
 * follows the host's light/dark theme without hardcoded surfaces.
 *
 * 样式按职责拆在 src/client/styles/theme/*.js；这里是唯一拼接点，
 * 顺序即层叠顺序，改动时保持 manifest 中主题段在 theme.js 之前。
 */

var THEME_CSS = [].concat(
  MP_THEME_CSS_SHELL,
  MP_THEME_CSS_LIBRARY,
  MP_THEME_CSS_PLAYER,
  MP_THEME_CSS_AMBIENT_LYRICS,
  MP_THEME_CSS_AUDIO_EFFECTS,
  MP_THEME_CSS_OVERLAYS,
  MP_THEME_CSS_DIALOGS,
  MP_THEME_CSS_COMPOSER,
  MP_THEME_CSS_RESPONSIVE,
  MP_THEME_CSS_PRIMITIVES,
  MP_THEME_CSS_GALLERY
)

var THEME_TEXT = THEME_CSS.join('')

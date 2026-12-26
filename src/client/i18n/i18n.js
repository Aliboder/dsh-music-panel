/**
 * locale dictionaries, language detection and t().
 *
 * 词典按职责拆在 src/client/i18n/dicts/{zh,en}/*.js；这里只做组装，
 * 顺序不影响结果（每个 key 只归属一个文件），新增词条请放到对应 area 文件。
 */

var DICTS = {
  zh: Object.assign({},
    MP_I18N_ZH_SHELL,
    MP_I18N_ZH_ONBOARDING,
    MP_I18N_ZH_LIBRARY,
    MP_I18N_ZH_SETTINGS_LYRIC,
    MP_I18N_ZH_SETTINGS_GENERAL,
    MP_I18N_ZH_ONLINE,
    MP_I18N_ZH_SETTINGS_PLAYBACK,
    MP_I18N_ZH_SETTINGS_APPEARANCE,
    MP_I18N_ZH_DATA,
    MP_I18N_ZH_ABOUT,
    MP_I18N_ZH_GALLERY,
    MP_I18N_ZH_SHEET,
    MP_I18N_ZH_PANEL,
    MP_I18N_ZH_EQ
  ),
  en: Object.assign({},
    MP_I18N_EN_SHELL,
    MP_I18N_EN_ONBOARDING,
    MP_I18N_EN_LIBRARY,
    MP_I18N_EN_SETTINGS_LYRIC,
    MP_I18N_EN_SETTINGS_GENERAL,
    MP_I18N_EN_ONLINE,
    MP_I18N_EN_SETTINGS_PLAYBACK,
    MP_I18N_EN_SETTINGS_APPEARANCE,
    MP_I18N_EN_DATA,
    MP_I18N_EN_ABOUT,
    MP_I18N_EN_GALLERY,
    MP_I18N_EN_SHEET,
    MP_I18N_EN_PANEL,
    MP_I18N_EN_EQ
  ),
}

var LANG = (function () {
  var lang = ''
  try {
    lang = document.documentElement.getAttribute('lang') || (navigator && navigator.language) || ''
  } catch (error) {
    lang = ''
  }
  return String(lang).toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en'
})()

/**
 * Bound to the host locale service when the plugin applies; null keeps the
 * built-in dictionary plus the document-language guess.
 */
var localeTranslate = null

function t(key, vars) {
  var text = null
  if (localeTranslate !== null) {
    try {
      text = localeTranslate(key, vars)
    } catch (error) {
      text = null
    }
  }
  if (typeof text !== 'string' || text === '' || text === key) {
    var dict = DICTS[LANG] || DICTS.zh
    text = dict[key] !== undefined ? dict[key] : DICTS.zh[key] !== undefined ? DICTS.zh[key] : key
  }
  if (vars !== undefined && vars !== null) {
    Object.keys(vars).forEach(function (name) {
      text = text.split('{' + name + '}').join(String(vars[name]))
    })
  }
  return text
}

// Folia 的 one/other 由 i18next 处理。DSH 字典使用独立键，单数沿用统计页的完整文案。
function p3CountText(count, unit = 'p3.unitSong') {
  if (Number(count) === 1) {
    switch (unit) {
      case 'p3.unitSong': return t('stats.oneSong')
      case 'p3.unitAlbum': return t('p3.oneAlbum')
      case 'p3.unitArtist': return t('p3.oneArtist')
      case 'p3.unitFolder': return t('p3.oneFolder')
      case 'p3.unitPlaylist': return t('p3.onePlaylist')
      case 'p3.unitResult': return t('p3.oneResult')
    }
  }
  return count + ' ' + t(unit)
}

// The vendored Folia login tree translates through this, so it says what the panel says.
globalThis.MP_LOGIN_T = t
// The ported Folia lyric styles read their labels through this. A key the dictionary does
// not have is shown as nothing, never as the raw key (`src/folia-adapters/shims/i18n.ts`).
globalThis.MP_FOLIA_T = t

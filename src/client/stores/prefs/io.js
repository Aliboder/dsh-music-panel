/**
 * 偏好读写：localStorage 迁移、清洗、键清单与保存。
 */

/** 待机延时：1–600 秒的整数；坏值回到默认，而不是留在 localStorage 里。 */
function normalizeIdleLyricsDelay(value) {
  var seconds = typeof value === 'number' || (typeof value === 'string' && value.trim() !== '') ? Number(value) : NaN
  if (!isFinite(seconds)) return PREF_DEFAULTS.idleLyricsDelaySec
  return Math.min(600, Math.max(1, Math.round(seconds)))
}

/** 两个开关只认 true；延时始终夹在 1–600。读与写都走这里，备份导入也不会越界。 */
function normalizeAmbientLyricsPrefs(prefs) {
  prefs.idleLyricsEnabled = prefs.idleLyricsEnabled === true
  prefs.idleLyricsDelaySec = normalizeIdleLyricsDelay(prefs.idleLyricsDelaySec)
  prefs.chatLyricsBackgroundEnabled = prefs.chatLyricsBackgroundEnabled === true
  prefs.chatLyricsFrameRate = mpParseChatFrameRate(prefs.chatLyricsFrameRate)
}

// 旧版首次只调强度时会缺少 on。播放舞台和样式面板在加载分包前就要读到完整设置。
function normalizeLyricBeatEffects(effects) {
  if (!effects || typeof effects !== 'object' || !Object.keys(effects).length) return {}
  return mpLibraryTools().resolveSmartBeatSettings({ effects: effects }).effects
}

function readPrefs() {
  var merged = {}
  Object.keys(PREF_DEFAULTS).forEach(function (key) {
    merged[key] = PREF_DEFAULTS[key]
  })
  var raw = null
  try {
    raw = window.localStorage.getItem(PREFS_KEY)
  } catch (error) {
    raw = null
  }
  // One-time migration from the 0.11 key so nobody loses their settings.
  if (raw === null) {
    try {
      raw = window.localStorage.getItem(LEGACY_PREFS_KEY)
      if (raw !== null) window.localStorage.setItem(PREFS_KEY, raw)
    } catch (error) {
      raw = null
    }
  }
  if (raw === null) return merged
  var parsed = null
  try {
    parsed = JSON.parse(raw)
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return merged
    Object.keys(parsed).forEach(function (key) {
      if (parsed[key] !== undefined && parsed[key] !== null) merged[key] = parsed[key]
    })
  } catch (error) {
    // Corrupt value: defaults stand.
  }
  // 迁移与样式归一化各自成文件：这里只留「读 → 合并 → 清洗 → 必要时写回」。
  var dropped = false
  if (migratePrefs(merged, parsed)) dropped = true
  normalizeTuningPrefs(merged)
  merged.lyricBeatCachedOnly = merged.lyricBeatCachedOnly === true
  merged.lyricBeatEffects = normalizeLyricBeatEffects(merged.lyricBeatEffects)
  merged.visualizerOpacity = Number.isFinite(merged.visualizerOpacity) ? Math.max(0, Math.min(1, merged.visualizerOpacity)) : 1
  merged.hideTranslationSubtitle = merged.hideTranslationSubtitle === true
  merged.subtitleFontInheritsLyrics = merged.subtitleFontInheritsLyrics !== false
  if (!['sans', 'serif', 'mono'].includes(merged.subtitleFontStyle)) merged.subtitleFontStyle = 'sans'
  function fontName(value) { return typeof value === 'string' && value.trim() ? value.trim().slice(0, 160) : null }
  ;['lyric', 'subtitle'].forEach(function (part) {
    var key = part + 'Font'
    var weight = merged[key + 'Weight']
    merged[key + 'Weight'] = Number.isFinite(weight) && weight >= 100 && weight <= 1000 ? weight : null
    merged[key + 'Family'] = fontName(merged[key + 'Family'])
    var names = merged[key + 'FallbackFamilies']
    merged[key + 'FallbackFamilies'] = Array.isArray(names) ? names.map(fontName).filter(Boolean).slice(0, 32) : []
  })
  merged.lyricBeatEnabled = merged.lyricBeatEnabled === true
  var beatStrength = Number(merged.lyricBeatStrength)
  merged.lyricBeatStrength = beatStrength >= 0.25 && beatStrength <= 2 ? beatStrength : 1
  var lyricsScale = Number(merged.lyricsFontScale)
  merged.lyricsFontScale = lyricsScale >= 0.85 && lyricsScale <= 1.4 ? lyricsScale : 1
  var opacity = Number(merged.subtitleOverlayOpacity)
  merged.subtitleOverlayOpacity = opacity >= 0.2 && opacity <= 1 ? opacity : 0.6
  if (!['translation', 'romanization', 'both'].includes(merged.subtitleContentMode)) merged.subtitleContentMode = 'translation'
  if (!['sans', 'serif', 'mono'].includes(merged.lyricFontStyle)) merged.lyricFontStyle = 'sans'
  if (merged.lyricColorMode !== 'light') merged.lyricColorMode = 'dark'
  var subtitleFontScale = Number(merged.subtitleFontScale)
  if (!isFinite(subtitleFontScale) || subtitleFontScale < 0.85 || subtitleFontScale > 1.4) {
    merged.subtitleFontScale = PREF_DEFAULTS.subtitleFontScale
  }
  var globalOffset = Number(merged.lyricGlobalOffsetMs)
  if (!isFinite(globalOffset)) globalOffset = PREF_DEFAULTS.lyricGlobalOffsetMs
  merged.lyricGlobalOffsetMs = Math.max(-2000, Math.min(2000, Math.round(globalOffset)))
  if (merged.queueAddBehavior !== 'next') merged.queueAddBehavior = 'append'
  normalizeAmbientLyricsPrefs(merged)
  // Before the switch existed, a positive seconds value was the switch itself. Fresh installs
  // (defaults above) stay off; old users keep exactly the state they had.
  var storedHadCrossfadeSwitch = parsed !== null && Object.prototype.hasOwnProperty.call(parsed, 'crossfadeEnabled')
  merged.automixEnabled = merged.automixEnabled === true
  var storedCrossfadeSeconds = parsed === null ? NaN : Number(parsed.crossfadeSeconds)
  if (!storedHadCrossfadeSwitch) merged.crossfadeEnabled = isFinite(storedCrossfadeSeconds) && storedCrossfadeSeconds > 0
  var crossfadeSeconds = Number(merged.crossfadeSeconds)
  if (!isFinite(crossfadeSeconds) || crossfadeSeconds < 1) crossfadeSeconds = PREF_DEFAULTS.crossfadeSeconds
  merged.crossfadeSeconds = Math.min(25, Math.max(1, Math.round(crossfadeSeconds)))
  if (dropped) {
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(merged))
    } catch (error) {
      // Best effort only.
    }
  }
  return typeof mpHydrateImages === 'function' ? mpHydrateImages(merged) : merged
}

/** The settings a backup may carry; unknown keys in an imported file are ignored. */
function prefKeys() {
  return Object.keys(PREF_DEFAULTS)
}

/**
 * A preference's factory default, deep-copied so the caller can store it without mutating
 * PREF_DEFAULTS. The look tab's 重置 writes one of these back (Folia's tuning defaults).
 */
function prefDefaultOf(key) {
  var value = PREF_DEFAULTS[key]
  if (value === undefined) return undefined
  if (value === null || typeof value !== 'object') return value
  try {
    return JSON.parse(JSON.stringify(value))
  } catch (error) {
    return undefined
  }
}

function savePrefs(patch, requireStorageWrite) {
  var next = readPrefs()
  if (patch !== null && typeof patch === 'object') {
    Object.keys(patch).forEach(function (key) {
      next[key] = key === 'lyricBeatEffects' ? normalizeLyricBeatEffects(patch[key]) : patch[key]
    })
  }
  normalizeAmbientLyricsPrefs(next)
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(typeof mpStoredImagePrefs === 'function' ? mpStoredImagePrefs(next) : next))
  } catch (error) {
    if (requireStorageWrite) throw error
    // Private mode / quota: preferences are best effort.
  }
  if (prefsStore !== undefined) prefsStore.set(next)
  return next
}


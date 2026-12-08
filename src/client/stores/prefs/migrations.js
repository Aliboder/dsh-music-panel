/**
 * 偏好的读取迁移：旧版本存下的键在新版本里怎么解释。
 *
 * 从 stores/prefs/io.js 拆出（批次 2）。这些分支只在旧档上生效，改版本时会一直
 * 长，但和「读、清洗、写回」的日常路径无关，分开之后 io 只留主干。
 *
 * @returns {boolean} 是否发生过丢弃/改写（用作「要不要把清洗后的值写回」的依据）
 */
function migratePrefs(merged, parsed) {
  var dropped = false
  // 播放模式从旧的 loop/order 迁移（旧版没有 playMode）。随机模式后来才有的字段：
  // 旧档 order=random 视为随机，loop=one 视为单曲，其余为顺序。
  if (parsed !== null && parsed.playMode === undefined) {
    merged.playMode = parsed.order === 'random' ? 'random' : parsed.loop === 'one' ? 'one' : 'sequence'
  }
  if (['sequence', 'one', 'random'].indexOf(merged.playMode) < 0) merged.playMode = 'sequence'
  // One-time default switch: profiles that still hold the old always-visible default move to
  // auto-hide. An explicit later choice writes `playerChromeModeChosen` and is kept.
  if (merged.playerChromeModeChosen !== true && merged.playerChromeVisibilityMode === 'always-visible' && merged.autoHidePlayerChrome === false) {
    merged.playerChromeVisibilityMode = 'auto-hide'
    merged.autoHidePlayerChrome = true
    merged.playerChromeModeChosen = true
  }
  // “始终隐藏”会连右侧设置按钮一起藏掉，用户无法再打开面板；统一迁回自动隐藏。
  if (merged.playerChromeVisibilityMode === 'always-hidden') {
    merged.playerChromeVisibilityMode = 'auto-hide'
    merged.autoHidePlayerChrome = true
    merged.playerChromeModeChosen = true
    dropped = true
  }
  var chromeSeconds = Math.round(Number(merged.playerChromeAutoHideSeconds))
  if (!Number.isFinite(chromeSeconds) || chromeSeconds < 1 || chromeSeconds > 5) {
    merged.playerChromeAutoHideSeconds = 3
    dropped = true
  } else if (chromeSeconds !== merged.playerChromeAutoHideSeconds) {
    merged.playerChromeAutoHideSeconds = chromeSeconds
  }
  // Legacy variant ids now select Folia's classic style; a stored `classic` is kept.
  if (['standard', 'glow', 'outline', 'karaoke', 'mirror'].indexOf(merged.lyricStyle) >= 0) merged.lyricStyle = 'classic'
  // The old default was Monet. Move a preference the user never chose to Folia's
  // default once; an explicit later choice writes `lyricStyleChosen` and is kept.
  merged.hifiEnabled = merged.hifiEnabled === true
  merged.hifiExclusive = merged.hifiExclusive !== false
  merged.hifiDevice = typeof merged.hifiDevice === 'string' && merged.hifiDevice !== '' ? merged.hifiDevice : 'auto'
  merged.hifiDsdMode = merged.hifiDsdMode === 'dop' ? 'dop' : 'pcm'
  merged.hifiSoftwareVolume = merged.hifiSoftwareVolume === true
  if (merged.lyricStyleChosen !== true && merged.lyricStyle === 'monet') {
    merged.lyricStyle = 'classic'
    merged.lyricStyleChosen = true
    dropped = true
  }
  // Random pool: null/empty means "every real style". Reject non-string entries and
  // values that are not arrays; the actual style registry is checked by the resolver.
  if (merged.lyricStyleRandomPool !== null) {
    if (!Array.isArray(merged.lyricStyleRandomPool)) {
      merged.lyricStyleRandomPool = null
      dropped = true
    } else {
      var randomPool = merged.lyricStyleRandomPool.filter(function (id) {
        return typeof id === 'string' && id !== ''
      })
      if (randomPool.length === 0) {
        merged.lyricStyleRandomPool = null
        dropped = true
      } else if (randomPool.length !== merged.lyricStyleRandomPool.length) {
        merged.lyricStyleRandomPool = randomPool
        dropped = true
      }
    }
  }
  // The player page switched from the old ambient/flow backdrop to Folia's six shell
  // backgrounds; a stored old id falls back to Folia's default (latent).
  var foliaBackgrounds = ['common', 'monet', 'nomand', 'latent', 'sora', 'url', 'none']
  if (foliaBackgrounds.indexOf(merged.bgMode) < 0) merged.bgMode = 'latent'
  // The old "lyric order" switch is gone: Folia's local/online priority decides, and the
  // sidecar always outranks the embedded lyric. A stored `lyricOrder` is simply ignored.
  delete merged.lyricOrder
  if (['off', 'auto', 'track', 'album'].indexOf(merged.replayGainMode) < 0) {
    merged.replayGainMode = merged.normalizeVolume === false ? 'off' : 'auto'
  }
  // The classic lyric list is gone: every style is a Folia renderer whose typography
  // inputs are multipliers, so the old px-based keys have no reader. The relative
  // translation size is gone too — one text-size control, translation at Folia's 90%.
  // Drop them once instead of leaving stored values that look like they still do something.
  var deadLyricKeys = ['lyricSize', 'lyricGap', 'lyricBlur', 'lyricAlign', 'npLayoutV2', 'lyricAutoWordSegmentation', 'translationScale', 'lyricsFontScale']
  deadLyricKeys.forEach(function (key) {
    if (Object.prototype.hasOwnProperty.call(merged, key)) {
      delete merged[key]
      dropped = true
    }
  })
  return dropped
}

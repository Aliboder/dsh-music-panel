/**
 * 偏好读写：localStorage 迁移、清洗、键清单与保存。
 */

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
  var dropped = false
  deadLyricKeys.forEach(function (key) {
    if (Object.prototype.hasOwnProperty.call(merged, key)) {
      delete merged[key]
      dropped = true
    }
  })
  // Folia monet tuning: visibility, portrait and audio options.
  var monetDefaults = PREF_DEFAULTS.monetTuning
  var storedMonet = merged.monetTuning && typeof merged.monetTuning === 'object' ? merged.monetTuning : {}
  function monetNumber(key, min, max) {
    var value = Number(storedMonet[key])
    return isFinite(value) ? Math.min(max, Math.max(min, value)) : monetDefaults[key]
  }
  function monetVisibility(key) {
    return ['auto', 'always', 'hidden'].indexOf(storedMonet[key]) >= 0 ? storedMonet[key] : 'auto'
  }
  merged.monetTuning = {
    keywordColoringEnabled: storedMonet.keywordColoringEnabled !== false,
    showDescription: storedMonet.showDescription !== false,
    customDescription: typeof storedMonet.customDescription === 'string' ? storedMonet.customDescription.slice(0, 80) : '',
    descriptionVisibility: monetVisibility('descriptionVisibility'),
    showAudioVisualization: storedMonet.showAudioVisualization !== false,
    audioStyle: storedMonet.audioStyle === 'line' ? 'line' : 'bar',
    fontScale: monetNumber('fontScale', 0.7, 1.5),
    portraitSource: ['cover', 'custom', 'none'].indexOf(storedMonet.portraitSource) >= 0 ? storedMonet.portraitSource : 'cover',
    portraitOffsetX: monetNumber('portraitOffsetX', -150, 0),
    portraitStyle: storedMonet.portraitStyle === 'rectangular' ? 'rectangular' : 'square',
    showPortraitDragHanger: storedMonet.showPortraitDragHanger !== false,
    portraitHangerVisibility: monetVisibility('portraitHangerVisibility'),
    mirrorLayout: storedMonet.mirrorLayout === true,
  }
  // Folia pendolo tuning: arc geometry and small display options.
  var pendoloDefaults = PREF_DEFAULTS.pendoloTuning
  var storedPendolo = merged.pendoloTuning && typeof merged.pendoloTuning === 'object' ? merged.pendoloTuning : {}
  function pendoloNumber(key, min, max) {
    var value = Number(storedPendolo[key])
    return isFinite(value) ? Math.min(max, Math.max(min, value)) : pendoloDefaults[key]
  }
  merged.pendoloTuning = {
    arcRadius: pendoloNumber('arcRadius', 0.25, 0.8),
    arcAngleDeg: pendoloNumber('arcAngleDeg', 40, 160),
    wheelCenterX: pendoloNumber('wheelCenterX', -0.2, 0.4),
    wheelCenterY: pendoloNumber('wheelCenterY', 0.2, 0.8),
    tickSnappiness: pendoloNumber('tickSnappiness', 0.5, 2),
    activeScale: pendoloNumber('activeScale', 1, 1.6),
    showGearDecor: ['none', 'subtle', 'full'].indexOf(storedPendolo.showGearDecor) >= 0 ? storedPendolo.showGearDecor : 'subtle',
    showCenterGradient: storedPendolo.showCenterGradient !== false,
    showCoverOnWatchFace: storedPendolo.showCoverOnWatchFace === true,
    enableLineGlow: storedPendolo.enableLineGlow === true,
    tiltDeg: pendoloNumber('tiltDeg', -70, 70),
    tiltAxisDeg: pendoloNumber('tiltAxisDeg', -90, 90),
    parallaxDepth: pendoloNumber('parallaxDepth', 0, 2),
    hubView: storedPendolo.hubView === true,
    hubViewHeight: pendoloNumber('hubViewHeight', 0.4, 3),
    hubViewBack: pendoloNumber('hubViewBack', 0.2, 3),
    mirrorLayout: storedPendolo.mirrorLayout === true,
  }
  // Folia nebbia tuning: window/glass choices and the handwriting/mist core.
  var nebbiaDefaults = PREF_DEFAULTS.nebbiaTuning
  var storedNebbia = merged.nebbiaTuning && typeof merged.nebbiaTuning === 'object' ? merged.nebbiaTuning : {}
  function nebbiaNumber(key, min, max) {
    var value = Number(storedNebbia[key])
    return isFinite(value) ? Math.min(max, Math.max(min, value)) : nebbiaDefaults[key]
  }
  function nebbiaChoice(key, choices) {
    return choices.indexOf(storedNebbia[key]) >= 0 ? storedNebbia[key] : nebbiaDefaults[key]
  }
  function nebbiaList(key, choices, fallback, minOne) {
    var picked = Array.isArray(storedNebbia[key]) ? choices.filter(function (item) { return storedNebbia[key].indexOf(item) >= 0 }) : []
    if (picked.length === 0 && minOne) return fallback.slice()
    return picked
  }
  var nebbiaAppear = nebbiaList('appear', ['write', 'fade', 'breath'], ['write', 'fade'], true)
  var nebbiaFade = nebbiaList('fade', ['fog', 'fingers'], ['fog'], true)
  var nebbiaLayouts = nebbiaList('layouts', ['ribbon', 'lines2', 'lines3', 'cross', 'pillar', 'header', 'badge', 'columns', 'orbit'], ['ribbon'], true)
  var nebbiaScenery = nebbiaList('scenery', ['spot', 'buildings', 'lights', 'cars', 'road'], ['spot', 'buildings', 'lights', 'cars', 'road'], false)
  merged.nebbiaTuning = {
    appear: nebbiaAppear,
    fade: nebbiaFade,
    layouts: nebbiaLayouts,
    scenery: nebbiaScenery,
    behind: nebbiaChoice('behind', ['night', 'aquarium', 'backdrop']),
    glass: nebbiaChoice('glass', ['rain', 'dew', 'snow']),
    rain: nebbiaChoice('rain', ['slant', 'straight', 'off']),
    credits: storedNebbia.credits !== false,
    jitter: nebbiaNumber('jitter', 0, 1.5),
    warp: nebbiaNumber('warp', 0, 1.5),
    mist: nebbiaNumber('mist', 0.2, 1),
    hold: nebbiaNumber('hold', 0, 6),
    refog: nebbiaNumber('refog', 0.5, 12),
    strokeWidth: nebbiaNumber('strokeWidth', 0.04, 0.16),
    writeSpeed: nebbiaNumber('writeSpeed', 0.4, 2.5),
    doodle: nebbiaNumber('doodle', 0, 1),
    busSpeed: nebbiaNumber('busSpeed', 0, 3),
    neon: nebbiaNumber('neon', 0, 2),
    spot: nebbiaNumber('spot', 0, 2),
    spotX: nebbiaNumber('spotX', 0, 1),
    rainHit: nebbiaNumber('rainHit', 0, 3),
    rainBig: nebbiaNumber('rainBig', 0, 2),
    bump: nebbiaNumber('bump', 0, 2.5),
    jellies: Math.round(nebbiaNumber('jellies', 0, 24)),
    jellySize: nebbiaNumber('jellySize', 0.5, 1.8),
    bubbles: nebbiaNumber('bubbles', 0, 1),
    dew: nebbiaNumber('dew', 0, 1.5),
    dewSize: nebbiaNumber('dewSize', 0.5, 2),
    dewGlint: nebbiaNumber('dewGlint', 0, 2),
    snow: nebbiaNumber('snow', 0, 3),
    snowSize: nebbiaNumber('snowSize', 0.5, 2),
    snowMelt: nebbiaNumber('snowMelt', 0.25, 3),
  }
  // Folia tempera tuning: camera, print passes and colour mode.
  var temperaDefaults = PREF_DEFAULTS.temperaTuning
  var storedTempera = merged.temperaTuning && typeof merged.temperaTuning === 'object' ? merged.temperaTuning : {}
  function temperaNumber(key, min, max) {
    var value = Number(storedTempera[key])
    return isFinite(value) ? Math.min(max, Math.max(min, value)) : temperaDefaults[key]
  }
  function temperaSwitch(key, fallback) {
    return typeof storedTempera[key] === 'boolean' ? storedTempera[key] : fallback
  }
  merged.temperaTuning = {
    layerImages: Array.isArray(storedTempera.layerImages) ? storedTempera.layerImages : [],
    layerImageDepth: storedTempera.layerImageDepth === 'front' ? 'front' : 'back',
    layerImageFrequency: isFinite(Number(storedTempera.layerImageFrequency)) ? Math.min(1, Math.max(0, Number(storedTempera.layerImageFrequency))) : 1,
    cameraIntensity: temperaNumber('cameraIntensity', 0, 2),
    glyphMotion: temperaNumber('glyphMotion', 0, 2),
    wholeLineLyrics: temperaSwitch('wholeLineLyrics', false),
    glyphSettleStretch: temperaNumber('glyphSettleStretch', 0, 1),
    depthOfField: temperaNumber('depthOfField', 0, 2),
    depthPan: temperaNumber('depthPan', 0, 2),
    glyphDepth: temperaNumber('glyphDepth', 0, 2),
    temperaColorMode: ['duo', 'mono', 'gradient'].indexOf(storedTempera.temperaColorMode) >= 0 ? storedTempera.temperaColorMode : 'duo',
    showBlocks: temperaSwitch('showBlocks', true),
    showDecor: temperaSwitch('showDecor', true),
    showCornerMarks: temperaSwitch('showCornerMarks', true),
    textInversion: temperaSwitch('textInversion', true),
    enableTransitions: temperaSwitch('enableTransitions', true),
    textureResolution: temperaNumber('textureResolution', 0.5, 4),
    postProcessEnabled: temperaSwitch('postProcessEnabled', true),
    postProcessTextureCompression: temperaSwitch('postProcessTextureCompression', false),
    postProcessGrain: temperaNumber('postProcessGrain', 0, 1),
    postProcessContrast: temperaNumber('postProcessContrast', 0, 1),
    postProcessRgbShift: temperaNumber('postProcessRgbShift', 0, 1),
    postProcessVignette: temperaNumber('postProcessVignette', 0, 2),
    postProcessLensDistortion: temperaNumber('postProcessLensDistortion', 0, 2),
  }
  // Folia diorama tuning: camera, particles and follow-singing effects.
  var dioramaDefaults = PREF_DEFAULTS.dioramaTuning
  var storedDiorama = merged.dioramaTuning && typeof merged.dioramaTuning === 'object' ? merged.dioramaTuning : {}
  function dioramaNumber(key, min, max) {
    var value = Number(storedDiorama[key])
    return isFinite(value) ? Math.min(max, Math.max(min, value)) : dioramaDefaults[key]
  }
  function dioramaSwitch(key, fallback) {
    return typeof storedDiorama[key] === 'boolean' ? storedDiorama[key] : fallback
  }
  merged.dioramaTuning = {
    geometryVisibility: Object.assign({}, dioramaDefaults.geometryVisibility, storedDiorama.geometryVisibility && typeof storedDiorama.geometryVisibility === 'object' ? storedDiorama.geometryVisibility : {}),
    cameraSpeed: dioramaNumber('cameraSpeed', 0.55, 1.85),
    motionAmount: dioramaNumber('motionAmount', 0.4, 1.6),
    audioReactivity: dioramaNumber('audioReactivity', 0, 1.5),
    particleDensity: Math.round(dioramaNumber('particleDensity', 32, 2048)),
    particleScale: dioramaNumber('particleScale', 0.5, 2),
    particleGlowEnabled: dioramaSwitch('particleGlowEnabled', true),
    particleGlowIntensity: dioramaNumber('particleGlowIntensity', 0, 1.5),
    showParticles: dioramaSwitch('showParticles', true),
    backgroundParticleCircumference: Math.round(dioramaNumber('backgroundParticleCircumference', 4, 64)),
    backgroundParticleRadial: Math.round(dioramaNumber('backgroundParticleRadial', 1, 8)),
    glowEnabled: dioramaSwitch('glowEnabled', true),
    glowIntensity: dioramaNumber('glowIntensity', 0.1, 1.5),
    soulEnabled: dioramaSwitch('soulEnabled', true),
    soulIntensity: dioramaNumber('soulIntensity', 0.1, 1.5),
    soulActiveEnabled: dioramaSwitch('soulActiveEnabled', dioramaDefaults.soulActiveEnabled === true),
    gradientEnabled: dioramaSwitch('gradientEnabled', dioramaDefaults.gradientEnabled === true),
    gradientIntensity: dioramaNumber('gradientIntensity', 0.1, 1.5),
    keywordColoringEnabled: dioramaSwitch('keywordColoringEnabled', true),
  }
  // Folia lumiere tuning: light field and effects; unknown enums fall back.
  var lumiereDefaults = PREF_DEFAULTS.lumiereTuning
  var storedLumiere = merged.lumiereTuning && typeof merged.lumiereTuning === 'object' ? merged.lumiereTuning : {}
  function lumiereNumber(key, min, max) {
    var value = Number(storedLumiere[key])
    return isFinite(value) ? Math.min(max, Math.max(min, value)) : lumiereDefaults[key]
  }
  function lumiereSwitch(key, fallback) {
    return typeof storedLumiere[key] === 'boolean' ? storedLumiere[key] : fallback
  }
  merged.lumiereTuning = {
    lightIntensity: lumiereNumber('lightIntensity', 0.3, 2),
    audioResponse: lumiereNumber('audioResponse', 0, 2),
    fogDensity: lumiereNumber('fogDensity', 0, 2),
    darkField: lumiereNumber('darkField', 0, 1),
    moteAmount: lumiereNumber('moteAmount', 0, 2),
    bloom: lumiereNumber('bloom', 0, 2),
    textBloom: lumiereNumber('textBloom', 0, 2),
    unlitOpacity: lumiereNumber('unlitOpacity', 0.05, 0.6),
    windowNeighbors: Math.round(lumiereNumber('windowNeighbors', 1, 2)),
    decay: lumiereNumber('decay', 0, 2),
    echo: lumiereNumber('echo', 0, 2),
    fogOctaves: Math.round(lumiereNumber('fogOctaves', 1, 8)),
    lineArt: lumiereSwitch('lineArt', true),
    frontBokeh: lumiereSwitch('frontBokeh', true),
    trails: lumiereSwitch('trails', true),
    hideTrails: lumiereSwitch('hideTrails', false),
    seamlessTransitions: lumiereSwitch('seamlessTransitions', true),
    overlayFrame: lumiereSwitch('overlayFrame', true),
    textOnly: lumiereSwitch('textOnly', false),
    keywordColors: lumiereSwitch('keywordColors', true),
    themeIcons: lumiereSwitch('themeIcons', true),
    themeColorMix: lumiereNumber('themeColorMix', 0, 1),
    renderQuality: ['full', 'balanced', 'low'].indexOf(storedLumiere.renderQuality) >= 0 ? storedLumiere.renderQuality : 'full',
  }
  // Folia machi tuning: scene/time/weather/camera and lens; quality uses the upstream default.
  var machiDefaults = PREF_DEFAULTS.machiTuning
  var storedMachi = merged.machiTuning && typeof merged.machiTuning === 'object' ? merged.machiTuning : {}
  function machiChoice(key, choices) {
    return choices.indexOf(storedMachi[key]) >= 0 ? storedMachi[key] : machiDefaults[key]
  }
  function machiNumber(key, min, max) {
    var value = Number(storedMachi[key])
    return isFinite(value) ? Math.min(max, Math.max(min, value)) : machiDefaults[key]
  }
  merged.machiTuning = {
    scene: machiChoice('scene', ['auto', 'konbini', 'station', 'kowloon']),
    timeOfDay: machiChoice('timeOfDay', ['auto', 'day', 'dusk', 'night']),
    weather: machiChoice('weather', ['auto', 'clear', 'rain', 'snow', 'fog']),
    camera: machiChoice('camera', ['default', 'custom']),
    motion: storedMachi.motion === true,
    motionSpeed: machiNumber('motionSpeed', 0.25, 3),
    aperture: machiNumber('aperture', 1.4, 16),
    dof: machiNumber('dof', 0, 2),
    dofRange: machiNumber('dofRange', 0.3, 3),
    tiltShift: machiNumber('tiltShift', 0, 1),
    focus: machiChoice('focus', ['center', 'lyrics', 'manual']),
    focusOffset: machiNumber('focusOffset', -10, 10),
    simulatedBeat: storedMachi.simulatedBeat !== false,
    views: Object.assign({}, machiDefaults.views, storedMachi.views && typeof storedMachi.views === 'object' ? storedMachi.views : {}),
    quality: Object.assign({}, machiDefaults.quality, storedMachi.quality && typeof storedMachi.quality === 'object' ? storedMachi.quality : {}),
  }
  // Folia sonnet tuning: ranges and switches from its resolve().
  var sonnetDefaults = PREF_DEFAULTS.sonnetTuning
  var storedSonnet = merged.sonnetTuning && typeof merged.sonnetTuning === 'object' ? merged.sonnetTuning : {}
  function sonnetNumber(key, min, max) {
    var value = Number(storedSonnet[key])
    return isFinite(value) ? Math.min(max, Math.max(min, value)) : sonnetDefaults[key]
  }
  function sonnetSwitch(key, fallback) {
    return typeof storedSonnet[key] === 'boolean' ? storedSonnet[key] : fallback
  }
  merged.sonnetTuning = {
    cameraIntensity: sonnetNumber('cameraIntensity', 0, 2),
    typographyMotion: sonnetNumber('typographyMotion', 0, 2),
    mgDensity: sonnetNumber('mgDensity', 0, 2),
    showOnlyText: sonnetSwitch('showOnlyText', false),
    showGuide: sonnetSwitch('showGuide', true),
    showBackgroundMg: sonnetSwitch('showBackgroundMg', true),
    showFixedGeo: sonnetSwitch('showFixedGeo', true),
    showGiantDecorativeText: sonnetSwitch('showGiantDecorativeText', true),
    showBackgroundDecor: sonnetSwitch('showBackgroundDecor', true),
    enableTransitions: sonnetSwitch('enableTransitions', true),
    outerFrameMode: ['none', 'frame', 'full'].indexOf(storedSonnet.outerFrameMode) >= 0 ? storedSonnet.outerFrameMode : 'full',
    textureResolution: sonnetNumber('textureResolution', 0.5, 4),
    postProcessEnabled: sonnetSwitch('postProcessEnabled', sonnetDefaults.postProcessEnabled === true),
    postProcessGrain: sonnetNumber('postProcessGrain', 0, 1),
    postProcessContrast: sonnetNumber('postProcessContrast', 0, 1),
    postProcessRgbShift: sonnetNumber('postProcessRgbShift', 0, 1),
    postProcessHalftone: sonnetNumber('postProcessHalftone', 0, 1),
    postProcessVignette: sonnetNumber('postProcessVignette', 0, 2),
    postProcessLensDistortion: sonnetNumber('postProcessLensDistortion', 0, 2),
    postProcessLensDispersion: sonnetNumber('postProcessLensDispersion', 0, 1),
  }
  // Folia cadenza tuning: font/width ratios plus motion and glow.
  var cadenzaDefaults = PREF_DEFAULTS.cadenzaTuning
  var storedCadenza = merged.cadenzaTuning && typeof merged.cadenzaTuning === 'object' ? merged.cadenzaTuning : {}
  function cadenzaNumber(key, min, max) {
    var value = Number(storedCadenza[key])
    return isFinite(value) ? Math.min(max, Math.max(min, value)) : cadenzaDefaults[key]
  }
  merged.cadenzaTuning = {
    fontScale: cadenzaNumber('fontScale', 0.7, 1.5),
    widthRatio: cadenzaNumber('widthRatio', 0.3, 1),
    motionAmount: cadenzaNumber('motionAmount', 0, 2),
    glowIntensity: cadenzaNumber('glowIntensity', 0, 2),
    beamIntensity: cadenzaNumber('beamIntensity', 0, 2),
  }
  // Folia hanabi tuning: numeric amounts clamp, switches default as upstream.
  var hanabiDefaults = PREF_DEFAULTS.hanabiTuning
  var storedHanabi = merged.hanabiTuning && typeof merged.hanabiTuning === 'object' ? merged.hanabiTuning : {}
  function hanabiNumber(key, min, max) {
    var value = Number(storedHanabi[key])
    return isFinite(value) ? Math.min(max, Math.max(min, value)) : hanabiDefaults[key]
  }
  merged.hanabiTuning = {
    renderQuality: ['full', 'balanced', 'low'].indexOf(storedHanabi.renderQuality) >= 0 ? storedHanabi.renderQuality : 'full',
    hanabiColorMode: ['theme', 'vivid', 'mixed'].indexOf(storedHanabi.hanabiColorMode) >= 0 ? storedHanabi.hanabiColorMode : hanabiDefaults.hanabiColorMode,
    sparkAmount: hanabiNumber('sparkAmount', 0, 2),
    ornamentAmount: hanabiNumber('ornamentAmount', 0, 2),
    textMotion: hanabiNumber('textMotion', 0, 2),
    blockOpacity: hanabiNumber('blockOpacity', 0, 1),
    riseSpeed: hanabiNumber('riseSpeed', 0, 2),
    spin: hanabiNumber('spin', 0, 2),
    ambient: hanabiNumber('ambient', 0, 2),
    glow: hanabiNumber('glow', 0, 2),
    bloom: hanabiNumber('bloom', 0, 2),
    chorusBloom: hanabiNumber('chorusBloom', 0, 2),
    launches: storedHanabi.launches !== false,
    overlayFrame: storedHanabi.overlayFrame !== false,
    textOnly: storedHanabi.textOnly === true,
    sky: hanabiNumber('sky', 0, 1),
    collage: hanabiNumber('collage', 0, 2),
  }
  // Folia claddagh tuning: angular/numeric ranges mirror the upstream resolve().
  var claddaghDefaults = PREF_DEFAULTS.claddaghTuning
  var storedCladdagh = merged.claddaghTuning && typeof merged.claddaghTuning === 'object' ? merged.claddaghTuning : {}
  function claddaghNumber(key, min, max) {
    var value = Number(storedCladdagh[key])
    return isFinite(value) ? Math.min(max, Math.max(min, value)) : claddaghDefaults[key]
  }
  merged.claddaghTuning = {
    focusScaleRatio: claddaghNumber('focusScaleRatio', 0, 1.5),
    radiusScale: claddaghNumber('radiusScale', 0.5, 1.5),
    ellipseTiltDeg: claddaghNumber('ellipseTiltDeg', 0, 60),
    showAxisLine: storedCladdagh.showAxisLine !== false,
    letterSpacingOffset: claddaghNumber('letterSpacingOffset', -5, 20),
    positionX: claddaghNumber('positionX', -40, 40),
    positionY: claddaghNumber('positionY', -40, 40),
    showTranslation: typeof storedCladdagh.showTranslation === 'boolean' ? storedCladdagh.showTranslation : claddaghDefaults.showTranslation === true,
    translationFontScale: claddaghNumber('translationFontScale', 0.5, 2),
    translationLetterSpacingOffset: claddaghNumber('translationLetterSpacingOffset', -5, 20),
  }
  // Folia fume tuning: numeric ranges clamp, camera mode falls back to smooth.
  var fumeDefaults = PREF_DEFAULTS.fumeTuning
  var storedFume = merged.fumeTuning && typeof merged.fumeTuning === 'object' ? merged.fumeTuning : {}
  function fumeNumber(key, min, max) {
    var value = Number(storedFume[key])
    return isFinite(value) ? Math.min(max, Math.max(min, value)) : fumeDefaults[key]
  }
  merged.fumeTuning = {
    hidePrintSymbols: storedFume.hidePrintSymbols === true,
    disableGeometricBackground: storedFume.disableGeometricBackground !== false,
    backgroundObjectOpacity: fumeNumber('backgroundObjectOpacity', 0, 1),
    textHoldRatio: fumeNumber('textHoldRatio', 0, 1),
    cameraTrackingMode: storedFume.cameraTrackingMode === 'stepped' ? 'stepped' : 'smooth',
    cameraSpeed: fumeNumber('cameraSpeed', 0.55, 1.85),
    glowIntensity: fumeNumber('glowIntensity', 0, 1.8),
    heroScale: fumeNumber('heroScale', 0.82, 1.32),
  }
  // Folia partita tuning: two staggers clamp to 0..180 and stay ordered.
  var partitaDefaults = PREF_DEFAULTS.partitaTuning
  var storedPartita = merged.partitaTuning && typeof merged.partitaTuning === 'object' ? merged.partitaTuning : {}
  var staggerA = Number(storedPartita.staggerMin)
  var staggerB = Number(storedPartita.staggerMax)
  if (!isFinite(staggerA)) staggerA = partitaDefaults.staggerMin
  if (!isFinite(staggerB)) staggerB = partitaDefaults.staggerMax
  merged.partitaTuning = {
    showGuideLines: storedPartita.showGuideLines !== false,
    useSemanticLayout: storedPartita.useSemanticLayout !== false,
    staggerMin: Math.min(180, Math.max(0, Math.min(staggerA, staggerB))),
    staggerMax: Math.min(180, Math.max(0, Math.max(staggerA, staggerB))),
    avoidOverlap: storedPartita.avoidOverlap === true,
  }
  // Folia tilt tuning: probabilities clamp to 0..1, unknown colour schemes fall back.
  var tiltDefaults = PREF_DEFAULTS.tiltTuning
  var storedTilt = merged.tiltTuning && typeof merged.tiltTuning === 'object' ? merged.tiltTuning : {}
  var tiltSplit = Number(storedTilt.splitProbability)
  var tiltStyle = Number(storedTilt.tiltStyleProbability)
  var tiltScheme = ['default', 'swap', 'accentAll', 'primaryAll'].indexOf(storedTilt.colorScheme) >= 0 ? storedTilt.colorScheme : tiltDefaults.colorScheme
  merged.tiltTuning = {
    splitProbability: isFinite(tiltSplit) ? Math.min(1, Math.max(0, tiltSplit)) : tiltDefaults.splitProbability,
    tiltStyleProbability: isFinite(tiltStyle) ? Math.min(1, Math.max(0, tiltStyle)) : tiltDefaults.tiltStyleProbability,
    colorScheme: tiltScheme,
  }
  // Folia's classic tuning is one stored object: a partial older value keeps the upstream defaults.
  var classicTuningDefaults = PREF_DEFAULTS.classicTuning
  var storedClassicTuning = merged.classicTuning
  merged.classicTuning = Object.assign({}, classicTuningDefaults, storedClassicTuning && typeof storedClassicTuning === 'object' ? storedClassicTuning : {})
  var classicFloat = Number(merged.classicTuning.breathingFloatMultiplier)
  var classicSpacing = Number(merged.classicTuning.wordSpacing)
  merged.classicTuning.enableWordRotation = merged.classicTuning.enableWordRotation !== false
  merged.classicTuning.useLegacyLayout = merged.classicTuning.useLegacyLayout === true
  merged.classicTuning.avoidOverlap = merged.classicTuning.avoidOverlap === true
  merged.classicTuning.breathingFloatMultiplier = isFinite(classicFloat) ? Math.min(2, Math.max(0, classicFloat)) : classicTuningDefaults.breathingFloatMultiplier
  merged.classicTuning.wordSpacing = isFinite(classicSpacing) ? Math.min(2, Math.max(0, classicSpacing)) : classicTuningDefaults.wordSpacing
  // Folia's per-style render override: keep a stored scale/antialias, otherwise follow global.
  var renderTuningKeys = ['fumeTuning', 'cadenzaTuning', 'hanabiTuning', 'sonnetTuning', 'monetTuning', 'lumiereTuning', 'dioramaTuning', 'temperaTuning', 'metaphorTuning', 'nebbiaTuning', 'pendoloTuning']
  renderTuningKeys.forEach(function (key) {
    var tuning = merged[key]
    if (tuning === null || typeof tuning !== 'object') return
    var storedRender = tuning.render && typeof tuning.render === 'object' ? tuning.render : {}
    var scale = storedRender.scale
    var antialias = storedRender.antialias
    tuning.render = {
      scale: scale === 'global' || [0.5, 0.75, 1, 1.5, 2].indexOf(Number(scale)) >= 0 ? (scale === 'global' ? 'global' : Number(scale)) : 'global',
      antialias: antialias === 'on' || antialias === 'off' ? antialias : 'global',
    }
  })
  var subtitleFontScale = Number(merged.subtitleFontScale)
  if (!isFinite(subtitleFontScale) || subtitleFontScale < 0.85 || subtitleFontScale > 1.4) {
    merged.subtitleFontScale = PREF_DEFAULTS.subtitleFontScale
  }
  var globalOffset = Number(merged.lyricGlobalOffsetMs)
  if (!isFinite(globalOffset)) globalOffset = PREF_DEFAULTS.lyricGlobalOffsetMs
  merged.lyricGlobalOffsetMs = Math.max(-2000, Math.min(2000, Math.round(globalOffset)))
  if (merged.queueAddBehavior !== 'next') merged.queueAddBehavior = 'append'
  // Before the switch existed, a positive seconds value was the switch itself. Fresh installs
  // (defaults above) stay off; old users keep exactly the state they had.
  var storedHadCrossfadeSwitch = parsed !== null && Object.prototype.hasOwnProperty.call(parsed, 'crossfadeEnabled')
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
  return merged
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

function savePrefs(patch) {
  var next = readPrefs()
  if (patch !== null && typeof patch === 'object') {
    Object.keys(patch).forEach(function (key) {
      next[key] = patch[key]
    })
  }
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(next))
  } catch (error) {
    // Private mode / quota: preferences are best effort.
  }
  if (prefsStore !== undefined) prefsStore.set(next)
  return next
}


// 与 Folia tune/tuning.ts 一致。启动时归一化偏好无需加载视觉包。
var MP_TUNE_CHARACTERS = ['original', 'chatgpt', 'claude', 'deepseek', 'gemini', 'folia', 'kimi', 'glm']
var MP_TUNE_SCENES = ['auto', 'flight', 'hills', 'room', 'snow']

/**
 * Folia 各歌词样式的 tuning 归一化：把存下来的值清洗回该样式的合法范围。
 *
 * 各组样式的范围/枚举各不相同，全部照上游
 * resolve() 的默认值来，属于「随上游变」的数据型代码；和读写偏好不是一条演进轴。
 *
 * @param {Record<string, unknown>} merged 已经合并过默认值的偏好对象（原地改写）
 * @param {Record<string, unknown>} [imported] 仅在恢复备份时传入，让迁移出的画质随所选样式提交
 */
function normalizeTuningPrefs(merged, imported) {
  // 旧播放页把覆盖写在 tuning.render。必须在重建 tuning 之前取出，
  // 旧档两处都有值时沿用当时真正生效的设置。之后两个入口共用一张表。
  var tools = mpLibraryTools()
  var source = imported || merged
  var overrides = Object.assign({}, merged.lyricStyleQuality)
  var migrated = false
  Object.keys(source).forEach(function (key) {
    var raw = source[key]
    if (!key.endsWith('Tuning') || !raw || typeof raw !== 'object') return
    var id = key.slice(0, -6)
    var render = raw.render
    if (!render && id === 'nebbia' && raw.resolution !== undefined) render = tools.normalizeNebbiaTuning(raw).render
    if (!render) return
    if (!source.lyricStyleQuality || !source.lyricStyleQuality[id]) {
      overrides[id] = tools.normalizeLyricRenderOverride(render)
      migrated = true
    }
    merged[key] = Object.assign({}, raw)
    delete merged[key].render
  })
  merged.lyricStyleQuality = overrides
  if (imported && migrated) imported.lyricStyleQuality = overrides
  var miro = merged.miroTuning || {}
  merged.miroTuning = {
    snowNight: miro.snowNight === true && miro.transparent !== true,
    swapTranslation: miro.swapTranslation === true,
    transparent: miro.transparent === true,
    keywordColors: miro.keywordColors !== false,
    themeColorMix: Number.isFinite(miro.themeColorMix) ? Math.max(0, Math.min(1, miro.themeColorMix)) : 1,
  }
  merged.lyricWordColors = merged.lyricWordColors !== false
  merged.lyricIcons = merged.lyricIcons !== false
  var tune = merged.tuneTuning || {}
  var tuneDefaults = PREF_DEFAULTS.tuneTuning
  merged.tuneTuning = {
    character: MP_TUNE_CHARACTERS.includes(tune.character) ? tune.character : tuneDefaults.character,
    scene: MP_TUNE_SCENES.includes(tune.scene) ? tune.scene : tuneDefaults.scene,
    keywordColors: typeof tune.keywordColors === 'boolean' ? tune.keywordColors : tuneDefaults.keywordColors,
  }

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
  // 直接复用面板的 Folia 存档规则。分辨率和抗锯齿已迁入上面的单样式覆盖表。
  function readStyle(key, read) {
    var raw = merged[key]
    var tuning = read(raw && typeof raw === 'object' ? raw : {})
    delete tuning.render
    merged[key] = tuning
  }
  // 镜台的上游读取器接受 Partial<DioramaTuning>。旧档和备份可能有错误类型，
  // 先排除非数字和错误的布尔值，避免 Math.min / Math.max 把 NaN 传给画布。
  function dioramaFields(raw, defaults) {
    var fields = {}
    if (!raw || typeof raw !== 'object') return fields
    Object.keys(defaults).forEach(function (key) {
      var value = raw[key]
      if (key === 'geometryVisibility') fields[key] = dioramaFields(value, defaults[key])
      else if (key === 'mode') {
        if (value === 'clouds' || value === 'corridor') fields[key] = value
      } else if (typeof value === typeof defaults[key] && (typeof value === 'boolean' || Number.isFinite(value))) {
        fields[key] = value
      }
    })
    return fields
  }
  readStyle('cappellaTuning', tools.resolveStoredCappellaTuning)
  readStyle('dioramaTuning', function (raw) {
    return tools.resolveStoredDioramaTuning(dioramaFields(raw, PREF_DEFAULTS.dioramaTuning))
  })
  readStyle('lumiereTuning', tools.normalizeLumiereTuning)
  readStyle('metaphorTuning', tools.normalizeMetaphorTuning)
  readStyle('pendoloTuning', tools.resolveStoredPendoloTuning)
  readStyle('nebbiaTuning', tools.normalizeNebbiaTuning)
  merged.nebbiaTuning.jellies = Math.round(merged.nebbiaTuning.jellies)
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
    handwriting: storedCadenza.handwriting === true,
    fontScale: cadenzaNumber('fontScale', 0.7, 1.5),
    widthRatio: cadenzaNumber('widthRatio', 0.3, 1),
    motionAmount: cadenzaNumber('motionAmount', 0, 2),
    glowIntensity: cadenzaNumber('glowIntensity', 0, 2),
    beamIntensity: 0, // 与 Folia cadenza/tuning.ts 一致，已移除的光束不再从旧档恢复。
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
    handwriting: storedFume.handwriting === true,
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
    handwriting: storedPartita.handwriting === true,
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
  merged.classicTuning.handwriting = merged.classicTuning.handwriting === true
  var classicFloat = Number(merged.classicTuning.breathingFloatMultiplier)
  var classicSpacing = Number(merged.classicTuning.wordSpacing)
  merged.classicTuning.enableWordRotation = merged.classicTuning.enableWordRotation !== false
  merged.classicTuning.useLegacyLayout = merged.classicTuning.useLegacyLayout === true
  merged.classicTuning.avoidOverlap = merged.classicTuning.avoidOverlap === true
  merged.classicTuning.breathingFloatMultiplier = isFinite(classicFloat) ? Math.min(2, Math.max(0, classicFloat)) : classicTuningDefaults.breathingFloatMultiplier
  merged.classicTuning.wordSpacing = isFinite(classicSpacing) ? Math.min(2, Math.max(0, classicSpacing)) : classicTuningDefaults.wordSpacing
}

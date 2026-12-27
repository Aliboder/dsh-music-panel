/**
 * 偏好默认值：所有持久化键的出厂值。
 */
/**
 * prefs: user preferences, persisted in localStorage.
 *
 * The playback engine calls `readPrefs()` / `savePrefs()` directly, so the
 * shape below must stay compatible with 0.11.1 (loop / order / volume /
 * resumeOnStart / rememberPerTrack / sleepTimerMinutes).
 */

var PREFS_KEY = 'music.prefs.v2'
var LEGACY_PREFS_KEY = 'dsh-music.prefs'

var PREF_DEFAULTS = {
  sortBy: 'title',
  sortDir: 'asc',
  /** Recent P3 search queries, newest first (max 8). */
  searchHistory: [],
  /**
   * Folia's `localLyricsPriority`: which lyric a local file shows when it has both
   * its own file lyric and a matched online one. 'local' keeps the file's own.
   */
  lyricLocalPriority: 'online',
  /** Folia's `preferredAlternativeLyricSource`: asked first when another source is searched. */
  lyricPreferredSource: 'kugouLite',
  /**
   * Folia's `keepProviderWordTiming`: a platform's own word-timed lyric is only replaced by
   * the preferred source, and only by a word-timed lyric; off, every source competes.
   */
  lyricKeepProviderWordTiming: true,
  /** Folia's device-wide lyric offset, added on top of the per-song one (limited to ±2000 ms). */
  lyricGlobalOffsetMs: 0,
  /** Folia's visualizer frame-rate cap: off | 60 | 90 | 120. */
  visualizerFrameRate: 'off',
  /** Folia's lyric canvas scale and antialias mode. */
  externalLyricsEnabled: false,
  lyricStyleQuality: {},
  lyricRenderScale: 1,
  lyricAntialias: 'auto',
  /** Cappella's Folia tuning and listener-owned assets. */
  cappellaTuning: { showEmoMessages: true, emojiPackSource: 'builtin', avatarSource: 'cover' },
  cappellaCustomEmojiImages: [],
  cappellaCustomAvatarImages: [],
  /** Folia's `subtitleOverlayBackground`: a soft halo behind the bottom subtitle line. */
  subtitleOverlayBackground: true,
  /** Folia's `localLyricFormatOrder`: which sidecar lyric file wins when several exist. */
  lyricFormatOrder: ['lrc', 'vtt', 'ttml', 'qrc', 'yrc', 'krc'],
  /** Preferred online audio level: standard | high | lossless | hires. */
  onlineQuality: 'standard',
  /** Native HiFi (mpv) output for local library and Navidrome; online stays on Web Audio. */
  hifiEnabled: false,
  hifiExclusive: true,
  hifiDevice: 'auto',
  hifiDsdMode: 'pcm',
  hifiSoftwareVolume: false,
  /**
   * Folia's `enableMediaCache`: cache a song's audio only after it was played through.
   * Off by default, exactly as upstream; reads use the cache either way.
   */
  onlineCacheEnabled: true,
  /** Folia's `mediaCacheLimitGb`: 1/2/5/10/20/50, 0 = no ceiling. */
  onlineCacheLimitGb: 5,
  waveEnabled: true,
  showTranslation: true,
  /** Ready-made line filters (Folia's preset ids) and free words that hide a line. */
  lyricFilterPresets: [],
  lyricFilterWords: '',
  /** Lyrics column width in the player page (px), dragged by the splitter. */
  npLyricWidth: 560,
  /** Gap between the album column and the lyrics column (px), editable in the player editor. */
  npPaneGap: 60,
  /** Animated flowing-light background on the player page. */
  npFlowBg: true,
  /** 外观: lyric style, Folia shell background and where the accent comes from (28-look.js). */
  lyricStyle: 'classic',
  lyricStyleChosen: false,
  /** Style ids in the random lyric pool; null means every real style (including 静止). */
  lyricStyleRandomPool: null,
  tuneTuning: { character: 'original', scene: 'auto', keywordColors: true },
  /** Folia classic's own tuning; defaults are the upstream DEFAULT_CLASSIC_TUNING. */
  miroTuning: { snowNight: false, swapTranslation: false, transparent: false, keywordColors: true, themeColorMix: 1 },
  nebbiaTuning: {
    directWrite: false,
    appear: ['write', 'fade'],
    fade: ['fog'],
    layouts: ['ribbon', 'lines2', 'lines3', 'cross', 'pillar', 'header', 'badge', 'columns', 'orbit'],
    scenery: ['spot', 'buildings', 'lights', 'cars', 'road'],
    behind: 'night',
    glass: 'rain',
    rain: 'slant',
    credits: true,
    jitter: 0.6,
    warp: 0.6,
    mist: 0.75,
    hold: 1.2,
    refog: 4,
    strokeWidth: 0.09,
    writeSpeed: 1,
    doodle: 0.3,
    busSpeed: 1,
    neon: 1,
    spot: 0.5,
    spotX: 0.8,
    rainHit: 1,
    rainBig: 1,
    bump: 1,
    jellies: 16,
    jellySize: 1,
    bubbles: 0.6,
    dew: 1,
    dewSize: 1,
    dewGlint: 1,
    snow: 1,
    snowSize: 1,
    snowMelt: 1,
    snowGroundMelt: 1,
    snowGroundLight: 0.55,
  },
  /** Folia metaphor's tuning; defaults mirror DEFAULT_METAPHOR_TUNING. */
  metaphorTuning: {
    cutPace: 1,
    cameraMotion: 1,
    flow: 1,
    blobs: 1,
    halftone: 1,
    grain: 1,
    negative: true,
    flip: false,
    keywordColors: false,
    transitions: true,
  },
  temperaLayerImageAssets: [],
  temperaTuning: {
    layerImages: [],
    layerImageDepth: 'back',
    layerImageFrequency: 0.6,
    cameraIntensity: 1,
    glyphMotion: 1,
    wholeLineLyrics: false,
    glyphSettleStretch: 0.5,
    depthOfField: 1,
    depthPan: 1,
    glyphDepth: 1,
    temperaColorMode: 'duo',
    showBlocks: true,
    showDecor: true,
    showCornerMarks: true,
    textInversion: true,
    enableTransitions: true,
    textureResolution: 1.5,
    postProcessEnabled: true,
    postProcessTextureCompression: false,
    postProcessGrain: 0.2,
    postProcessContrast: 0,
    postProcessRgbShift: 0,
    postProcessVignette: 0.85,
    postProcessLensDistortion: 0.3,
  },
  dioramaTuning: {
    geometryVisibility: { enabled: true, mode: 'clouds', strands: true, blobs: true, ribbons: true, rings: true },
    cameraSpeed: 1,
    motionAmount: 1,
    audioReactivity: 1,
    particleDensity: 576,
    particleScale: 1,
    particleGlowEnabled: true,
    particleGlowIntensity: 0.65,
    showParticles: true,
    backgroundParticleCircumference: 28,
    backgroundParticleRadial: 2,
    glowEnabled: true,
    glowIntensity: 1,
    soulEnabled: true,
    soulIntensity: 1,
    soulActiveEnabled: false,
    gradientEnabled: false,
    gradientIntensity: 1,
    keywordColoringEnabled: true,
  },
  // 时计（Folia 的 pendolo）的出厂调参。2026-11 按用户调好的手感定为默认：
  // 弧更平、指针回弹更快、当前字更大、整盘微倾。
  pendoloTuning: {
    arcRadius: 0.42,
    arcAngleDeg: 100,
    wheelCenterX: 0,
    wheelCenterY: 0.5,
    tickSnappiness: 2,
    activeScale: 1.25,
    showGearDecor: 'subtle',
    showCenterGradient: true,
    showCoverOnWatchFace: false,
    enableLineGlow: false,
    tiltDeg: 0,
    tiltAxisDeg: 0,
    parallaxDepth: 1,
    hubView: false,
    hubViewHeight: 1.4,
    hubViewBack: 1.2,
    mirrorLayout: false,
  },
  lumiereTuning: {
    lightIntensity: 1,
    audioResponse: 1,
    fogDensity: 1,
    darkField: 0.75,
    moteAmount: 1,
    bloom: 1,
    textBloom: 1,
    unlitOpacity: 0.22,
    windowNeighbors: 2,
    decay: 1,
    echo: 1,
    fogOctaves: 5,
    lineArt: true,
    frontBokeh: true,
    trails: true,
    hideTrails: false,
    seamlessTransitions: true,
    overlayFrame: true,
    textOnly: false,
    keywordColors: true,
    themeIcons: true,
    themeColorMix: 0.3,
    renderQuality: 'full',
  },
  machiTuning: {
    scene: 'auto',
    views: {
      konbini: { azimuth: 0, elevation: 0, zoom: 1, panX: 0, panZ: 0 },
      station: { azimuth: 0, elevation: 0, zoom: 1, panX: 0, panZ: 0 },
      kowloon: { azimuth: 0, elevation: 0, zoom: 1, panX: 0, panZ: 0 },
    },
    quality: { renderScale: 'global', antialias: 'global', shadows: 'high', reflections: 'high', glow: true, adaptive: true, revision: 2 },
    timeOfDay: 'auto',
    weather: 'auto',
    camera: 'default',
    motion: false,
    motionSpeed: 1,
    aperture: 8,
    dof: 1,
    dofRange: 1,
    tiltShift: 0.3,
    focus: 'center',
    focusOffset: 0,
    simulatedBeat: true,
  },
  monetPortraitImage: null,
  monetBackgroundImage: null,
  monetTuning: {
    customDescription: '',
    keywordColoringEnabled: true,
    showDescription: true,
    descriptionVisibility: 'auto',
    showAudioVisualization: true,
    audioStyle: 'bar',
    fontScale: 1.2,
    portraitSource: 'cover',
    portraitOffsetX: 0,
    portraitStyle: 'square',
    showPortraitDragHanger: true,
    portraitHangerVisibility: 'auto',
    mirrorLayout: false,
  },
  sonnetTuning: {
    cameraIntensity: 1,
    typographyMotion: 1,
    mgDensity: 1,
    showOnlyText: false,
    showGuide: true,
    showBackgroundMg: true,
    showFixedGeo: true,
    showGiantDecorativeText: true,
    showBackgroundDecor: true,
    enableTransitions: true,
    outerFrameMode: 'full',
    textureResolution: 1.5,
    postProcessEnabled: false,
    postProcessGrain: 0.2,
    postProcessContrast: 0,
    postProcessRgbShift: 0,
    postProcessHalftone: 0,
    postProcessVignette: 0.85,
    postProcessLensDistortion: 0.3,
    postProcessLensDispersion: 0.6,
  },
  cadenzaTuning: {
    handwriting: false,
    fontScale: 1.12,
    widthRatio: 0.72,
    motionAmount: 1,
    glowIntensity: 1,
    beamIntensity: 0,
  },
  hanabiTuning: {
    renderQuality: 'full',
    hanabiColorMode: 'mixed',
    sparkAmount: 1,
    ornamentAmount: 1,
    textMotion: 1,
    blockOpacity: 1,
    riseSpeed: 1,
    spin: 1,
    ambient: 1,
    glow: 1,
    bloom: 0.8,
    chorusBloom: 1.3,
    launches: true,
    overlayFrame: true,
    textOnly: false,
    sky: 0.85,
    collage: 1,
  },
  claddaghTuning: {
    focusScaleRatio: 0.65,
    radiusScale: 1,
    ellipseTiltDeg: 45,
    showAxisLine: true,
    letterSpacingOffset: 0,
    positionX: 0,
    positionY: 0,
    showTranslation: false,
    translationFontScale: 1,
    translationLetterSpacingOffset: 0,
  },
  fumeTuning: {
    handwriting: false,
    hidePrintSymbols: false,
    disableGeometricBackground: true,
    backgroundObjectOpacity: 0.5,
    textHoldRatio: 1,
    cameraTrackingMode: 'smooth',
    cameraSpeed: 1,
    glowIntensity: 1,
    heroScale: 1,
  },
  partitaTuning: {
    handwriting: false,
    showGuideLines: true,
    useSemanticLayout: true,
    staggerMin: 20,
    staggerMax: 100,
    avoidOverlap: false,
  },
  tiltTuning: {
    splitProbability: 0.75,
    tiltStyleProbability: 0.35,
    colorScheme: 'default',
  },
  classicTuning: {
    handwriting: false,
    enableWordRotation: true,
    breathingFloatMultiplier: 1,
    useLegacyLayout: false,
    wordSpacing: 0.7,
    avoidOverlap: false,
  },
  /** Folia's calm/normal/chaotic chip (used by the styles' animation tuning). */
  lyricIntensity: 'normal',
  /**
   * Folia's `autoUseBestLyric`: when the platform's own lyric has no word-level timing,
   * ask the other lyric sources for a matched word-by-word one. On by default there too.
   */
  autoUseBestLyric: true,
  /**
   * Folia 的 `subtitleFontScale`：译文（以及样式里的下一句字幕）字号倍率，默认 1，
   * 上下限 0.85–1.4
   */
  lyricsFontScale: 1,
  subtitleFontScale: 1,
  subtitleContentMode: 'translation',
  subtitleOverlayLayout: 'auto',
  subtitleOverlayOpacity: 0.6,
  subtitleUpcomingLyricsBlur: true,
  showHarmonySubtitle: true,
  harmonySubtitleBackground: true,
  visualizerOpacity: 1,
  hideTranslationSubtitle: false,
  lyricFontStyle: 'sans',
  lyricFontWeight: null,
  lyricFontFamily: null,
  lyricFontFallbackFamilies: [],
  subtitleFontInheritsLyrics: true,
  subtitleFontStyle: 'sans',
  subtitleFontWeight: null,
  subtitleFontFamily: null,
  subtitleFontFallbackFamilies: [],
  lyricBeatCachedOnly: false,
  lyricBeatEnabled: false,
  lyricBeatStrength: 1,
  lyricBeatEffects: {},
  lyricColorMode: 'dark',
  lyricWordColors: true,
  lyricIcons: true,
  lyricThemeIcon: 'auto',
  /** 在线平台底层换新提示的确认版本：勾选「不再显示」后写入当前 notice id。 */
  onlineRelaunchNoticeAck: '',
  bgMode: 'latent',
  bgCoverOnly: false,
  /** Latent background layers: pixel dithering, fluid mesh, or both. */
  latentDisplayMode: 'both',
  latentColorSource: 'cover-theme',
  /** URL for the Folia "url" (embedded) background. */
  bgUrl: '',
  bgUrls: [],
  bgUrlSelectedId: null,
  commonBackgroundTuning: {},
  nomandBackgroundTuning: {},
  monetBackgroundTuning: {},
  latentBackgroundTuning: {},
  soraBackgroundTuning: {},
  themeSource: 'default',
  themeAccent: '',
  /** Ambient backdrop motion (blurred cover). */
  npAmbientOn: true,
  npAmbientDrift: 300,
  npAmbientSpeed: 400,
  npBeatSensitivity: 200,
  npBeatAmount: 300,
  composerLyrics: true,
  composerTranslation: true,
  composerFloatLongWords: false,
  /** 输入框歌词高亮色：'' 用主题默认，'follow' 跟随封面主题色，或 #rrggbb。 */
  composerLyricColor: '',
  /**
   * The composer seat: one list button beside the chat input that opens the queue.
   * Off removes the seat, not just its content; the lyric strip keeps `composerLyrics`.
   */
  composerListButton: true,
  /** 待机全屏：长时间没有操作时，用当前歌词样式盖住 DSH（第一次输入只用来退出）。 */
  idleLyricsEnabled: false,
  /** 待机触发延时（秒）：1–600，默认 30。 */
  idleLyricsDelaySec: 30,
  /** 聊天背景：播放时在会话正文后方画同一个歌词舞台。 */
  chatLyricsBackgroundEnabled: false,
  chatLyricsFrameRate: 'off',
  volume: 1,
  audioOutputDeviceId: '',
  trackClickPlaysFilteredOnly: false,
  playbackFade: false,
  /** Player chrome auto-hide is the plugin default; the control can pin it visible. */
  autoHidePlayerChrome: true,
  /** Default follows the plugin's auto-hide request; the control still allows always-visible. */
  playerChromeVisibilityMode: 'auto-hide',
  /** Idle seconds before the player chrome hides (1–5). */
  playerChromeAutoHideSeconds: 3,
  playerChromeModeChosen: false,
  // Writing a real play to a music account is opt-in, as Folia's scrobble switch is.
  playbackReports: false,
  navidromeReports: false,
  /** Folia's voice-input pause: Windows microphone capture pauses playback. */
  voiceInputPause: false,
  /** External TTS/voice plugins may duck the music through the audio-focus API. */
  audioFocusDucking: true,
  /** Remaining volume while ducked (0.3 = 30%). */
  audioFocusDuckLevel: 0.3,
  /** Duck/release ramp in milliseconds. */
  audioFocusFadeMs: 300,
  /** Folia's replay-gain choice; `normalizeVolume` is the legacy on/off form. */
  replayGainMode: 'off',
  /** 播放模式：顺序播放 / 单曲循环 / 随机播放（一颗按钮轮转）。 */
  playMode: 'sequence',
  /** 旧字段，只用于迁移到 playMode。 */
  loop: 'none',
  resumeOnStart: true,
  sleepTimerMinutes: 0,
  sleepDeadline: 0,
  autoResume: false,
  rememberPerTrack: false,
  normalizeVolume: false,
  eqEnabled: false,
  eqPreset: 'flat',
  eqBands: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  eqEffects: {
    highpass: 20,
    lowpass: 20000,
    drive: 0,
    crush: 0,
    wow: 0,
    noise: 0,
    width: 1,
    space: 0,
    punch: 0,
  },
  /** Written on the first EQ change; an empty value means "old band grid". */
  eqLayout: '',
  eqDevice: '',
  eqSlots: [
    { bands: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], effects: {} },
    { bands: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], effects: {} },
  ],
  /** Folia's automix/crossfade switch, kept apart from the maximum overlap. */
  crossfadeEnabled: false,
  automixEnabled: false,
  /** Folia's `crossfadeMaxSec`: the upper bound of the automatic overlap. */
  crossfadeSeconds: 5,
  /** Folia's `queueAddBehavior`: where 「加入队列」 puts a song, after the current one or at the end. */
  queueAddBehavior: 'append',
  /** Folia's `autoSkipUnplayable`: a track that cannot be played is skipped instead of stopping. */
  autoSkipUnplayable: false,
  /** Folia's `shuffleRoundNoRepeat`: a shuffled queue is re-shuffled for every round. */
  shuffleRoundNoRepeat: false,
  /** Keep the screen awake while a song plays (Wake Lock, where the host offers it). */
  preventSleepDuringPlayback: false,
  onlinePlaylistSort: 'source',
  onboardingDone: true,
}

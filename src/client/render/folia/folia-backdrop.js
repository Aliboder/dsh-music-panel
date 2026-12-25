// VisualizerRenderer 按 entry.background 和 tuning 决定是否绘制及如何覆盖共用背景。
/** Modes the player sheet offers; ids match Folia's registry. */
var FOLIA_BG_NONE = 'none'

function foliaBackgroundConfig(mode, url, transparent, latentDisplayMode, latentColorSource) {
  if (FOLIA_BG === null) return null
  var resolved = mode === FOLIA_BG_NONE ? FOLIA_BG.DEFAULT_VISUALIZER_BACKGROUND_MODE : mode
  var items = typeof url === 'string' && url.trim() !== ''
    ? [{ id: 'custom', url: url.trim(), note: '' }]
    : []
  return {
    mode: resolved,
    transparent: transparent === true || mode === FOLIA_BG_NONE,
    common: {
      useCoverColorBg: true,
      opacity: 0.75,
      disableGeometricBackground: false,
      disableVignette: false,
    },
    latent: {
      tuning: Object.assign({}, FOLIA_BG.DEFAULT_LATENT_BACKGROUND_TUNING, {
        displayMode: latentDisplayMode === 'dithering' || latentDisplayMode === 'mesh'
          ? latentDisplayMode
          : 'both',
        colorSource: latentColorSource === 'cover-only' ? 'cover-only' : 'cover-theme',
      }),
    },
    monet: { tuning: FOLIA_BG.DEFAULT_MONET_BACKGROUND_TUNING },
    nomand: { tuning: FOLIA_BG.DEFAULT_NOMAND_BACKGROUND_TUNING },
    sora: { tuning: FOLIA_BG.DEFAULT_SORA_BACKGROUND_TUNING },
    url: { items: items, selectedId: items.length > 0 ? 'custom' : null },
  }
}

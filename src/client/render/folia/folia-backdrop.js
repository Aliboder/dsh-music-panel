// VisualizerRenderer 按 entry.background 和 tuning 决定是否绘制及如何覆盖共用背景。
var FOLIA_BG_NONE = 'none'

function foliaBackgroundConfig(mode, url, transparent, latentDisplayMode, latentColorSource, prefs) {
  if (!FOLIA_BG) return null
  prefs = prefs || {}
  var resolved = mode === FOLIA_BG_NONE ? FOLIA_BG.DEFAULT_VISUALIZER_BACKGROUND_MODE : mode
  var items = Array.isArray(prefs.bgUrls) ? prefs.bgUrls.map(FOLIA_BG.sanitizeUrlBackgroundItem).filter(Boolean) : []
  if (!items.length && typeof url === 'string' && url.trim()) {
    var legacy = FOLIA_BG.sanitizeUrlBackgroundItem({ id: 'custom', url: url })
    if (legacy) items.push(legacy)
  }
  var selected = items.find(function (item) { return item.id === prefs.bgUrlSelectedId }) || items[0]
  var common = prefs.commonBackgroundTuning || {}
  return {
    mode: resolved,
    transparent: transparent === true || mode === FOLIA_BG_NONE,
    customImage: prefs.monetBackgroundImage && prefs.monetBackgroundImage.url ? prefs.monetBackgroundImage : null,
    common: {
      useCoverColorBg: common.useCoverColorBg !== false,
      opacity: Number.isFinite(common.opacity) ? Math.max(0, Math.min(1, common.opacity)) : 0.75,
      disableGeometricBackground: common.disableGeometricBackground === true,
      disableVignette: common.disableVignette === true,
    },
    latent: {
      tuning: FOLIA_BG.resolveStoredLatentBackgroundTuning(Object.assign({}, prefs.latentBackgroundTuning, {
        displayMode: latentDisplayMode,
        colorSource: latentColorSource,
      })),
    },
    monet: { tuning: FOLIA_BG.resolveStoredMonetBackgroundTuning(prefs.monetBackgroundTuning || {}) },
    nomand: { tuning: FOLIA_BG.resolveStoredNomandBackgroundTuning(prefs.nomandBackgroundTuning || {}) },
    sora: { tuning: { blank: !!prefs.soraBackgroundTuning && prefs.soraBackgroundTuning.blank === true } },
    url: { items: items, selectedId: selected ? selected.id : null },
  }
}

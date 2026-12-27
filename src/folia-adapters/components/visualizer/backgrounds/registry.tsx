// 替身上游：src/components/visualizer/backgrounds/registry.tsx
// 仅供 Studio。DSH 的「空」关闭共用背景，Folia 的「空」对应插件的「星空」。
import * as folia from '../../../../../folia/src/components/visualizer/backgrounds/registry'

export { DEFAULT_VISUALIZER_BACKGROUND_MODE } from '../../../../../folia/src/components/visualizer/backgrounds/registry'
const none = {
  mode: 'none', order: 100, labelKey: 'sheet.foliaBgNone', labelFallback: 'None',
  glyph: <><circle cx="12" cy="12" r="8" /><path d="M6.5 17.5 17.5 6.5" /></>,
  render: () => null,
}

export const VISUALIZER_BACKGROUND_REGISTRY = [...folia.VISUALIZER_BACKGROUND_REGISTRY, none]
export const VISUALIZER_BACKGROUND_MODE_IDS = VISUALIZER_BACKGROUND_REGISTRY.map(entry => entry.mode)
export const hasVisualizerBackgroundMode = (mode: unknown) => mode === 'none' || folia.hasVisualizerBackgroundMode(mode)
export const getVisualizerBackgroundRegistryEntry = (mode: string) =>
  mode === 'none' ? none : folia.getVisualizerBackgroundRegistryEntry(mode)
export const getVisualizerBackgroundModeLabel = (mode: string, t: (key: string) => string) => {
  if (mode === 'none') return t(none.labelKey)
  if (mode === 'sora') return t('sheet.foliaBgSora')
  return folia.getVisualizerBackgroundModeLabel(mode, t)
}

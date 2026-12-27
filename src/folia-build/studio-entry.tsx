export { default as VisPlayground } from '../../folia/src/components/visualizer/window/VisPlayground'
export { VISUALIZER_REGISTRY } from '../../folia/src/components/visualizer/registry'
export { getStoredVisualizerTunings } from '../../folia/src/components/visualizer/tuningRegistry'
export { default as css } from '../../folia/src/components/modal/settings/kit/kit.css'
export { StudioContext } from '../folia-adapters/shims/studio'
import { VISUALIZER_REGISTRY } from '../../folia/src/components/visualizer/registry'

import { Group } from '../../folia/src/components/modal/settings/kit'
import { SliderRow, percent } from '../../folia/src/components/visualizer/panelRows'

declare const studioHost: any
// DSH 旧外观页的两个精确位置值。复用原版滑杆和草稿提交流程，也保留直接拖动肖像的操作。
const positionGroup = { id: 'style-position', titleKey: 'sheet.lyricStyleParams' }
for (const entry of VISUALIZER_REGISTRY) {
  entry.render = studioHost.entry(entry.mode).render
  const render = entry.renderSettingsPanel
  if (!render || (entry.mode !== 'monet' && entry.mode !== 'pendolo')) continue
  entry.renderSettingsPanel = props => {
    const monet = entry.mode === 'monet'
    const { tuning, onTuningChange, onSliderPointerDown, onSliderCommit } = props
    const position = monet ? {
      label: studioHost.translate('settings.monetPortraitOffset'),
      value: tuning?.portraitOffsetX ?? 0, min: -150, max: 0, step: 1, format: String,
      onChange: (portraitOffsetX: number) => onTuningChange?.({ portraitOffsetX }),
    } : {
      label: studioHost.translate('settings.pendoloCenterY'),
      value: tuning?.wheelCenterY ?? 0.5, min: 0.2, max: 0.8, step: 0.01, format: percent,
      onChange: (wheelCenterY: number) => onTuningChange?.({ wheelCenterY }),
    }
    return <>
      {render(props)}
      {(!monet || tuning?.portraitSource !== 'none') && <Group def={positionGroup}>
        <SliderRow {...position} onDragStart={onSliderPointerDown} onDragEnd={onSliderCommit} />
      </Group>}
    </>
  }
}
export { draftImage, clearTemperaLayerImage } from '../folia-adapters/services/temperaLayerImages'
export { default as windowCss } from './studio.css'

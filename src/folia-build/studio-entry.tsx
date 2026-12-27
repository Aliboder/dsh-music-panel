export { default as VisPlayground } from '../../folia/src/components/visualizer/window/VisPlayground'
export { VISUALIZER_REGISTRY } from '../../folia/src/components/visualizer/registry'
export { getStoredVisualizerTunings } from '../../folia/src/components/visualizer/tuningRegistry'
export { default as css } from '../../folia/src/components/modal/settings/kit/kit.css'
export { StudioContext } from '../folia-adapters/shims/studio'
import { VISUALIZER_REGISTRY } from '../../folia/src/components/visualizer/registry'

declare const studioHost: any
// 保留原版 entry 的设置和缩略图元数据，共用已加载的播放器渲染函数。
for (const entry of VISUALIZER_REGISTRY) entry.render = studioHost.entry(entry.mode).render
export { draftImage, clearTemperaLayerImage } from '../folia-adapters/services/temperaLayerImages'
export { default as windowCss } from './studio.css'

// 替身上游：src/services/fontStrokes/index.ts。插件不启用模型笔画服务。
// 返回未命中，让原样式使用本地字形和雾笺已有的笔顺数据，不注册推理、下载或存储任务。
export { normalizeFontStrokesWeight, fontStrokesKeyOf } from '../../../../folia/src/services/fontStrokes/fontStrokesKey'
export { isModelChar } from '../../../../folia/src/services/fontStrokes/fontStrokesRaster'
export const getFontStrokes = () => null
export const registerFontStrokesConsumer = () => () => {}
export const subscribeFontStrokes = () => () => {}

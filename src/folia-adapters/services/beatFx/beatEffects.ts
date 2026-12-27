// 替身上游：src/services/beatFx/beatEffects.ts
// 和播放器的 mpStageBeatEffects 一致，DSH 只提供节拍源，不提供人声、鼓点分离模型。
import { offeredBeatEffects as offered } from '../../../../folia/src/services/beatFx/beatEffects'
export * from '../../../../folia/src/services/beatFx/beatEffects'
export const offeredBeatEffects = (effects: Parameters<typeof offered>[0]) =>
  offered(effects).filter(effect => effect.source === 'beats')

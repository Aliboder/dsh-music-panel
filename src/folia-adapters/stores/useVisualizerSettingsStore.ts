// 替身上游：src/stores/useVisualizerSettingsStore.ts
// 复用现有画质适配。町景每帧读 getState，Sonnet 在开关变化时重建场景。
// 只在节拍表可用性发生变化时通知 React，不向 React 逐帧写入节拍或时间。
import { useSyncExternalStore } from 'react'
import { useVisualizerSettingsStore as base, type VisualizerSettingsState } from '../../../folia/src/stores/useVisualizerSettingsStore.ts'

const listeners = new Set<() => void>()
const subscribe = (callback: () => void) => {
  listeners.add(callback)
  return () => { listeners.delete(callback) }
}
const getMode = () => base.getState().smartBeat.mode

// 町景用实际帧率上限区分限帧和显卡压力，变更时重新采样。
export function setStageFrameRate(rate: number | 'off') {
  base.getState().visualizerFrameRate = rate === 'off' ? undefined : rate
}

export function setStageBeatReady(ready: boolean) {
  const mode = ready ? 'cached' : 'off'
  if (getMode() === mode) return
  base.getState().smartBeat = { mode, effects: {} }
  listeners.forEach(notify => notify())
}

export function useVisualizerSettingsStore<T>(selector?: (state: VisualizerSettingsState) => T): T {
  useSyncExternalStore(subscribe, getMode, getMode)
  return base(selector)
}
useVisualizerSettingsStore.getState = base.getState

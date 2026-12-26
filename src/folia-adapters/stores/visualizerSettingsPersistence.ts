// 替身上游：src/stores/visualizerSettingsPersistence.ts
// 预热和正式渲染共用插件的 prefsStore。Folia 的独立 localStorage 键在 DSH 中不存在。
import type { StoredTuning } from '../../../folia/src/components/visualizer/tuningDefinition'

let readPreference: ((key: string) => unknown) | undefined

export function connectTuningReader(read: (key: string) => unknown) {
  readPreference = read
}

export const readStoredTuning = <T>({ defaults, storage }: Pick<StoredTuning<T>, 'defaults' | 'storage'>): T => {
  try {
    const saved = readPreference?.(storage.key)
    return saved == null ? defaults : storage.read(saved)
  } catch {
    return defaults
  }
}

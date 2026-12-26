// 替身上游：src/services/onlineMusic/sourceStates.ts
import { getOnlineMusicProvider } from './omni'
export function getSourceState(id: string) {
  const info = getOnlineMusicProvider(id)
  return !info || info.enabled === false ? 'disabled' : info.matchingOnly ? 'matching' : 'enabled'
}
export { subscribeOnlineMusicProviderRegistry as subscribeSourceStates } from './omni'

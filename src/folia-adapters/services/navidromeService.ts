// 替身上游：src/services/navidromeService.ts
import { getOnlineMusicProvider } from './onlineMusic/omni'
export function getNavidromeConfig() {
  const row = getOnlineMusicProvider('navidrome')
  return row?.loggedIn && row.enabled !== false ? row : null
}

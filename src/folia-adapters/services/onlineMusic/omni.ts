// 替身上游：src/services/onlineMusic/omni.ts
// Client 不持有平台 SDK。用 Host 最近一次返回的能力表为 Folia 的同步判定供数。
type Status = { enabled?: boolean, loggedIn?: boolean, matchingOnly?: boolean, requiresAccount?: boolean }
let providers: () => Record<string, Status> = () => ({})
type Watch = (listener: () => void) => () => void
let watch: Watch = () => () => {}
export const readPlaybackProviders = (read: typeof providers, subscribe: Watch) => {
  providers = read
  watch = subscribe
}
export const subscribeOnlineMusicProviderRegistry: Watch = listener => watch(listener)
export const getOnlineMusicProvider = (id: string) =>
  Object.hasOwn(providers(), id) ? providers()[id] : undefined
export const getOnlineMusicProviderForSong = () => ({
  playback: {
    getAvailability: (song: { unavailable?: boolean, unavailableLabel?: string }) =>
      ({ state: song.unavailable ? 'unavailable' : 'playable', label: song.unavailableLabel }),
  },
})
export const omni = {
  getProviderNaming: (id: string) => getOnlineMusicProvider(id) || null,
  isSourceSwitchedOn: (id: string) => {
    const row = getOnlineMusicProvider(id)
    return !!row && row.enabled !== false && !row.matchingOnly
  },
  canPlaySong: (song: {sourceRef: {providerId: string}}) => {
    const id = song.sourceRef.providerId
    const row = getOnlineMusicProvider(id)
    return omni.isSourceSwitchedOn(id) && (!row?.requiresAccount || row.loggedIn)
  },
  canPlayExternally: () => false,
}

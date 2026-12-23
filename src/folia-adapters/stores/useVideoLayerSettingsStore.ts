// 替身上游：src/stores/useVideoLayerSettingsStore.ts
const video = { videoLayerEnabled: false, videoLayerOpacity: 0, localFileUrl: null, videoLayerUrl: null }
export const useVideoLayerSettingsStore = <T>(select: (state: typeof video) => T): T => select(video)

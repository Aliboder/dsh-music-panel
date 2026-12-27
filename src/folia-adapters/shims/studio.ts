// Studio 的 DSH 接口。一个弹窗一个实例，关闭后连同预览时钟与临时缩略图释放。
import { createContext, createElement, useContext } from 'react'
import { motionValue } from 'framer-motion'
import messages from 'studio-messages'

declare const studioHost: any
export const createPortal = studioHost.portal
export default function StudioRenderer(props: any) {
  const { temperaLayerImageAssets } = useContext(StudioContext)
  // 向上取到能覆盖显示面积的最近一档，避免放大已栅格化的文字。
  const scale = useContext<number>(studioHost.PreviewScale)
  const previewRenderScale = scale <= 0.5 ? 0.5 : scale <= 0.75 ? 0.75 : 1
  return createElement(studioHost.Renderer, { ...props, temperaLayerImageAssets, previewRenderScale })
}
const empty = Object.freeze([])
export const backgroundsRegistry = empty
export const visualizersRegistry = empty
export const tuningsRegistry = empty
export const useMissingFoliumSelections = () => empty
export const useFoliumRegistryEntries = () => empty
export const useFoliumVisualizerSettings = () => undefined
export const useFoliumTunings = () => ({})
export const FoliumTuningCards = () => null
export const markHoverTooltipShown = () => {}
export const useSmartBeatAvailability = () => 'ready'
export const setStatusMessage = (message: { text: string }) => studioHost.toast(message.text)

const dictionary = messages[studioHost.language] ?? messages.zh
const t = (key: string, args?: Record<string, unknown> | string) => {
  const text = dictionary[key] ?? messages.zh[key] ?? (typeof args === 'string' ? args : args?.defaultValue) ?? studioHost.translate(key)
  return String(text).replace(/\{\{\s*([\w.]+)\s*\}\}/g, (field, name) =>
    typeof args === 'object' && args[name] != null ? String(args[name]) : field)
}
const i18n = { language: studioHost.language, t }
const translator = { t, i18n }
export const useTranslation = () => translator
export { i18n, t }

export const StudioContext = createContext<any>(null)
const snapshot = () => studioHost.settings
function useSettings(select: (state: any) => unknown) {
  return select(useContext(StudioContext))
}
export const useVisualizerSettingsStore = Object.assign(useSettings, { getState: snapshot })
export const selectVisualizerSettingsSnapshot = (state: unknown) => state
export const useVisualizerAssetStore = useVisualizerSettingsStore
export const usePlayerChromeSettingsStore = useVisualizerSettingsStore

// 只在「实时」预览订阅时连接播放服务。暂停预览由 Folia 的 livePreviewFeed 单独处理。
export const currentTime = motionValue(0)
export const lyricCurrentTime = motionValue(0)
export const beatImpact = motionValue(0)
export const downbeatImpact = motionValue(0)
export const audioPower = motionValue(0)
export const audioBands = {
  bass: motionValue(0), lowMid: motionValue(0), mid: motionValue(0),
  vocal: motionValue(0), treble: motionValue(0), spectrum: motionValue(new Uint8Array(64)),
}
export const usePlaybackStore = {
  getState: () => studioHost.playback,
  subscribe: (listener: () => void) => studioHost.follow(listener, { currentTime, lyricCurrentTime, audioPower, audioBands }),
}
export const selectDisplayCoverUrl = (state: any) => state.coverUrl
export const selectDisplaySong = (state: any) => state.song
export const selectDisplayLyrics = (state: any) => state.lyrics
export const selectDisplayDuration = (state: any) => state.duration

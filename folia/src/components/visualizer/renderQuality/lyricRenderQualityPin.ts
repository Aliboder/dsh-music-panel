// Plugin shim: Folia styles read the quality the plugin's performance settings own.
// The hook stays intentionally simple; the plugin re-mounts a stage after a change.
import type { LyricRenderQuality } from '../../../../shared/types'

const FALLBACK: LyricRenderQuality = { scale: 1, antialias: 'auto' }

export const useGlobalLyricRenderQuality = (): LyricRenderQuality => {
    const read = (globalThis as { __mpLyricRenderQuality?: () => LyricRenderQuality }).__mpLyricRenderQuality
    return typeof read === 'function' ? read() : FALLBACK
}
export const useLyricRenderQualityPin = (): unknown | null => null

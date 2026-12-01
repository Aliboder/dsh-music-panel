// Plugin shim: Folia styles read the quality the plugin's performance settings own.
// The stage also publishes the selected style's per-style override before rendering.
import type { LyricRenderQuality } from '../../../../shared/types'

const FALLBACK: LyricRenderQuality = { scale: 1, antialias: 'auto' }

type QualityGlobal = typeof globalThis & {
    __mpLyricRenderQuality?: () => LyricRenderQuality
    __mpStyleRenderQuality?: Partial<LyricRenderQuality> | null
}

export const useGlobalLyricRenderQuality = (): LyricRenderQuality => {
    const scope = globalThis as QualityGlobal
    const base = typeof scope.__mpLyricRenderQuality === 'function' ? scope.__mpLyricRenderQuality() : FALLBACK
    const style = scope.__mpStyleRenderQuality
    if (!style) return base
    return {
        scale: style.scale === 'global' || style.scale === undefined ? base.scale : style.scale,
        antialias: style.antialias === 'global' || style.antialias === undefined ? base.antialias : style.antialias,
    }
}
export const useLyricRenderQualityPin = (): unknown | null => null

// src/render/folia/stores/useVisualizerSettingsStore.ts
// Folia keeps the smart-beat mode and the global render quality in a zustand store.
// The plugin has neither yet: beat effects arrive in a later phase, so the ported
// Pendolo reads "smart beat off" and draws its base picture only.

export interface SmartBeatSettings {
    mode: 'off' | 'cached' | 'on';
    effects?: Record<string, { enabled?: boolean; strength?: number }>;
}

export interface VisualizerSettingsState {
    smartBeat: SmartBeatSettings;
    visualizerFrameRate?: number;
    lyricRenderQuality: { scale: number; antialias: 'auto' | 'on' | 'off' };
}

const STATE: VisualizerSettingsState = {
    smartBeat: { mode: 'off', effects: {} },
    visualizerFrameRate: 60,
    lyricRenderQuality: { scale: 1, antialias: 'auto' },
};

export const useVisualizerSettingsStore = <T,>(selector?: (state: VisualizerSettingsState) => T): T => {
    const quality = typeof window !== 'undefined' && typeof (window as unknown as { __mpGlobalLyricRenderQuality?: () => { scale: number; antialias: 'auto' | 'on' | 'off' } }).__mpGlobalLyricRenderQuality === 'function'
        ? (window as unknown as { __mpGlobalLyricRenderQuality: () => { scale: number; antialias: 'auto' | 'on' | 'off' } }).__mpGlobalLyricRenderQuality()
        : STATE.lyricRenderQuality;
    const state = { ...STATE, lyricRenderQuality: quality };
    if (typeof selector === 'function') return selector(state);
    return state as unknown as T;
};

useVisualizerSettingsStore.getState = (): VisualizerSettingsState => STATE;

// src/render/folia/stores/useVisualizerAssetStore.ts
// Folia keeps uploaded avatars/emoji/portraits in an asset store backed by IndexedDB.
// The plugin hosts no uploader yet; the store is empty, and the renderers fall back to
// their built-in/cover/colour sources.

const STATE = {
    cappellaAvatars: [],
    cappellaEmoji: [],
    cappellaEmojiPack: null,
    cappellaCustomAvatarImages: [],
    cappellaCustomEmojiImages: [],
    isLoadingCappellaCustomAvatarPack: false,
    isLoadingCappellaCustomEmojiPack: false,
    monetPortraitImage: null,
    isLoadingMonetPortraitImage: false,
    storedMonetPortraitImage: null,
    temperaLayerImageAssets: [],
};

export const useVisualizerAssetStore = <T,>(selector?: (state: typeof STATE) => T): T => {
    const hostState = typeof window !== 'undefined' ? (window as unknown as { __mpVisualizerAssets?: Partial<typeof STATE> }).__mpVisualizerAssets : null;
    const state = hostState ? { ...STATE, ...hostState } : STATE;
    if (typeof selector === 'function') return selector(state);
    return state as unknown as T;
};

useVisualizerAssetStore.setState = (patch: Partial<typeof STATE>): void => {
    Object.assign(STATE, patch);
};

useVisualizerAssetStore.getState = (): typeof STATE => STATE;

export default useVisualizerAssetStore;

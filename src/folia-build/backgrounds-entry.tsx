export { sanitizeUrlBackgroundItem } from '../../folia/src/utils/urlBackground'
export { resolveStoredLatentBackgroundTuning } from '../../folia/src/components/visualizer/backgrounds/latent/tuning'
export { resolveStoredMonetBackgroundTuning } from '../../folia/src/components/visualizer/backgrounds/monet/tuning'
export { resolveStoredNomandBackgroundTuning } from '../../folia/src/components/visualizer/backgrounds/nomand/tuning'
export * as subtitleLayout from '../../folia/src/utils/lyrics/subtitleOverlayLayout'
export { DEFAULT_THEME, DAYLIGHT_THEME } from '../../folia/src/services/baseThemes'
export { generateBuiltinDualTheme } from '../../folia/src/utils/builtinTheme/generateBuiltinDualTheme'
export { extractColors } from '../../folia/src/utils/colorExtractor'
export { default as VisualizerRenderer } from '../../folia/src/components/visualizer/VisualizerRenderer'
export { registerStyles, OpeningContext } from '../folia-adapters/components/visualizer/registry'
import VisualizerBackgroundRenderer from '../../folia/src/components/visualizer/backgrounds/VisualizerBackgroundRenderer';
export { FirstFrameContext } from '../../folia/src/components/visualizer/styleTransition/firstFrame';
import {
    DEFAULT_VISUALIZER_BACKGROUND_MODE,
    VISUALIZER_BACKGROUND_REGISTRY,
    VISUALIZER_BACKGROUND_MODE_IDS,
    getVisualizerBackgroundRegistryEntry,
    hasVisualizerBackgroundMode,
} from '../../folia/src/components/visualizer/backgrounds/registry';
import {
    DEFAULT_LATENT_BACKGROUND_TUNING,
    DEFAULT_MONET_BACKGROUND_TUNING,
    DEFAULT_NOMAND_BACKGROUND_TUNING,
    DEFAULT_SORA_BACKGROUND_TUNING,
} from '../../folia/src/types';

// src/render/folia/backgrounds-entry.tsx
// Build entry for Folia's six shell backgrounds (common / monet / nomand / latent /
// sora / url). The renderer and entries are the upstream files; the registry is the
// explicit boundary described in backgrounds/registry.tsx.

export { liveBeatEffects } from '../../folia/src/components/visualizer/beatClockTargets';

export {
    VisualizerBackgroundRenderer,
    VISUALIZER_BACKGROUND_REGISTRY,
    VISUALIZER_BACKGROUND_MODE_IDS,
    DEFAULT_VISUALIZER_BACKGROUND_MODE,
    getVisualizerBackgroundRegistryEntry,
    hasVisualizerBackgroundMode,
    DEFAULT_LATENT_BACKGROUND_TUNING,
    DEFAULT_MONET_BACKGROUND_TUNING,
    DEFAULT_NOMAND_BACKGROUND_TUNING,
    DEFAULT_SORA_BACKGROUND_TUNING,
};

export { applyAiThemeDecorationPreference } from '../../folia/src/utils/aiThemeDecorations';

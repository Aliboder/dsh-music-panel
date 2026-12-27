export { loadLucideIcons, resolveLucideIcon } from '../../folia/src/services/lucideIconResolver'
export { connectCameraControls } from '../folia-adapters/components/modal/settings/kit'
export { openMachiCameraBar, closeMachiCameraBar, isMachiCameraBarOpen } from '../../folia/src/components/visualizer/machi/cameraBar'
export { FirstFrameContext } from '../../folia/src/components/visualizer/styleTransition/firstFrame'
export { buildTimedWords, estimateLrcLineEndTime } from '../../folia/src/utils/lyrics/estimatedLineTiming'
export { SubtitleDockContext } from '../folia-adapters/hooks/usePlayerBottomBarBottomPx'
import classic from '../../folia/src/components/visualizer/classic/entry';
import cappella from '../../folia/src/components/visualizer/cappella/entry';
import still from '../../folia/src/components/visualizer/still/entry';
import tilt from '../../folia/src/components/visualizer/tilt/entry';
import partita from '../../folia/src/components/visualizer/partita/entry';
import pendolo from '../../folia/src/components/visualizer/pendolo/entry';
import claddagh from '../../folia/src/components/visualizer/claddagh/entry';
import cadenza from '../../folia/src/components/visualizer/cadenza/entry';
import fume from '../../folia/src/components/visualizer/fume/entry';
import machi from '../../folia/src/components/visualizer/machi/entry';
import monet from '../../folia/src/components/visualizer/monet/entry';
import lumiere from '../../folia/src/components/visualizer/lumiere/entry';
import sonnet from '../../folia/src/components/visualizer/sonnet/entry';
import tempera from '../../folia/src/components/visualizer/tempera/entry';
import hanabi from '../../folia/src/components/visualizer/hanabi/entry';
import miro from '../../folia/src/components/visualizer/miro/entry';
import { defaults as DEFAULT_MIRO_TUNING } from '../../folia/src/components/visualizer/miro/tuning';
export { DEFAULT_MIRO_TUNING };
import nebbia from '../../folia/src/components/visualizer/nebbia/entry';
import diorama from '../../folia/src/components/visualizer/diorama/entry';
import metaphor from '../../folia/src/components/visualizer/metaphor/entry';
import tune from '../../folia/src/components/visualizer/tune/entry';
import { defaults as DEFAULT_TUNE_TUNING } from '../../folia/src/components/visualizer/tune/tuning';
export { DEFAULT_TUNE_TUNING };
export { TunePortrait } from '../folia-adapters/components/visualizer/tune/TuneSettingsPanel.tsx';

// src/render/folia/styles-entry.tsx
// Explicit style registry (Vite's import.meta.glob is replaced). Entries are Folia's;
// the build aliases their settings/preview imports to boundary stubs.

export const FOLIA_STYLE_ENTRIES = {
    classic,
    cappella,
    machi,
    still,
    tilt,
    partita,
    pendolo,
    claddagh,
    cadenza,
    fume,
    monet,
    lumiere,
    sonnet,
    tempera,
    hanabi,
    nebbia,
    miro,
    diorama,
    metaphor,
    tune,
};

import { DEFAULT_CLASSIC_TUNING, DEFAULT_TILT_TUNING, DEFAULT_PARTITA_TUNING, DEFAULT_FUME_TUNING, DEFAULT_CLADDAGH_TUNING, DEFAULT_CADENZA_TUNING, DEFAULT_SONNET_TUNING, DEFAULT_MONET_TUNING, DEFAULT_CAPPELLA_TUNING, DEFAULT_LUMIERE_TUNING, DEFAULT_DIORAMA_TUNING, DEFAULT_TEMPERA_TUNING, DEFAULT_PENDOLO_TUNING } from '../../folia/src/types';
import { DEFAULT_HANABI_TUNING } from '../../folia/src/components/visualizer/hanabi/types';
import { DEFAULT_MACHI_TUNING } from '../../folia/src/components/visualizer/machi/types';
import { DEFAULT_NEBBIA_TUNING } from '../../folia/src/components/visualizer/nebbia/types';
import { DEFAULT_METAPHOR_TUNING } from '../../folia/src/components/visualizer/metaphor/types';

// Folia's cover-derived theme generator (used by every style when the page provides a cover).
export { connectTuningReader } from '../folia-adapters/stores/visualizerSettingsPersistence';
export { setStageFrameRate } from '../folia-adapters/stores/useVisualizerSettingsStore';
export { createStageBeatClock, getStageBeatSource } from '../folia-adapters/services/beatFx/beatFxSource';
export * as beatFx from '../../folia/src/services/beatFx/beatFxLive';
export { generateBuiltinDualTheme } from '../../folia/src/utils/builtinTheme/generateBuiltinDualTheme';
export { extractColors } from '../../folia/src/utils/colorExtractor';
export { DEFAULT_THEME, DAYLIGHT_THEME } from '../../folia/src/services/baseThemes';
export { applyLyricStaffPolicy } from '../../folia/src/utils/lyrics/staffCreditsPolicy';
export { DEFAULT_CLASSIC_TUNING, DEFAULT_TILT_TUNING, DEFAULT_PARTITA_TUNING, DEFAULT_FUME_TUNING, DEFAULT_CLADDAGH_TUNING, DEFAULT_HANABI_TUNING, DEFAULT_CADENZA_TUNING, DEFAULT_SONNET_TUNING, DEFAULT_MONET_TUNING, DEFAULT_CAPPELLA_TUNING } from '../../folia/src/types';



export { DEFAULT_MACHI_TUNING } from '../../folia/src/components/visualizer/machi/types';
export { DEFAULT_LUMIERE_TUNING, DEFAULT_DIORAMA_TUNING, DEFAULT_TEMPERA_TUNING } from '../../folia/src/types';
export { DEFAULT_NEBBIA_TUNING } from '../../folia/src/components/visualizer/nebbia/types';
export { DEFAULT_METAPHOR_TUNING } from '../../folia/src/components/visualizer/metaphor/types';
// The plugin's player sheet hosts Folia's own SettingsPanel, not a reimplementation.
export const FOLIA_TUNING_DEFAULTS: Record<string, unknown> = {
  classic: DEFAULT_CLASSIC_TUNING,
  tilt: DEFAULT_TILT_TUNING,
  partita: DEFAULT_PARTITA_TUNING,
  fume: DEFAULT_FUME_TUNING,
  claddagh: DEFAULT_CLADDAGH_TUNING,
  hanabi: DEFAULT_HANABI_TUNING,
  cadenza: DEFAULT_CADENZA_TUNING,
  sonnet: DEFAULT_SONNET_TUNING,
  monet: DEFAULT_MONET_TUNING,
  machi: DEFAULT_MACHI_TUNING,
  lumiere: DEFAULT_LUMIERE_TUNING,
  diorama: DEFAULT_DIORAMA_TUNING,
  tempera: DEFAULT_TEMPERA_TUNING,
  metaphor: DEFAULT_METAPHOR_TUNING,
  tune: DEFAULT_TUNE_TUNING,
  nebbia: DEFAULT_NEBBIA_TUNING,
  miro: DEFAULT_MIRO_TUNING,
  pendolo: DEFAULT_PENDOLO_TUNING,
  cappella: DEFAULT_CAPPELLA_TUNING,
}

export function renderStyleSettingsPanel(mode: string, props: Record<string, unknown>) {
  const entry = (FOLIA_STYLE_ENTRIES as Record<string, { renderSettingsPanel?: (props: Record<string, unknown>) => unknown }>)[mode]
  if (!entry || typeof entry.renderSettingsPanel !== 'function') return null
  return entry.renderSettingsPanel(props)
}

export { clearFontStrokes } from '../folia-adapters/services/fontStrokes';

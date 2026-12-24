/**
 * ReplayGain — the gains written into a file's tags, for the 音频增益 row.
 *
 * `music-metadata` reads them into the same common fields for every format:
 * Vorbis comments (`REPLAYGAIN_TRACK_GAIN`, …) in FLAC and Ogg, `TXXX` frames in
 * MP3, freeform items in M4A and APEv2 items.
 */

import { loadMusicMetadata } from './meta.js'

const NONE = { trackGain: null, albumGain: null, trackPeak: null, albumPeak: null }

function gainOf(value, fallback) {
  const db = value?.dB ?? fallback
  return Number.isFinite(db) ? Math.round(db * 100) / 100 : null
}

function peakOf(value, fallback) {
  const peak = value?.ratio ?? fallback
  return Number.isFinite(peak) && peak > 0 ? peak : null
}

/**
 * @param {string} file absolute path already validated against the roots
 * @returns {Promise<{ trackGain: number | null, albumGain: number | null, trackPeak: number | null, albumPeak: number | null }>}
 */
export async function readReplayGain(file) {
  try {
    const { parseFile } = await loadMusicMetadata()
    const { common, format } = await parseFile(file, { duration: false, skipCovers: true })
    // Folia metadataParser.worker.ts also falls back to values in the audio header.
    return {
      trackGain: gainOf(common.replayGainTrackGain, format.trackGain),
      albumGain: gainOf(common.replayGainAlbumGain, format.albumGain),
      trackPeak: peakOf(common.replayGainTrackPeak, format.trackPeakLevel),
      albumPeak: peakOf(common.replayGainAlbumPeak),
    }
  } catch {
    return { ...NONE }
  }
}

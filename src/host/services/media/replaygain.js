/**
 * ReplayGain — the gains written into a file's tags, for the 音频增益 row.
 *
 * `music-metadata` reads them into the same common fields for every format:
 * Vorbis comments (`REPLAYGAIN_TRACK_GAIN`, …) in FLAC and Ogg, `TXXX` frames in
 * MP3, freeform items in M4A and APEv2 items.
 */

import { parseFile } from 'music-metadata'

const NONE = { trackGain: null, albumGain: null, trackPeak: null, albumPeak: null }

function gainOf(value) {
  return value && Number.isFinite(value.dB) ? Math.round(value.dB * 100) / 100 : null
}

function peakOf(value) {
  return value && Number.isFinite(value.ratio) && value.ratio > 0 ? value.ratio : null
}

/**
 * @param {string} file absolute path already validated against the roots
 * @returns {Promise<{ trackGain: number | null, albumGain: number | null, trackPeak: number | null, albumPeak: number | null }>}
 */
export async function readReplayGain(file) {
  try {
    const { common } = await parseFile(file, { duration: false, skipCovers: true })
    return {
      trackGain: gainOf(common.replayGainTrackGain),
      albumGain: gainOf(common.replayGainAlbumGain),
      trackPeak: peakOf(common.replayGainTrackPeak),
      albumPeak: peakOf(common.replayGainAlbumPeak),
    }
  } catch {
    return { ...NONE }
  }
}

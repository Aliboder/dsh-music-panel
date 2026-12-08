/**
 * 节拍分析的信号层：频段、能量上升、响度与统计工具。
 */

export const LOW_MAX_HZ = 150;
export const MID_MAX_HZ = 2000;
/** The peak window around a beat, in frames (50 fps): one before to two after, covering the snap. */
export const PEAK_BEFORE = 1;
export const PEAK_AFTER = 2;
/** The baseline it rises from: frames 6..2 before the beat, ~120..40 ms. */
export const BASE_FROM = 6;
export const BASE_TO = 2;
/** How the three rises add up into one rise; the low end carries most of what is felt as a hit. */
export const IMPACT_WEIGHTS = { low: 0.5, mid: 0.3, high: 0.2 } as const;
/** The loudness around a beat: frames either side (50 fps), ~a quarter second each way. */
export const LOUDNESS_HALF = 12;
/** The rise's share of the impact; the rest is the loudness around the beat. */
export const IMPACT_RISE_SHARE = 0.4;
export const NORMALISE_LOW_PERCENTILE = 0.1;
export const NORMALISE_HIGH_PERCENTILE = 0.9;
/** Below 1 lifts the middle of the range: most beats of a driving track read as real hits. */
export const IMPACT_CURVE = 0.7;
/** Fewer beats than this and no distribution is worth normalising over: every beat is a full one. */
export const MIN_BEATS = 8;
export const TRACK_SCALE_MIN = 0.45;
/**
 * Median beat rise (log-mel units) mapped onto TRACK_SCALE_MIN..1. Provisional, to be tuned on a
 * wider set of tracks: the two driving test tracks (裏表ラバーズ, パラジクロロベンゼン) measure
 * 0.57 and 0.38 and take the full scale. A beat / off-beat ratio was tried first and dropped - at
 * 160 BPM with eighth-note drums the off-beats rise as much as the beats (ratio ~1 on both).
 */
export const TRACK_SCALE_RISE_LOW = 0.1;
export const TRACK_SCALE_RISE_HIGH = 0.35;
/**
 * A bar whose percussive share is under this share of the track's median bar has no rhythm. Measured
 * on the two test tracks: the horn intro of 裏表ラバーズ at 0.10 and 0.31 of the median, every other
 * bar of both tracks at 0.54 or more (the sparse-drum breakdowns of パラジクロロベンゼン ~0.6). The
 * demo's 0.5 sits too close to 0.54 on the mel bands; 0.45 is the middle of the gap.
 */
export const PERCUSSIVE_GATE = 0.45;
/** Fewer bars than this and there is no "usual" share to compare with: every bar is rhythmic. */
export const MIN_BARS = 4;
/** Bars without downbeats to go by: groups of this many beats. */
export const FALLBACK_BAR_BEATS = 4;
/**
 * The groups a counted beat can be a part of, tried in order: three (compound time, eighth notes to a
 * dotted quarter) before two (a track counted at twice its tempo), so a bar of 6 reads as 6/8 first.
 *   ratio      how much more the head's mean rise must be than the beats either side of it, with the
 *              logits to go by too: 麦恩莉 clears 1.2 at 1.26, 小半 at 2.6; 0 for a pair, whose
 *              logits decide alone (理想三旬 rises alike on every eighth, 夢灯籠 more off the beat)
 *   riseRatio  the same without the logits (a refill whose GPU run failed): the rise alone must then
 *              be clear - 走马 1.9, tracks counted right up to 1.09 at the head of a pair
 *   minBpm     the counted tempo it takes, so what is left is still a beat: 40 BPM felt for three, 45
 *              for two (理想三旬 is counted at 100)
 */
export const PULSE_GROUPS = [
    { size: 3, ratio: 1.2, riseRatio: 1.2, minBpm: 120 },
    // 0: the rise is not asked (夢灯籠's head rises 0.83 against 0.93 / 0.94, its logit 1.0 above).
    { size: 2, ratio: 0, riseRatio: 1.5, minBpm: 90 },
] as const;
/**
 * A bar of three counted as the group itself (a waltz felt a bar at a time), its head the downbeat
 * against the beats either side of it. 30 BPM felt at the least: 雪绒花 is counted at 107 (36 felt).
 */
export const WHOLE_BAR_GROUP = { size: 3, ratio: 1.2, riseRatio: 1.5, minBpm: 90 } as const;
/**
 * A felt beat closer than this share of the usual felt spacing to the last one kept is dropped:
 * the model slipping to a level below for a stretch, as in 雪绒花's intro (0.30 s among 0.58 s).
 */
export const MIN_PULSE_SPACING = 0.7;
/** A track whose median bar is less percussive than this is not rhythm-gated (see `rhythmic`). */
export const MIN_GATED_SHARE = 0.15;
/**
 * A felt beat is unsure when the mean logit of the felt beats around it (UNSURE_HALF either side) is
 * under this share of the track's p75 felt-beat logit, and only in a run of UNSURE_RUN or more. Read
 * on the felt beats so a track counted at twice its tempo (走马), whose off-beats are faint, is not
 * cut up. At 0.55 it takes 夢灯籠's intro whole (0-27 s), the quiet openings of パラジクロロベンゼン
 * (0-16 s) and 裏表ラバーズ (0-3 s), and nothing of 走马, 雪绒花, 理想三旬 or the 6/8 tracks.
 */
export const UNSURE_SHARE = 0.55;
/**
 * A track this percussive (whole-track share) is driven by its drums, and a stretch of it counted at
 * twice its tempo may really run at that tempo: 夢灯籠 (0.36) is counted at 176 once the band is in,
 * its verse with the off-beats faint (logit 0.53 to 0.57 of the felt beats') and its second half
 * with them nearly as sure (0.63 to 0.92) - the hard-driving part, which halved lost its drive.
 * There every beat is kept again. 理想三旬 (0.23) and 走马 (0.19), strummed, stay halved throughout
 * though their off-beats read 0.7 to 0.85: logits alone cannot tell them from 夢灯籠's chorus.
 */
export const DRIVEN_TRACK_SHARE = 0.3;
/** The off-beats' mean logit against the felt beats' around a group, at or above which it runs at the counted tempo. */
export const DRIVEN_OFFBEAT_SHARE = 0.6;
/** Groups either side the off-beats' and felt beats' logits are averaged over. */
export const DRIVEN_HALF = 8;
export const UNSURE_HALF = 4;
export const UNSURE_RUN = 8;
/**
 * How far above the beats either side of it the head's median beat logit must be. Measured on small0:
 * 小半 1.9, 麦恩莉 1.1, 走马 1.9, 绝对占有 相对自由 1.6, 理想三旬 1.1, another slow song ~0.8; the
 * third beat of the 4/4 tracks counted right 0.29 to 0.42.
 *
 * The beat FX run final0 since 2026-10-17 (small0 dropped), with this and the other thresholds here
 * left as measured on small0, by the user's choice. final0 is surer of the beats between felt ones, so
 * on 24 tracks it halved fewer of them: half of the tracks small0 read 1 in 2 or 1 in 3 read every beat
 * (小半's head 7.6 against 6.7 / 7.6, a gap of 0), the rest kept their grouping.
 */
export const PULSE_CONFIDENCE_GAP = 0.7;
/** Fewer bars of the usual length than this and the positions are not worth averaging. */
export const MIN_PULSE_BARS = 8;
/** Frames either side of a beat its logit peak is looked for in. */
export const CONFIDENCE_HALF = 2;

export interface BandTracks {
    low: Float32Array;
    mid: Float32Array;
    high: Float32Array;
    /** Mean log-mel over every band. */
    all: Float32Array;
}

let bandOf: Uint8Array | null = null;

/** Which of low (0) / mid (1) / high (2) each mel band belongs to, by its centre frequency. */
export const resolveBandOf = (): Uint8Array => {
    if (bandOf) return bandOf;
    bandOf = Uint8Array.from(melBandCentresHz(), hz => (hz < LOW_MAX_HZ ? 0 : hz < MID_MAX_HZ ? 1 : 2));
    return bandOf;
};

/** Mean log-mel energy of each of the three bands, per frame. */
export const splitBands = (mel: MelSpectrogram): BandTracks => {
    const of = resolveBandOf();
    const counts = [0, 0, 0];
    of.forEach((band) => { counts[band] += 1; });
    const tracks: BandTracks = {
        low: new Float32Array(mel.frames),
        mid: new Float32Array(mel.frames),
        high: new Float32Array(mel.frames),
        all: new Float32Array(mel.frames),
    };
    const rows = [tracks.low, tracks.mid, tracks.high];
    for (let frame = 0; frame < mel.frames; frame += 1) {
        const offset = frame * MEL_BANDS;
        let low = 0;
        let mid = 0;
        let high = 0;
        for (let band = 0; band < MEL_BANDS; band += 1) {
            const value = mel.data[offset + band];
            const which = of[band];
            if (which === 0) low += value;
            else if (which === 1) mid += value;
            else high += value;
        }
        rows[0][frame] = counts[0] ? low / counts[0] : 0;
        rows[1][frame] = counts[1] ? mid / counts[1] : 0;
        rows[2][frame] = counts[2] ? high / counts[2] : 0;
        tracks.all[frame] = (low + mid + high) / MEL_BANDS;
    }
    return tracks;
};

/** How far `track` rises at `frame` above the stretch just before it; 0 when it falls. */
export const riseAt = (track: Float32Array, frame: number): number => {
    const last = track.length - 1;
    if (last < 0) return 0;
    let peak = Number.NEGATIVE_INFINITY;
    for (let at = frame - PEAK_BEFORE; at <= frame + PEAK_AFTER; at += 1) {
        peak = Math.max(peak, track[Math.min(last, Math.max(0, at))]);
    }
    let base = 0;
    for (let at = frame - BASE_FROM; at <= frame - BASE_TO; at += 1) base += track[Math.min(last, Math.max(0, at))];
    base /= BASE_FROM - BASE_TO + 1;
    return Math.max(0, peak - base);
};

/** The mean of `track` over LOUDNESS_HALF frames either side of `frame`. */
export const loudnessAt = (track: Float32Array, frame: number): number => {
    const last = track.length - 1;
    if (last < 0) return 0;
    let sum = 0;
    for (let at = frame - LOUDNESS_HALF; at <= frame + LOUDNESS_HALF; at += 1) sum += track[Math.min(last, Math.max(0, at))];
    return sum / (2 * LOUDNESS_HALF + 1);
};

export const percentile = (sorted: readonly number[], p: number): number => {
    if (!sorted.length) return 0;
    const at = Math.min(sorted.length - 1, Math.max(0, Math.round(p * (sorted.length - 1))));
    return sorted[at];
};

/** p10 -> 0 and p90 -> 1 over `sorted`, clamped; null when they are all alike. */
export const normaliser = (sorted: readonly number[]): ((value: number) => number) | null => {
    const floor = percentile(sorted, NORMALISE_LOW_PERCENTILE);
    const ceiling = percentile(sorted, NORMALISE_HIGH_PERCENTILE);
    if (!(ceiling - floor > 1e-6)) return null;
    return value => Math.min(1, Math.max(0, (value - floor) / (ceiling - floor)));
};

export const median = (values: readonly number[]): number => percentile([...values].sort((a, b) => a - b), 0.5);

export const round3 = (value: number) => Math.round(value * 1000) / 1000;

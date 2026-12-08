/**
 * 音量/频段过渡：headroom、曲线、频段交换与 tone tilt。
 */

import { clamp, dbToGain } from './math';

export const BLEND_HEADROOM_DB = 1.5;

/**
 * How much of the headroom applies at a given point through the blend.
 *
 * Zero at both ends and one in the middle, so the curves still start and finish at exactly unity.
 * That is what makes this free: a flat 1.5dB dip would have to be handed back at the end of every
 * transition, which is a 1.5dB swell on the incoming track the moment it is alone.
 */
const headroomBell = (progress: number) => Math.sin(clamp(progress, 0, 1) * Math.PI);

/**
 * The pair of gain curves for one blend.
 *
 * Both sides read the same warped progress, so cos^2 + sin^2 keeps the summed power at exactly one
 * wherever the crossover is put: moving the handover changes the two tracks' relative speeds
 * without ever letting the blend sag or swell in the middle.
 *
 * `together` is the difference between a mix and a fade, and the whole reason this takes a second
 * parameter. A fade's signature is not its length - it is that the outgoing track descends CONTINUOUSLY
 * for the whole span, so you hear it receding the entire time. A mix's signature is that the outgoing
 * track is simply THERE, at strength, then gone. Three rounds of making these blends longer did not
 * change that, because length was never what the ear was reading: the level curve was a full-span
 * cosine in every style, and three bands of filtering on top of a crossfade is a crossfade.
 *
 * So the warp gets a flat middle. `together` is the fraction of the blend both tracks spend held at one
 * level, centred on the crossover - exactly where the bass swap happens, so the two sit at equal
 * strength with only one carrying a low end, the actual DJ move and the actual reason it does not turn
 * to mud.
 *
 * Crucially this costs NO headroom. The plateau sits at cos(pi/4) = sin(pi/4), so the summed power
 * across it is still exactly one - the same as every other instant. A different shape at identical
 * energy, not a louder one.
 */
export const buildCrossfadeCurves = (
    crossover: number,
    /** 0 is a pure crossfade, which is what a crossfade should be. Up to 0.8 of held middle. */
    together = 0,
    points = 64,
): {
    out: Float32Array;
    in: Float32Array;
} => {
    const pivot = clamp(crossover, 0.15, 0.85);
    const held = clamp(together, 0, 0.8);
    // Where the incoming track finishes arriving and where the outgoing one starts leaving. They
    // collapse onto the pivot at together = 0, which is where this reduces to the old curve exactly.
    const lead = pivot * (1 - held);
    const trail = pivot + (1 - pivot) * held;
    const out = new Float32Array(points);
    const incoming = new Float32Array(points);

    for (let index = 0; index < points; index += 1) {
        const progress = index / (points - 1);
        // Piecewise linear through (0,0) (lead,0.5) (trail,0.5) (1,1): monotonic, flat across the
        // middle, and exact at both ends whatever `together` is.
        const warped = progress <= lead
            ? (progress / Math.max(1e-3, lead)) * 0.5
            : progress >= trail
                ? 0.5 + ((progress - trail) / Math.max(1e-3, 1 - trail)) * 0.5
                : 0.5;
        const angle = warped * (Math.PI / 2);
        const headroom = dbToGain(-BLEND_HEADROOM_DB * headroomBell(progress));
        out[index] = Math.cos(angle) * headroom;
        incoming[index] = Math.sin(angle) * headroom;
    }

    return { out, in: incoming };
};

// ---------------------------------------------------------------------------------------------
// Three bands, three seams
// ---------------------------------------------------------------------------------------------

/**
 * Where the spectrum is cut into the three regions a blend treats differently.
 *
 * One number per region rather than a filter bank: these same two edges define what the offline
 * analysis measures a track's tone as, and what the deck chain's three filters act on, so a single
 * pair keeps the measurement and the actuator describing the same thing.
 */
export const TONE_EDGE_HZ = [250, 4000] as const;
/** Centre of the middle region, geometrically. The peaking filter's frequency. */
export const TONE_MID_HZ = Math.round(Math.sqrt(TONE_EDGE_HZ[0] * TONE_EDGE_HZ[1]));

/** How far down the low end goes while the other deck owns it. Gone, without being a filter. */
const BASS_KILL_DB = 24;
/** How much of the top the outgoing track loses on its way out. */
const SWEEP_OUT_HIGH_DB = 9;
/** Fraction of the blend the low end takes to change hands. Short enough to read as one moment. */
const BASS_SWAP_WIDTH = 0.12;
/** Ceiling on the tone match. Past this it stops being "arriving in character" and is an effect. */
export const MAX_TILT_DB = 3;

export interface BandBlendRequest {
    /** Where through the blend the two tracks change places, 0..1. */
    crossover: number;
    /** The low end changes hands as a step at the crossover instead of crossfading through it. */
    swapBass: boolean;
    /** The outgoing track is filtered out of the way as it leaves, not only turned down. */
    sweepOut: boolean;
    /** dB the incoming deck's mid and top start bent by, so it arrives wearing the outgoing
     *  track's tone and returns to its own. Clamped; zero disables the match. */
    tiltDb: readonly [number, number];
    points?: number;
}

/** Three dB curves per deck, in the order [low, mid, high]. */
export interface BandBlendCurves {
    out: [Float32Array, Float32Array, Float32Array];
    in: [Float32Array, Float32Array, Float32Array];
}

/**
 * The per-band shape of one blend, on top of the overall gain curve.
 *
 * One gain curve for the whole spectrum is what makes a crossfade sound like a crossfade: every
 * frequency of both tracks is present through the middle of it, so two arrangements, two bass lines and
 * two sets of cymbals are all stacked at once. Giving each region its own seam is the answer the
 * literature reaches for too - the ideal version picks a seam per frequency bin by graph cut over a
 * spectrogram, which needs phase-preserving resynthesis and is not something a browser does to live
 * audio. Three regions is the same idea at the resolution a pair of shelves and a bell can act on, and
 * it costs three automation curves.
 *
 * What each region does, and why:
 *
 * - LOW changes hands at a stroke. Almost all of the mud in an overlap is below 250Hz, where two bass
 *   lines double the energy, beat against each other and cancel. One track owns it at a time.
 * - MID crossfades with the overall curve, unshaped. It is where both tracks are recognisable, and the
 *   region the listener is following the transition in.
 * - HIGH leaves early on the outgoing side. Rolling the top off a departing track makes it read as
 *   being pulled away rather than merely turned down, and clears its cymbals out of the way of the
 *   arriving ones, which are the other thing that stacks badly.
 *
 * The incoming deck's mid and top additionally start bent towards the outgoing track's tone and relax
 * to flat by the crossover: a dull master following a bright one is a step in timbre at the seam, and
 * this walks it instead.
 */
export const buildBandCurves = (request: BandBlendRequest): BandBlendCurves => {
    const points = request.points ?? 64;
    const seam = clamp(request.crossover, 0.15, 0.85);
    const width = Math.max(0.02, Math.min(BASS_SWAP_WIDTH, seam, 1 - seam));
    const tiltMid = clamp(request.tiltDb[0], -MAX_TILT_DB, MAX_TILT_DB);
    const tiltHigh = clamp(request.tiltDb[1], -MAX_TILT_DB, MAX_TILT_DB);

    const band = () => [
        new Float32Array(points), new Float32Array(points), new Float32Array(points),
    ] as [Float32Array, Float32Array, Float32Array];
    const out = band();
    const incoming = band();

    for (let index = 0; index < points; index += 1) {
        const progress = index / (points - 1);
        // 0 while the outgoing track still owns the low end, 1 once the incoming one has it.
        const handover = clamp((progress - (seam - width / 2)) / width, 0, 1);
        // Nothing at the seam, then accelerating: the top thins out as the track leaves rather
        // than stepping down the moment the two change places.
        const leaving = clamp((progress - seam) / Math.max(1e-3, 1 - seam), 0, 1) ** 2;
        // Full at the start of the blend, gone by the time the two change places.
        const settling = clamp(1 - progress / Math.max(1e-3, seam), 0, 1);

        if (request.swapBass) {
            out[0][index] = -BASS_KILL_DB * handover;
            incoming[0][index] = -BASS_KILL_DB * (1 - handover);
        }
        if (request.sweepOut) {
            out[2][index] = -SWEEP_OUT_HIGH_DB * leaving;
        }
        incoming[1][index] = tiltMid * settling;
        incoming[2][index] = tiltHigh * settling;
    }

    return { out, in: incoming };
};

/**
 * How far apart two tracks' tone sits, as the bend that would close the gap.
 *
 * Shares are used rather than absolute levels because the two tracks are already being matched for
 * loudness elsewhere; what is left is the SHAPE, and a share is what a shape is. The answer is the
 * mid and top corrections for the incoming deck, in dB, so that a bright track arriving after a
 * dull one is briefly dulled to match.
 */
export const toneTilt = (
    outgoing: readonly number[] | null | undefined,
    incoming: readonly number[] | null | undefined,
): [number, number] => {
    if (!outgoing || !incoming || outgoing.length < 3 || incoming.length < 3) return [0, 0];
    const bend = (band: number) => {
        const a = outgoing[band];
        const b = incoming[band];
        if (!(a > 0) || !(b > 0)) return 0;
        return clamp(10 * Math.log10(a / b), -MAX_TILT_DB, MAX_TILT_DB);
    };
    return [bend(1), bend(2)];
};

// ---------------------------------------------------------------------------------------------
// Loudness, in the unit broadcasting settled on
// ---------------------------------------------------------------------------------------------

/**
 * The offset that turns mean K-weighted power into LUFS, from ITU-R BS.1770.
 *
 * Exposed rather than folded in because the same weighting is applied twice - once in software over
 * a decoded file, once as two biquads in front of the live tap - and the two have to land in the
 * same unit or every level comparison between an offline profile and a playing deck is nonsense.
 */

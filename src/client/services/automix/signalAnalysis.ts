// src/services/automix/signalAnalysis.ts
// The measurement maths behind a blend: how loud a deck is, what tempo it is running at, and what
// shape the crossfade should take as a result. Pure - arrays and numbers in, numbers out - so
// every rule here is exercised without an audio device.
import { clamp, dbToGain } from './signalAnalysis/math';
import { buildBandCurves, buildCrossfadeCurves, headroomBell, toneTilt, BLEND_HEADROOM_DB, MAX_TILT_DB, TONE_EDGE_HZ, TONE_MID_HZ } from './signalAnalysis/gain';
import { ABSOLUTE_GATE_LUFS, gatedLoudness, kWeight, kWeightStep, measureProgramLoudness, LUFS_OFFSET_DB } from './signalAnalysis/loudness';

/** Slowest and fastest tempo worth looking for; outside this a "beat" is an artefact. */
const MIN_BPM = 60;
const MAX_BPM = 180;
/** Below this the autocorrelation peak is not distinguishable from its own noise floor. */
export const MIN_TEMPO_CONFIDENCE = 0.35;

/** Floor for every level reading. Digital silence and -Infinity both land here. */
export const SILENCE_DB = -90;

/** A dense, loud outro: it will bury whatever starts underneath it, so hand over early. */
const LOUD_OUTRO_DB = -14;
/** A decaying tail: letting it breathe sounds better than shouldering it aside. */
const QUIET_OUTRO_DB = -30;
/** Below this the track has already finished in every sense that matters; waiting is a hole. */
const SILENT_TAIL_DB = -45;
export const CROSSOVER_EARLY = 0.35;
export const CROSSOVER_LATE = 0.55;

/** Ceiling on how far the outgoing deck is pulled down to make room for the incoming one. */
export const MAX_TRIM_DB = 6;

/** How far the beat grid is allowed to stretch or shorten a planned blend. */
const BEAT_SNAP_TOLERANCE = 0.25;

/**
 * How many bars of evidence a bar-line vote is allowed to stand on.
 *
 * Long enough for a median to mean something, short enough that the grid has not walked off the
 * music by the far end of it. See the extrapolation note in `votePhase` for why both halves bind.
 */
const DOWNBEAT_WINDOW_BARS = 24;

/** RMS of one analyser frame, in dBFS. */
export const rmsDb = (samples: Float32Array): number => {
    if (!samples.length) return SILENCE_DB;
    let sum = 0;
    for (let index = 0; index < samples.length; index += 1) {
        sum += samples[index] * samples[index];
    }
    const rms = Math.sqrt(sum / samples.length);
    return rms > 0 ? Math.max(SILENCE_DB, 20 * Math.log10(rms)) : SILENCE_DB;
};

/**
 * Iterative radix-2 FFT, in place, real input.
 *
 * Hand-rolled rather than pulled in: it is thirty lines, it runs once per track in the background,
 * and the alternative is a dependency in the bundle of a music player that already ships an FFT in
 * the browser it runs on - just not one reachable from a decoded buffer.
 */
/** The bit-reversal permutation per transform size: the same few sizes, thousands of frames each. */
const bitReversal = new Map<number, Int32Array>();

const bitReversalOf = (n: number): Int32Array => {
    let table = bitReversal.get(n);
    if (table) return table;
    table = new Int32Array(n);
    for (let i = 1, j = 0; i < n; i += 1) {
        let bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        table[i] = j;
    }
    bitReversal.set(n, table);
    return table;
};

export const fft = (real: Float64Array, imag: Float64Array) => {
    const n = real.length;
    // The permutation from a table, and swaps through a temporary rather than array destructuring;
    // the butterflies below are untouched, so every output is bit for bit what it was.
    const reversed = bitReversalOf(n);
    for (let i = 1; i < n; i += 1) {
        const j = reversed[i];
        if (i < j) {
            let swap = real[i];
            real[i] = real[j];
            real[j] = swap;
            swap = imag[i];
            imag[i] = imag[j];
            imag[j] = swap;
        }
    }
    for (let len = 2; len <= n; len <<= 1) {
        const angle = (-2 * Math.PI) / len;
        const wReal = Math.cos(angle);
        const wImag = Math.sin(angle);
        for (let i = 0; i < n; i += len) {
            let curReal = 1;
            let curImag = 0;
            for (let k = 0; k < len / 2; k += 1) {
                const aReal = real[i + k];
                const aImag = imag[i + k];
                const bReal = real[i + k + len / 2] * curReal - imag[i + k + len / 2] * curImag;
                const bImag = real[i + k + len / 2] * curImag + imag[i + k + len / 2] * curReal;
                real[i + k] = aReal + bReal;
                imag[i + k] = aImag + bImag;
                real[i + k + len / 2] = aReal - bReal;
                imag[i + k + len / 2] = aImag - bImag;
                const nextReal = curReal * wReal - curImag * wImag;
                curImag = curReal * wImag + curImag * wReal;
                curReal = nextReal;
            }
        }
    }
};

/**
 * Spectral flux: how much energy appeared since the previous frame.
 *
 * Only rises count. A note or drum hit starts as energy arriving across many bins at once, while energy
 * leaving is just the previous sound decaying - counting decay too would smear every onset into the
 * sustain that follows it and leave nothing periodic to find.
 */
export const spectralFlux = (current: Float32Array, previous: Float32Array, bins: number): number => {
    const limit = Math.min(bins, current.length, previous.length);
    let flux = 0;
    for (let index = 0; index < limit; index += 1) {
        const now = Number.isFinite(current[index]) ? current[index] : SILENCE_DB;
        const before = Number.isFinite(previous[index]) ? previous[index] : SILENCE_DB;
        if (now > before) flux += now - before;
    }
    return flux;
};

export interface TempoEstimate {
    bpm: number;
    periodSec: number;
    /** 0..1, from how far the winning lag stands above the average lag. */
    confidence: number;
    /** Hops before the newest envelope sample where the most recent beat fell. */
    beatOffsetHops: number;
}

/**
 * Weight on a candidate tempo before its correlation is judged.
 *
 * Autocorrelation cannot tell a tempo from half or double of it - both are genuinely periodic -
 * and picking the raw peak lands on the wrong octave often enough to be useless. A bump centred
 * on 120 BPM is the standard tie-breaker and costs one exponential per lag.
 */
const tempoPrior = (bpm: number) => Math.exp(-0.5 * (Math.log2(bpm / 120) / 0.55) ** 2);

/**
 * How many multiples of a candidate period have to agree with it before it is believed.
 *
 * The prior above handles the octave, and `foldRatio` downstream forgives what is left of it. What
 * neither touches is the 3:2 and the 4:3, which were actually costing us the tempo: a tresillo - 3+3+2
 * sixteenths, most of what modern pop is built on - is genuinely periodic at three quarters of the
 * beat, so the single strongest lag has no reason to prefer the beat over it. Real logs carried "92
 * BPM, 123 at the end", 4:3 to within a rounding error, and `settledBpm` then correctly threw BOTH
 * readings away. One window locking onto a subdivision is why so many tracks ended up with no tempo at
 * all - and with no tempo there is no bend, no grid, no bar line and no entry alignment.
 *
 * What separates them: a true beat period repeats at every multiple of itself, so its 2x, 3x and 4x
 * lags sit on real peaks too; three quarters of a beat has exactly one of its first four multiples on a
 * peak. Summing the multiples is the entire discrimination, and it reuses correlations this pass
 * already computes.
 */
const TEMPO_HARMONICS = 4;

/**
 * How many beats back from the anchor the beat phase is measured over.
 *
 * Same bound and same reason as `DOWNBEAT_WINDOW_BARS`, one layer earlier: a phase is only as good
 * as the grid it was summed along, and that grid is straight while the music is not.
 */
const PHASE_BEATS = 96;

/**
 * Tempo and beat phase from an onset-strength envelope.
 *
 * Autocorrelation rather than a comb filter bank: one pass over a few hundred samples, no
 * dependency, and the by-product we actually need - the lag of the strongest self-similarity - is
 * the beat period directly. Returns null rather than a guess when the envelope is too short or
 * carries no periodicity at all, because a wrong grid is worse than no grid.
 */
export const estimateTempo = (envelope: readonly number[], hopSec: number): TempoEstimate | null => {
    if (!(hopSec > 0)) return null;
    const count = envelope.length;
    const minLag = Math.max(2, Math.round(60 / (MAX_BPM * hopSec)));
    const maxLag = Math.round(60 / (MIN_BPM * hopSec));
    // Three periods of the slowest tempo, or the longest lags are measured over a handful of
    // samples and win on noise alone.
    if (count < maxLag * 3) return null;

    let mean = 0;
    for (const value of envelope) mean += value;
    mean /= count;

    // Half-wave rectified around the mean: only above-average onsets carry the pulse.
    const centred = new Float64Array(count);
    let energy = 0;
    for (let index = 0; index < count; index += 1) {
        const value = Math.max(0, envelope[index] - mean);
        centred[index] = value;
        energy += value * value;
    }
    if (energy <= 0) return null;

    // Correlated past `maxLag`, because the harmonic test asks about multiples of candidates that
    // are themselves at the top of the range. Bounded by a third of the envelope as well: a lag
    // with only a handful of samples left to correlate over is one loud coincidence away from
    // outscoring everything, and this is the same reasoning as the length guard above.
    const topLag = Math.min(Math.floor(count / 3), maxLag * TEMPO_HARMONICS);
    const correlation = new Float64Array(topLag + 1);
    for (let lag = minLag; lag <= topLag; lag += 1) {
        let sum = 0;
        for (let index = lag; index < count; index += 1) {
            sum += centred[index] * centred[index - lag];
        }
        // Divided by the overlap: a long lag correlates over fewer samples and would otherwise
        // lose to a short one purely by construction.
        correlation[lag] = sum / (count - lag);
    }

    let bestLag = 0;
    let bestScore = 0;
    let scoreSum = 0;
    let scored = 0;

    for (let lag = minLag; lag <= maxLag; lag += 1) {
        // Weighted 1/k: the candidate itself is the claim, and each further multiple is weaker
        // evidence for it, because a real performance drifts across a lag four beats long in a way
        // it does not across one.
        let sum = 0;
        for (let harmonic = 1; harmonic <= TEMPO_HARMONICS; harmonic += 1) {
            const at = lag * harmonic;
            if (at > topLag) break;
            sum += correlation[at] / harmonic;
        }
        const score = sum * tempoPrior(60 / (lag * hopSec));
        scoreSum += score;
        scored += 1;
        if (score > bestScore) {
            bestScore = score;
            bestLag = lag;
        }
    }

    const average = scored ? scoreSum / scored : 0;
    if (!bestLag || bestScore <= 0 || average <= 0) return null;

    // The period to a FRACTION of a hop, which is the difference between having a beat grid and not.
    //
    // `bestLag` is a whole number of hops because the correlation was sampled at whole hops, and at 512
    // samples per hop the rungs of that ladder are 5 to 7 BPM apart around 130. Nothing in a real
    // library lands on a rung: against synthesised click tracks, seven tempos out of eight came back
    // between 0.3% and 1.1% wrong, and the eighth - period exactly 34 hops - came back exact. That error
    // is invisible in a BPM readout and fatal one layer down, because every consumer EXTRAPOLATES it. A
    // grid laid from one end of a four minute track walks off the music by five beats, so
    // `estimateDownbeat` medians over bars no longer on the music and correctly reports no pattern.
    // Handing the same detector the true period made it answer instantly. It was never the detector.
    //
    // Two ways the correlation carries more precision than its sampling:
    //
    // - The peak has a SHAPE. Three samples across it fix a parabola, whose vertex is where the peak
    //   actually is. Standard, and it costs three array reads.
    // - The peak repeats at every multiple of the period, and the h-th multiple sits h times further
    //   along the lag axis - so reading it there and dividing by h divides the error by h too. The
    //   multiples are already computed: the harmonic sum above needed them.
    //
    // Together the residual is a few hundredths of a hop rather than half of one.
    const refinePeriod = (lag: number): number => {
        for (let harmonic = TEMPO_HARMONICS; harmonic >= 1; harmonic -= 1) {
            const centre = lag * harmonic;
            if (centre + 1 > topLag) continue;
            // `lag` is only known to half a hop, so its h-th multiple is only known to h halves of
            // one. Search that far and no further: peaks sit a whole period apart and `minLag` is
            // an order of magnitude more than TEMPO_HARMONICS, so this cannot reach the next one.
            let peak = centre;
            const from = Math.max(minLag + 1, centre - harmonic);
            const to = Math.min(topLag - 1, centre + harmonic);
            for (let at = from; at <= to; at += 1) if (correlation[at] > correlation[peak]) peak = at;
            if (peak <= minLag || peak >= topLag) continue;

            const before = correlation[peak - 1];
            const after = correlation[peak + 1];
            const curve = before - 2 * correlation[peak] + after;
            // Not concave here means this multiple is sitting on a shoulder rather than a peak, and
            // a parabola through it points anywhere. Fall to the next multiple down.
            if (!(curve < 0)) continue;
            const period = (peak + (before - after) / (2 * curve)) / harmonic;
            // A refinement that moves further than the sampling error it exists to remove is not a
            // refinement; it is a different peak. Keep looking.
            if (Math.abs(period - lag) <= 0.5) return period;
        }
        return lag;
    };
    const period = refinePeriod(bestLag);

    // Which offset within the period the beats actually sit on: sum every sample the grid would land on
    // and keep the alignment that collects the most onset strength.
    //
    // Stepped by the refined period and stopped after a bounded number of beats, both for one reason:
    // this is an extrapolation like every other, and summing all the way back through a four minute
    // track adds up hundreds of positions the accumulated error has already walked off the music. They
    // contribute the same average nothing to every candidate offset, so the winner is decided by the
    // near end anyway - but they are noise on the comparison, and an offset that wins by noise is a beat
    // grid out by a fraction of a beat everywhere.
    let beatOffsetHops = 0;
    let bestPhase = -1;
    for (let offset = 0; offset < bestLag; offset += 1) {
        let sum = 0;
        for (let beat = 0; beat < PHASE_BEATS; beat += 1) {
            const index = Math.round(count - 1 - offset - beat * period);
            if (index < 0) break;
            sum += centred[index];
        }
        if (sum > bestPhase) {
            bestPhase = sum;
            beatOffsetHops = offset;
        }
    }

    return {
        bpm: 60 / (period * hopSec),
        periodSec: period * hopSec,
        confidence: clamp((bestScore / average - 1) / 2, 0, 1),
        beatOffsetHops,
    };
};

/**
 * How far into the blend the two tracks should change places.
 *
 * 0.5 - the plain equal-power midpoint - assumes both tracks are equally loud, and mastering levels
 * vary by 10dB across a library, which is why a symmetric fade so often sounds like the old song
 * sitting on top of the new one. The outgoing track's own measured level is the one thing known before
 * the incoming track has made a sound, so it sets the handover point: a loud dense outro gives way
 * early, a quiet decaying tail is allowed to run.
 */
export const crossoverFor = (outgoingDb: number | null): number => {
    if (outgoingDb === null || !Number.isFinite(outgoingDb)) {
        return (CROSSOVER_EARLY + CROSSOVER_LATE) / 2;
    }
    // Not monotonic on purpose. A quiet tail is worth waiting for; a track that has already faded
    // to nothing is not, and holding the incoming one back for it leaves an audible hole.
    if (outgoingDb <= SILENT_TAIL_DB) return CROSSOVER_EARLY;
    const loudness = clamp((outgoingDb - QUIET_OUTRO_DB) / (LOUD_OUTRO_DB - QUIET_OUTRO_DB), 0, 1);
    return CROSSOVER_LATE + (CROSSOVER_EARLY - CROSSOVER_LATE) * loudness;
};

/**
 * dB to pull the outgoing deck down by so the incoming track is not buried under it.
 *
 * Only ever an attenuation, and only ever of the track that is leaving. Lifting the incoming one
 * instead would risk clipping, and would have to be undone afterwards - an audible swell on every
 * song change.
 */
export const trimForBalance = (outgoingDb: number, incomingDb: number): number =>
    clamp(outgoingDb - incomingDb, 0, MAX_TRIM_DB);

export interface BlendShapeInput {
    /** Blend length the planner asked for, already clamped to what the track has left. */
    overlap: number;
    /** Recent level of the outgoing deck in dBFS, or null when it was never measured. */
    outgoingDb: number | null;
    /** Seconds from the start of the blend to the outgoing track's next beat, or null. */
    nextBeatIn: number | null;
    /** Beat period of the outgoing track in seconds, or null. */
    periodSec: number | null;
    minOverlap: number;
    /** Everything the outgoing track actually has left. */
    maxOverlap: number;
}

export interface BlendShape {
    overlap: number;
    crossover: number;
    /** True when the beat grid moved the length. Reported, so a claim can be checked. */
    snappedToBeat: boolean;
}

/**
 * Turns the planner's length plus whatever was measured into the blend that gets scheduled.
 *
 * The beat snap moves the crossover, not the start: the start is fixed by when the incoming deck
 * managed to load, and the crossover - the one moment in a blend where both tracks are equally present
 * - is what a listener hears as the transition happening. Landing it on a beat of the outgoing track is
 * the whole of the alignment honestly available without stretching time, which no browser can do
 * without shifting pitch with it.
 */
export const planBlendShape = (input: BlendShapeInput): BlendShape => {
    const crossover = crossoverFor(input.outgoingDb);
    const shape: BlendShape = { overlap: input.overlap, crossover, snappedToBeat: false };

    const { nextBeatIn, periodSec } = input;
    if (nextBeatIn === null || periodSec === null || !(periodSec > 0)) return shape;

    const low = Math.max(input.minOverlap, input.overlap * (1 - BEAT_SNAP_TOLERANCE));
    const high = Math.min(input.maxOverlap, input.overlap * (1 + BEAT_SNAP_TOLERANCE));
    if (low > high) return shape;

    // Beats fall at nextBeatIn + k periods; take whichever sits closest to the unsnapped crossover.
    const target = input.overlap * crossover;
    const beat = nextBeatIn + Math.round((target - nextBeatIn) / periodSec) * periodSec;
    if (!(beat > 0)) return shape;

    const overlap = beat / crossover;
    if (overlap < low || overlap > high) return shape;

    return { overlap, crossover, snappedToBeat: true };
};

/**
 * Headroom the summed blend is given while both masters are stacked.
 *
 * Equal power guarantees constant POWER, not constant PEAK: two modern masters both a decibel under
 * full scale can and do sum past it, and what that sounds like is a few hundred milliseconds of
 * distortion in the middle of every song change. A decibel and a half is the standard inter-sample
 * allowance and is inaudible as a level change.
 */
export const BEATS_PER_BAR = 4;

/** Which of a bar's phases one kind of evidence votes for, and how hard. */
interface PhaseVote {
    phase: number;
    /** The winner over the average of all phases. 1 is four phases that cannot be told apart. */
    contrast: number;
}

/**
 * Which phase of the bar an evidence envelope puts its weight on.
 *
 * Shared by the two kinds of evidence below, because the question and the guards are identical for
 * both and only the array differs. Returns null when the phases are indistinguishable, which is
 * what "this envelope has no opinion" must look like for the caller to prefer the other one.
 */
const votePhase = (
    envelope: readonly number[],
    hopSec: number,
    periodSec: number,
    beatOffsetSec: number,
    beatsPerBar: number,
): PhaseVote | null => {
    // The strongest frame within an eighth of a beat, not the frame the arithmetic lands on.
    //
    // Two errors to absorb, different sizes. A kick is one or two frames wide, so a grid half a frame
    // out already reads the shoulder of every hit instead of the hit. On top of that the grid is an
    // extrapolation from a period known to about a thousandth, so bars further from the anchor land
    // progressively further off - a few frames by the far end of the window. One frame either side
    // covers the first and not the second, and a phase that reads the gap beside its own hits scores
    // like a phase that has none.
    //
    // An eighth of a beat is the widest this can be without answering a different question: the four
    // candidate phases sit a WHOLE beat apart, so a window of a quarter beat around each can never reach
    // the next one's hits, and the vote still measures what it says it measures.
    const radius = Math.max(1, Math.round(periodSec / hopSec / 8));
    const at = (seconds: number) => {
        const centre = Math.round(seconds / hopSec);
        if (centre < 0 || centre >= envelope.length) return null;
        let peak = envelope[centre];
        for (let index = centre - radius; index <= centre + radius; index += 1) {
            if (index >= 0 && index < envelope.length && envelope[index] > peak) {
                peak = envelope[index];
            }
        }
        return peak;
    };

    // The TYPICAL strength on each candidate phase, not the average one.
    //
    // A median rather than a mean, and that is the whole robustness of this. A downbeat happens every
    // bar; an average is moved by one event, so a single loud moment anywhere - the first note after the
    // leading silence, say - is enough to nominate whichever phase it landed on. A median asks "does this
    // phase usually carry a hit", which is the question, and one transient cannot answer it.
    const middle = (values: number[]) => {
        if (!values.length) return 0;
        values.sort((a, b) => a - b);
        return values[values.length >> 1];
    };
    const scores: number[] = [];
    const span = envelope.length * hopSec;
    const barSec = periodSec * beatsPerBar;
    for (let phase = 0; phase < beatsPerBar; phase += 1) {
        const hits: number[] = [];
        const first = beatOffsetSec + phase * periodSec;
        // Only the last stretch of bars, because a grid is a straight line and music is not.
        //
        // One period times a bar number is an EXTRAPOLATION, only as good as the period it multiplies.
        // The period is measured to about a thousandth; four minutes is five hundred beats; a thousandth
        // of five hundred beats is half a beat. `at` forgives one frame - a fiftieth of a beat - so past
        // a couple of dozen bars from the anchor the arithmetic lands between the hits, on every phase
        // equally, and four equal medians is exactly what "no bar line" is made of. Synthesised click
        // tracks: unbounded, five tempos out of eight found nothing; bounded, eight out of eight.
        //
        // Counted back from the end of what it was handed, because that is where the phase is anchored -
        // `estimateTempo` reports the most recent beat, not the first. Which end of a track the window
        // covers is the caller's to decide, by choosing what to pass in.
        const bars = Math.floor((span - first) / barSec) + 1;
        for (let bar = Math.max(0, bars - DOWNBEAT_WINDOW_BARS); bar < bars; bar += 1) {
            const value = at(first + bar * barSec);
            if (value !== null) hits.push(value);
        }
        scores.push(middle(hits));
    }

    let best = 0;
    for (let phase = 1; phase < beatsPerBar; phase += 1) if (scores[phase] > scores[best]) best = phase;
    const mean = scores.reduce((sum, value) => sum + value, 0) / scores.length;

    // Two guards, ruling out two different kinds of nothing.
    //
    // Contrast: phases carrying the same evidence cannot be told apart, and picking the largest of four
    // equal numbers is picking noise.
    //
    // Height: the winning phase has to stand above the envelope's own floor. Contrast alone passes on a
    // signal with no onsets at all, because the ratio between four tiny numbers is still a ratio.
    //
    // That floor is measured over the same bars the scores were, and it has to be. The vote above only
    // looks at the last two dozen, for the extrapolation reason; a mean over the whole file then puts a
    // different piece of music on the other side of the inequality - and on anything that fades out,
    // very nearly every track, a LOUDER one. The choruses are inside that mean and the outro being
    // measured is not, so the kick plainly there gets rejected for not being as loud as the chorus was.
    // Six of the nine tracks in one listening log answered `no bar line found` this way, every one
    // profiled `decays out`, several at a rock-steady tempo - a near miss rather than a rout, which is
    // why the next log went three for three: on the synthetic fade-out in the tests the winner clears
    // the window's own floor comfortably and lands about 20% under the whole file's. Costing, each time
    // it does not clear it, all four of the things named below.
    const windowStart = Math.min(
        envelope.length - 1,
        Math.max(0, Math.round((span - DOWNBEAT_WINDOW_BARS * barSec) / hopSec)),
    );
    let floor = 0;
    for (let index = windowStart; index < envelope.length; index += 1) floor += envelope[index];
    floor /= envelope.length - windowStart;
    if (!(mean > 0) || scores[best] < mean * 1.25 || scores[best] < floor * 1.5) return null;

    return { phase: best, contrast: scores[best] / mean };
};

/**
 * Which beat of the bar is the "one".
 *
 * A beat grid says when the pulses are; it does not say which of them a bar starts on, and that is the
 * difference between a transition that lands and one that is a quarter note out for its whole length. A
 * null here is not one missing feature but four: no bar-line snap for the handover, no phrase alignment,
 * no bar grid for the live tap, and an incoming track that can only ever be entered at 0.00s. The cost
 * of answering "I do not know" is much higher than it looks from here.
 *
 * TWO kinds of evidence, because the first has a blind spot that covers most of a real library.
 *
 * The kick drum is the obvious one, and it was here alone: the bass drum marks the downbeat and the
 * snare the backbeat, so the bottom of the spectrum votes. But on four-on-the-floor - house, disco,
 * most dance pop, a lot of anything with a mastered bottom end - there is a kick on EVERY beat. All four
 * phases score the same, the contrast guard fires, and the answer is null. Correct on that evidence and
 * useless in effect: the tracks it fails on are precisely the ones whose grids are strongest and most
 * worth aligning to.
 *
 * Harmony is the second, and it sees exactly where the first is blind. Chords change on bar lines and
 * not with the kick pattern - so a four-on-the-floor track with a chord per bar answers clearly on
 * evidence the low band cannot carry. It reads per-frame chroma flux, from a spectrum the profiler was
 * computing anyway.
 *
 * Whichever votes with more contrast wins. Deliberately not an average of the two: they disagree by
 * whole beats when they disagree at all, and the mean of two phases is a third phase neither proposed.
 *
 * A trained classifier does this better. This does not have to be better, it has to beat picking a
 * phase at random, which is the alternative.
 *
 * Returns seconds from the start of the envelope to a downbeat, or null when neither kind of evidence
 * can tell the phases apart.
 */
export const estimateDownbeat = (
    lowEnvelope: readonly number[],
    hopSec: number,
    periodSec: number,
    /** Seconds from the start of the envelope to any beat of the grid. */
    beatOffsetSec: number,
    beatsPerBar = BEATS_PER_BAR,
    /** Per-frame harmonic change, on the same time base as `lowEnvelope`. */
    harmonicEnvelope?: readonly number[],
): number | null => {
    if (!(hopSec > 0) || !(periodSec > 0) || lowEnvelope.length < beatsPerBar * 4) return null;

    const kick = votePhase(lowEnvelope, hopSec, periodSec, beatOffsetSec, beatsPerBar);
    const harmony = harmonicEnvelope && harmonicEnvelope.length >= beatsPerBar * 4
        ? votePhase(harmonicEnvelope, hopSec, periodSec, beatOffsetSec, beatsPerBar)
        : null;

    const winner = kick === null ? harmony
        : harmony === null ? kick
            : harmony.contrast > kick.contrast ? harmony : kick;
    if (winner === null) return null;

    const barSec = periodSec * beatsPerBar;
    return ((beatOffsetSec + winner.phase * periodSec) % barSec + barSec) % barSec;
};

export * from './signalAnalysis/gain';
export * from './signalAnalysis/loudness';
export * from './signalAnalysis/math';

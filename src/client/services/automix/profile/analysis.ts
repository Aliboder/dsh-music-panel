/**
 * 结构分析数学：调性估计、平滑、人声起点与 novelty 边界。
 *
 * 从 trackProfile.ts 提出；纯函数，不依赖分析流水线状态。
 */

const VOCAL_SMOOTH_SEC = 0.5;

/** Positive modulo: wraps a beat offset into [0, span). */
export const modulo = (value: number, span: number) => ((value % span) + span) % span;

/** Feature rate for the structural analysis. Sections are tens of seconds; frames are wasted here. */
export const NOVELTY_BIN_SEC = 1;
/** Half the checkerboard kernel, in bins. Eight seconds total is about two bars either side. */
const NOVELTY_HALF_KERNEL = 4;
/** How far the kernel is allowed to shrink at the ends. Below a bar either side it is guessing. */
const NOVELTY_MIN_KERNEL = 2;
/** A boundary earlier than this is a count-in or a fade-in, not the end of a section. */
const NOVELTY_MIN_SEC = 2;
/** How far above the novelty curve's own mean a peak has to stand to count as a boundary. */
const NOVELTY_SIGMAS = 1;

const MAJOR_PROFILE = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
const MINOR_PROFILE = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];

const correlate = (a: readonly number[], b: readonly number[]) => {
    const meanA = a.reduce((sum, value) => sum + value, 0) / a.length;
    const meanB = b.reduce((sum, value) => sum + value, 0) / b.length;
    let top = 0;
    let leftSq = 0;
    let rightSq = 0;
    for (let index = 0; index < a.length; index += 1) {
        const left = a[index] - meanA;
        const right = b[index] - meanB;
        top += left * right;
        leftSq += left * left;
        rightSq += right * right;
    }
    return leftSq > 0 && rightSq > 0 ? top / Math.sqrt(leftSq * rightSq) : 0;
};

export interface KeyEstimate {
    key: number;
    major: boolean;
    confidence: number;
}

/**
 * Best-correlating key for a 12-bin chroma vector, and how clearly it won.
 *
 * Correlation against both templates at all twelve rotations is the standard method and is right
 * roughly three times in four on real pop - good enough to *choose between transitions*, which is
 * the only thing the answer is ever used for. It is nowhere near good enough to act on, and the
 * confidence is reported so a caller can decline rather than trust a coin flip.
 */
export const keyFromChroma = (chroma: readonly number[]): KeyEstimate => {
    let best = { key: -1, major: true, score: -Infinity };
    let runnerUp = -Infinity;

    for (let rotation = 0; rotation < 12; rotation += 1) {
        const rotated = chroma.map((_, index) => chroma[(index + rotation) % 12]);
        for (const major of [true, false]) {
            const score = correlate(rotated, major ? MAJOR_PROFILE : MINOR_PROFILE);
            if (score > best.score) {
                runnerUp = best.score;
                best = { key: rotation, major, score };
            } else if (score > runnerUp) {
                runnerUp = score;
            }
        }
    }

    if (best.key < 0 || !Number.isFinite(best.score) || best.score <= 0) {
        return { key: -1, major: true, confidence: 0 };
    }
    const margin = Number.isFinite(runnerUp) ? Math.max(0, best.score - runnerUp) : 0;
    return {
        key: best.key,
        major: best.major,
        // Both halves matter: a strong fit that a dozen other keys fit equally well says nothing.
        confidence: Math.min(1, Math.max(0, best.score) * Math.min(1, margin / 0.15)),
    };
};

/** Boxcar smoothing, off a prefix sum. The curve below is a ratio of noisy sums and holds no
 *  threshold raw - a voice reads as a hundred frames straddling it rather than a run above it. */
const smooth = (values: readonly number[], window: number): number[] => {
    const half = Math.max(0, Math.floor(window / 2));
    if (!half) return [...values];
    const prefix = new Float64Array(values.length + 1);
    for (let index = 0; index < values.length; index += 1) prefix[index + 1] = prefix[index] + values[index];
    return values.map((_, index) => {
        const from = Math.max(0, index - half);
        const to = Math.min(values.length, index + half + 1);
        return (prefix[to] - prefix[from]) / (to - from);
    });
};

/**
 * Where a voice first arrives, from a per-frame "how centred is this track right now" curve.
 *
 * The curve is a RATIO - centred energy against total energy in the vocal band - and that is the whole
 * of why it works. Measuring centred energy on its own tracks the track's volume, so a loud
 * instrumental section reads as more centred than a quiet sung one and the answer is whatever the
 * arrangement is doing rather than where the voice is.
 *
 * Thresholded halfway up the track's own range for the same reason the silence floor is relative:
 * mastering width varies more than the thing being measured. The sustain requirement separates a voice
 * from the other things that sit in the middle of a mix - a snare, a stab - there for a frame or two
 * and gone.
 */
export const firstSustained = (centre: readonly number[], hopSec: number): number | null => {
    if (!centre.length) return null;
    const curve = smooth(centre, Math.round(VOCAL_SMOOTH_SEC / hopSec));

    let low = Infinity;
    let high = -Infinity;
    for (const value of curve) {
        if (value < low) low = value;
        if (value > high) high = value;
    }
    // A mix whose centre-ness never moves has no arrival in it to find.
    if (!(high - low > 0.02)) return null;

    const threshold = low + (high - low) * VOCAL_RISE;
    const needed = Math.max(1, Math.round(VOCAL_MIN_SEC / hopSec));
    let run = 0;
    for (let index = 0; index < curve.length; index += 1) {
        if (curve[index] <= threshold) {
            run = 0;
            continue;
        }
        run += 1;
        if (run >= needed) return (index - run + 1) * hopSec;
    }
    return null;
};

/**
 * First structural boundary, by Foote novelty over a self-similarity matrix.
 *
 * Every bin is compared with every other (cosine distance between their chroma), making a matrix whose
 * block structure IS the song's structure - a section looks like a bright square, and the corner where
 * one square meets the next is a section change. Sliding a checkerboard kernel down the diagonal scores
 * exactly that corner shape: high where the music before and after are each self-similar but unlike
 * each other.
 *
 * Published by Foote in 2000 and still the standard non-neural method; librosa and msaf ship it. It
 * matters here because it answers a question that can be answered from a finished mix - "did this just
 * become a different piece of music" - rather than "is that a human", which needs a separated stem.
 */
export const findBoundaries = (bins: readonly Float64Array[], binSec: number): number[] => {
    const half = NOVELTY_HALF_KERNEL;
    if (bins.length < half * 2 + 3) return [];

    const unit = bins.map(bin => {
        let energy = 0;
        for (const value of bin) energy += value * value;
        const scale = energy > 0 ? 1 / Math.sqrt(energy) : 0;
        return bin.map(value => value * scale);
    });
    const similarity = (a: number, b: number) => {
        let dot = 0;
        for (let index = 0; index < 12; index += 1) dot += unit[a][index] * unit[b][index];
        return dot;
    };

    // Gaussian-tapered checkerboard: +1 on the two on-diagonal quadrants, -1 on the off-diagonal ones,
    // faded at the edges so a boundary is not scored by the far corners of the window.
    //
    // The kernel SHRINKS towards the two ends rather than refusing to score there. Refusing looks safe
    // and is not: with the first scorable bin four seconds in, a track whose intro ends before that does
    // not report "no boundary", it reports its SECOND boundary as its first - so the shortest intros
    // come out as the longest, the one direction this number must never be wrong in.
    //
    // It shrinks symmetrically, because a lopsided window is not a smaller measurement but a different
    // one: with more future than past inside it, the two on-diagonal quadrants outweigh the off-diagonal
    // pair and every edge bin scores high whatever the music is doing. Kept square and divided by its
    // own taper mass, a four-second kernel and a two-second one answer on the same scale and share one
    // threshold.
    const novelty = new Array<number>(bins.length).fill(0);
    const first = NOVELTY_MIN_KERNEL;
    const last = bins.length - 1 - NOVELTY_MIN_KERNEL;
    for (let centre = first; centre <= last; centre += 1) {
        const reach = Math.min(half, centre, bins.length - 1 - centre);
        let score = 0;
        let mass = 0;
        for (let a = -reach; a < reach; a += 1) {
            for (let b = -reach; b < reach; b += 1) {
                const sign = (a < 0) === (b < 0) ? 1 : -1;
                const taper = Math.exp(-(a * a + b * b) / (2 * (half / 2) ** 2));
                score += sign * taper * similarity(centre + a, centre + b);
                mass += taper;
            }
        }
        novelty[centre] = mass > 0 ? score / mass : 0;
    }

    const scored = novelty.slice(half, bins.length - half);
    // Music that never changes scores a flat zero (the kernel's two halves cancel), and a flat
    // curve has no peaks - only floating-point noise, which a sigma test would happily promote.
    if (Math.max(...scored) - Math.min(...scored) < 1e-6) return [];

    const mean = scored.reduce((sum, value) => sum + value, 0) / scored.length;
    const variance = scored.reduce((sum, value) => sum + (value - mean) ** 2, 0) / scored.length;
    const threshold = mean + NOVELTY_SIGMAS * Math.sqrt(variance);

    // Where inside its own bin the peak really sits, from how it leans against its two neighbours.
    //
    // A bin is a whole second and is reported by its LEFT edge, so an unrefined peak is `floor(boundary)`
    // - never late, never right, and short by half a second on average. Not a rounding nicety
    // downstream: the ceiling this number sets is spent by `quantiseToMusic` in whole bars, so a bar
    // that misses by a tenth of a second is not shortened, it is dropped.
    //
    // Three points around a maximum define a parabola, whose vertex is the sub-bin position - the same
    // refinement the tempo estimator uses on its peaks. Clamped to the bin because a near-flat top makes
    // the denominator vanish and the vertex fly off.
    const lean = (index: number) => {
        const left = novelty[index - 1];
        const right = novelty[index + 1];
        const curve = left - 2 * novelty[index] + right;
        if (!(Math.abs(curve) > 1e-12)) return 0;
        return Math.max(-0.5, Math.min(0.5, (left - right) / (2 * curve)));
    };

    // One bin inside the scored range at each end, never on its edge: novelty is zero outside it, and a
    // zero next to a real value wins "is a local maximum" by default. On real tracks that artefact put
    // four songs out of six at exactly the same boundary. With the kernel now reaching the ends,
    // `NOVELTY_MIN_SEC` is what actually sets the floor - which is what it was written to be.
    const earliest = Math.max(first + 1, Math.ceil(NOVELTY_MIN_SEC / binSec));
    const boundaries: number[] = [];
    for (let index = earliest; index < last; index += 1) {
        const isPeak = novelty[index] > novelty[index - 1] && novelty[index] >= novelty[index + 1];
        if (isPeak && novelty[index] > threshold) boundaries.push((index + lean(index)) * binSec);
    }
    return boundaries;
};

/** Least-squares slope of a dB series, per second. */
export const slopePerSec = (values: readonly number[], hopSec: number) => {
    const count = values.length;
    if (count < 2) return 0;
    const meanX = (count - 1) / 2;
    const meanY = values.reduce((sum, value) => sum + value, 0) / count;
    let top = 0;
    let bottom = 0;
    for (let index = 0; index < count; index += 1) {
        const dx = index - meanX;
        top += dx * (values[index] - meanY);
        bottom += dx * dx;
    }
    return bottom > 0 ? (top / bottom) / hopSec : 0;
};

/** The half of a profile that is a function of a level envelope and nothing else. */

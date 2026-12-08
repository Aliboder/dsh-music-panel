/**
 * beat_this 的 mel 前端：重采样、滤波器组与对数 mel 频谱。
 */

export const BEAT_THIS_SAMPLE_RATE = 22050;
export const N_FFT = 1024;
export const HOP = 441;
/** 22050 / 441. Every output frame is one fiftieth of a second. */
export const BEAT_THIS_FPS = BEAT_THIS_SAMPLE_RATE / HOP;
export const N_MELS = 128;
export const F_MIN = 30;
export const F_MAX = 11000;
/** Inside log1p, so the compressed scale matches what the checkpoint saw. */
export const LOG_MULTIPLIER = 1000;
export const AMIN = 1e-10;

/** Slaney mel, the torchaudio default - linear to 1kHz, logarithmic above it. */
export const hzToMel = (hz: number): number => {
    const fSp = 200 / 3;
    if (hz < 1000) return hz / fSp;
    return 1000 / fSp + Math.log(hz / 1000) / (Math.log(6.4) / 27);
};

export const melToHz = (mel: number): number => {
    const fSp = 200 / 3;
    const minLogMel = 1000 / fSp;
    if (mel < minLogMel) return fSp * mel;
    return 1000 * Math.exp((Math.log(6.4) / 27) * (mel - minLogMel));
};

/** One mel band: its weights over the FFT bins, and the range of bins where they are not zero. */
export interface MelBand {
    weights: Float64Array;
    start: number;
    end: number;
}

/**
 * Triangular filterbank, built once and reused for every track.
 *
 * The triangles are laid out in HERTZ between mel-spaced corners, which is what torchaudio does -
 * not in the mel domain, where they would be symmetric. Same corners, different slopes.
 *
 * Each band also carries the bins it covers. A triangle is a few to a few dozen bins wide - 1004
 * non-zero weights in the whole 128 x 513 matrix - and summing only those was most of the transform's
 * time saved (710 -> 155 ms on a four-minute track, M4 Pro). The skipped terms are exact zeros, so
 * the result is bit for bit what the full sum gave.
 */
export const buildFilterbank = (): MelBand[] => {
    const bins = N_FFT / 2 + 1;
    const melMin = hzToMel(F_MIN);
    const melMax = hzToMel(F_MAX);
    const corners = Array.from({ length: N_MELS + 2 }, (_, index) =>
        melToHz(melMin + ((melMax - melMin) * index) / (N_MELS + 1)));

    // One row per mel band rather than per FFT bin: the inner loop of the transform walks a band's
    // own bins, so this is the layout that reads sequentially.
    return Array.from({ length: N_MELS }, (_, band) => {
        const row = new Float64Array(bins);
        const [left, centre, right] = [corners[band], corners[band + 1], corners[band + 2]];
        for (let bin = 0; bin < bins; bin += 1) {
            const hz = (bin * BEAT_THIS_SAMPLE_RATE) / N_FFT;
            const rising = centre === left ? 0 : (hz - left) / (centre - left);
            const falling = right === centre ? 0 : (right - hz) / (right - centre);
            row[bin] = Math.max(0, Math.min(rising, falling));
        }
        let start = 0;
        while (start < bins && row[start] === 0) start += 1;
        let end = bins;
        while (end > start && row[end - 1] === 0) end -= 1;
        return { weights: row, start, end };
    });
};

/**
 * Centre frequency of each of the 128 mel bands, in Hz - where its triangle peaks. Read by the
 * beat accents (beatAccents.ts) to split the spectrogram into low / mid / high; the model never sees it.
 */
export const melBandCentresHz = (): number[] => {
    const melMin = hzToMel(F_MIN);
    const melMax = hzToMel(F_MAX);
    return Array.from({ length: N_MELS }, (_, band) =>
        melToHz(melMin + ((melMax - melMin) * (band + 1)) / (N_MELS + 1)));
};

/** Mel bands per spectrogram frame. */
export const MEL_BANDS = N_MELS;

let filterbank: MelBand[] | null = null;
/**
 * Periodic Hann, the STFT convention - `size`, not `size - 1`, in the denominator.
 *
 * Not called `window`: that shadows the global one, and the only symptom is that the model call
 * further down silently stops finding the bridge.
 */
let hann: Float64Array | null = null;

export interface MelSpectrogram {
    /** Frames × 128, row-major, ready to hand to the model as [1, frames, 128]. */
    data: Float32Array;
    frames: number;
}


/**
 * The log-mel spectrogram Beat This! was trained on.
 *
 * Centred like `torch.stft(center=True, pad_mode='reflect')`: the signal is reflected by half a
 * window at each end so frame `i` is centred on sample `i * HOP` rather than starting there. Load-
 * bearing, not cosmetic - without it every beat returns half a window (23ms) late, which is most of
 * the tolerance the whole grid is judged on.
 *
 * Async for the same reason `analyseTrack` is, and not optional: in the renderer this is 682ms in ONE
 * block on a four-minute track, 1017ms on a six-minute one - not a slow function but a frozen window
 * (lyrics stop, visualiser stops) once per analysed track. `analyseTrack` had been through this and
 * carries the fix; this arrived later without it, which is how a closed stutter came back.
 */
export const melSpectrogram = async (mono: Float32Array): Promise<MelSpectrogram> => {
    if (!filterbank) filterbank = buildFilterbank();
    if (!hann) {
        hann = new Float64Array(N_FFT);
        for (let index = 0; index < N_FFT; index += 1) {
            hann[index] = 0.5 * (1 - Math.cos((2 * Math.PI * index) / N_FFT));
        }
    }

    const pad = N_FFT / 2;
    const padded = new Float64Array(mono.length + 2 * pad);
    for (let index = 0; index < pad; index += 1) {
        // Reflect without repeating the edge sample, which is numpy's 'reflect' and torch's default.
        padded[index] = mono[Math.min(pad - index, mono.length - 1)];
        padded[padded.length - 1 - index] = mono[Math.max(0, mono.length - 1 - (pad - index))];
    }
    padded.set(mono, pad);

    const frames = Math.floor((padded.length - N_FFT) / HOP) + 1;
    if (frames <= 0) return { data: new Float32Array(0), frames: 0 };

    const data = new Float32Array(frames * N_MELS);
    const real = new Float64Array(N_FFT);
    const imag = new Float64Array(N_FFT);
    const magnitude = new Float64Array(N_FFT / 2 + 1);
    // torchaudio normalises the transform by the square root of the window length.
    const scale = 1 / Math.sqrt(N_FFT);

    let yieldBy = performance.now() + YIELD_BUDGET_MS;
    for (let frame = 0; frame < frames; frame += 1) {
        // Checked per frame rather than per N frames: one frame is a 1024-point transform plus 128
        // band sums, which is a fixed and small amount of work, so a time budget spends exactly as
        // long as it says on any machine. A frame COUNT is the thing that turned out not to be an
        // amount of work the last time this bug was fixed - see YIELD_BUDGET_MS in uiYield.
        if (performance.now() >= yieldBy) {
            await yieldToUi();
            yieldBy = performance.now() + YIELD_BUDGET_MS;
        }
        const start = frame * HOP;
        for (let index = 0; index < N_FFT; index += 1) {
            real[index] = padded[start + index] * hann[index];
            imag[index] = 0;
        }
        fft(real, imag);
        for (let bin = 0; bin < magnitude.length; bin += 1) {
            magnitude[bin] = Math.sqrt(real[bin] * real[bin] + imag[bin] * imag[bin]) * scale;
        }
        for (let band = 0; band < N_MELS; band += 1) {
            const { weights, start: from, end: to } = filterbank[band];
            let energy = 0;
            for (let bin = from; bin < to; bin += 1) energy += magnitude[bin] * weights[bin];
            data[frame * N_MELS + band] = Math.log1p(LOG_MULTIPLIER * Math.max(energy, AMIN));
        }
    }
    return { data, frames };
};


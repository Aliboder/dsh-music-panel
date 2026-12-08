/**
 * WGSL 公共片段：GELU、GEMM 拼装与 tile 工具。
 */

export const GELU = /* wgsl */ `
fn erf_f32(v: f32) -> f32 {
  let a = abs(v);
  let x = 1.0 / (1.0 + 0.3275911 * a);
  let y = 1.0 - ((((1.061405429 * x - 1.453152027) * x + 1.421413741) * x - 0.284496736) * x + 0.254829592) * x * exp(-a * a);
  return select(-y, y, v >= 0.0);
}
fn gelu(v: f32) -> f32 { return 0.5 * v * (1.0 + erf_f32(v * 0.7071067811865476)); }
`;

/** GEMM / GEMM_TR epilogue flags, combined with |. */
export const GEMM_GELU = 1;
/** y += side[row] * value: the LayerScale'd residual add of a transformer half-layer. */
export const GEMM_RESIDUAL = 2;

/** The weight read, from an f32 export or from fp16 pairs packed in u32 (the --f16 export). */
export const weightRead = (f16: boolean) => (f16 ? /* wgsl */ `
@group(0) @binding(1) var<storage, read> w: array<u32>;
fn wload(e: u32) -> f32 {
  let pair = unpack2x16float(w[e >> 1u]);
  return select(pair.x, pair.y, (e & 1u) == 1u);
}` : /* wgsl */ `
@group(0) @binding(1) var<storage, read> w: array<f32>;
fn wload(e: u32) -> f32 { return w[e]; }`);

/**
 * How a GEMM multiplies. 'f32': f32 tiles and f32 FMAs. 'f16' (needs shader-f16): both tiles are kept
 * in workgroup memory as f16 - half the tile traffic - and each 16-deep K step is multiplied and
 * summed in f16, that partial then added into the f32 accumulator, so the rounding of a long K never
 * piles up in f16. Inputs, outputs and the epilogue stay f32.
 *
 * M4, one segment, GPU time: 152.5 ms with the scalar tiles this replaced, 141.7 ms 'f32', 128.0 ms
 * 'f16' (f16 tiles with f32 FMAs: 134 ms, about as far from f32 - not kept). 'f16' leaves the layers
 * 50-64 dB from the graph and the stem 58-77 dB under the mix; a near-silent stem then misses
 * red_line.py's 0.01 dB (0.018), but the drum hits are the f32 ones - on a whole track with drums,
 * 385 of 386 at the same frame and kind, strengths 0.0005 apart, the drum coverage identical.
 */
export type GemmMode = 'f32' | 'f16';

/**
 * The 16-deep K step shared by every GEMM here: tiles `as_` ([16 k][16 row quads]) and `bs_` ([16 k]
 * [16 column quads]) in workgroup memory, so an invocation's four rows are one vector read and its
 * four columns another - two reads per 16 FMAs. `acc` is the invocation's 4 x 4 block, a vec4f per row.
 * Each invocation fills one whole vector of each tile (4 x 256 = 1024 values): a write to one lane of
 * a shared vector is a read-modify-write of all four on Metal, and four invocations writing the lanes
 * of one vector race.
 * In f32 these are the scalar loop's FMAs in the same order, though Metal no longer returns them bit for
 * bit (red_line.py: the same 0.0006 dB and the same SNR against the graph).
 */
export const tiles = (mode: GemmMode) => /* wgsl */ `
var<workgroup> as_: array<${mode === 'f16' ? 'vec4h' : 'vec4f'}, 256>;
var<workgroup> bs_: array<${mode === 'f16' ? 'vec4h' : 'vec4f'}, 256>;`;
export const tileVector = (mode: GemmMode, value: string) => `${mode === 'f16' ? 'vec4h' : 'vec4f'}(${value})`;
export const kStep = (mode: GemmMode) => (mode === 'f16' ? /* wgsl */ `
    var part: array<vec4h, 4>;
    for (var kk = 0u; kk < 16u; kk++) {
      let a = as_[kk * 16u + l.y];
      let bb = bs_[kk * 16u + l.x];
      for (var i = 0u; i < 4u; i++) { part[i] = fma(vec4h(a[i]), bb, part[i]); }
    }
    for (var i = 0u; i < 4u; i++) { acc[i] += vec4f(part[i]); }` : /* wgsl */ `
    for (var kk = 0u; kk < 16u; kk++) {
      let a = as_[kk * 16u + l.y];
      let bb = bs_[kk * 16u + l.x];
      for (var i = 0u; i < 4u; i++) { acc[i] = fma(vec4f(a[i]), bb, acc[i]); }
    }`);
export const enableF16 = (mode: GemmMode) => (mode === 'f16' ? 'enable f16;' : '');

/**
 * The shared body of GEMM and GEMM_TR: Y[M, N] = W[M, K] . B[K, N] + bias[M], B gathered from the input
 * by `gather(k, n)` (no im2col buffer), each result written by `store(row, col, value)`. 64 x 64
 * output tile per workgroup, 4 x 4 per invocation, K in steps of 16 through workgroup memory.
 */
export const gemmBody = (columns: string, mode: GemmMode) => /* wgsl */ `
${tiles(mode)}
@compute @workgroup_size(16, 16)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_id) l: vec3u, @builtin(local_invocation_index) li: u32) {
  let n = ${columns};
  let row0 = wg.y * 64u;
  let col0 = wg.x * 64u;
  var acc: array<vec4f, 4>;
  for (var k0 = 0u; k0 < p.k; k0 += 16u) {
    // Invocation li: rows 4 (li / 16).. at k li % 16 of A, columns 4 (li % 16).. at k li / 16 of B.
    let ak = k0 + li % 16u;
    var av = vec4f(0.0);
    let bk = k0 + li / 16u;
    var bv = vec4f(0.0);
    for (var c = 0u; c < 4u; c++) {
      let ar = row0 + (li / 16u) * 4u + c;
      if (ar < p.m && ak < p.k) { av[c] = wload(ar * p.k + ak); }
      let bc = col0 + (li % 16u) * 4u + c;
      if (bk < p.k && bc < n) { bv[c] = gather(bk, bc); }
    }
    as_[(li % 16u) * 16u + li / 16u] = ${tileVector(mode, 'av')};
    bs_[li] = ${tileVector(mode, 'bv')};
    workgroupBarrier();${kStep(mode)}
    workgroupBarrier();
  }
  for (var i = 0u; i < 4u; i++) {
    let r = row0 + l.y * 4u + i;
    if (r >= p.m) { continue; }
    for (var j = 0u; j < 4u; j++) {
      let c = col0 + l.x * 4u + j;
      if (c >= n) { continue; }
      store(r, c, acc[i][j]);
    }
  }
}
`;

/**
 * Conv2d as an implicit GEMM: [cin, hin, win] -> [m, hout, wout], weights [m, cin * kh * kw] (ONNX's
 * own order), any stride / padding / dilation per axis. Bias, then GELU (GEMM_GELU), then either
 * written or added into y scaled by side[row] (GEMM_RESIDUAL). A 1x1 over [cin, 1, tokens] is a Linear.
 */

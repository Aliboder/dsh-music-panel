/**
 * GEMM 内核：普通与转置两种权重布局。
 */

import { GELU, GEMM_GELU, GEMM_RESIDUAL, weightRead, type GemmMode, tiles, tileVector, kStep, enableF16, gemmBody } from './source';

export const gemmSource = (f16: boolean, mode: GemmMode = 'f32') => /* wgsl */ `
${enableF16(mode)}
${GELU}
struct P { m: u32, k: u32, cin: u32, kh: u32, kw: u32, sh: u32, sw: u32, ph: u32, pw: u32, dh: u32, dw: u32, hin: u32, win: u32, hout: u32, wout: u32, flags: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
${weightRead(f16)}
@group(0) @binding(2) var<storage, read> b: array<f32>;
@group(0) @binding(3) var<storage, read> side: array<f32>;
@group(0) @binding(4) var<storage, read_write> y: array<f32>;
@group(0) @binding(5) var<uniform> p: P;

fn gather(k: u32, n: u32) -> f32 {
  let taps = p.kh * p.kw;
  let ci = k / taps;
  let r = k - ci * taps;
  let a = r / p.kw;
  let c = r - a * p.kw;
  let ho = n / p.wout;
  let wo = n - ho * p.wout;
  let hi = i32(ho * p.sh + a * p.dh) - i32(p.ph);
  let wi = i32(wo * p.sw + c * p.dw) - i32(p.pw);
  if (hi < 0 || hi >= i32(p.hin) || wi < 0 || wi >= i32(p.win)) { return 0.0; }
  return x[(ci * p.hin + u32(hi)) * p.win + u32(wi)];
}

fn store(r: u32, c: u32, sum: f32) {
  var v = sum + b[r];
  if ((p.flags & ${GEMM_GELU}u) != 0u) { v = gelu(v); }
  let o = r * p.hout * p.wout + c;
  if ((p.flags & ${GEMM_RESIDUAL}u) != 0u) { y[o] = y[o] + side[r] * v; } else { y[o] = v; }
}
${gemmBody('p.hout * p.wout', mode)}
`;

/**
 * ConvTranspose (kernel 8, stride 4) along H (axis 0) or W (axis 1), then the graph's crop of 2 at
 * either end: [cin, hin, win] -> [cout, 4 hin, win] or [cout, hin, 4 win]. Rows are (co, phase),
 * K is (ci, t): output 4q + ph reads input q - t through tap ph + 4t, so the columns run over
 * q = 0..len (one more than the input, for the taps that reach past its end) and the crop drops what
 * falls outside. Bias, then GELU if GEMM_GELU.
 */
export const gemmTrSource = (f16: boolean, mode: GemmMode = 'f32') => /* wgsl */ `
${enableF16(mode)}
${GELU}
struct P { m: u32, k: u32, cin: u32, hin: u32, win: u32, axis: u32, flags: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
${weightRead(f16)}
@group(0) @binding(2) var<storage, read> b: array<f32>;
@group(0) @binding(3) var<storage, read_write> y: array<f32>;
@group(0) @binding(4) var<uniform> p: P;

fn gather(k: u32, n: u32) -> f32 {
  let ci = k / 2u;
  let t = k - ci * 2u;
  if (p.axis == 0u) {
    let q = n / p.win;
    let w = n - q * p.win;
    if (q < t || q - t >= p.hin) { return 0.0; }
    return x[(ci * p.hin + q - t) * p.win + w];
  }
  let h = n / (p.win + 1u);
  let q = n - h * (p.win + 1u);
  if (q < t || q - t >= p.win) { return 0.0; }
  return x[(ci * p.hin + h) * p.win + q - t];
}

fn store(r: u32, c: u32, sum: f32) {
  let co = r / 4u;
  let ph = r - co * 4u;
  var v = sum + b[co];
  if ((p.flags & ${GEMM_GELU}u) != 0u) { v = gelu(v); }
  if (p.axis == 0u) {
    let q = c / p.win;
    let w = c - q * p.win;
    let o = 4u * q + ph;
    if (o < 2u || o - 2u >= 4u * p.hin) { return; }
    y[(co * 4u * p.hin + o - 2u) * p.win + w] = v;
  } else {
    let h = c / (p.win + 1u);
    let q = c - h * (p.win + 1u);
    let o = 4u * q + ph;
    if (o < 2u || o - 2u >= 4u * p.win) { return; }
    y[(co * p.hin + h) * 4u * p.win + o - 2u] = v;
  }
}
${gemmBody('select(p.hin * (p.win + 1u), (p.hin + 1u) * p.win, p.axis == 0u)', mode)}
`;

/**
 * First pass of a mean or a variance over groups: workgroup (part, group) sums its share of the
 * group's n = c * inner values, element (ch, i) at x[ch * cs + group * gs + i]. Mode 0 sums the
 * values; mode 1 sums squared deviations from the group's mean, already in stats[group * 4].
 */

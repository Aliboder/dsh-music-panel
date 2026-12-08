/**
 * WGSL 内核出口：按用途拆在 wgsl/*.ts，这里保持原有导出面。
 */

export * from './wgsl/source';
export * from './wgsl/gemm';
export * from './wgsl/stats';
export * from './wgsl/norm';
export * from './wgsl/attn';
export * from './wgsl/stft';

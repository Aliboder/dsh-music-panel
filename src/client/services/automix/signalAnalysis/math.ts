/**
 * 自动过渡的通用数学工具。
 */

export const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

export const dbToGain = (db: number): number => 10 ** (db / 20);


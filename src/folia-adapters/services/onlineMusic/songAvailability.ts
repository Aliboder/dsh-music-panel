// 替身上游：src/services/onlineMusic/songAvailability.ts
// DSH Host 已按平台判定可用性，浏览器沿用曲目行的结果。
export const isSongUnavailable = (song: { unavailable?: boolean } | null) => !song || !!song.unavailable

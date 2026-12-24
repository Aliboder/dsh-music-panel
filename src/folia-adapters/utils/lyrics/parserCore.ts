// 替身上游：src/utils/lyrics/parserCore.ts
// 播放器只需要上游的间奏判定，避免把 TTML、DOM 解析器再次打入音频包。
export const INTERLUDE_FULL_TEXT = '......';
export const isInterludeLine = (line: { fullText: string }): boolean => line.fullText === INTERLUDE_FULL_TEXT;

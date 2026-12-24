// 替身上游：src/services/localMusicService.ts 的文件类型与错误文案。
// 目录句柄只交出已过 DSH 扩展名白名单的音乐文件（包括 .oga 和 .mp4）。
// 歌词和外部封面仍由 Host 独立按需读取，不存入曲目索引。
export const getSnapshotFileKind = () => 'audio'
export const i18n = { t: (key: string, { folder }: { folder: string }) => folder + ': ' + key }

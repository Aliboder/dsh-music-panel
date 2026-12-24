// 替身上游：src/services/onlineMusic/songMetadata.ts，队列快照已有展示字段，查询不加载音源。
export const getProviderSongMetadata = (song: any) => ({
    artists: song.artist ? [{ name: song.artist }] : [],
    album: song.album ? { name: song.album } : undefined,
    aliases: [],
    translatedNames: [],
})

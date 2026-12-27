// 替身上游：sources/qq/core/qqNormalize.ts。保留插件歌单的 VIP 角标，其他字段与上游一致。
import { normalizeQqSong as normalize } from '../../../../../folia/sources/qq/core/qqNormalize'
export * from '../../../../../folia/sources/qq/core/qqNormalize'

export const normalizeQqSong = (raw: unknown) => {
    const song = normalize(raw)
    const item = raw as { id?: unknown; title?: unknown; artists?: unknown; data?: { vip?: boolean }; pay?: { pay_play?: unknown; payplay?: unknown }; payplay?: unknown } | null
    const cached = typeof item?.title === 'string' && Array.isArray(item.artists) && typeof item.id === 'string'
        && item.data !== null && typeof item.data === 'object'
    const vip = cached ? item.data?.vip === true : Number(item?.pay?.pay_play ?? item?.pay?.payplay ?? item?.payplay) === 1
    return vip ? { ...song, data: { ...song.data, vip: true } } : song
}

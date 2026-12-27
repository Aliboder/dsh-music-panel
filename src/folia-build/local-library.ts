// 由 build-local-library.mjs 暴露上游服务内的扫描函数。
import {
    collectImportDiffPlan, EMBEDDED_METADATA_VERSION, fileHandleMap, IMPORT_CONCURRENCY, mapWithConcurrency,
} from '../../folia/src/services/localMusicService'
import { normalizeLocalLyricFormatOrder } from '../../folia/src/utils/lyrics/localLyricFormatOrder'

export { createLyricPrematchStore } from '../../folia/src/services/lyricPrematch'
export { repairLatin1DecodedGbkText, hasLegacyId3Tags } from '../../folia/src/utils/legacyTagTextRepair'
export { createFoliaIgnoreMatcher, isIgnoredByFoliaMatchers } from '../../folia/src/utils/foliaIgnore'
export { canFillFromOnlineMetadata } from '../../folia/src/utils/localSongFieldPlan'
export { buildFileSignature, getFolderCoverPriority } from '../../folia/src/services/localMusicService'
export { createWatchTimers } from '../../folia/src/services/localMusicService'
export { isRelevantLocalLibraryChange } from '../../folia/src/utils/localLibraryWatchRecords'
export { EMBEDDED_METADATA_VERSION, IMPORT_CONCURRENCY, mapWithConcurrency }

export async function planImport(handle, songs, previous) {
    try {
        // Host 的根目录以绝对路径单独分区，树内使用固定的相对路径前缀。
        return await collectImportDiffPlan('root', handle, songs, previous, normalizeLocalLyricFormatOrder([]))
    } finally {
        // Folia 留给浏览器播放用的句柄在 Node 中不应常驻。
        fileHandleMap.clear()
    }
}

export { getNavidromeScrobbleThresholdSeconds } from '../../folia/src/utils/navidromeScrobble'
export { NowPlayingProvider } from '../../folia/src/services/nowPlayingProvider'

export { holdPlayLength } from '../../folia/src/services/wholeSongCheck'
export { createLyricFallbackGate } from '../../folia/src/services/lyricFallback/gate'
export { isLyricSearchStoppedFor, nextLyricSearchMisses } from '../../folia/src/services/localLyricSearchStop'
export { keyOfScope, navidromePlayAccount } from '../../folia/src/components/app/home/explore/recentPlays'
export { computeImportedAssignments } from '../../folia/src/utils/localLibraryImportAssignment'
export { getAlbumImportContextKey, normalizeLocalLibraryName } from '../../folia/src/utils/localLibraryNames'
export { buildLocalLibraryIndex, followEntityRedirect } from '../../folia/src/utils/localLibraryIndex'
export { isLocalFolderIgnored } from '../../folia/src/services/localLibraryFolderIgnore'
export { reorderFoliaPlaylistEntries, removeFoliaPlaylistEntries } from '../../folia/src/utils/foliaPlaylistEntries'

export { readAlignedPages, ARTIST_SONGS_CAP } from '../../folia/src/services/onlineMusic/alignedPages'
export { normalizeLrcLineHeads } from '../../folia/src/utils/lyrics/lrcTimestamp'

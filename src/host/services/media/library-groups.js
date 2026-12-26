import { dirname } from 'node:path'
import { buildLocalLibraryIndex, computeImportedAssignments, getAlbumImportContextKey,
  normalizeLocalLibraryName } from '../../vendor/local-library-folia/scan.bundle.mjs'

// 同目录的合辑共享实体，DSH 的跨目录手工分组优先。按目录分批，避免整库两两比较。
export function assignLibraryGroups(tracks) {
  const contexts = new Map()
  const names = new Map()
  for (const track of tracks) {
    const folder = dirname(track.path).replace(/\\/g, '/').replace(/\/(?:cd|disc|disk)\s*\d+$/i, '')
    const song = { id: track.path, folderName: folder, filePath: folder + '/' + track.name,
      importedMetadata: { albumName: track.album, artistNames: [track.artist || ''] } }
    const key = getAlbumImportContextKey(song, track.album || '')
    if (!contexts.has(key)) contexts.set(key, [])
    contexts.get(key).push({ song, track })
  }
  for (const [key, rows] of contexts) {
    const lookup = { index: buildLocalLibraryIndex([]), currentAssignments: new Map(), contextAlbumIds: new Map(),
      artistAliasEntityIds: new Map(), albumIdsByArtistEntity: new Map(), albumMembers: new Map() }
    for (let i = 0; i < rows.length; i += 128) {
      const batch = rows.slice(i, i + 128)
      let serial = 0
      const { assignments, created } = computeImportedAssignments(batch.map(r => r.song), lookup, true, () => String(++serial))
      const entities = new Map(created.map(e => [e.id, e]))
      assignments.forEach((entry, at) => {
        const track = batch[at].track
        if (entry.albumEntityId && !track.albumGroup) {
          track.albumEntity = 'album:' + JSON.stringify(key.split('\0'))
          track.album = entities.get(entry.albumEntityId)?.displayName || track.album
        }
        // 保留 AC/DC 一类包含斜线的正式名字，DSH 也接受 feat.、中文顿号等写法。
        if (track.artist && !/[&,、，]|\b(?:feat|ft)\.?\s|[a-z]\/[a-z]/i.test(track.artist)) {
          const artists = entry.artistEntityIds.map(id => {
            const label = entities.get(id).displayName
            const normalized = normalizeLocalLibraryName(label)
            if (!names.has(normalized)) names.set(normalized, label)
            return names.get(normalized)
          })
          if (artists.length) track.artist = artists.join(' / ')
        }
      })
    }
  }
  return tracks
}

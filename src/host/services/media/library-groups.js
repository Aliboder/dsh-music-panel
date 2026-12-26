import { randomUUID } from 'node:crypto'
import { dirname } from 'node:path'
import { buildLocalLibraryIndex, followEntityRedirect, computeImportedAssignments, getAlbumImportContextKey,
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

// 与 Client 的 trackArtistNames 保持相同的多歌手顺序，AC/DC 不拆分。
function memberNames(track) {
  const raw = String((track && track.artist) || '').trim()
  if (raw === '') return []
  const names = []
  function push(text) {
    const value = String(text || '').trim()
    if (value !== '' && names.indexOf(value) < 0) names.push(value)
  }
  raw.split(/\s+\/\s+|\s*[、&,，;；]\s*|\s+(?:feat\.?|ft\.?)\s+/i).forEach(function (part) {
    const text = String(part || '').trim()
    if (text === '') return
    // Split a bare slash only for CJK names ("许嵩/莫诗旎"), so AC/DC stays whole.
    if (/[\u3400-\u9fff]/.test(text) && text.indexOf('/') >= 0) {
      text.split('/').forEach(push)
    } else {
      push(text)
    }
  })
  return names
}

// Folia 的 Dexie 事务在 Node 中由 library.db 接管。只用相同文件的旧归属承接改名，
// 拆分时仍同名的组保留 ID，只有已消失的旧组才能跳转，避免误把整个旧组并入新组。
export function reconcileLibraryGroups(tracks, members) {
  const groups = new Map()
  const claimed = new Set()
  const previous = new Map()
  const assignments = []
  const knownArtists = new Map()
  const visible = new Set(tracks.map(track => track.path))
  const absent = new Map()
  const signature = track => track.mtime && track.size ? JSON.stringify([track.libraryRoot, track.name, track.size, track.mtime]) : ''
  const duplicates = new Set()
  const incoming = new Set()
  for (const track of tracks) {
    const key = signature(track)
    if (incoming.has(key)) duplicates.add(key)
    incoming.add(key)
  }
  for (const [path, row] of members) {
    if (!visible.has(path)) {
      if (row.signature) absent.set(row.signature, absent.has(row.signature) ? null : row)
      continue
    }
    for (const artist of row.artists) {
      if (!knownArtists.has(artist.key)) knownArtists.set(artist.key, new Set())
      knownArtists.get(artist.key).add(artist.id)
    }
  }
  function add(kind, key, old, discriminator) {
    const groupKey = JSON.stringify([kind, key, discriminator])
    if (!groups.has(groupKey)) groups.set(groupKey, { kind, key, candidates: new Map() })
    const group = groups.get(groupKey)
    if (old?.id) {
      group.candidates.set(old.id, old)
      if (!previous.has(old.id)) previous.set(old.id, new Set())
      previous.get(old.id).add(group)
    }
    return group
  }
  for (const track of tracks) {
    const fingerprint = signature(track)
    const old = members.get(track.path) || (!duplicates.has(fingerprint) && absent.get(fingerprint))
    const albumKey = track.albumGroup ? 'compilation:' + track.albumGroup : track.albumEntity
    const album = albumKey && add('album', albumKey, old?.album)
    const names = memberNames(track)
    const artists = names.map(name => {
      const match = old?.artists?.find(row => row.key === name)
        || (names.length === 1 && old?.artists?.length === 1 ? old.artists[0] : null)
      // 已知为不同歌手时，外部改标签造成重名不自动合并。整理界面明确改名才归入目标组。
      const owners = knownArtists.get(name)
      const collision = match && owners && (owners.size > 1 || !owners.has(match.id))
      return add('artist', name, match, collision && !track.originalTags ? match.id : undefined)
    })
    assignments.push({ track, album, artists, old })
  }
  const index = new Map()
  // 先保留未变的组，随后处理整体重命名、合并与分拆。
  for (const group of groups.values()) {
    const exact = [...group.candidates.values()].find(row => row.key === group.key)
    if (exact) { group.id = exact.id; claimed.add(group.id) }
  }
  for (const group of groups.values()) {
    if (!group.id) {
      const owner = [...group.candidates.keys()].find(id => !claimed.has(id) && previous.get(id).size === 1)
      group.id = owner || group.kind + ':' + randomUUID()
      claimed.add(group.id)
    }
    index.set(group.id, { id: group.id })
  }
  const redirects = {}
  for (const group of groups.values()) {
    const aliases = new Set()
    for (const old of group.candidates.values()) {
      if (old.id !== group.id && (claimed.has(old.id) || previous.get(old.id).size > 1)) continue
      for (const id of [old.id, ...(old.aliases || [])]) {
        if (claimed.has(id)) continue
        aliases.add(id)
        index.set(id, { id, mergedInto: group.id })
      }
    }
    group.record = { key: group.key, id: group.id, aliases: [...aliases] }
    for (const id of aliases) redirects[id] = followEntityRedirect(id, index)
  }
  const changes = []
  for (const { track, album, artists, old } of assignments) {
    const row = { root: track.libraryRoot, signature: signature(track), album: album?.record, artists: artists.map(group => group.record) }
    if (album) track.albumEntityId = album.id
    if (artists.length) track.artistEntityIds = artists.map(group => group.id)
    if (members.has(track.path) && JSON.stringify(old) === JSON.stringify(row)) continue
    changes.push([track.path, row])
    members.set(track.path, row)
  }
  return { changes, redirects }
}

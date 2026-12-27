/**
 * 在线行的形状映射：Host / 平台的原始行 ↔ 队列里的 track，以及封面地址解析。
 *
 * 这里是随平台字段变动最频繁的一层：
 * 加一个字段、换一个 provider 别名，都只该改这个文件。
 */

/** Cover URL for a library or online track ('' when it has no art). */
function trackCoverSrc(track, size) {
  if (!track || (track.unavailable && !track.onlineProvider)) return ''
  if (track.onlineProvider) {
    // A self-hosted server's artwork needs its stored token, so it is proxied
    // by coverArt id rather than by URL; the generic route only allows the
    // public provider CDNs.
    if (track.onlineProvider === 'navidrome') return subsonicCoverUrl(track.coverArtId)
    // The Host serves the cover cached with a played-through song first; `url` is the
    // fallback while nothing is cached (Folia keys covers by song, not by URL).
    if (typeof track.coverUrl === 'string' && /^(data|blob):/i.test(track.coverUrl)) return track.coverUrl
    if (typeof track.coverUrl === 'string' && track.coverUrl !== '') {
      return (
        API +
        'online/cover?provider=' +
        encodeURIComponent(track.onlineProvider) +
        '&id=' +
        encodeURIComponent(String(track.onlineId || '')) +
        '&url=' +
        encodeURIComponent(track.coverUrl)
      )
    }
    if (track.statsCover && track.onlineId) {
      return API + 'online/cover?provider=' + encodeURIComponent(track.onlineProvider) +
        '&id=' + encodeURIComponent(track.onlineId) + '&lookup=' + encodeURIComponent(track.statsCover)
    }
    return ''
  }
  if (track.artworkId) return API + 'library/artwork?id=' + encodeURIComponent(track.artworkId)
  if (track.hasCover === true && track.path) {
    var version = track.coverVersion || track.mtime
    return coverUrl(track.path) + (version ? '&v=' + encodeURIComponent(version) : '') +
      (track.folderCover ? '&art=' + encodeURIComponent(track.folderCover) : '') +
      (size === 128 || size === 320 ? '&size=' + size : '')
  }
  return typeof localAlbumCoverSrc === 'function' ? localAlbumCoverSrc(track, size) : ''
}

/** Map one online search / playlist result into the queue's track shape. */
function onlineTrackOf(result) {
  // Native sources historically carried only `sourceRef`; legacy rows carry `provider`.
  // Without one the stream URL and cover proxy are built with `provider=undefined`.
  var provider = result.provider || result.onlineProvider || (result.sourceRef && result.sourceRef.sourceId) || ''
  // 播放器存过的队列行只有 onlineId；缺这个回退时路径会变成 online:<provider>:undefined，
  // 取流就报「Invalid NetEase id: undefined」（探索页的最近播放点开必现）。
  var id = result.id === undefined || result.id === null || result.id === '' ? (result.onlineId === undefined || result.onlineId === null ? '' : result.onlineId) : result.id
  return {
    ...((provider === 'navidrome' || provider === 'fnmusic') ? {
      libraryScope: result.libraryScope ?? (typeof onlineStore !== 'undefined' && onlineStore.get().providers[provider]?.libraryScope || ''),
    } : {}),
    ...(result.collectionRowId != null ? { collectionRowId: result.collectionRowId } : {}),
    path: 'online:' + provider + ':' + id,
    title: result.title || result.name || result.songname || '',
    artist: result.artist || (Array.isArray(result.artists) ? result.artists.join(' / ') : ''),
    album: result.album,
    albumId: result.albumId || '',
    // The artist page opens on the id the row already carries (Folia's catalogRef):
    // without it the page can only search by name, which Bodian/Qishui do not offer.
    artistsDetail: Array.isArray(result.artistsDetail) ? result.artistsDetail : [],
    albumDetail: result.albumDetail && typeof result.albumDetail === 'object' ? result.albumDetail : null,
    durationSec: result.durationSec,
    hasCover: false,
    coverUrl: result.coverUrl || '',
    ...(result.statsCover ? { statsCover: result.statsCover } : {}),
    // Navidrome identifies artwork by id (`mf-…` song art, `al-…` album art),
    // which trackCoverSrc resolves through the host proxy.
    coverArtId: result.coverArtId || '',
    onlineUrl: onlineStreamUrl(provider, id),
    onlineProvider: provider,
    onlineId: id,
    ...(result.variant === 'cloud' ? { variant: 'cloud', cloudOwner: /^[a-f0-9]{64}$/.test(result.cloudOwner) ? result.cloudOwner : '' } : {}),
    fileId: result.fileId || 0,
    ...(Number.isFinite(result.listenCount) && result.listenCount >= 0 ? { listenCount: Math.floor(result.listenCount) } : {}),
    qualityHint: result.qualityHint || '',
    aliases: Array.isArray(result.aliases) ? result.aliases : [],
    translatedNames: Array.isArray(result.translatedNames) ? result.translatedNames : [],
    unavailable: result.resourceState === false || result.unavailable === true,
    unavailableLabel: result.unavailableLabel || '',
    unavailableReason: result.unavailableReason || '',
    addedAt: Number(result.addedAt || result.createdAt || 0) || 0,
    lastPlayedAt: Number(result.playedAt || result.lastPlayedAt || result.updatedAt || 0) || 0,
    sampleRate: 0,
    size: 0,
    mtime: 0,
  }
}

function onlineCoverSrc(result, provider, kind) {
  if (!result) return ''
  if (typeof result.coverArtId === 'string' && result.coverArtId !== '') return subsonicCoverUrl(result.coverArtId)
  if (typeof result.coverUrl !== 'string' || result.coverUrl === '') return ''
  // 汽水的场景卡封面是平台生成的 data:image/svg+xml，不能再经 /online/cover 代理。
  if (/^(data|blob):/i.test(result.coverUrl)) return result.coverUrl
  var pid = provider || result.provider || (result.sourceRef && result.sourceRef.sourceId) || ''
  return (
    API +
    'online/cover?provider=' +
    encodeURIComponent(pid) +
    '&id=' +
    encodeURIComponent(String(result.id || '')) +
    (kind ? '&kind=' + encodeURIComponent(kind) : '') +
    '&url=' +
    encodeURIComponent(result.coverUrl)
  )
}
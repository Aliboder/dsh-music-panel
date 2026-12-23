/** Navidrome / OpenSubsonic 适配。会话由宿主按请求传入。 */
export function navidromeConfig(session) {
  const s = session !== null && typeof session === 'object' ? session : {}
  return {
    server: String(s.server ?? ''),
    username: String(s.username ?? ''),
    salt: String(s.salt ?? ''),
    token: String(s.token ?? ''),
    // Only present when the user opted into the native complete-library list.
    password: String(s.password ?? ''),
    nativeSongs: s.nativeSongs === true,
  }
}

export function shape(provider, song) {
  const durationSec = Number(song.durationSec) || Number(song.interval) || 0
  return {
    provider,
    id: String(song.id ?? ''),
    title: song.title || song.name || '',
    artist: Array.isArray(song.artists) ? song.artists.join(' / ') : String(song.artist || ''),
    album: song.album || '',
    albumId: String(song.albumId || song.album_id || ''),
    durationSec,
    coverUrl: song.cover || song.coverUrl || '',
    qualityHint: '',

    // ── Full entity, so no provider field is silently dropped ────────────
    durationMs: Number(song.durationMs) || durationSec * 1000,
    fee: 0,
    artistsDetail: null,
    albumDetail: null,
    aliases: [],
    translatedNames: [],
    publishTime: 0,
    popularity: 0,
    songType: 0,
    mvId: '',
    isVideo: false,
    copyright: 0,
    resourceState: null,
    noCopyright: null,
    privilegeDetail: null,
    availableQualities: [],
    variant: null,
    fileId: 0,
  }
}

/** 通过 OpenSubsonic 登录的自建曲库。 */
import { createOnlineAdapter } from '../adapter.js'

const NAVIDROME_CAPABILITIES = {
  search: true,
  searchAlbums: true,
  playback: true,
  lyrics: true,
  userPlaylists: true,
  playlistSongs: true,
  likes: true,
  likeWrite: true,
  playlistAdd: true,
  artists: true,
  albums: true,
  browseArtists: true,
  browseAlbums: true,
  loginPassword: true,
  auth: true,
  userLibrary: true,
  mutations: true,
}

export const spec = {
  id: 'navidrome',
  displayName: 'Navidrome / Subsonic',
  capabilities: NAVIDROME_CAPABILITIES,
  qualityLevels: ['original'],
}

export const sourceModule = {
  id: spec.id,
  activate({ sources }) {
    sources.register(createOnlineAdapter(spec))
  },
}

/** 沿用 kugouLite 的账号、队列和歌单 id；委派表与上游模组使用 kugou。 */
import { manifest } from '../../../vendor/kugou-folia/source.bundle.mjs'
import { protocol } from './dispatch.js'
import { refreshKugouAccount } from './status.js'
import { createOnlineAdapter } from '../adapter.js'
import { configureKugouFolia, resetKugouFolia, SOURCE_ID } from './instance.js'

const KUGOU_CAPABILITIES = {
  search: true,
  searchPlaylists: true,
  searchAlbums: true,
  playback: true,
  lyrics: true,
  wordByWordLyrics: true,
  userPlaylists: true,
  playlistSongs: true,
  likes: true,
  likeWrite: true,
  playlistAdd: true,
  artists: true,
  albums: true,
  qualityLevels: true,
  vip: true,
  loginQr: true,
  auth: true,
  userLibrary: true,
  recommendations: true,
  mutations: true,
  playlistTrackMutations: true,
  historyRecommendations: true,
  userCloud: true,
  listeningRank: true,
  // 委派表里已有 subscriptionStatus/subscribeCollection、getUserAlbums、songs@1.getSong，能力表跟上。
  userAlbums: true,
  playlistSubscription: true,
  songDetail: true,
}

export const spec = {
  id: SOURCE_ID,
  providerKey: manifest.sources[0].id,
  protocol: { ...protocol, createDevice: protocol.createKugouDevice },
  refreshAccount: refreshKugouAccount,
  displayName: 'KuGou Music',
  capabilities: KUGOU_CAPABILITIES,
  qualityLevels: ['standard', 'high', 'lossless'],
}

export const sourceModule = {
  id: SOURCE_ID,
  activate({ dir, language, sources, onDispose }) {
    const instance = configureKugouFolia({ dir, language })
    onDispose(() => resetKugouFolia(instance))
    if (instance.definition.id !== spec.providerKey) throw new Error('酷狗模组 id 与委派表不一致')
    sources.register(createOnlineAdapter(spec))
  },
}

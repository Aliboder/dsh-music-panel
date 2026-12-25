/** 每个方法直接绑定到本模组的实现。与适配器约定的第一参数是内部平台 id。 */
import * as read from './read.js'
import * as library from './library.js'
import * as playback from './playback.js'
import * as account from './account.js'

export const protocol = Object.freeze({
  // ── 搜索 / 目录 ──────────────────────────────────────────────────────
  search: read.search,
  searchPage: read.searchPage,
  searchAlbums: read.searchAlbums,
  searchPlaylists: read.searchPlaylists,
  artistSongs: read.artistSongs,
  albumSongs: read.albumSongs,
  artistAlbums: read.artistAlbums,
  songs: read.songs,
  songDetail: read.songDetail,
  nativeSongs: read.nativeSongs,
  artists: read.artists,
  albums: read.albums,
  // ── 推荐 / 云盘 / 排行 ───────────────────────────────────────────────
  dailySongs: read.dailySongs,
  recommendedCollections: read.recommendedCollections,
  personalFm: read.personalFm,
  cloudSongs: read.cloudSongs,
  listeningRank: read.listeningRank,
  historyDates: read.historyDates,
  historySongs: read.historySongs,
  // ── 歌单 / 喜欢 / 写入 ───────────────────────────────────────────────
  myPlaylists: library.myPlaylists,
  myAlbums: library.myAlbums,
  playlistSongs: library.playlistSongs,
  playlistSongsPage: library.playlistSongsPage,
  onlineLiked: library.onlineLiked,
  onlineLikedIds: library.onlineLikedIds,
  onlineLikedCount: library.onlineLikedCount,
  setOnlineLiked: library.setOnlineLiked,
  addOnlineSongToPlaylist: library.addOnlineSongToPlaylist,
  removeOnlineSongFromPlaylist: library.removeOnlineSongFromPlaylist,
  subscriptionStatus: library.subscriptionStatus,
  subscribeCollection: library.subscribeCollection,
  // ── 播放 / 歌词 ──────────────────────────────────────────────────────
  resolveStream: playback.resolveStream,
  resolveLegacyStream: playback.resolveLegacyStream,
  lyric: playback.lyric,
  chorus: playback.chorus,
  requiresVip: playback.requiresVip,
  describeFailure: playback.describeFailure,
  // ── 登录 / 账号 ──────────────────────────────────────────────────────
  loginStart: account.loginStart,
  loginStatus: account.loginStatus,
  providerVip: account.providerVip,
  providerVipInfo: account.providerVipInfo,
  providerProfile: account.providerProfile,
  createKugouDevice: account.createKugouDevice,
  forgetProviderTokens: account.forgetProviderTokens,
  logout: account.logout,
  signInRanOut: account.signInRanOut,
})

export function kugouFacadeHas(name) {
  return Object.hasOwn(protocol, name) && typeof protocol[name] === 'function'
}

export const KUGOU_FACADE_METHODS = Object.keys(protocol)

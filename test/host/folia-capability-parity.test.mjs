/**
 * 能力边界对账：本插件的在线源能力应与 Folia 音源定义派生出来的一致。
 *
 * Folia 的判定在 src/mods/folium/registries/sourceAdapter/parts.ts 的
 * deriveFoliumSourceCapabilities：能力族成员 → 应用侧能力开关。这里原样抄一份，
 * 逐个移植源核对「声明」与「上游实现」两边。任何一边多出/缺少，测试就红。
 */
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createFoliaSource } from '../../src/host/providers/sources/folia-bridge/bridge.js'

const has = (family, member) => family !== undefined && family !== null && typeof family[member] === 'function'

/** parts.ts: deriveFoliumSourceCapabilities，原样照搬。 */
function foliaFlags(definition) {
  const caps = definition?.capabilities ?? {}
  const parts = {
    search: caps['search@1'],
    songs: caps['songs@1'],
    audio: caps['playback.audio@1'],
    external: caps['playback.external@1'],
    surface: caps['playback.surface@1'],
    reports: caps['reports@1'],
    lyrics: caps['lyrics@1'],
    auth: caps['auth@1'],
    library: caps['library@1'],
    catalog: caps['catalog@1'],
    recommendations: caps['recommendations@1'],
    mutations: caps['mutations@1'],
    explore: caps['explore@1'],
  }
  return {
    search: Boolean(parts.search),
    playback: Boolean(parts.audio),
    lyrics: Boolean(parts.lyrics),
    auth: Boolean(parts.auth),
    userLibrary: Boolean(parts.library),
    playlists: has(parts.catalog, 'getPlaylistTracks'),
    albums: has(parts.catalog, 'getAlbumTracks'),
    artists: has(parts.catalog, 'getArtistDetail'),
    recommendations: Boolean(parts.recommendations),
    mutations: Boolean(parts.mutations),
    personalFmModes: parts.recommendations?.personalFmModes === true,
    wordByWordLyrics: Boolean(parts.lyrics),
    historyRecommendations: has(parts.recommendations, 'getHistoryDates'),
    dailyStyleRecommendations: has(parts.recommendations, 'getDailyStyleGroups'),
    recommendationPreferences: has(parts.recommendations, 'getRecommendationPreferences')
      && has(parts.recommendations, 'saveRecommendationPreferences'),
    playlistSubscription: has(parts.mutations, 'subscribePlaylist'),
    playlistTrackMutations: has(parts.mutations, 'updatePlaylistTracks'),
    likes: has(parts.mutations, 'likeSong'),
    userAlbums: has(parts.library, 'getUserAlbums'),
    playbackReports: Boolean(parts.reports),
    explore: Boolean(parts.explore),
    externalPlayback: Boolean(parts.external || parts.surface),
    songDetail: Boolean(parts.songs),
  }
}

/** 本插件的开关名与 Folia 的对照（插件自己的 UI 便利开关不参与对账）。 */
function oursOf(source) {
  const caps = source.capabilities
  return {
    search: caps.search === true,
    playback: caps.playback === true,
    lyrics: caps.lyrics === true,
    auth: caps.auth === true,
    userLibrary: caps.userLibrary === true,
    playlists: caps.playlistSongs === true,
    albums: caps.albums === true,
    artists: caps.artists === true,
    recommendations: caps.recommendations === true,
    mutations: caps.mutations === true,
    personalFmModes: caps.personalFmModes === true,
    wordByWordLyrics: caps.wordByWordLyrics === true,
    historyRecommendations: caps.historyRecommendations === true,
    dailyStyleRecommendations: caps.dailyStyleRecommendations === true,
    recommendationPreferences: caps.recommendationPreferences === true,
    playlistSubscription: caps.playlistSubscription === true,
    playlistTrackMutations: caps.playlistTrackMutations === true,
    likes: caps.likes === true,
    userAlbums: caps.userAlbums === true,
    playbackReports: caps.playbackReports === true,
    explore: caps.explore === true,
    externalPlayback: caps.externalPlayback === true,
    songDetail: caps.songDetail === true,
  }
}

const dir = mkdtempSync(join(tmpdir(), 'folia-parity-'))
const PLATFORMS = [
  ['netease', () => import('../../src/host/vendor/netease-folia/source.bundle.mjs'), 'createFoliaNetease'],
  ['qq', () => import('../../src/host/vendor/qq-folia/source.bundle.mjs'), 'createFoliaQq'],
  ['bodian', () => import('../../src/host/vendor/bodian-folia/source.bundle.mjs'), 'createFoliaBodian'],
  ['qishui', () => import('../../src/host/vendor/qishui-folia/source.bundle.mjs'), 'createFoliaQishui'],
]
for (const [id, load, factory] of PLATFORMS) {
  const module = await load()
  try {
    const instance = module[factory]({ dir, language: 'zh-CN' })
    try {
      const folia = foliaFlags(instance.definition)
      const ours = oursOf(createFoliaSource({ definition: instance.definition, sourceId: id, texts: instance.host.texts }))
      for (const key of Object.keys(folia)) {
        assert.equal(ours[key], folia[key], `${id}: capability ${key} must match Folia (folia=${folia[key]}, ours=${ours[key]})`)
      }
    } finally {
      await instance.dispose?.()
    }
  } finally {
    await module.dispose?.()
  }
}
// 酷狗：能力表是委派适配层自己维护的（不是通用桥接），单独比一次。
{
  const { ONLINE_SPECS } = await import('../../src/host/providers/sources/index.js')
  const spec = ONLINE_SPECS.find((entry) => entry.id === 'kugouLite')
  assert.ok(spec, 'kugouLite spec is registered')
  const module = await import('../../src/host/vendor/kugou-folia/source.bundle.mjs')
  const instance = module.createFoliaKugou({ dir, language: 'zh-CN' })
  try {
    const folia = foliaFlags(instance.definition)
    const ours = oursOf({ capabilities: spec.capabilities })
    for (const key of Object.keys(folia)) {
      assert.equal(ours[key], folia[key], `kugou: capability ${key} must match Folia (folia=${folia[key]}, ours=${ours[key]})`)
    }
  } finally {
    await instance.dispose?.()
  }
}
rmSync(dir, { recursive: true, force: true })
console.log('folia-capability-parity.test ok')

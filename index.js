/**
 * Host half of dsh-music-panel.
 *
 * Owns nothing but the wiring: settings (seed from the patch, then the user's
 * saved file), the folder scanner, and the `/music/*` HTTP surface that the
 * browser half calls for the library, the audio stream and cover art.
 *
 * @module dsh-music-panel
 */

import { createFavorites } from './src/host/stores/favorites.js'
import { createLibrary } from './src/host/services/media/library.js'
import { createPlayback } from './src/host/services/playback/playback.js'
import { createPlaylists } from './src/host/stores/playlists.js'
import { createMediaCache } from './src/host/stores/media-cache.js'
import { createLibraryWatcher } from './src/host/services/media/watch.js'
import { join } from 'node:path'
import { createProviderStore } from './src/host/providers/provider-store.js'
import { createAccountStore } from './src/host/stores/accounts.js'
import { createAccountReads } from './src/host/services/account-read.js'
import { createRoutes } from './src/host/http/routes.js'
import { createSettings } from './src/host/stores/settings.js'
import { createStats } from './src/host/stores/stats.js'
import { createLyricState } from './src/host/stores/lyric-state.js'
import { readLyricsFor } from './src/host/services/lyrics/lyrics.js'
import { enqueueControl } from './src/host/services/playback/control.js'
import { disposeNeteaseFolia } from './src/host/providers/sources/netease-folia/index.js'
import { disposeQqFolia } from './src/host/providers/sources/qq-folia/index.js'
import { initSongRegistry, clearSongRegistry } from './src/host/providers/sources/song-registry.js'
import { omni, registerBodianFoliaSource, registerKugouSource, registerLocalSource, registerNeteaseFoliaSource, registerOnlineSources, registerQqFoliaSource, registerQishuiFoliaSource, resetSources } from './src/host/providers/sources/index.js'
import { createAudioFocusService } from './src/host/services/audio-focus.js'
import { createUpdateChecker } from './src/host/services/update/checker.js'
import { createHifiRuntime } from './src/host/services/hifi/runtime.js'
import { createHifiInstaller } from './src/host/services/hifi/installer.js'
import { createHifiSession } from './src/host/services/hifi/session.js'

/** Cordis plugin name. */
export const name = 'music'

/** The browser carrier is the only hard dependency. */
export const inject = ['webServer']

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {{ roots?: string[], depth?: number, extensions?: string[], dshHome?: string }} [rawConfig]
 */
export function apply(ctx, rawConfig) {
  const applyStartedAt = Date.now()
  const config = rawConfig !== null && typeof rawConfig === 'object' ? rawConfig : {}
  const settings = createSettings({ dshHome: config.dshHome, seed: config })
  // 交出去过的歌的侧车（QQ 的 songmid 等）：取流时按 id 找回，重启后仍在。
  initSongRegistry(settings.dir)
  const stats = createStats({ dir: settings.dir })
  const lyricState = createLyricState({ dir: settings.dir })
  const playback = createPlayback({ dir: settings.dir })
  const favorites = createFavorites({ dir: settings.dir })
  const library = createLibrary({ getSettings: settings.read, stats })
  const playlists = createPlaylists({ dir: settings.dir })
  const providerStore = createProviderStore({ dir: settings.dir })
  const accountStore = createAccountStore({ dir: settings.dir })
  const accountReads = createAccountReads({
    accountStore,
    providerStore,
    omni,
  })
  // Folia's media cache: written after a full play, with its own layout and one-time migration.
  const mediaCache = createMediaCache({ dir: join(settings.dir, 'cache') })
  void mediaCache.ensure()
  /** '' in settings means the plugin's own data directory. */
  function cacheDirFor(config) {
    return config !== null && typeof config === 'object' && typeof config.cacheDir === 'string' && config.cacheDir !== ''
      ? config.cacheDir
      : join(settings.dir, 'cache')
  }
  let libraryRevision = 0
  const watcher = createLibraryWatcher({
    getConfig: settings.read,
    async onChange() {
      await library.scan({ refresh: true })
      libraryRevision += 1
    },
  })
  // The cache directory lives in settings.json; read it once at startup, then switch.
  void settings.read().then((config) => {
    mediaCache.setDir(cacheDirFor(config))
    return watcher.sync()
  }).catch(() => {})
  /**
   * Reset in-memory stores after the data directory has been cleared. The route
   * removes the files; this callback makes sure no memoized value survives and
   * writes a fresh settings file with empty roots (the install-time seed must not
   * re-populate the library after "clear all data").
   */
  async function resetData() {
    library.clear()
    stats.invalidate?.()
    lyricState.invalidate?.()
    playback.invalidate?.()
    favorites.invalidate?.()
    playlists.invalidate?.()
    clearSongRegistry()
    await providerStore.clear()
    await accountReads.clearAll()
    await mediaCache.clear('all')
    settings.invalidate()
    await settings.reset()
    const fresh = await settings.read()
    mediaCache.setDir(cacheDirFor(fresh))
    await watcher.sync()
    library.clear()
  }

  const audioFocus = createAudioFocusService()
  ctx.effect(() => () => {
    audioFocus.dispose()
  }, 'music: audio focus')

  // Watchers do not outlive the plugin; config writes resync them from the route.
  // 退出/卸载时同步杀掉 mpv：只走异步 dispose() 时进程可能在 app 退出前来不及退，
  // 独占模式下 WASAPI 设备会被它继续占着，别的程序要等它超时才恢复声音。
  const killHifiOnExit = () => { try { hifiSession.kill() } catch (error) { /* best effort */ } }
  process.on('exit', killHifiOnExit)
  ctx.effect(() => () => {
    process.removeListener('exit', killHifiOnExit)
    void hifiSession.dispose().catch(() => {})
  }, 'music: hifi session')
  ctx.effect(() => () => watcher.stop(), 'music: folder watcher')

  // Register every source while apply() is still running. The HTTP route must not
  // become observable with an empty registry: the client asks for account status
  // immediately on boot, and a delayed effect used to lose that race.
  registerOnlineSources()
  registerNeteaseFoliaSource({ dir: settings.dir })
  registerKugouSource({ dir: settings.dir })
  registerBodianFoliaSource({ dir: settings.dir })
  registerQishuiFoliaSource({ dir: settings.dir })
  registerQqFoliaSource({ dir: settings.dir })
  if (library !== null && typeof library.scan === 'function') {
    registerLocalSource({
      scan: (options) => library.scan(options),
      readLyrics: (file) => readLyricsFor(file),
    })
  }
  // New-version check: lazy (the client asks when the panel/About opens), cached on disk,
  // and disabled entirely by the settings switch.
  const hifiInstaller = createHifiInstaller({ dataDir: settings.dir })
  const hifi = createHifiRuntime({ dataDir: settings.dir, isInstalling: hifiInstaller.isInstalling })
  const hifiSession = createHifiSession({ runtime: hifi, dataDir: settings.dir })
  const updateChecker = createUpdateChecker({
    dir: settings.dir,
    getConfig: () => settings.read(),
  })
  const handle = createRoutes({
    settings,
    library,
    playlists,
    stats,
    playback,
    favorites,
    providerStore,
    accountStore,
    accountReads,
    mediaCache,
    cacheDirFor,
    watcher,
    getLibraryRevision: () => libraryRevision,
    resetData,
    lyricState,
    audioFocus,
    updateChecker,
    hifi,
    hifiInstaller,
    hifiSession,
  })


  // Sources stay registered for the plugin lifetime; only the cleanup is deferred.
  ctx.effect(() => () => {
    // 移植源的后端（网易云工作线程、QQ 内嵌服务）不能活过插件。
    void disposeNeteaseFolia().catch(() => {})
    void disposeQqFolia().catch(() => {})
    resetSources()
  }, 'music: sources')

  ctx.effect(() => {
    const dispose = ctx.webServer.register({
      kind: 'prefix',
      path: '/music',
      handler: handle,
    })
    return () => {
      if (typeof dispose === 'function') dispose()
    }
  })

  // Model-facing control: queue an action the open player panel applies.
  // Tools / systemPrompt are optional services: read them defensively so the
  // plugin still loads where they are unavailable.
  const tools = typeof ctx.get === 'function' ? ctx.get('tools') : undefined
  if (tools !== undefined && tools !== null && typeof tools.register === 'function') {
    ctx.effect(() => {
      const dispose = tools.register(
        {
          name: 'music_control',
          description:
            'Control the music player: play a song by title/artist (local library or an online provider), pause, next, previous. Actions are queued and applied by the player within about two seconds; the music panel does not need to be open.',
          parameters: {
            type: 'object',
            properties: {
              action: {
                type: 'string',
                enum: ['play', 'pause', 'next', 'previous'],
                description: 'play starts a song, pause stops playback, next/previous switch tracks.',
              },
              query: {
                type: 'string',
                description: 'Song title or artist to look for when action is "play".',
              },
              source: {
                type: 'string',
                enum: ['local', 'netease', 'qq', 'kugouLite', 'bodian', 'qishui', 'navidrome'],
                description:
                  'Where to play from: local library (default), the online providers NetEase / QQ Music / KuGou / Bodian / Qishui (free tracks work without signing in), or navidrome for a self-hosted Navidrome/Subsonic library (configure it in Settings → Online first).',
              },
            },
            required: ['action'],
            additionalProperties: false,
          },
          output: {
            schema: {
              type: 'object',
              properties: { queued: { type: 'boolean' } },
              additionalProperties: true,
            },
            render: (args) => [
              { type: 'text', text: 'music: queued ' + String(args?.action ?? '') },
            ],
          },
          async execute(args) {
            const action = args !== null && typeof args === 'object' ? args.action : ''
            const query = args !== null && typeof args === 'object' ? args.query : ''
            const source = args !== null && typeof args === 'object' ? args.source : ''
            const queued = enqueueControl({ action, query, source })
            return { queued, source: source || 'local' }
          },
        },
        {},
      )
      return typeof dispose === 'function' ? dispose : () => {}
    }, 'music-control-tool')
  }

  // Let the model know about online playback sources.
  const systemPrompt = typeof ctx.get === 'function' ? ctx.get('systemPrompt') : undefined
  if (systemPrompt !== undefined && systemPrompt !== null && typeof systemPrompt.section === 'function') {
    ctx.effect(() => {
      systemPrompt.section({
        name: 'tool:music-online',
        order: 117,
        text: '在线音乐：music_control 的 source 可设为 netease / qq / kugouLite（酷狗，概念版客户端）/ bodian（波点）/ qishui（汽水）/ navidrome（自建 Navidrome 或 Subsonic 服务器），按歌名或歌手在线搜索并播放（未登录只播免费曲；用户可在「设置 → 在线」扫码登录以提升音质，Navidrome 则在此填写服务器地址与账号）。',
      })
      return () => {}
    }, 'music-online-prompt')
  }

  // 启动埋点：Host apply 的墙钟耗时（快速路径不打日志，超过 500ms 才 warn）。
  const applyMs = Date.now() - applyStartedAt
  if (applyMs >= 500) console.warn('[music] host apply took ' + applyMs + ' ms')
}

/**
 * library: scanned tracks, favorites, playlists, stats and config.
 *
 * Views read this store; actions are plain async functions so they can be
 * called from event handlers without a hook layer.
 */

var libraryStore = createStore({
  phase: 'idle', // idle | loading | ready | error
  tracks: [],
  roots: [],
  warnings: [],
  error: '',
  scannedAt: 0,
  scanning: false, revision: 0, progress: {}, offlineRoots: [], entityRedirects: {}, unavailable: 0, indexError: '',
  config: null,
  favorites: [],
  playlists: [],
  stats: {},
  statsSource: 'local',
  statsOwner: '',
  statsLegacySources: [],
  statsRange: 'all',
  statsPhase: 'idle',
  statsActivity: {},
})

var libraryToken = 0
// Folia onlineHomeFeeds 的请求序号。配置跨页共享，保存成功或清空时也要让在途读取失效。
var libraryConfigTicket = 0
// The in-flight load the control drainer shares with the panel: with the panel closed nothing
// else would fetch the tracks a local `play` action searches.
var libraryLoadPromise = null

var libraryPolling = false
var libraryReading = false

function resetLibraryIndexView() {
  libraryPathIndex = new WeakMap()
  if (typeof p3LocalCache !== 'undefined') p3LocalCache = { albums: null, artists: null, folders: null, songs: null }
  libraryToken++
  libraryConfigTicket++
  libraryReading = false
  libraryLoadPromise = null
  libraryStore.set({
    phase: 'idle', config: null, tracks: [], roots: [], warnings: [], scannedAt: 0, indexBytes: 0, error: '',
    collectionCovers: {}, labelVersion: '', undoCount: 0,
    scanning: false, revision: 0, progress: {}, offlineRoots: [], entityRedirects: {}, unavailable: 0, indexError: '',
  })
}

function libraryScanText(library) {
  var progress = library.progress || {}
  if (library.scanning && progress.total > 0) {
    return t('index.processing', { done: progress.processed, total: progress.total })
  }
  if (library.scanning) return t('index.checking')
  if (library.indexError) return t('index.memoryOnly')
  if (library.unavailable) return t('index.unavailable', { n: library.unavailable })
  if (library.offlineRoots && library.offlineRoots.length) return t('index.offline')
  if (library.phase === 'error') return library.error
  return ''
}

async function loadLibrary(refresh, mode, root) {
  var token = ++libraryToken
  var initialConfig = libraryStore.get().config
  libraryReading = true
  var background = mode === 'background'
  var current = mode === 'current'
  var rebuilding = mode === 'rebuild'
  if (!current) {
    libraryStore.set({
      phase: libraryStore.get().tracks.length ? 'ready' : 'loading', error: '',
      scanning: refresh === true || rebuilding,
    })
  }
  try {
    var query = refresh === true ? '?refresh=1' : ''
    if (refresh && root) query += '&root=' + encodeURIComponent(root)
    if (background) query += query ? '&background=1' : '?background=1'
    if (current) query = '?current=1&background=1'
    var body = rebuilding
      ? await postJson(API + 'library/rebuild', {})
      : await getJson(API + 'library' + query)
    if (token !== libraryToken) return
    var tracks = Array.isArray(body.tracks) ? body.tracks : []
    // 扫描可慢于设置页读写。曲目照常更新，目录使用最新的设置。
    var currentConfig = libraryStore.get().config
    libraryStore.set({
      phase: body.scanning && !tracks.length ? 'loading' : 'ready',
      collectionCovers: body.collectionCovers || {},
      labelVersion: body.labelVersion || '', undoCount: Number(body.undoCount) || 0,
      entityRedirects: body.entityRedirects || {},
      tracks: tracks, scanning: body.scanning === true, revision: Number(body.revision) || 0,
      progress: body.progress || {}, indexError: body.indexError || '',
      offlineRoots: body.offlineRoots || [], unavailable: Number(body.unavailable) || 0,
      roots: Array.isArray(body.roots) ? body.roots : [],
      warnings: Array.isArray(body.warnings) ? body.warnings : [],
      scannedAt: body.scannedAt || 0, indexBytes: body.indexBytes || 0,
      config: currentConfig === initialConfig && Array.isArray(body.config?.roots) ? body.config : currentConfig,
      error: '',
    })
  } catch (error) {
    if (token !== libraryToken) return
    libraryStore.set({ phase: 'error', scanning: false, error: errorText(error) })
  } finally {
    if (token === libraryToken) libraryReading = false
  }
}

// 只轮询进度和版本号。首轮后台校验不依赖用户是否开启文件监听。
async function pollLibraryIndex() {
  if (libraryPolling || libraryReading) return
  var token = libraryToken
  libraryPolling = true
  try {
    var body = await getJson(API + 'library/revision')
    if (token !== libraryToken) return
    var library = libraryStore.get()
    if (Number(body.revision) !== library.revision) {
      await loadLibrary(false, 'current')
    } else if (body.scanning || library.scanning) {
      libraryStore.set({
        scanning: !!body.scanning, progress: body.progress || {},
        phase: body.scanning ? library.phase : 'ready',
        scannedAt: body.scannedAt || library.scannedAt, indexBytes: body.indexBytes || 0, indexError: body.indexError || '',
      })
    }
  } catch (error) {
    // A transient request failure must not discard the loaded catalog.
  } finally {
    libraryPolling = false
  }
}

function tracksNow() {
  return libraryStore.get().tracks
}

/**
 * The library, for a caller outside the panel (the control drainer). Concurrent callers share
 * one request; a failed load is retried by the next caller.
 */
function ensureLibraryLoaded() {
  if (libraryStore.get().phase === 'ready') return Promise.resolve()
  if (libraryLoadPromise !== null) return libraryLoadPromise
  libraryLoadPromise = loadLibrary(false).then(function () {
    libraryLoadPromise = null
  }, function () {
    libraryLoadPromise = null
  })
  return libraryLoadPromise
}

var libraryPathIndex = new WeakMap()

function libraryTrackIndex() {
  var list = tracksNow()
  var cached = libraryPathIndex.get(list)
  if (!cached || cached.count !== list.length) {
    var byPath = new Map()
    list.forEach(function (item) { if (!byPath.has(item.path)) byPath.set(item.path, item) })
    cached = { count: list.length, byPath: byPath }
    libraryPathIndex.set(list, cached)
  }
  return cached
}

function trackByPath(path) {
  return libraryTrackIndex().byPath.get(path) || null
}

// 与路径索引同寿命。按曲库实体找图，队列里的旧副本、统计页和正在播放的歌曲也跟随当前曲库。
function localAlbumCoverSrc(track, size) {
  if (!track || track.onlineProvider || !track.path) return ''
  var index = libraryTrackIndex()
  var current = index.byPath.get(track.path)
  if (!current || current.unavailable || current.onlineProvider) return ''
  if (current.hasCover || current.artworkId) return trackCoverSrc(current, size)
  if (!current.albumEntityId) return ''
  var overrides = libraryStore.get().collectionCovers
  if (!index.coverOf || index.overrides !== overrides) {
    var songs = []
    var assignments = []
    var entities = new Map()
    index.byPath.forEach(function (item) {
      if (!item.albumEntityId || item.unavailable || item.onlineProvider || (!item.hasCover && !item.artworkId)) return
      entities.set(item.albumEntityId, { id: item.albumEntityId })
      assignments.push({ songId: item.path, albumEntityId: item.albumEntityId })
      songs.push({ id: item.path, addedAt: Number(item.addedAt) || 0, localCoverAssetId: item.path })
    })
    // Host 的 albumEntityId 已经解析了合并重定向，文件夹和未知专辑没有实体。
    index.overrides = overrides
    index.coverOf = mpLibraryTools().createLocalAlbumCoverLookup({
      songs: songs, catalog: { assignments: assignments, entities: Array.from(entities.values()) },
      overrides: new Map(Object.entries(overrides || {}).map(function (pair) {
        return [pair[0], API + 'library/artwork?id=' + encodeURIComponent(pair[1])]
      })),
      size: 0, coverAssetUrl: function (path, pixels) {
        return path ? trackCoverSrc(index.byPath.get(path), pixels) : ''
      },
    })
  }
  return index.coverOf(current.albumEntityId, size) || ''
}

function favoritePaths(list) {
  var out = []
  if (!Array.isArray(list)) return out
  list.forEach(function (item) {
    var path = typeof item === 'string' ? item : item && typeof item.path === 'string' ? item.path : ''
    if (path) out.push(path)
  })
  return out
}

function favoriteSet() {
  var set = {}
  var list = favoritePaths(libraryStore.get().favorites)
  for (var i = 0; i < list.length; i += 1) set[list[i]] = true
  return set
}

// 收藏列表是整份快照，慢查询不能覆盖较新的收藏写入。
var mpFavoriteRevision = 0
async function loadFavorites() {
  var revision = mpFavoriteRevision
  try {
    var body = await getJson(API + 'favorites')
    if (revision !== mpFavoriteRevision) return
    libraryStore.set({ favorites: favoritePaths(body.favorites) })
  } catch (error) {
    // Favorites are optional; the panel still works without them.
  }
}

async function toggleFavorite(path) {
  if (!path) return
  try {
    var body = await postJson(API + 'favorites', { path: path })
    mpFavoriteRevision++
    libraryStore.set({ favorites: favoritePaths(body.favorites) })
  } catch (error) {
    showToast(errorText(error))
  }
}

async function setLocalFavorites(paths, favorite) {
  var unique = Array.from(new Set(paths.filter(Boolean)))
  var changed = 0
  var skipped = 0
  try {
    for (var i = 0; i < unique.length; i += 256) {
      var body = await postJson(API + 'favorites/set', { paths: unique.slice(i, i + 256), favorite: favorite })
      mpFavoriteRevision++
      libraryStore.set({ favorites: favoritePaths(body.favorites) })
      changed += body.changed
      skipped += body.skipped
    }
    var message = t(favorite ? 'p3.likedCount' : 'p3.unlikedCount', { n: changed })
    showToast(skipped ? message + ' · ' + t('p3.skippedCount', { n: skipped }) : message)
  } catch (error) {
    showToast((changed ? t(favorite ? 'p3.likedCount' : 'p3.unlikedCount', { n: changed }) + ' · ' : '') + errorText(error))
  }
}

/**
 * Show a local file in its folder. The row menu and the details panel share this request so a
 * change to the route or the wording only has one place to go.
 */
async function revealTrackPath(path) {
  var value = String(path || '')
  if (value === '') return
  try {
    await postJson(API + 'reveal', { path: value })
    showToast(t('page.revealed'))
  } catch (error) {
    showToast(errorText(error))
  }
}

var playlistReadToken = 0
async function loadPlaylists() {
  var token = ++playlistReadToken
  try {
    var body = await getJson(API + 'playlists')
    if (token !== playlistReadToken) return
    libraryStore.set({ playlists: Array.isArray(body.playlists) ? body.playlists : [] })
  } catch (error) {
    if (token === playlistReadToken) showToast(errorText(error))
  }
}

async function createPlaylist(name) {
  try {
    var body = await postJson(API + 'playlists', { name: name })
    await loadPlaylists()
    return body.playlist
  } catch (error) {
    showToast(errorText(error))
    return null
  }
}

async function patchPlaylist(id, patch) {
  try {
    await sendJson('PATCH', API + 'playlists/' + encodeURIComponent(id), patch)
    await loadPlaylists()
    return true
  } catch (error) {
    showToast(errorText(error))
    return false
  }
}

async function removePlaylist(id) {
  try {
    await sendJson('DELETE', API + 'playlists/' + encodeURIComponent(id))
    await loadPlaylists()
    return true
  } catch (error) {
    showToast(errorText(error))
    return false
  }
}

async function savePlaylistTracks(id, name, tracks) {
  var target = id && playlistById(id)
  if (id && !target) return false
  var tools = mpLibraryTools()
  var known = new Set(target ? target.trackPaths : [])
  var input = []
  var originals = new Map()
  tracks.forEach(function (track) {
    if (!track || track.unavailable || known.has(track.path) || track.isStage || track.sourceRef?.kind === 'stage') return
    var entry = mpPortableEntry(track)
    if (!entry) return
    input.push(entry.song)
    originals.set(tools.getPlaybackSongKey(entry.song), track)
  })
  var entries = tools.appendFoliaPlaylistEntries([], input).entries
  var draft = queuePlaylistDraft(entries.map(function (entry) { return originals.get(entry.key) }), onlineStore.get().providers)
  var count = draft.trackPaths.length
  if (known.size + count > 5000) { showToast(t('transfer.limit')); return false }
  if (count) {
    if (id) {
      if (!await patchPlaylist(id, { add: draft.trackPaths, onlineEntries: draft.onlineEntries, expectedUpdatedAt: target.updatedAt })) return false
    } else {
      try {
        await postJson(API + 'playlists', Object.assign({ name: name }, draft))
        await loadPlaylists()
      } catch (error) { showToast(errorText(error)); return false }
    }
  }
  showToast(t('library.addResult', { n: count, skip: tracks.length - count }))
  return count > 0
}

async function addToPlaylist(id, paths) {
  return savePlaylistTracks(id, '', (Array.isArray(paths) ? paths : [paths]).map(trackByPath))
}

var statsRequest = 0

function clearListeningStats() {
  statsRequest++
  player.clearListening()
  libraryStore.set({
    stats: {}, statsSource: 'local', statsOwner: '', statsLegacySources: [],
    statsRange: 'all', statsActivity: {}, statsPhase: 'idle',
  })
}

// 即使停留在「全部音乐」，任一平台换号也要使上次的结果失效。
function statsOwnerOf(source) {
  if (source === 'local' || source.startsWith('legacy:') || typeof onlineStore === 'undefined') return ''
  var providers = onlineStore.get().providers || {}
  var ids = source === 'all' ? Object.keys(providers).sort() : [source]
  return JSON.stringify(ids.map(function (id) {
    var row = providers[id]
    return [id, row && row.statsScope, row && row.loggedIn]
  }))
}

async function loadStats(range, offset, background, source) {
  var state = libraryStore.get()
  if (background && state.statsPhase === 'loading') return
  var selected = source || state.statsSource || 'local'
  var owner = statsOwnerOf(selected)
  var ticket = ++statsRequest
  var next = ['week', 'month', 'year'].indexOf(range) >= 0 ? range : 'all'
  var start = Math.max(0, Number(offset) || 0)
  var changed = state.statsRange !== next || state.statsSource !== selected || state.statsOwner !== owner
  if (changed) libraryStore.set({
    stats: {}, statsActivity: {}, statsRange: next, statsPhase: 'loading', statsSource: selected, statsOwner: owner,
  })
  else if (!background) libraryStore.set({ statsPhase: 'loading' })
  function current() { return ticket === statsRequest && owner === statsOwnerOf(selected) }
  try {
    var body = await getJson(API + 'stats?range=' + next + '&offset=' + start + '&source=' + encodeURIComponent(selected))
    if (!current()) return
    if (body.source && body.source !== selected) throw new Error('Unexpected stats source')
    libraryStore.set({
      stats: body.tracks || {},
      statsLegacySources: body.legacySources || [],
      statsPhase: 'ready',
      statsActivity: {
        hours: body.hours || [], history: body.history || [], historyTotal: body.historyTotal || 0,
        offset: body.offset || 0, pageSize: body.pageSize || 30,
      },
    })
  } catch (error) {
    if (current() && (!background || changed)) libraryStore.set({ statsPhase: 'error' })
  }
}

async function loadConfig() {
  var ticket = ++libraryConfigTicket
  try {
    var body = await getJson(API + 'config')
    if (ticket !== libraryConfigTicket || !Array.isArray(body.config?.roots)) return null
    libraryStore.set({
      config: body.config,
      cacheDir: typeof body.effectiveCacheDir === 'string' ? body.effectiveCacheDir : '',
      defaultCacheDir: typeof body.defaultCacheDir === 'string' ? body.defaultCacheDir : '',
    })
    return body.config
  } catch (error) {
    return null
  }
}

/** Save settings that do not change the library (cache directory, folder watching). */
async function saveHostConfig(patch) {
  try {
    var body = await postJson(API + 'config', patch)
    libraryConfigTicket++
    libraryStore.set({
      config: body.config || null,
      cacheDir: typeof body.effectiveCacheDir === 'string' ? body.effectiveCacheDir : '',
      defaultCacheDir: typeof body.defaultCacheDir === 'string' ? body.defaultCacheDir : '',
    })
    return body
  } catch (error) {
    showToast(errorText(error))
    return null
  }
}

/** Show a plugin-owned directory in the OS file manager. */
async function revealHostDir(kind) {
  try {
    await postJson(API + 'reveal-dir', { kind: kind })
    showToast(t('page.revealed'))
  } catch (error) {
    showToast(errorText(error))
  }
}

// 与本地曲库一致，盘符和 UNC 路径不区分大小写。保留 Unix 路径的大小写。
function mpMusicRootExists(roots, value) {
  if (!value || !Array.isArray(roots)) return false
  function key(path) {
    return /^(?:[A-Za-z]:[\\/]|\\\\|\/\/)/.test(path) ? p3FolderPath(path).toLowerCase() : path.replace(/\/+$/, '')
  }
  var needle = key(value)
  return roots.some(function (root) { return key(root) === needle })
}

// 手输与浏览共用。缺少原配置时先补读，不能把读取失败当成空曲库覆盖。
async function mpAddMusicRoot(path) {
  var config = libraryStore.get().config
  if (!Array.isArray(config?.roots)) config = await loadConfig()
  if (!Array.isArray(config?.roots)) {
    showToast(t('settings.foldersUnavailable'))
    return false
  }
  if (mpMusicRootExists(config.roots, path)) {
    showToast(t('settings.folderExists'))
    return false
  }
  var ok = await saveConfig({ roots: config.roots.concat(path) })
  if (ok) showToast(t('v2.folderAdded'))
  return ok
}

async function saveConfig(patch) {
  try {
    var body = await postJson(API + 'config', patch)
    libraryConfigTicket++
    libraryStore.set({ config: body.config || null })
    await loadLibrary(true, 'background')
    return true
  } catch (error) {
    showToast(errorText(error))
    return false
  }
}

// 只在判断时读取音源，队列里的旧对象不能把短暂的离线状态永久冻结。
function mpPlaybackTools() {
  var tools = mpLibraryTools()
  tools.readPlaybackProviders(mpPlaybackProviders, onlineStore.subscribe)
  return tools
}

function mpPlaybackProviders() { return onlineStore.get().providers }

function mpSourceSong(track) {
  var provider = track.onlineProvider
  var transient = ['account','source-off','source-missing','navidrome-unconfigured','matching-only'].includes(track.unavailableReason)
  return { id: track.onlineId, isNavidrome: provider === 'navidrome',
    sourceRef: { kind: provider === 'navidrome' ? 'navidrome' : 'online', providerId: provider, mediaId: String(track.onlineId) },
    unavailable: !!track.unavailable && !transient, unavailableLabel: track.unavailableLabel }
}

function mpCanPlayTrack(track, restoring) {
  if (!track) return false
  if (!track.onlineProvider) {
    if (restoring) return true
    var live = trackByPath(track.path)
    return live ? !live.unavailable : !track.unavailable
  }
  var state = onlineStore.get()
  var provider = track.onlineProvider
  var info = state.providers[provider]
  var tools = mpPlaybackTools()
  var song = mpSourceSong(track)
  if (restoring) {
    return tools.isRestoredSongPlayable(song) || tools.isSongSourceMissing(song) || !!info?.requiresAccount
  }
  if (provider === 'navidrome' || provider === 'fnmusic') {
    if (!info?.loggedIn || !track.libraryScope || track.libraryScope !== info.libraryScope || info.matchingOnly || song.unavailable) return false
  }
  if (info?.requiresAccount && (!info.loggedIn || info.hydration === 'loading')) return false
  if (!info && state.providersPhase === 'idle' && !track.restored) return !track.unavailable
  return tools.isQueueSongPlayable(song) && !tools.isTrackShownUnplayable(song)
}

function mpLocalAbsence(path, state) {
  var config = state.config || {}
  function key(value) {
    var normalized = value.replace(/\\/g, '/').replace(/\/+$/, '')
    return /^[a-z]:|^\/\//i.test(normalized) ? normalized.toLowerCase() : normalized
  }
  var file = key(path)
  function contains(dir) { return file.startsWith(key(dir) + '/') }
  if ((config.ignoredFolders || []).some(contains) || (config.hiddenRoots || []).some(contains) ||
      (config.hiddenTracks || []).some(function (p) { return key(p) === file })) return 'local-ignored'
  if ((state.offlineRoots || []).some(contains) || (config.roots && !config.roots.some(contains))) return 'local-offline'
  if (state.scanning || state.phase === 'loading') return 'local-pending'
  return 'local-missing'
}

function playlistTracks(playlist) {
  if (!playlist || !Array.isArray(playlist.trackPaths)) return []
  var out = []
  var state = onlineStore.get()
  var providers = state.providers || {}
  var tools = mpLibraryTools()
  var deps = {
    isNavidromeConfigured: function () { return !!providers.navidrome?.loggedIn && providers.navidrome.enabled !== false },
    isSourceRegistered: function (id) { return !!providers[id] },
    isSourceSwitchedOn: function (id) { return providers[id]?.enabled !== false },
    hasLocalSong: function (id) { return !!trackByPath(id) },
  }
  var online = new Map()
  ;(playlist.onlineEntries || []).forEach(function (row) { online.set('online:' + row.provider + ':' + row.id, row) })
  for (var i = 0; i < playlist.trackPaths.length; i += 1) {
    var path = playlist.trackPaths[i]
    var row = online.get(path)
    var track = row ? onlineTrackOf(row) : trackByPath(path)
    if (!row && track && !track.unavailable) { out.push(track); continue }
    var provider = row && row.provider
    var ref = { kind: !row ? 'local' : provider === 'navidrome' ? 'navidrome' : 'online', providerId: provider, mediaId: row ? row.id : path }
    var reason = tools.resolveFoliaEntryAvailability({ song: { sourceRef: ref } }, deps).state
    if (!row) reason = track?.unavailable ? 'local-offline' : mpLocalAbsence(path, libraryStore.get())
    if (row && (provider === 'navidrome' || provider === 'fnmusic')) {
      track.libraryScope = row.libraryScope || ''
      if (!row.libraryScope || row.libraryScope !== providers[provider]?.libraryScope) reason = 'account'
    }
    if (row && providers[provider]?.matchingOnly) reason = 'matching-only'
    if ((provider === 'fnmusic' || providers[provider]?.requiresAccount) && !providers[provider]?.loggedIn) reason = 'account'
    if (!track) {
      track = { path: path, title: path.split(/[\\/]/).pop(), artist: '', album: '', name: path.split(/[\\/]/).pop() }
      if (path.startsWith('online:')) reason = 'source-missing'
    }
    if (row?.libraryScope) track.libraryScope = row.libraryScope
    if (reason !== 'available') {
      track = Object.assign({}, track)
      track.unavailable = true
      track.unavailableReason = reason
      track.unavailableLabel = reason === 'local-missing' ? t('library.missingFile')
        : reason === 'local-ignored' ? t('library.excludedFile')
        : reason === 'local-pending' ? t('library.pendingFile')
        : reason === 'local-offline' ? t('index.offline')
        : reason === 'matching-only' ? t('library.matchOnly')
        : reason === 'source-off' ? t('library.sourceOff')
        : reason === 'source-missing' ? t('library.sourceMissing') : t('library.connectServer')
    }
    out.push(track)
  }
  return out
}

function playlistById(id) {
  var list = libraryStore.get().playlists
  for (var i = 0; i < list.length; i += 1) {
    if (list[i].id === id) return list[i]
  }
  return null
}

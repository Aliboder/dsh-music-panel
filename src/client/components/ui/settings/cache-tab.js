/**
 * 设置页「存储与缓存」页签。
 *
 * 它是设置里最大的一块（327 行）：媒体缓存、
 * 插件数据分类、localStorage 行、缓存目录与上限，全都围绕「占了多少、怎么清」。
 *
 * 依赖按用途分组传入：缓存的读数与刷新函数、数据统计、目录配置，以及共用的 prefs。
 */

/**
 * @param {{prefs: object, patchPrefs: Function, library: object, cache: object, setCache: Function,
 *   data: object, setData: Function, storageTick: number, setStorageTick: Function,
 *   setResetStage: Function, loadConfig: Function}} deps
 */
function createCacheTab(deps) {
  var prefs = deps.prefs
  var patchPrefs = deps.patchPrefs
  var library = deps.library
  var cache = deps.cache
  var setCache = deps.setCache
  var data = deps.data
  var setData = deps.setData
  var storageTick = deps.storageTick
  var setStorageTick = deps.setStorageTick
  var setResetStage = deps.setResetStage
  var loadConfig = deps.loadConfig
  var busy = deps.busy
  var setBusy = deps.setBusy
  var backupDialog = deps.backupDialog
  var setBackupOpen = deps.setBackupOpen

  /** localStorage 里这些键占的字节（UTF-16 每字符 2 字节）；私有模式读不到就算 0。 */
  function storageBytes(keys) {
    var total = 0
    if (typeof window === 'undefined' || !window.localStorage) return total
    for (var index = 0; index < keys.length; index += 1) {
      try {
        var raw = window.localStorage.getItem(keys[index])
        if (raw !== null) total += raw.length * 2
      } catch (error) {
        /* private mode */
      }
    }
    return total
  }

  function clearStorageKeys(keys) {
    if (typeof window === 'undefined' || !window.localStorage) return
    for (var index = 0; index < keys.length; index += 1) {
      try {
        window.localStorage.removeItem(keys[index])
      } catch (error) {
        /* private mode */
      }
    }
  }

  function cacheTab() {
    // Sizes below are read fresh each render; clearing localStorage rows bumps storageTick.
    void storageTick
    var config = library.config || {}
    var stats = cache || { songs: 0, files: 0, bytes: 0, categories: { audio: { files: 0, bytes: 0 }, cover: { files: 0, bytes: 0 } } }
    var dataStats = data || { files: 0, bytes: 0, categories: [] }
    var categories = Array.isArray(dataStats.categories) ? dataStats.categories : []
    function categoryBytes(id) {
      for (var index = 0; index < categories.length; index += 1) {
        if (categories[index].id === id) return Number(categories[index].bytes) || 0
      }
      return 0
    }
    var audioBytes = Number(stats.categories && stats.categories.audio && stats.categories.audio.bytes) || 0
    var coverBytes = Number(stats.categories && stats.categories.cover && stats.categories.cover.bytes) || 0
    var playlistsBytes = categoryBytes('favorites') + categoryBytes('playlists')
    var lyricClientKeys = ['lyric_timeline_offsets', 'lyric_segmentations']
    var lyricsBytes = categoryBytes('lyrics') + storageBytes(lyricClientKeys)
    var episodeKeys = ['music.podcastPositions']
    var profileBytes = storageBytes(['music.profile.v1'])
    var balanceBytes = storageBytes(['music.balance.v1'])
    var limitGb = prefs.onlineCacheLimitGb === undefined ? 5 : Number(prefs.onlineCacheLimitGb)
    var limitOptions = [
      { value: '1', label: '1 GB' },
      { value: '2', label: '2 GB' },
      { value: '5', label: '5 GB' },
      { value: '10', label: '10 GB' },
      { value: '20', label: '20 GB' },
      { value: '50', label: '50 GB' },
      { value: '0', label: t('data.cacheNoLimit') },
    ]
    var cacheDir = library.cacheDir || library.defaultCacheDir || ''
    var customCache = typeof config.cacheDir === 'string' && config.cacheDir !== ''

    function refreshStorage() {
      getJson(API + 'online/cache').then(function (body) { setCache(body) }).catch(function () { setCache(null) })
      getJson(API + 'data').then(function (body) { setData(body) }).catch(function () { setData(null) })
      void loadConfig()
      setStorageTick(function (value) { return value + 1 })
    }

    function clearHostCategory(category) {
      return postJson(API + 'data/clear', { category: category })
    }

    function clearCacheCategory(category) {
      if (category === 'cover' || category === 'all') mpClearVisualThemes()
      if (category === 'audio' || category === 'all') player.clearOnlineRequests()
      return postJson(API + 'online/cache', { category: category })
    }

    function runClear(run) {
      Promise.resolve().then(run).then(function () {
        showToast(t('data.cacheCleared'))
        refreshStorage()
      }).catch(function (error) {
        showToast(errorText(error))
      })
    }

    function confirmClear(titleKey, textKey, run) {
      pushLayer('confirm', {
        title: t(titleKey),
        text: t(textKey),
        onConfirm: function () {
          runClear(run)
        },
      })
    }

    function clearPlaylistsData() {
      runClear(function () {
        return Promise.all([clearHostCategory('favorites'), clearHostCategory('playlists')]).then(function () {
          void loadLibrary(false)
          void loadFavorites()
          void loadPlaylists()
        })
      })
    }

    function clearLyricClient() {
      if (typeof clearLyricClientCaches === 'function') {
        clearLyricClientCaches()
        return
      }
      clearStorageKeys(lyricClientKeys)
    }

    function clearLyricsData() {
      runClear(function () {
        return clearHostCategory('lyrics').then(function () {
          clearLyricClient()
        })
      })
    }

    function clearCoverData() {
      runClear(function () {
        return clearCacheCategory('cover')
      })
    }

    function clearAudioData() {
      runClear(function () {
        return clearCacheCategory('audio')
      })
    }

    function clearProfileData() {
      runClear(function () {
        if (typeof clearProfileStore === 'function') clearProfileStore()
        else clearStorageKeys(['music.profile.v1'])
      })
    }

    function clearBalanceData() {
      runClear(function () {
        if (typeof clearBalanceStore === 'function') clearBalanceStore()
        else clearStorageKeys(['music.balance.v1'])
      })
    }

    function clearAllDetails() {
      // 用户上传的舞台素材属于设置，与可重建的封面缓存分开清理。
      runClear(function () {
        return Promise.all([
          clearHostCategory('favorites'),
          clearHostCategory('playlists'),
          clearHostCategory('lyrics'),
          clearCacheCategory('cover'),
          clearCacheCategory('audio'),
        ]).then(function () {
          clearLyricClient()
          clearStorageKeys(episodeKeys)
          if (typeof clearProfileStore === 'function') clearProfileStore()
          else clearStorageKeys(['music.profile.v1'])
          if (typeof clearBalanceStore === 'function') clearBalanceStore()
          else clearStorageKeys(['music.balance.v1'])
          void loadLibrary(false)
          void loadFavorites()
          void loadPlaylists()
        })
      })
    }

    function exportLyrics() {
      if (busy) return
      setBusy(true)
      postJson(API + 'data/export-lyrics', {})
        .then(function (body) {
          setBusy(false)
          if (!body || !body.count) {
            showToast(t('data.exportEmpty'))
            return
          }
          showToast(t('data.exportDone', { n: body.count }))
          void revealHostDir('exports')
        })
        .catch(function (error) {
          setBusy(false)
          showToast(errorText(error))
        })
    }

    function clearButton(onClick) {
      return h(Button, { variant: 'ghost', icon: 'trash', onClick: onClick }, t('data.cacheClear'))
    }

    function detailRow(key, label, bytes, actions) {
      return h(
        SetRow,
        { key: 'detail-' + key, label: label },
        h('span', { className: 'mp-data-size' }, fmtBytes(bytes)),
        actions,
      )
    }

    var mediaRows = [
      h(
        SetRow,
        { key: 'cache-enable', label: t('data.cacheEnable'), desc: t('data.cacheEnableDesc') },
        h(Switch, {
          label: t('data.cacheEnable'),
          value: prefs.onlineCacheEnabled === true,
          onChange: function (value) {
            patchPrefs({ onlineCacheEnabled: value })
          },
        }),
      ),
      h(
        SetRow,
        {
          key: 'cache-dir',
          label: t('data.cacheDir'),
          desc: t(customCache ? 'data.cacheDirCustom' : 'data.cacheDirDefault'),
        },
        h('span', { className: 'mp-data-path', title: cacheDir }, cacheDir || t('data.cacheDirUnset')),
        h(IconButton, {
          icon: 'folder',
          size: 15,
          title: t('data.cacheDirOpen'),
          onClick: function () {
            void revealHostDir('cache')
          },
        }),
        h(
          Button,
          {
            variant: 'ghost',
            onClick: function () {
              pushLayer('folderPicker', { mode: 'cacheDir' })
            },
          },
          t('data.cacheDirPick'),
        ),
      ),
      h(
        SetRow,
        { key: 'cache-limit', label: t('data.cacheLimit'), desc: t('data.cacheLimitDesc') },
        h(KitSelect, {
          value: String(limitGb),
          label: t('data.cacheLimit'),
          options: limitOptions,
          onChange: function (value) {
            patchPrefs({ onlineCacheLimitGb: Number(value) })
          },
        }),
      ),
      h(
        SetRow,
        { key: 'cache-songs', label: t('data.cacheSongs'), desc: t('data.cacheSongsDesc') },
        h('span', { className: 'mp-data-size' }, t('data.cacheSongsValue', {
          songs: stats.songs || 0,
          size: fmtBytes(stats.bytes || 0),
        })),
      ),
    ]

    var detailRows = [
      detailRow('playlists', t('data.rowPlaylists'), playlistsBytes, clearButton(function () {
        confirmClear('data.clearPlaylistsTitle', 'data.clearPlaylistsText', clearPlaylistsData)
      })),
      detailRow('lyrics', t('data.rowLyrics'), lyricsBytes, [
        h(Button, { key: 'export', variant: 'ghost', icon: 'download', disabled: busy, onClick: exportLyrics }, t('data.rowLyricsExport')),
        clearButton(function () {
          confirmClear('data.clearLyricsTitle', 'data.clearLyricsText', clearLyricsData)
        }),
      ]),
      detailRow('visual-images', t('data.imageRow'), mpImageBytes(readPrefs()), clearButton(function () {
        confirmClear('data.imageClear', 'data.imageClearHint', function () {
          runClear(function () { return mpClearImages(false) })
        })
      })),
      detailRow('cover', t('data.rowCover'), coverBytes, clearButton(function () {
        confirmClear('data.clearCoverTitle', 'data.clearCoverText', clearCoverData)
      })),
      detailRow('audio', t('data.rowAudio'), audioBytes, clearButton(function () {
        confirmClear('data.clearAudioTitle', 'data.clearAudioText', clearAudioData)
      })),
      detailRow('episodes', t('data.rowEpisodes'), storageBytes(episodeKeys), clearButton(function () {
        confirmClear('data.clearEpisodesTitle', 'data.clearEpisodesText', function () {
          runClear(function () { clearStorageKeys(episodeKeys) })
        })
      })),
      detailRow('profile', t('data.rowProfile'), profileBytes, clearButton(function () {
        confirmClear('data.clearProfileTitle', 'data.clearProfileText', clearProfileData)
      })),
      detailRow('balance', t('data.rowBalance'), balanceBytes, clearButton(function () {
        confirmClear('data.clearBalanceTitle', 'data.clearBalanceText', clearBalanceData)
      })),
    ]

    var watchRows = [
      h(
        SetRow,
        { key: 'watch-folders', label: t('data.watchEnable'), desc: t('data.watchEnableDesc') },
        h(Switch, {
          label: t('data.watchEnable'),
          value: config.watchFolders === true,
          onChange: function (value) {
            void saveHostConfig({ watchFolders: value })
          },
        }),
      ),
    ]

    var backupRows = [
      h(
        SetRow,
        { key: 'backup-row', label: t('data.backupRow'), desc: t('data.backupDesc') },
        h(
          Button,
          {
            variant: 'ghost',
            onClick: function () {
              setBackupOpen(true)
            },
          },
          t('data.backupOpen'),
        ),
      ),
    ]

    return [
      settingsPageHead('settings.tabStorage'),
      settingsGroup('mediaCache', 'data.groupMedia', mediaRows),
      settingsGroup(
        'cacheDetails',
        'data.groupDetails',
        detailRows,
        null,
        h(
          Button,
          {
            variant: 'ghost',
            onClick: function () {
              confirmClear('data.clearAllTitle', 'data.clearAllText', clearAllDetails)
            },
          },
          t('data.clearAll'),
        ),
      ),
      settingsGroup('watch', 'data.groupWatch', watchRows),
      settingsGroup('backup', 'data.groupBackup', backupRows),
      h('div', { key: 'reset-head', className: 'mp-set-label' }, t('data.groupDanger')),
      h(
        'div',
        { key: 'danger', 'data-setting': 'data.groupDanger', className: 'mp-data-danger' },
        h('div', { className: 'mp-data-danger-title' }, t('data.resetTitle')),
        h('p', { className: 'mp-data-danger-desc' }, t('data.resetHint')),
        h(
          Button,
          {
            variant: 'primary',
            className: 'mp-data-danger-btn',
            onClick: function () {
              setResetStage(1)
            },
          },
          t('data.resetAction'),
        ),
      ),
      backupDialog(),
    ]
  }

  return { tab: cacheTab, storageBytes: storageBytes, clearStorageKeys: clearStorageKeys }
}

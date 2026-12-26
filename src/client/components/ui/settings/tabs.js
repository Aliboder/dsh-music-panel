/**
 * 设置弹窗的页签与对话框：外观、歌词、在线、媒体库、缓存与备份。
 *
 * 从 SettingsSheet 提出；prefs 与各页签状态经 deps 注入为局部别名（每次渲染重建）。
 */
function createSettingsTabs(deps) {
  var prefs = deps.prefs
  var library = deps.library
  var online = deps.online
  var cache = deps.cache
  var setCache = deps.setCache
  var data = deps.data
  var setData = deps.setData
  var setResetStage = deps.setResetStage
  var backupOpen = deps.backupOpen
  var setBackupOpen = deps.setBackupOpen
  var storageTick = deps.storageTick
  var setStorageTick = deps.setStorageTick
  var rootDraft = deps.rootDraft
  var setRootDraft = deps.setRootDraft
  var busy = deps.busy
  var setBusy = deps.setBusy
  var navForm = deps.navForm
  var navOpen = deps.navOpen
  var setNavOpen = deps.setNavOpen
  var disclosures = deps.disclosures
  var setDisclosures = deps.setDisclosures
  var lyricOffsetOpen = deps.lyricOffsetOpen
  var setLyricOffsetOpen = deps.setLyricOffsetOpen
  var lyricOffsetDraft = deps.lyricOffsetDraft
  var setLyricOffsetDraft = deps.setLyricOffsetDraft
  var lyricFilterOpen = deps.lyricFilterOpen
  var setLyricFilterOpen = deps.setLyricFilterOpen
  var perfResult = deps.perfResult
  var patchPrefs = deps.patchPrefs
  var lyricFilterPresets = deps.lyricFilterPresets
  var toggleLyricFilterPreset = deps.toggleLyricFilterPreset
  var perfSummary = deps.perfSummary
  var runPerfCheck = deps.runPerfCheck
  var backupDialog = deps.backupDialog


  /** The listener order of sidecar formats, normalized against the default list. */
  function lyricFormatOrder() {
    var order = Array.isArray(prefs.lyricFormatOrder) && prefs.lyricFormatOrder.length > 0
      ? prefs.lyricFormatOrder.slice()
      : LYRIC_FORMAT_FALLBACK.slice()
    for (var index = 0; index < LYRIC_FORMAT_FALLBACK.length; index += 1) {
      if (order.indexOf(LYRIC_FORMAT_FALLBACK[index]) < 0) order.push(LYRIC_FORMAT_FALLBACK[index])
    }
    return order
  }

  function lyricFormatSummary() {
    return t('settings.lyricFormatSummary', { format: '.' + lyricFormatOrder()[0] })
  }

  /** The sidecar lyric formats, reorderable: the first one wins when a track has several. */
  function lyricFormatOrderRows() {
    var order = lyricFormatOrder()
    function move(from, delta) {
      var target = from + delta
      if (from < 0 || target < 0 || from >= order.length || target >= order.length) return
      var next = order.slice()
      var item = next.splice(from, 1)[0]
      next.splice(target, 0, item)
      patchPrefs({ lyricFormatOrder: next })
    }
    return h(
      'div',
      { className: 'mp-lyric-format-list' },
      order.map(function (format, index) {
        return h(
          'div',
          { key: format, className: 'mp-lyric-format-row' },
          h('span', { className: 'mp-lyric-format-name' }, format.toUpperCase()),
          index > 0 ? mpSmallButton('\u2191', function () { move(index, -1) }) : null,
          index < order.length - 1 ? mpSmallButton('\u2193', function () { move(index, 1) }) : null,
        )
      }),
    )
  }

  /** One settings page title: a page-level heading plus an optional summary at the right. */

  /** A compact expandable block: summary stays visible, the heavy body folds away. */
  function settingsDisclosure(key, label, summary, content) {
    var open = disclosures[key] === true
    return h(
      'div',
      { key: 'disclosure-' + key, className: 'mp-set-disclosure' + (open ? ' is-open' : '') },
      h(
        'button',
        {
          type: 'button',
          className: 'mp-set-disclosure-head',
          'aria-expanded': open ? 'true' : 'false',
          onClick: function () {
            var next = Object.assign({}, disclosures)
            next[key] = !open
            setDisclosures(next)
          },
        },
        h('span', { className: 'mp-set-disclosure-title' }, label),
        summary ? h('span', { className: 'mp-set-disclosure-summary' }, summary) : null,
        h('span', { className: 'mp-set-disclosure-chevron', 'aria-hidden': 'true' }, icon(open ? 'chevronDown' : 'chevronRight', 14)),
      ),
      open ? h('div', { className: 'mp-set-disclosure-body' }, content) : null,
    )
  }

  /** One settings group: Folia's heading over one card of rows. */

  /** The lyric page's groups read their label from LYRIC_GROUP_DEFS. */
  function lyricGroup(key, rows) {
    var def = null
    for (var index = 0; index < LYRIC_GROUP_DEFS.length; index += 1) {
      if (LYRIC_GROUP_DEFS[index].key === key) def = LYRIC_GROUP_DEFS[index]
    }
    return def === null ? null : settingsGroup('lyric-' + key, def.labelKey, rows)
  }

  /** Bytes held by these localStorage keys: browsers keep strings as UTF-16. */






  /** The lyric filter window: the two ready-made line presets plus free words. */


  // 「外观」页签在 settings/appearance-tab.js。
  var appearanceTab = createAppearanceTab({
    prefs: prefs,
    patchPrefs: patchPrefs,
    perfResult: perfResult,
    perfSummary: perfSummary,
    runPerfCheck: runPerfCheck,
    settingsDisclosure: settingsDisclosure,
  })
  // 两个歌词对话框与三个偏移助手在 settings/lyric-dialogs.js。
  var lyricDialogs = createLyricDialogs({
    prefs: prefs,
    patchPrefs: patchPrefs,
    lyricOffsetOpen: lyricOffsetOpen,
    setLyricOffsetOpen: setLyricOffsetOpen,
    lyricOffsetDraft: lyricOffsetDraft,
    setLyricOffsetDraft: setLyricOffsetDraft,
    lyricFilterOpen: lyricFilterOpen,
    setLyricFilterOpen: setLyricFilterOpen,
    lyricFilterPresets: lyricFilterPresets,
    toggleLyricFilterPreset: toggleLyricFilterPreset,
  })
  var lyricOffsetDialog = lyricDialogs.lyricOffsetDialog
  var lyricFilterDialog = lyricDialogs.lyricFilterDialog
  var currentLyricGlobalOffset = lyricDialogs.currentLyricGlobalOffset
  var formatLyricOffset = lyricDialogs.formatLyricOffset
  var adjustLyricOffsetDraft = lyricDialogs.adjustLyricOffsetDraft

  // 「在线平台」页签（含头像助手）在 settings/online-tab.js。
  var onlineModule = createOnlineTab({
    online: online,
    busy: busy,
    navForm: navForm, fnForm: deps.fnForm, fnPair: deps.fnPair,
    navOpen: navOpen,
    setNavOpen: setNavOpen,
  })
  var onlineTab = onlineModule.tab
  var accountAvatar = onlineModule.accountAvatar
  // 「媒体库」页签（含添加目录）在 settings/library-tab.js。
  var libraryModule = createLibraryTab({
    prefs: prefs,
    patchPrefs: patchPrefs,
    library: library,
    cache: cache,
    setCache: setCache,
    data: data,
    setData: setData,
    setResetStage: setResetStage,
    storageTick: storageTick,
    setStorageTick: setStorageTick,
    rootDraft: rootDraft,
    setRootDraft: setRootDraft,
    busy: busy,
    setBusy: setBusy,
    backupDialog: backupDialog,
    loadConfig: deps.loadConfig,
    storageBytes: storageBytes,
    clearStorageKeys: clearStorageKeys,
  })
  var libraryTab = libraryModule.tab
  var addRoot = libraryModule.addRoot
  // 「存储与缓存」页签与两个 localStorage 助手在 settings/cache-tab.js。
  var cacheModule = createCacheTab({
    setBackupOpen: setBackupOpen,
    prefs: prefs,
    patchPrefs: patchPrefs,
    library: library,
    cache: cache,
    setCache: setCache,
    data: data,
    setData: setData,
    storageTick: storageTick,
    setStorageTick: setStorageTick,
    setResetStage: setResetStage,
    loadConfig: deps.loadConfig,
    busy: busy,
    setBusy: setBusy,
    backupDialog: backupDialog,
  })
  var cacheTab = cacheModule.tab
  var storageBytes = cacheModule.storageBytes
  var clearStorageKeys = cacheModule.clearStorageKeys
  return {
    appearanceTab: appearanceTab,
    lyricFormatOrder: lyricFormatOrder,
    lyricFormatSummary: lyricFormatSummary,
    lyricFormatOrderRows: lyricFormatOrderRows,
    settingsDisclosure: settingsDisclosure,
    lyricGroup: lyricGroup,
    storageBytes: storageBytes,
    clearStorageKeys: clearStorageKeys,
    currentLyricGlobalOffset: currentLyricGlobalOffset,
    formatLyricOffset: formatLyricOffset,
    adjustLyricOffsetDraft: adjustLyricOffsetDraft,
    lyricOffsetDialog: lyricOffsetDialog,
    lyricFilterDialog: lyricFilterDialog,
    accountAvatar: accountAvatar,
    onlineTab: onlineTab,
    libraryTab: libraryTab,
    addRoot: addRoot,
    cacheTab: cacheTab,
  }
}

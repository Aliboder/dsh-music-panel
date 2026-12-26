/**
 * 设置页「媒体库」页签：音乐目录、扫描状态、缓存与重置入口。
 *
 * 它读写目录草稿、缓存统计与「清空数据」的
 * 分阶段动作，并复用 cache-tab 提供的两个 localStorage 助手。
 */

/**
 * @param {{prefs: object, patchPrefs: Function, library: object, cache: object, setCache: Function,
 *   data: object, setData: Function, setResetStage: Function, storageTick: number, setStorageTick: Function,
 *   rootDraft: string, setRootDraft: Function, busy: boolean, setBusy: Function,
 *   backupDialog: object, loadConfig: Function, storageBytes: Function, clearStorageKeys: Function}} deps
 */
function createLibraryTab(deps) {
  var prefs = deps.prefs
  var patchPrefs = deps.patchPrefs
  var library = deps.library
  var cache = deps.cache
  var setCache = deps.setCache
  var data = deps.data
  var setData = deps.setData
  var setResetStage = deps.setResetStage
  var storageTick = deps.storageTick
  var setStorageTick = deps.setStorageTick
  var rootDraft = deps.rootDraft
  var setRootDraft = deps.setRootDraft
  var busy = deps.busy
  var setBusy = deps.setBusy
  var backupDialog = deps.backupDialog
  var loadConfig = deps.loadConfig
  var storageBytes = deps.storageBytes
  var clearStorageKeys = deps.clearStorageKeys

  function libraryTab() {
    var config = library.config || { roots: [], hiddenRoots: [], depth: 4 }
    var roots = Array.isArray(config.roots) ? config.roots : []
    var hiddenRoots = Array.isArray(config.hiddenRoots) ? config.hiddenRoots : []
    var scanning = library.scanning || library.phase === 'loading'
    var offline = library.offlineRoots || []
    var enabled = roots.some(function (root) { return hiddenRoots.indexOf(root) < 0 })
    function setRootVisible(root, visible) {
      var next = hiddenRoots.slice()
      var at = next.indexOf(root)
      if (visible && at >= 0) next.splice(at, 1)
      if (!visible && at < 0) next.push(root)
      void saveConfig({ hiddenRoots: next })
    }
    function removeRoot(root) {
      pushLayer('confirm', {
        title: t('page.delete'),
        text: t('settings.removeConfirm') + '\n' + root,
        onConfirm: function () {
          var next = roots.filter(function (item) {
            return item !== root
          })
          void saveConfig({ roots: next })
        },
      })
    }
    function rescan() {
      if (scanning) return
      void loadLibrary(true, 'background')
      showToast(t('page.scanning'))
    }
    function rebuild() {
      pushLayer('confirm', {
        title: t('index.rebuild'),
        text: t('index.confirmRebuild'),
        onConfirm: function () { void loadLibrary(true, 'rebuild') },
      })
    }
    var status = libraryScanText(library)
    var details = []
    if (library.indexBytes) details.push(fmtBytes(library.indexBytes))
    if (library.scannedAt) details.push(t('index.checkedAt', { time: new Date(library.scannedAt).toLocaleString() }))
    var progress = library.progress || {}
    var summary = ''
    if (!scanning && !status && (progress.reused || progress.processed || progress.removed)) {
      summary = t('index.results', { reused: progress.reused, updated: progress.processed, removed: progress.removed })
    }
    var duplicate = mpMusicRootExists(roots, rootDraft.trim())
    var folderRows =
      roots.length === 0
        ? [h('div', { key: 'empty', className: 'mp-set-empty-card' }, t('settings.folderStart'))]
        : roots.map(function (root) {
            var hidden = hiddenRoots.indexOf(root) >= 0
            return h(
              'div',
              { key: root, className: cx('mp-root-row', hidden && 'is-hidden') },
              h('span', { className: 'mp-root-icon' }, icon('folder', 16)),
              h(
                'div',
                { className: 'mp-root-main' },
                h('div', { className: 'mp-root-path', title: root }, root),
                h('div', { className: 'mp-root-state' }, hidden ? t('v2.folderHidden') : offline.indexOf(root) >= 0 ? t('index.offline') : t('v2.folderVisible')),
              ),
              h(
                'div',
                { className: 'mp-root-actions' },
                h(Switch, {
                  value: !hidden,
                  label: t('v2.folderVisible') + ' · ' + root,
                  onChange: function (visible) {
                    setRootVisible(root, visible)
                  },
                }),
                h(IconButton, {
                  icon: 'trash',
                  size: 15,
                  title: t('page.delete') + ' · ' + root,
                  onClick: function () {
                    removeRoot(root)
                  },
                }),
              ),
            )
          })
    return [
      settingsPageHead(
        'settings.tabLibrary',
        t('settings.scannedTracks', { n: (library.tracks || []).length })
          + ((library.warnings || []).length > 0
            ? ' · ' + t('settings.scanWarnings', { n: library.warnings.length })
            : ''),
      ),
      h(
        'section',
        { key: 'folders', 'data-setting': 'settings.foldersTitle', className: 'mp-set-card' },
        h(
          'div',
          { className: 'mp-set-card-head' },
          h('div', { className: 'mp-set-card-title' }, icon('folder', 13), t('settings.foldersTitle')),
          h(Button, {
            variant: 'ghost',
            icon: 'refresh',
            disabled: scanning || !enabled,
            onClick: rescan,
            children: scanning ? t('page.scanning') : t('page.rescan'),
          }),
        ),
        h('div', { className: 'mp-set-card-body' },
          folderRows,
          roots.length ? h(SetRow, {
            label: status || t('index.title'),
            desc: h('div', null, details.join(' · ') || t('index.hint'), summary ? h('div', null, summary) : null),
          },
            h(KitStateDot, { state: scanning ? 'ongoing' : status ? 'warning' : library.indexBytes ? 'done' : 'idle' }),
            h(Button, { variant: 'outline', disabled: scanning || !enabled, onClick: rebuild }, t('index.rebuild')),
          ) : null,
        ),
        h(
          'div',
          { className: 'mp-root-add', 'data-setting': 'settings.addFolder' },
          h(KitInput, {
            value: rootDraft, disabled: busy,
            placeholder: 'D:\\Music',
            label: t('settings.addFolder'),
            onChange: function (value) {
              setRootDraft(value)
            },
            onKeyDown: function (event) {
              if (event.isComposing || event.nativeEvent?.isComposing || event.keyCode === 229) return
              if (event.key === 'Enter' && !duplicate) void addRoot()
            },
          }),
          h(
            Button,
            { variant: 'ghost', icon: 'folder', disabled: busy, onClick: function () { pushLayer('folderPicker') } },
            t('v2.folderBrowse'),
          ),
          h(Button, {
            variant: 'primary',
            icon: 'plus',
            disabled: busy || duplicate || rootDraft.trim() === '',
            onClick: addRoot,
            children: t('settings.addFolderAction'),
          }),
          duplicate ? h('div', { className: 'mp-folder-note', role: 'status' }, t('settings.folderExists')) : null,
        ),
      ),
      h(
        'section',
        { key: 'scan', 'data-setting': 'settings.scanSettings', className: 'mp-set-card' },
        h(
          'div',
          { className: 'mp-set-card-head' },
          h('div', { className: 'mp-set-card-title' }, icon('settings', 13), t('settings.scanSettings')),
        ),
        h(
          'div',
          { className: 'mp-set-card-body' },
          h(
            SetRow,
            { key: 'depth', label: t('settings.depth'), desc: t('settings.depthHint') },
            h(KitSelect, {
              value: String(config.depth === undefined ? 4 : config.depth),
              label: t('settings.depth'),
              options: [0, 1, 2, 3, 4, 5, 6].map(function (n) {
                return { value: String(n), label: String(n) }
              }),
              onChange: function (value) {
                void saveConfig({ depth: Number(value) })
              },
            }),
          ),
          h('div', { className: 'mp-set-hint-line' }, t('settings.formatsHint')),
          config.hiddenTracks && config.hiddenTracks.length ? h(SetRow, {
            key: 'hiddenTracks',
            label: t('p3.removedLibrary', { n: config.hiddenTracks.length }),
            desc: t('p3.restoreLibraryHint'),
          }, h(Button, {
            variant: 'outline',
            disabled: scanning,
            onClick: function () { void saveConfig({ restoreHiddenTracks: true }) },
          }, t('p3.restoreLibrary'))) : null,
        ),
      ),
      h(
        'section',
        { key: 'trash', 'data-setting': 'v2.trash', className: 'mp-set-card' },
        h(
          'div',
          { className: 'mp-set-card-head' },
          h('div', { className: 'mp-set-card-title' }, icon('trash', 13), t('v2.trash')),
          h(Button, { variant: 'ghost', icon: 'trash', onClick: function () { pushLayer('trash', {}) } }, t('settings.openTrash')),
        ),
        h('div', { className: 'mp-set-card-body' }, h('p', { className: 'mp-set-desc' }, t('v2.trashHint'))),
      ),
    ]
  }

  async function addRoot() {
    var value = rootDraft.trim()
    if (!value || busy) return
    setBusy(true)
    try {
      if (await mpAddMusicRoot(value)) setRootDraft('')
    } finally {
      setBusy(false)
    }
  }

  // 「存储与缓存」页签在 settings/cache-tab.js（327 行，设置里最大的一块）。
  var cacheModule = createCacheTab({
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


  return { tab: libraryTab, addRoot: addRoot }
}

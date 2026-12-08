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

  function appearanceTab() {
    var styleId = typeof mpStyleIdOf === 'function' ? mpStyleIdOf(prefs.lyricStyle) : prefs.lyricStyle
    var bgId = typeof mpLookId === 'function' ? mpLookId(MP_BG_MODES, prefs.bgMode) : prefs.bgMode
    var styleLabel = typeof mpStyleLabelOf === 'function' ? mpStyleLabelOf(prefs.lyricStyle) : ''
    var bgLabel = typeof mpLookLabel === 'function' ? mpLookLabel(MP_BG_MODES, prefs.bgMode) : ''
    var composerRows = [
      h(
        SetRow,
        {
          key: 'composer-list-button',
          label: t('settings.composerListButton'),
          desc: t('settings.composerListButtonDesc'),
        },
        h(Switch, {
          value: prefs.composerListButton !== false,
          onChange: function (value) {
            patchPrefs({ composerListButton: value })
          },
        }),
      ),
    ]
    var lookRows = [
      settingsDisclosure('lyric-style', t('sheet.lyricStyle'), styleLabel,
        h(LookChoiceGrid, {
          kind: 'lyricStyle',
          value: styleId,
          onPick: function (next) { patchPrefs({ lyricStyle: next, lyricStyleChosen: true }) },
        }),
      ),
      settingsDisclosure('bg-mode', t('sheet.background'), bgLabel,
        h(LookChoiceGrid, {
          kind: 'bgMode',
          value: bgId,
          onPick: function (next) { patchPrefs({ bgMode: next }) },
        }),
      ),
      h(
        SetRow,
        { key: 'lyric-intensity', label: t('settings.lyricIntensity'), desc: t('settings.lyricIntensityDesc') },
        h(KitSelect, {
          value: ['calm', 'normal', 'chaotic'].indexOf(prefs.lyricIntensity) >= 0 ? prefs.lyricIntensity : 'normal',
          label: t('settings.lyricIntensity'),
          options: [
            { value: 'calm', label: t('settings.lyricIntensityCalm') },
            { value: 'normal', label: t('settings.lyricIntensityNormal') },
            { value: 'chaotic', label: t('settings.lyricIntensityChaotic') },
          ],
          onChange: function (value) { patchPrefs({ lyricIntensity: String(value) }) },
        }),
      ),
      h(
        SetRow,
        { key: 'theme-source', label: t('sheet.themeSource'), desc: t('settings.themeSourceDesc') },
        h(KitSelect, {
          value: MP_THEME_SOURCES.indexOf(prefs.themeSource) >= 0 ? prefs.themeSource : 'default',
          label: t('sheet.themeSource'),
          options: [
            { value: 'default', label: t('sheet.sourceDefault') },
            { value: 'cover', label: t('sheet.sourceAI') },
            { value: 'custom', label: t('sheet.sourceCustom') },
          ],
          onChange: function (value) { patchPrefs({ themeSource: String(value) }) },
        }),
      ),
      prefs.themeSource === 'custom'
        ? h(
            SetRow,
            { key: 'theme-accent', label: t('settings.themeAccent'), desc: t('settings.themeAccentDesc') },
            h(KitInput, {
              value: typeof prefs.themeAccent === 'string' ? prefs.themeAccent : '',
              placeholder: '#f2607a',
              label: t('settings.themeAccent'),
              onChange: function (value) { patchPrefs({ themeAccent: String(value).trim() }) },
            }),
          )
        : null,
    ]
    var perfRows = [
      h(
        SetRow,
        { key: 'visualizer-frame-rate', label: t('settings.visualizerFrameRate'), desc: t('settings.visualizerFrameRateDesc') },
        h(KitSelect, {
          value: String(prefs.visualizerFrameRate || 'off'),
          label: t('settings.visualizerFrameRate'),
          options: [
            { value: 'off', label: t('settings.frameRateOff') },
            { value: '60', label: '60 fps' },
            { value: '90', label: '90 fps' },
            { value: '120', label: '120 fps' },
          ],
          onChange: function (value) {
            var next = value === 'off' ? 'off' : Number(value)
            patchPrefs({ visualizerFrameRate: next })
            mpSetGlobalFrameRate(next)
          },
        }),
      ),
      h(
        SetRow,
        { key: 'lyric-render-scale', label: t('settings.lyricRenderScale'), desc: t('settings.lyricRenderScaleDesc') },
        h(KitSelect, {
          value: String(mpNormalizeLyricRenderScale(prefs.lyricRenderScale)),
          label: t('settings.lyricRenderScale'),
          options: [
            { value: '0.5', label: '0.5×' },
            { value: '0.75', label: '0.75×' },
            { value: '1', label: '1×' },
            { value: '1.5', label: '1.5×' },
            { value: '2', label: '2×' },
          ],
          onChange: function (value) { patchPrefs({ lyricRenderScale: Number(value) }) },
        }),
      ),
      h(
        SetRow,
        { key: 'lyric-antialias', label: t('settings.lyricAntialias'), desc: t('settings.lyricAntialiasDesc') },
        h(KitSelect, {
          value: mpNormalizeLyricAntialias(prefs.lyricAntialias),
          label: t('settings.lyricAntialias'),
          options: [
            { value: 'auto', label: t('settings.antialiasAuto') },
            { value: 'on', label: t('settings.antialiasOn') },
            { value: 'off', label: t('settings.antialiasOff') },
          ],
          onChange: function (value) { patchPrefs({ lyricAntialias: String(value) }) },
        }),
      ),
      h(
        SetRow,
        { key: 'perf-check', label: t('settings.perfCheck'), desc: t('settings.perfCheckDesc') },
        h(Button, { variant: 'outline', size: 'sm', disabled: perfResult && perfResult.running === true, onClick: runPerfCheck }, t('settings.perfCheckRun')),
      ),
      perfResult ? h('div', { key: 'perf-check-result', className: 'mp-set-hint-line' }, perfSummary(perfResult)) : null,
    ]
    return [
      settingsPageHead('v2.appearance', t('settings.appearanceMeta')),
      settingsGroup('composer', 'settings.groupComposer', composerRows, t('settings.composerGroupHint')),
      settingsGroup('performance', 'settings.performance', perfRows),
      settingsGroup('look', 'settings.groupPlayerLook', lookRows, t('settings.appearancePlayerHint')),
    ]
  }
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


  function currentLyricGlobalOffset() {
    return clampLyricGlobalOffset(prefs.lyricGlobalOffsetMs)
  }

  function formatLyricOffset(value) {
    var number = clampLyricGlobalOffset(value)
    return (number > 0 ? '+' : '') + number + ' ms'
  }

  function adjustLyricOffsetDraft(delta) {
    setLyricOffsetDraft(clampLyricGlobalOffset(lyricOffsetDraft + delta))
  }

  function lyricOffsetDialog() {
    if (!lyricOffsetOpen) return null
    var applied = currentLyricGlobalOffset()
    var draft = clampLyricGlobalOffset(lyricOffsetDraft)
    return h(
      KitModal,
      {
        key: 'lyric-offset',
        title: t('settings.lyricOffsetTitle'),
        small: true,
        onClose: function () {
          setLyricOffsetOpen(false)
        },
        footer: [
          h(Button, {
            key: 'cancel',
            variant: 'ghost',
            onClick: function () {
              setLyricOffsetOpen(false)
            },
          }, t('page.cancel')),
          h(Button, {
            key: 'apply',
            variant: 'primary',
            disabled: draft === applied,
            onClick: function () {
              patchPrefs({ lyricGlobalOffsetMs: draft })
              setLyricOffsetOpen(false)
            },
          }, t('settings.lyricOffsetApply')),
        ],
      },
      h(
        'div',
        { className: 'mp-kit-body' },
        h('p', { className: 'mp-set-desc' }, t('settings.lyricOffsetSubtitle')),
        h('div', { className: 'mp-lyric-offset-value' }, formatLyricOffset(draft)),
        h('p', { className: 'mp-set-desc mp-lyric-offset-hint' }, t(
          draft === 0
            ? 'settings.lyricOffsetNeutral'
            : draft > 0
              ? 'settings.lyricOffsetLater'
              : 'settings.lyricOffsetEarlier',
        )),
        h(
          'div',
          { className: 'mp-lyric-offset-actions' },
          [-50, -10, 10, 50].map(function (step) {
            return h(Button, {
              key: 'step-' + String(step),
              variant: 'ghost',
              onClick: function () {
                adjustLyricOffsetDraft(step)
              },
            }, (step > 0 ? '+' : '') + String(step))
          }),
          h(Button, {
            key: 'reset',
            variant: 'ghost',
            disabled: draft === 0,
            onClick: function () {
              setLyricOffsetDraft(0)
            },
          }, t('settings.lyricOffsetReset')),
        ),
      ),
    )
  }

  /** The lyric filter window: the two ready-made line presets plus free words. */
  function lyricFilterDialog() {
    if (!lyricFilterOpen) return null
    return h(
      KitModal,
      {
        key: 'lyric-filter',
        title: t('settings.lyricFilter'),
        small: true,
        onClose: function () {
          setLyricFilterOpen(false)
        },
        footer: [
          h(Button, {
            key: 'done',
            variant: 'primary',
            onClick: function () {
              setLyricFilterOpen(false)
            },
          }, t('page.done')),
        ],
      },
      h(
        'div',
        { className: 'mp-kit-body' },
        h('p', { className: 'mp-set-desc' }, t('settings.lyricFilterDialogHint')),
        h(
          SetRow,
          { key: 'filter-copyright', label: t('settings.lyricFilterCopyright'), desc: t('settings.lyricFilterCopyrightDesc') },
          h(Switch, {
            value: lyricFilterPresets().indexOf('copyright') >= 0,
            onChange: function (value) {
              toggleLyricFilterPreset('copyright', value)
            },
          }),
        ),
        h(
          SetRow,
          { key: 'filter-source', label: t('settings.lyricFilterSource') },
          h(Switch, {
            value: lyricFilterPresets().indexOf('lyricSource') >= 0,
            onChange: function (value) {
              toggleLyricFilterPreset('lyricSource', value)
            },
          }),
        ),
        h(
          SetRow,
          { key: 'filter-words', label: t('settings.lyricFilterWords'), desc: t('settings.lyricFilterWordsDesc') },
          h(KitInput, {
            value: String(prefs.lyricFilterWords || ''),
            placeholder: t('settings.lyricFilterWordsPlaceholder'),
            label: t('settings.lyricFilterWords'),
            onChange: function (value) {
              patchPrefs({ lyricFilterWords: value })
            },
          }),
        ),
      ),
    )
  }

  // 「在线平台」页签（含头像助手）在 settings/online-tab.js。
  var onlineModule = createOnlineTab({
    online: online,
    busy: busy,
    navForm: navForm,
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

/**
 * settings: one full-height sheet with seven tabs.
 *
 * 各页签按职责拆在 settings/*.js（playback/about/hifi/lyric-controls），本文件是外壳。
 */

var SETTINGS_TABS = [
  { key: 'appearance', label: 'settings.tabAppearance', glyph: 'settings' },
  { key: 'lyrics', label: 'v2.lyrics', glyph: 'note' },
  { key: 'playback', label: 'settings.tabPlayback', glyph: 'equalizer' },
  { key: 'online', label: 'settings.tabOnline', glyph: 'refresh' },
  { key: 'library', label: 'settings.tabLibrary', glyph: 'folder' },
  { key: 'cache', label: 'settings.tabStorage', glyph: 'trash' },
  { key: 'about', label: 'settings.tabAbout', glyph: 'info' },
]

// The lyric page's groups, Folia's order plus the plugin's own group last.
var LYRIC_GROUP_DEFS = [
  { key: 'source', labelKey: 'settings.lyricGroupSource' },
  { key: 'timing', labelKey: 'settings.lyricGroupTiming' },
  { key: 'format', labelKey: 'settings.lyricGroupFormat' },
  { key: 'plugin', labelKey: 'settings.lyricGroupPlugin' },
]

var LYRIC_FORMAT_FALLBACK = ['lrc', 'vtt', 'ttml', 'qrc', 'yrc', 'krc']
var LYRIC_GLOBAL_OFFSET_LIMIT_MS = 2000

var MP_COMPOSER_LYRIC_COLOR_PRESETS = ['#7aaaff', '#5ad1e6', '#63d58b', '#f2c94c', '#ff9f5a', '#ff7ab6', '#b48cff', '#f2f2f2']







function SettingsSheet(props) {
  var prefs = usePrefs()
  var sleepRemaining = useCountdown(prefs.sleepDeadline)
  var library = useStore(libraryStore)
  var online = useStore(onlineStore)
  var audioFocus = useStore(audioFocusStore)
  var tabPair = useState(props.initialTab || 'appearance')
  var tab = tabPair[0]
  var setTab = tabPair[1]
  // Opening the sheet from a specific entry (e.g. the Navidrome connect chip) lands on
  // that tab even when the sheet was already mounted.
  useEffect(
    function () {
      if (props.initialTab) setTab(props.initialTab)
    },
    [props.initialTab],
  )
  // Component test page: a full view inside the same sheet, so it shares the sheet's
  // modal layer instead of opening a second one.
  var galleryPair = useState(false)
  var galleryOpen = galleryPair[0]
  var setGalleryOpen = galleryPair[1]
  var cachePair = useState(null)
  var builtinLoudness =
    typeof window !== 'undefined' &&
    (typeof window.OfflineAudioContext !== 'undefined' ||
      typeof window.webkitOfflineAudioContext !== 'undefined')
  var cache = cachePair[0]
  var setCache = cachePair[1]
  var dataPair = useState(null)
  var data = dataPair[0]
  var setData = dataPair[1]
  var resetPair = useState(0)
  var resetStage = resetPair[0]
  var setResetStage = resetPair[1]
  var resetBusyPair = useState(false)
  var resetBusy = resetBusyPair[0]
  var setResetBusy = resetBusyPair[1]
  var [resetTrash, setResetTrash] = useState(null)
  var [deleteOriginals, setDeleteOriginals] = useState(false)
  // 存储与备份: the backup window, and a counter that re-renders after localStorage rows
  // are cleared (their sizes are read from storage during render).
  var backupOpenPair = useState(false)
  var backupOpen = backupOpenPair[0]
  var setBackupOpen = backupOpenPair[1]
  var backupBusyPair = useState(false)
  var backupBusy = backupBusyPair[0]
  var setBackupBusy = backupBusyPair[1]
  var backupFileRef = useRef(null)
  var storageTickPair = useState(0)
  var storageTick = storageTickPair[0]
  var setStorageTick = storageTickPair[1]
  var pathPair = useState('')
  var rootDraft = pathPair[0]
  var setRootDraft = pathPair[1]
  var busyPair = useState(false)
  var busy = busyPair[0]
  var setBusy = busyPair[1]
  // Navidrome credential form. Every hook in this component must run on each
  // render, so it lives here rather than inside the tab/card render helpers.
  var navForm = useNavidromeForm()
  var fnForm = useNavidromeForm('fnmusic')
  var fnPair = useState(false)
  // The server form is taller than every other account card. Keep it collapsed
  // until asked for, so the default grid stays one uniform card size.
  var navOpenPair = useState(false)
  var navOpen = navOpenPair[0]
  var setNavOpen = navOpenPair[1]
  // Lyric page: the folded format order, and the two windows its rows open (Folia's
  // global offset and the lyric filter).
  // Collapsible blocks inside a page (style grids, long lists). Keyed by block id,
  // so the open state survives re-renders but starts collapsed on first open.
  var disclosurePair = useState({})
  var disclosures = disclosurePair[0]
  var setDisclosures = disclosurePair[1]
  var lyricFormatOpenPair = useState(false)
  var lyricFormatOpen = lyricFormatOpenPair[0]
  var setLyricFormatOpen = lyricFormatOpenPair[1]
  var lyricOffsetOpenPair = useState(false)
  var lyricOffsetOpen = lyricOffsetOpenPair[0]
  var setLyricOffsetOpen = lyricOffsetOpenPair[1]
  var lyricOffsetDraftPair = useState(0)
  var lyricOffsetDraft = lyricOffsetDraftPair[0]
  var setLyricOffsetDraft = lyricOffsetDraftPair[1]
  var lyricFilterOpenPair = useState(false)
  var lyricFilterOpen = lyricFilterOpenPair[0]
  var setLyricFilterOpen = lyricFilterOpenPair[1]
  var outputPair = useState([])
  var perfPair = useState(null)
  var perfResult = perfPair[0]
  var setPerfPair = perfPair[1]
  var outputDevices = outputPair[0]
  var setOutputDevices = outputPair[1]
  var sinkSupported =
    typeof window !== 'undefined' &&
    typeof window.AudioContext !== 'undefined' &&
    typeof window.AudioContext.prototype.setSinkId === 'function'

  function refreshOutputDevices() {
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.enumerateDevices !== 'function'
    ) {
      setOutputDevices([])
      return
    }
    navigator.mediaDevices
      .enumerateDevices()
      .then(function (devices) {
        setOutputDevices(
          devices
            .filter(function (device) {
              return device.kind === 'audiooutput'
            })
            .map(function (device, index) {
              return {
                id: device.deviceId,
                label: device.label || t('settings.outputDeviceN', { n: index + 1 }),
              }
            }),
        )
      })
      .catch(function () {
        setOutputDevices([])
      })
  }

  useEffect(
    function () {
      if (tab !== 'playback' || props.open !== true || !sinkSupported) return undefined
      refreshOutputDevices()
      return undefined
    },
    [tab, props.open, sinkSupported],
  )

  useEffect(
    function () {
      if (tab !== 'online' || props.open !== true) return undefined
      void loadProviders()
      return undefined
    },
    [tab, props.open],
  )

  useEffect(
    function () {
      if (tab !== 'cache' || props.open !== true) return undefined
      var cancelled = false
      // The cache directory and 自动扫描 live in the Host config; read it with the sizes.
      void loadConfig()
      getJson(API + 'online/cache')
        .then(function (body) {
          if (!cancelled) setCache(body)
        })
        .catch(function () {
          if (!cancelled) setCache(null)
        })
      getJson(API + 'data')
        .then(function (body) {
          if (!cancelled) setData(body)
        })
        .catch(function () {
          if (!cancelled) setData(null)
        })
      return function () {
        cancelled = true
      }
    },
    // A cache directory change moves the store: re-read the sizes for the new root.
    [tab, props.open, library.cacheDir],
  )

  if (props.open !== true) return null

  function clearPluginLocalStorage() {
    if (typeof mpClearVisualThemes === 'function') mpClearVisualThemes()
    try {
      var prefixes = ['music.', 'dsh-music', 'mu.', 'lyric_', 'visualizer_', 'url_background_', 'folia.dev.']
      var suffixes = ['_tuning']
      var keys = []
      for (var index = 0; index < window.localStorage.length; index += 1) {
        var key = window.localStorage.key(index)
        if (key === null) continue
        var owned = prefixes.some(function (prefix) {
          return key.indexOf(prefix) === 0
        })
        if (!owned) {
          owned = suffixes.some(function (suffix) {
            return key.length >= suffix.length && key.slice(-suffix.length) === suffix
          })
        }
        if (owned) keys.push(key)
      }
      keys.forEach(function (key) {
        window.localStorage.removeItem(key)
      })
    } catch (error) {
      /* Private mode / quota errors must not block the host reset. */
    }
  }

  async function checkResetTrash() {
    setResetBusy(true)
    setDeleteOriginals(false)
    try {
      var snapshot = await getJson(API + 'trash?summary=1')
      if (!Number.isInteger(snapshot.count) || !snapshot.revision) throw new Error(t('data.trashCheckFailed'))
      setResetTrash(snapshot)
      setResetStage(2)
    } catch (error) {
      showToast(errorText(error))
    } finally {
      setResetBusy(false)
    }
  }

  function clearAllData() {
    if (resetBusy) return
    if (!resetTrash || (resetTrash.count > 0 && !deleteOriginals)) return
    setResetBusy(true)
    postJson(API + 'data/clear', {
      confirm: 'clear-all',
      confirmTrash: deleteOriginals ? resetTrash.revision : undefined,
    })
      .then(function () { return mpClearImages(true) })
      .then(function () {
        // Discard the session's seen ids and any in-flight continuation
        // before the short delay leading up to the window reload.
        resetLibraryIndexView()
        resetOnlineAccountData()
        player.clearOnlineRequests()
        player.exitRadio()
        player.clear()
        clearListeningStats()
        clearPluginLocalStorage()
        setResetBusy(false)
        setResetStage(0)
        showToast(t('data.resetDone'))
        if (typeof window !== 'undefined' && typeof window.location?.reload === 'function') {
          window.setTimeout(function () {
            window.location.reload()
          }, 260)
        }
      })
      .catch(function (error) {
        setResetBusy(false)
        setResetStage(0)
        showToast(errorText(error))
      })
  }

  function resetDialog() {
    if (resetStage === 0) return null
    var final = resetStage === 2
    var hasOriginals = final && resetTrash && resetTrash.count > 0
    return h(
      KitModal,
      {
        key: 'data-reset',
        title: final ? t('data.resetTitleFinal') : t('data.resetTitle'),
        small: true,
        warning: final,
        onClose: function () {
          if (!resetBusy) setResetStage(0)
        },
        footer: [
          h(
            Button,
            {
              key: 'cancel',
              variant: 'ghost',
              disabled: resetBusy,
              onClick: function () {
                if (!resetBusy) setResetStage(0)
              },
            },
            t('page.cancel'),
          ),
          h(
            Button,
            {
              key: final ? 'confirm' : 'continue',
              variant: 'primary',
              className: final ? 'mp-data-danger-btn' : undefined,
              disabled: resetBusy || (hasOriginals && !deleteOriginals),
              onClick: function () {
                if (resetBusy) return
                if (final) clearAllData()
                else void checkResetTrash()
              },
            },
            resetBusy ? t(final ? 'data.resetting' : 'data.checkingTrash') : final ? t('data.resetConfirm') : t('data.resetContinue'),
          ),
        ],
      },
      h('p', { className: 'mp-kit-text' }, final ? t('data.resetHintFinal') : t('data.resetHint')),
      hasOriginals ? h(Button, {
        variant: 'outline',
        disabled: resetBusy,
        onClick: function () {
          setResetStage(0)
          pushLayer('trash', {})
        },
      }, t('data.reviewTrash')) : null,
      hasOriginals ? h(KitCheckbox, {
        checked: deleteOriginals,
        disabled: resetBusy,
        onChange: setDeleteOriginals,
        label: t('data.deleteOriginals', { n: resetTrash.count }),
      }) : null,
    )
  }

  function patchPrefs(patch) {
    setPrefs(patch)
  }

  // Lyric line filters (Folia's lyricLineRules): the two ready-made presets plus
  // free words; the player turns them into rules for the parse-time document.
  function lyricFilterPresets() {
    return Array.isArray(prefs.lyricFilterPresets) ? prefs.lyricFilterPresets.slice() : []
  }

  function toggleLyricFilterPreset(id, on) {
    var next = lyricFilterPresets().filter(function (item) {
      return item !== id
    })
    if (on) next.push(id)
    patchPrefs({ lyricFilterPresets: next })
  }

  function perfSummary(result) {
    if (!result) return ''
    if (result.running === true) return t('settings.perfCheckRunning')
    var stats = result.stats
    var text = t('settings.perfCheckResult', {
      fps: stats.fps.toFixed(0),
      low: stats.lowFps.toFixed(0),
      dropped: Math.round(stats.droppedShare * 100),
    })
    if (result.applied) {
      text += ' · ' + t('settings.perfCheckApplied', {
        scale: String(result.applied.scale) + '×',
        antialias: result.applied.antialias,
        frameRate: String(result.applied.frameRate),
      })
    } else {
      text += ' · ' + t(result.smooth === false ? 'settings.perfCheckNoChange' : 'settings.perfCheckSmooth')
    }
    return text
  }

  function runPerfCheck() {
    setPerfPair({ running: true })
    var current = mpCurrentPerfSettings(prefs)
    mpSampleFrameIntervals(1600).then(function (intervals) {
      var refreshMs = 1000 / 60
      var target = mpTargetIntervalMs(current.frameRate, refreshMs)
      var stats = mpFrameStats(intervals, target)
      var smooth = mpFramesSmooth(stats)
      var steps = mpBuildPerfCheckLadder(current, { refreshMs: refreshMs, autoAntialias: true })
      var index = smooth ? -1 : mpRecommendStep(steps, current)
      if (index < 0) {
        setPerfPair({ stats: stats, smooth: smooth, applied: null })
        return
      }
      var next = steps[index].settings
      patchPrefs({
        lyricRenderScale: next.scale,
        lyricAntialias: next.antialias,
        visualizerFrameRate: next.frameRate,
      })
      mpSetGlobalFrameRate(next.frameRate)
      setPerfPair({ stats: stats, smooth: smooth, applied: next })
    }).catch(function () {
      setPerfPair(null)
    })
  }

  var settingsTabs = createSettingsTabs({ prefs: prefs, library: library, online: online, cache: cache, setCache: setCache, data: data, setData: setData, setResetStage: setResetStage, backupOpen: backupOpen, setBackupOpen: setBackupOpen, storageTick: storageTick, setStorageTick: setStorageTick, rootDraft: rootDraft, setRootDraft: setRootDraft, busy: busy, setBusy: setBusy, navForm: navForm, fnForm: fnForm, fnPair: fnPair, navOpen: navOpen, setNavOpen: setNavOpen, disclosures: disclosures, setDisclosures: setDisclosures, lyricOffsetOpen: lyricOffsetOpen, setLyricOffsetOpen: setLyricOffsetOpen, lyricOffsetDraft: lyricOffsetDraft, setLyricOffsetDraft: setLyricOffsetDraft, lyricFilterOpen: lyricFilterOpen, setLyricFilterOpen: setLyricFilterOpen, perfResult: perfResult, patchPrefs: patchPrefs, lyricFilterPresets: lyricFilterPresets, toggleLyricFilterPreset: toggleLyricFilterPreset, perfSummary: perfSummary, runPerfCheck: runPerfCheck, backupDialog: backupDialog })
  var appearanceTab = settingsTabs.appearanceTab
  var lyricFormatOrder = settingsTabs.lyricFormatOrder
  var lyricFormatSummary = settingsTabs.lyricFormatSummary
  var lyricFormatOrderRows = settingsTabs.lyricFormatOrderRows
  var settingsDisclosure = settingsTabs.settingsDisclosure
  var lyricGroup = settingsTabs.lyricGroup
  var storageBytes = settingsTabs.storageBytes
  var clearStorageKeys = settingsTabs.clearStorageKeys
  var currentLyricGlobalOffset = settingsTabs.currentLyricGlobalOffset
  var formatLyricOffset = settingsTabs.formatLyricOffset
  var adjustLyricOffsetDraft = settingsTabs.adjustLyricOffsetDraft
  var lyricOffsetDialog = settingsTabs.lyricOffsetDialog
  var lyricFilterDialog = settingsTabs.lyricFilterDialog
  var accountAvatar = settingsTabs.accountAvatar
  var onlineTab = settingsTabs.onlineTab
  var libraryTab = settingsTabs.libraryTab
  var addRoot = settingsTabs.addRoot
  var cacheTab = settingsTabs.cacheTab

  function lyricsTab() {
    // Folia's lyric page: 歌词来源 / 时间与过滤 / 分词 / 本地歌词文件格式优先级, plus the
    // plugin's own display controls in 插件.
    var lyricStyleId = typeof mpStyleIdOf === 'function' ? mpStyleIdOf(prefs.lyricStyle) : String(prefs.lyricStyle || '')
    // 莫奈 and 静止 paint their own translation row instead of Folia's shared subtitle
    // overlay, so the subtitle-background switch cannot do anything there.
    var subtitleBackgroundApplies = lyricStyleId !== 'monet' && lyricStyleId !== 'still'
    var localPriority = prefs.lyricLocalPriority === 'online' ? 'online' : 'local'
    var preferredSource = String(prefs.lyricPreferredSource || 'qq')
    var globalOffset = currentLyricGlobalOffset()

    var sourceRows = [
      h(
        SetRow,
        {
          key: 'auto-best',
          label: t('settings.lyricAutoBest'),
          desc: t(prefs.autoUseBestLyric === false ? 'settings.lyricAutoBestOff' : 'settings.lyricAutoBestDesc'),
        },
        h(Switch, {
          value: prefs.autoUseBestLyric !== false,
          onChange: function (value) {
            patchPrefs({ autoUseBestLyric: value })
          },
        }),
      ),
      h(
        SetRow,
        { key: 'match-priority', label: t('settings.lyricMatchPriority'), desc: t('settings.lyricMatchPriorityDesc') },
        h(KitSelect, {
          value: preferredSource,
          label: t('settings.lyricMatchPriority'),
          options: [
            { value: 'qq', label: t('lyricSource.qq') },
            { value: 'netease', label: t('lyricSource.netease') },
            { value: 'amll', label: t('lyricSource.amll') },
            { value: 'kugouLite', label: t('lyricSource.kugouLite') },
            { value: 'qishui', label: t('lyricSource.qishui') },
          ],
          onChange: function (value) {
            patchPrefs({ lyricPreferredSource: String(value) })
          },
        }),
      ),
      h(
        SetRow,
        {
          key: 'keep-provider-word-timing',
          label: t('settings.lyricKeepProviderWordTiming'),
          desc: t('settings.lyricKeepProviderWordTimingDesc'),
        },
        h(Switch, {
          value: prefs.lyricKeepProviderWordTiming !== false,
          onChange: function (value) {
            patchPrefs({ lyricKeepProviderWordTiming: value })
          },
        }),
      ),
      h(
        SetRow,
        {
          key: 'local-priority',
          label: t('settings.lyricLocalPriority'),
          desc: t(localPriority === 'online'
            ? 'settings.lyricLocalPriorityOnlineDesc'
            : 'settings.lyricLocalPriorityLocalDesc'),
        },
        h(KitSegmented, {
          id: 'mp-lyric-local-priority',
          value: localPriority,
          label: t('settings.lyricLocalPriority'),
          options: [
            { value: 'local', label: t('settings.lyricLocalPriorityLocal') },
            { value: 'online', label: t('settings.lyricLocalPriorityOnline') },
          ],
          onChange: function (value) {
            patchPrefs({ lyricLocalPriority: String(value) })
          },
        }),
      ),
    ]

    var timingRows = [
      h(
        SetRow,
        { key: 'global-offset', label: t('settings.lyricGlobalOffset'), desc: t('settings.lyricGlobalOffsetDesc') },
        h('span', { className: 'mp-set-val' }, formatLyricOffset(globalOffset)),
        h(Button, {
          variant: 'ghost',
          onClick: function () {
            setLyricOffsetDraft(globalOffset)
            setLyricOffsetOpen(true)
          },
        }, t('settings.lyricGlobalOffsetAdjust')),
      ),
      h(
        SetRow,
        { key: 'filter', label: t('settings.lyricFilter'), desc: t('settings.lyricFilterDesc') },
        h(Button, {
          variant: 'ghost',
          onClick: function () {
            setLyricFilterOpen(true)
          },
        }, t('settings.lyricFilterEdit')),
      ),
    ]

    var formatRows = [
      h(
        SetRow,
        { key: 'format-order', label: t('settings.lyricFormatOrder'), desc: t('settings.lyricFormatOrderDesc') },
        h('span', { className: 'mp-set-val' }, lyricFormatSummary()),
        h(Button, {
          variant: 'ghost',
          onClick: function () {
            setLyricFormatOpen(!lyricFormatOpen)
          },
        }, t(lyricFormatOpen ? 'settings.lyricFormatCollapse' : 'settings.lyricFormatExpand')),
      ),
      lyricFormatOpen
        ? h(
            'div',
            { key: 'format-rows', className: 'mp-lyric-format-fold' },
            lyricFormatOrderRows(),
            h(Button, {
              variant: 'ghost',
              className: 'mp-lyric-format-reset',
              onClick: function () {
                patchPrefs({ lyricFormatOrder: LYRIC_FORMAT_FALLBACK.slice() })
              },
            }, t('settings.lyricFormatReset')),
          )
        : null,
    ]

    var pluginRows = [
      h(
        SetRow,
        { key: 'tr', label: t('page.translation') },
        h(Switch, {
          value: prefs.showTranslation === true,
          onChange: function (value) {
            patchPrefs({ showTranslation: value })
          },
        }),
      ),
      h(
        SetRow,
        {
          key: 'subtitle-bg',
          label: t('settings.subtitleOverlayBackground'),
          desc: t(subtitleBackgroundApplies ? 'settings.subtitleOverlayBackgroundDesc' : 'settings.subtitleOverlayBackgroundUnsupported'),
        },
        h(Switch, {
          value: prefs.subtitleOverlayBackground !== false,
          disabled: !subtitleBackgroundApplies,
          onChange: function (value) {
            patchPrefs({ subtitleOverlayBackground: value })
          },
        }),
      ),

      h(
        SetRow,
        { key: 'composer-lyrics', label: t('settings.composerLyrics') },
        h(Switch, {
          value: prefs.composerLyrics === true,
          onChange: function (value) {
            patchPrefs({ composerLyrics: value })
          },
        }),
      ),
      h(ComposerMotionControl, { key: 'composer-float-long-words', prefs: prefs, patch: patchPrefs }),
      h(
        SetRow,
        {
          key: 'composer-translation',
          label: t('settings.composerTranslation'),
          desc: t('settings.composerTranslationDesc'),
        },
        h(Switch, {
          value: prefs.composerTranslation !== false,
          onChange: function (value) {
            patchPrefs({ composerTranslation: value })
          },
        }),
      ),
      h(
        SetRow,
        {
          key: 'composer-lyric-color',
          label: t('settings.composerLyricColor'),
          desc: t('settings.composerLyricColorDesc'),
        },
        h(ComposerLyricColorControl, {
          value: prefs.composerLyricColor,
          onChange: function (value) {
            patchPrefs({ composerLyricColor: value })
          },
        }),
      ),
    ]

    return [
      settingsPageHead('v2.lyrics', (typeof mpStyleLabelOf === 'function' ? mpStyleLabelOf(prefs.lyricStyle) : '') + ' · ' + formatLyricOffset(globalOffset)),
      lyricGroup('source', sourceRows),
      lyricGroup('timing', timingRows),
      lyricGroup('format', formatRows),
      lyricGroup('plugin', pluginRows),
      lyricOffsetDialog(),
      lyricFilterDialog(),
    ]
  }

  /** Folia's global lyric offset window: a draft, ±50 / ±10 steps, then Apply. */

  /**
 * 播放控制 → 原生 HiFi: Folia's mpv runtime and output settings.
 *
 * This block only owns the runtime/device/configuration surface. The playback route
 * (local + Navidrome only) is wired into the player separately.
 */


  /** Folia's 备份与导入: settings only (no cache, no credentials), as one JSON file. */
  function exportBackup() {
    if (typeof Blob === 'undefined' || typeof URL === 'undefined' || typeof document === 'undefined') {
      showToast(t('data.backupUnavailable'))
      return
    }
    // The Host config in memory is the copy the cache page last read; fetch it fresh so an
    // export made from another tab still carries roots/hiddenRoots/watchFolders.
    setBackupBusy(true)
    loadConfig().then(async function (hostConfig) {
      try {
        var payload = {
          format: 'dsh-music-panel.backup',
          version: 1,
          at: new Date().toISOString(),
          prefs: await mpBackupImagePrefs(),
          host: hostConfig || library.config || {},
        }
        var url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }))
        var anchor = document.createElement('a')
        anchor.href = url
        anchor.download = 'dsh-music-panel-backup-' + new Date().toISOString().slice(0, 10) + '.json'
        anchor.style.display = 'none'
        document.body.appendChild(anchor)
        anchor.click()
        if (typeof anchor.remove === 'function') anchor.remove()
        window.setTimeout(function () {
          URL.revokeObjectURL(url)
        }, 1000)
        showToast(t('data.backupExported'))
      } catch (error) {
        showToast(errorText(error))
      }
    }).catch(mpImageFailure).finally(function () { setBackupBusy(false) })
  }

  function pickBackupFile() {
    if (backupBusy) return
    if (backupFileRef.current && typeof backupFileRef.current.click === 'function') backupFileRef.current.click()
  }

  function readBackupFile(event) {
    var input = event && event.target
    var file = input && input.files && input.files[0]
    if (!file) return
    var reader = new FileReader()
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result || ''))
        if (!parsed || parsed.format !== 'dsh-music-panel.backup' || parsed.version !== 1) {
          throw new Error(t('data.backupBadFile'))
        }
        var host = parsed.host && typeof parsed.host === 'object' ? parsed.host : {}
        var patch = {}
        if (Array.isArray(host.roots)) patch.roots = host.roots
        if (Array.isArray(host.hiddenRoots)) patch.hiddenRoots = host.hiddenRoots
        if (Array.isArray(host.hiddenTracks)) patch.hiddenTracks = host.hiddenTracks
        if (host.depth !== undefined) patch.depth = host.depth
        if (Array.isArray(host.extensions)) patch.extensions = host.extensions
        if (typeof host.cacheDir === 'string') patch.cacheDir = host.cacheDir
        if (typeof host.watchFolders === 'boolean') patch.watchFolders = host.watchFolders
        // A backup from another computer names folders and a cache directory that may not
        // exist here: drop the missing folders and retry without the cache path rather than
        // failing the whole restore.
        patch.allowMissingRoots = true
        setBackupBusy(true)
        function restoreHost() {
          return saveHostConfig(patch).then(function (body) {
            if (body || patch.cacheDir === undefined) return body
            delete patch.cacheDir
            return saveHostConfig(patch)
          })
        }
        restoreHost().then(async function (body) {
          if (!body) return
          var source = parsed.prefs && typeof parsed.prefs === 'object' ? parsed.prefs : {}
          var allowed = typeof prefKeys === 'function' ? prefKeys() : []
          var prefsPatch = {}
          allowed.forEach(function (key) {
            if (source[key] !== undefined) prefsPatch[key] = source[key]
          })
          if (Object.keys(prefsPatch).length > 0) {
            await mpRestoreImagePrefs(prefsPatch)
          }
          setBackupOpen(false)
          var skipped = Array.isArray(body.skippedRoots) ? body.skippedRoots.length : 0
          showToast(skipped > 0 ? t('data.backupImportedSkipped', { n: skipped }) : t('data.backupImported'))
          void loadLibrary(true)
        }).catch(mpImageFailure).finally(function () { setBackupBusy(false) })
      } catch (error) {
        setBackupBusy(false)
        showToast(errorText(error))
      }
    }
    reader.onerror = function () {
      setBackupBusy(false)
      showToast(t('data.backupBadFile'))
    }
    reader.readAsText(file)
    if (input) input.value = ''
  }

  function backupDialog() {
    if (!backupOpen) return null
    return h(
      KitModal,
      {
        key: 'backup',
        title: t('data.backupTitle'),
        small: true,
        onClose: function () {
          if (!backupBusy) setBackupOpen(false)
        },
        footer: [
          h(
            Button,
            {
              key: 'close',
              variant: 'ghost',
              disabled: backupBusy,
              onClick: function () {
                setBackupOpen(false)
              },
            },
            t('v2.close'),
          ),
        ],
      },
      h(
        'div',
        { className: 'mp-kit-body' },
        h('p', { className: 'mp-set-desc' }, t('data.backupHint')),
        h(
          'div',
          { className: 'mp-data-actions' },
          h(Button, { icon: 'download', disabled: backupBusy, onClick: exportBackup }, t('data.backupExport')),
          h(Button, { disabled: backupBusy, onClick: pickBackupFile }, t('data.backupImport')),
        ),
        h('input', {
          ref: backupFileRef,
          type: 'file',
          accept: '.json,application/json',
          style: { display: 'none' },
          onChange: readBackupFile,
        }),
      ),
    )
  }

  /** 关于页的版本检查：当前/最新/上次检查、手动按钮，以及自动检查的开关与间隔。 */


  function settingsNavItems() {
    var items = []
    SETTINGS_TABS.forEach(function (item, index) {
      var groupLabel = index === 0
        ? 'settings.navDisplay'
        : index === 3
          ? 'settings.navContent'
          : index === 6
            ? 'settings.navAbout'
            : null
      if (groupLabel !== null) {
        items.push(h('div', { key: 'nav-group-' + String(index), className: 'mp-sheet-nav-group' }, t(groupLabel)))
      }
      items.push(h(
        'button',
        {
          key: item.key,
          type: 'button',
          className: cx('mp-sheet-tab', tab === item.key && 'is-on'),
          onClick: function () {
            setTab(item.key)
          },
        },
        icon(item.glyph, 15),
        h('span', { className: 'mp-sheet-tab-label' }, t(item.label)),
      ))
    })
    return items
  }

  var body =
    tab === 'appearance'
      ? appearanceTab()
      : tab === 'lyrics'
        ? lyricsTab()
        : tab === 'playback'
          ? playbackTab({ prefs: prefs, sleepRemaining: sleepRemaining, online: online, audioFocus: audioFocus, builtinLoudness: builtinLoudness, outputDevices: outputDevices, sinkSupported: sinkSupported, patchPrefs: patchPrefs, refreshOutputDevices: refreshOutputDevices })
          : tab === 'online'
            ? onlineTab()
            : tab === 'library'
              ? libraryTab()
              : tab === 'cache'
                ? cacheTab()
                : aboutTab({ setGalleryOpen: setGalleryOpen })

  return h(
    KitModal,
    { headless: true, onClose: props.onClose, className: 'mp-kit-sheet' },
    h(
      'div',
      { className: 'mp-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('page.settings') },
      galleryOpen
        ? h(ComponentGallery, {
            key: 'gallery',
            onClose: function () {
              setGalleryOpen(false)
            },
          })
        : [
            h(
              'div',
              { key: 'nav', className: 'mp-sheet-nav' },
              h('div', { className: 'mp-sheet-title' }, t('page.settings')),
              settingsNavItems(),
            ),
            h(
              'button',
              {
                key: 'close',
                type: 'button',
                className: 'mp-sheet-close',
                title: t('v2.close'),
                'aria-label': t('v2.close'),
                onClick: props.onClose,
              },
              icon('x', 16),
            ),
            h('div', { key: 'body', className: 'mp-sheet-body' }, body, resetDialog()),
          ],
    ),
  )
}

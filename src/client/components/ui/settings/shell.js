/**
 * settings: one full-height sheet with seven tabs.
 *
 * 各页签按职责拆在 settings/*.js（playback/about/hifi/lyric-controls），本文件是外壳。
 */

var SETTINGS_TABS = [
  { key: 'appearance', group: 'settings.navDisplay', label: 'settings.tabAppearance', glyph: 'settings' },
  { key: 'lyrics', label: 'v2.lyrics', glyph: 'note' },
  { key: 'playback', label: 'settings.tabPlayback', glyph: 'equalizer' },
  { key: 'online', group: 'settings.navContent', label: 'settings.tabOnline', glyph: 'refresh' },
  { key: 'library', label: 'settings.tabLibrary', glyph: 'folder' },
  { key: 'cache', label: 'settings.tabStorage', glyph: 'trash' },
  { key: 'about', group: 'settings.navAbout', label: 'settings.tabAbout', glyph: 'info' },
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

var MP_COMPOSER_LYRIC_COLOR_PRESETS = ['#7aaaff', '#5ad1e6', '#63d58b', '#f2c94c', '#ff9f5a', '#ff7ab6', '#b48cff', '#f2f2f2'] // dsh-ui-allow 用户选择的歌词内容色值，存入偏好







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
  // Folia SettingsModal 的切页复位。在绘制前完成，不干扰当前页修改选项时的滚动。
  var contentScrollRef = useRef(null)
  var settingsNavRef = useRef(null)
  useLayoutEffect(function () {
    if (contentScrollRef.current) contentScrollRef.current.scrollTop = 0
    var nav = settingsNavRef.current
    var active = nav && nav.querySelector('[aria-current="page"]')
    if (active && nav.clientHeight && nav.scrollHeight > nav.clientHeight) {
      var bounds = nav.getBoundingClientRect()
      var box = active.getBoundingClientRect()
      if (box.top < bounds.top) nav.scrollTop -= bounds.top - box.top + 4
      else if (box.bottom > bounds.bottom) nav.scrollTop += box.bottom - bounds.bottom + 4
    }
  }, [tab, props.open, galleryOpen])
  // 搜索目标在切页后、绘制前消费一次。再次访问同一页不重复定位。
  var pendingSetting = useRef(null)
  var [jump, setJump] = useState(0)
  function goToSetting(hit) {
    pendingSetting.current = hit
    setTab(hit.sectionId)
    setJump(function (n) { return n + 1 })
  }
  useLayoutEffect(function () {
    var hit = pendingSetting.current
    if (!hit || hit.sectionId !== tab || !contentScrollRef.current) return
    pendingSetting.current = null
    return mpRevealSetting(contentScrollRef.current, hit)
  }, [jump, tab, props.open, galleryOpen])
  function findSetting(event) {
    if (galleryOpen || !(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey || event.key.toLowerCase() !== 'f') return
    if (!event.currentTarget.contains(event.target)) return
    var field = event.currentTarget.querySelector('.mp-settings-field input')
    if (!field) return
    event.preventDefault()
    event.stopPropagation()
    field.focus()
    field.select()
  }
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
  var [backupPlan, setBackupPlan] = useState(null)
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
    if (typeof mpResetRecentPlays === 'function') mpResetRecentPlays()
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
        playlistReadToken++
        libraryStore.set({ playlists: [], favorites: [] })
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

  var settingsTabs = createSettingsTabs({ loadConfig: loadConfig, prefs: prefs, library: library, online: online, cache: cache, setCache: setCache, data: data, setData: setData, setResetStage: setResetStage, backupOpen: backupOpen, setBackupOpen: setBackupOpen, storageTick: storageTick, setStorageTick: setStorageTick, rootDraft: rootDraft, setRootDraft: setRootDraft, busy: busy, setBusy: setBusy, navForm: navForm, fnForm: fnForm, fnPair: fnPair, navOpen: navOpen, setNavOpen: setNavOpen, disclosures: disclosures, setDisclosures: setDisclosures, lyricOffsetOpen: lyricOffsetOpen, setLyricOffsetOpen: setLyricOffsetOpen, lyricOffsetDraft: lyricOffsetDraft, setLyricOffsetDraft: setLyricOffsetDraft, lyricFilterOpen: lyricFilterOpen, setLyricFilterOpen: setLyricFilterOpen, perfResult: perfResult, patchPrefs: patchPrefs, lyricFilterPresets: lyricFilterPresets, toggleLyricFilterPreset: toggleLyricFilterPreset, perfSummary: perfSummary, runPerfCheck: runPerfCheck, backupDialog: backupDialog })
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
          label: t('settings.lyricAutoBest'),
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
          label: t('settings.lyricKeepProviderWordTiming'),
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
      h(SetRow, { key: 'studio', label: t('studio.title'), desc: t('studio.hint') },
        h(Button, { variant: 'ghost', onClick: function () { pushLayer('lyricStudio') } }, t('studio.open'))),
      h(SetRow, { key: 'fia', label: t('fia.external'), desc: t('fia.externalHint') },
        h(Button, { className: 'mp-open-fia-file', variant: 'ghost', onClick: function () { pushLayer('fiaFile') } }, t('fia.open'))),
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
          label: t('page.translation'),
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
          label: t('settings.subtitleOverlayBackground'),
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
          label: t('settings.composerLyrics'),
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
          label: t('settings.composerTranslation'),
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

  async function readBackupFile(event) {
    var input = event && event.target
    var file = input && input.files && input.files[0]
    if (!file || backupBusy) return
    input.value = ''
    setBackupBusy(true)
    try {
      setBackupPlan(await mpPlanSettingsImport(JSON.parse(await file.text())))
    } catch (error) {
      showToast(error instanceof SyntaxError ? t('data.backupBadFile') : errorText(error))
    } finally { setBackupBusy(false) }
  }

  function closeBackup() {
    if (backupBusy) return
    setBackupOpen(false)
    setBackupPlan(null)
  }

  async function applyBackup() {
    if (backupBusy || !backupPlan) return
    setBackupBusy(true)
    try {
      var changedHost = await mpApplySettingsImport(backupPlan)
      if (changedHost) {
        await loadConfig()
        void loadLibrary(true)
      }
      closeBackup()
      showToast(t('data.backupImported'))
    } catch (error) {
      await loadConfig()
      showToast(errorText(error))
    } finally { setBackupBusy(false) }
  }

  function backupDialog() {
    if (!backupOpen) return null
    return h(
      KitModal,
      {
        key: 'backup',
        title: t('data.backupTitle'),
        small: !backupPlan,
        onClose: closeBackup,
        footer: [
          h(Button, { key: 'close', variant: 'ghost', disabled: backupBusy, onClick: closeBackup }, t('v2.close')),
          backupPlan ? h(Button, {
            key: 'apply', variant: 'primary', onClick: applyBackup,
            disabled: backupBusy || !backupPlan.groups.some(function (group) { return group.selected }),
          }, t('data.importApply')) : null,
        ],
      },
      backupPlan ? h(BackupPreview, { plan: backupPlan, onChange: setBackupPlan, busy: backupBusy }) : h(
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
      var groupLabel = item.group
      if (groupLabel) {
        items.push(h('div', { key: 'nav-group-' + String(index), className: 'mp-sheet-nav-group' }, t(groupLabel)))
      }
      items.push(h(
        'button',
        {
          key: item.key,
          type: 'button',
          className: cx('mp-sheet-tab', tab === item.key && 'is-on'),
          'aria-current': tab === item.key ? 'page' : undefined,
          onKeyDown: function (event) {
            var indexByKey = { ArrowUp: index - 1, ArrowDown: index + 1, Home: 0, End: SETTINGS_TABS.length - 1 }
            if (!Object.hasOwn(indexByKey, event.key) || event.altKey || event.metaKey || event.ctrlKey) return
            event.preventDefault()
            var next = (indexByKey[event.key] + SETTINGS_TABS.length) % SETTINGS_TABS.length
            settingsNavRef.current.querySelectorAll('.mp-sheet-tab')[next].focus({ preventScroll: true })
            setTab(SETTINGS_TABS[next].key)
          },
          onClick: function () {
            if (item.key === tab) setJump(function (n) { return n + 1 })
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
      { className: 'mp-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('page.settings'), onKeyDown: findSetting },
      galleryOpen
        ? h(ComponentGallery, {
            key: 'gallery',
            onClose: function () {
              setGalleryOpen(false)
            },
          })
        : [
            h(SettingsFinder, { key: 'finder-' + tab + '-' + jump, providers: online.providers, onPick: goToSetting }),
            h(
              'div',
              { key: 'nav', ref: settingsNavRef, className: 'mp-sheet-nav', role: 'navigation', 'aria-label': t('page.settings') },
              settingsNavItems(),
            ),
            h(P3TabStrip, {
              key: 'compact', className: 'mp-sheet-compact-tabs', value: tab,
              label: t('page.settings'), onChange: setTab,
              items: SETTINGS_TABS.map(function (item) { return { value: item.key, label: t(item.label) } }),
            }),
            h(IconButton, { key: 'close', className: 'mp-sheet-close', icon: 'x', title: t('v2.close'), onClick: props.onClose }),
            h('div', { key: 'body', ref: contentScrollRef, className: 'mp-sheet-body' }, body, resetDialog()),
          ],
    ),
  )
}

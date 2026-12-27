// 设置表能独立渲染。大预览和悬停后启动的小图按各自样式请求分包。
function mpStudioEntry(id) {
  return { render: function (props) { return h(MpStudioPreview, { mode: id, picture: Object.assign({}, props, { previewRenderScale: 0.5 }) }) } }
}

function MpStudioPreview(props) {
  var mode = props.mode
  var part = foliaStyleChunk(mode)
  var ready = part === 'pendolo' ? !!FOLIA_PENDOLO : !!FOLIA_STYLES
  var settled = useState(null)
  var retry = useState(0)
  useEffect(function () {
    if (settled[0] && ready) return
    var active = true
    // 先让控件和缩略图呈现一帧。用宿主帧时钟，避免被用户的歌词帧率设置拖慢。
    var frame = window.requestAnimationFrame(function () {
      frame = window.requestAnimationFrame(function () {
        if (ready) { settled[1]({ part: part }); return }
        loadFoliaPart(part).then(function (result) {
          if (active) settled[1]({ part: part, failed: !result })
        })
      })
    })
    return function () { active = false; window.cancelAnimationFrame(frame) }
  }, [part, retry[0]])
  if (settled[0] && ready) {
    if (!props.picture) return h(FOLIA_BG.VisualizerRenderer, props.stage)
    var entry = mode === 'pendolo' ? foliaPendoloEntry() : foliaStyleEntry(mode)
    return entry.render(props.picture)
  }
  if (props.picture) return null
  if (settled[0] && settled[0].part === part && settled[0].failed) {
    // 预览会缩放，且上面有跳转热区。把重试按钮挂到窗口，避免按钮缩小或点不到。
    return props.portal(h('div', { className: 'mp-studio-ui', style: {
      position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', zIndex: 141, // Folia StudioWindow 在 140 层
    } }, h(Button, { variant: 'primary', onClick: function () {
      settled[1](null)
      retry[1](retry[0] + 1)
    } }, t('studio.retry'))), document.body)
  }
  return h('img', { alt: '', src: mpLyricStyleThumb(mode), style: { width: '100%', height: '100%', objectFit: 'cover' } })
}

function mpStudioSettings(api, prefs, mode, changeMode) {
  var state = Object.assign({}, prefs, {
    storedCappellaEmojiPack: prefs.cappellaCustomEmojiImages || [],
    storedCappellaAvatarPack: prefs.cappellaCustomAvatarImages || [],
    visualizerMode: mode,
    visualizerBackgroundMode: prefs.bgMode,
    smartBeat: { mode: prefs.lyricBeatEnabled ? prefs.lyricBeatCachedOnly ? 'cached' : 'on' : 'off', effects: prefs.lyricBeatEffects || {} },
    lyricRenderQuality: { scale: prefs.lyricRenderScale, antialias: prefs.lyricAntialias },
    randomVisualizerModePerSong: prefs.lyricStyle === MP_RANDOM_STYLE_ID,
    randomVisualizerModes: mpStyleRandomPool(prefs.lyricStyleRandomPool),
    handleSetVisualizerMode: changeMode,
    handleToggleRandomVisualizerModePerSong: function (enabled) { changeMode(enabled ? MP_RANDOM_STYLE_ID : mode) },
    handleSetRandomVisualizerModes: function (ids) {
      // PictureChecks 总按目录顺序返回；勾选变动时保留已排序的项目，新项目追加到末尾。
      var previous = state.randomVisualizerModes
      var next = mpStyleRandomPool(ids)
      if (previous.length !== next.length) {
        next = previous.filter(function (id) { return next.includes(id) })
          .concat(next.filter(function (id) { return !previous.includes(id) }))
      }
      savePrefs({ lyricStyleRandomPool: next })
    },
    handleSetSmartBeat: function (patch) {
      var result = {}
      if (patch.mode) {
        result.lyricBeatEnabled = patch.mode !== 'off'
        result.lyricBeatCachedOnly = patch.mode === 'cached'
      }
      if (patch.effects) {
        var effects = Object.assign({}, readPrefs().lyricBeatEffects)
        Object.keys(patch.effects).forEach(function (key) {
          var old = effects[key] || {}
          var value = patch.effects[key]
          effects[key] = Object.assign({}, old, value)
          if (value.parts) effects[key].parts = Object.assign({}, old.parts, value.parts)
        })
        result.lyricBeatEffects = effects
      }
      savePrefs(result)
    },
  })
  api.getStoredVisualizerTunings().forEach(function (def) {
    var key = def.settingsKey
    var storage = def.storage
    // 三项在 DSH 旧偏好中与上游同义异名。舞台渲染和原有偏好仍使用旧键。
    var aliases = { tempera: 'temperaColorMode', hanabi: 'hanabiColorMode', claddagh: 'translationFontScale' }
    var legacy = aliases[def.mode]
    var field = def.mode === 'claddagh' ? 'translationScale' : 'colorMode'
    function read(source) {
      var raw = source[key] || {}
      var value = storage.read(legacy ? Object.assign({}, raw, { [field]: raw[legacy] }) : raw)
      if (key === 'latentBackgroundTuning') {
        return Object.assign({}, value, { displayMode: source.latentDisplayMode, colorSource: source.latentColorSource })
      }
      if (def.defaults.render) value = Object.assign({}, value, { render: mpStyleOverride(source, def.mode) })
      return value
    }
    function update(patch) {
      // 按提交时的最新值合并，防止滑杆松手覆盖同次操作中另一项设置。
      var held = readPrefs()
      var value
      if (patch === null) {
        value = storage.reset ? storage.reset(read(held), def.defaults) : def.defaults
      } else {
        if (storage.onChange) storage.onChange(patch)
        value = storage.merge(read(held), patch)
      }
      var stored = Object.assign({}, value)
      if (legacy) { stored[legacy] = value[field]; delete stored[field] }
      delete stored.render
      var next = { [key]: stored }
      if (def.defaults.render && (!patch || patch.render)) {
        Object.assign(next, mpStyleQualityPatch(held, def.mode, patch ? value.render : null))
      }
      if (key === 'latentBackgroundTuning') {
        next.latentDisplayMode = value.displayMode
        next.latentColorSource = value.colorSource
      }
      if (key === 'temperaTuning' && (patch === null || patch.layerImages)) {
        return mpStudioCommitPool(api, next)
      }
      savePrefs(next)
    }
    state[key] = read(prefs)
    state[def.settingsSetterKey] = update
    state[def.settingsResetterKey] = function () { update(null) }
  })
  return Object.assign(state, mpStudioImages())
}

async function mpStudioReadImage(id) {
  var item = (readPrefs().temperaLayerImageAssets || []).find(function (entry) { return entry.id === id })
  if (!item || !item.assetKey) return null
  var blob
  await mpImageTransaction('readonly', function (store) {
    var request = store.get(item.assetKey)
    request.onsuccess = function () { blob = request.result }
  })
  return blob ? { id: id, name: item.name, mimeType: blob.type, blob: blob } : null
}

function mpStudioCommitPool(api, patch) {
  return mpQueueImages(async function () {
    var saved = readPrefs().temperaLayerImageAssets || []
    var fresh = new Map()
    var items = patch.temperaTuning.layerImages.map(function (placement) {
      var existing = saved.find(function (item) { return item.id === placement.id })
      if (existing) return existing
      var image = api.draftImage(placement.id)
      if (!image) throw new Error(t('data.imageMissing'))
      var item = { id: image.id, name: image.name }
      fresh.set(item, image.blob)
      return item
    })
    if (items.length > MP_IMAGE_SLOTS.temperaLayerImageAssets) throw new Error(t('data.imageLimit', { n: MP_IMAGE_SLOTS.temperaLayerImageAssets }))
    patch.temperaLayerImageAssets = items
    await mpCommitImages(patch, fresh)
    items.forEach(function (item) { if (fresh.has(item)) api.clearTemperaLayerImage(item.id) })
  }).catch(mpImageFailure)
}

function mpStudioImages() {
  function change(key, field, option, enabled, disabled) {
    return function (files) {
      return mpPrepareImages(key, files, function (prefs) {
        if (key === 'monetBackgroundImage') {
          if (!files.length) return {
            monetBackgroundTuning: Object.assign({}, prefs.monetBackgroundTuning, { backgroundSource: 'cover-derived' }),
            nomandBackgroundTuning: Object.assign({}, prefs.nomandBackgroundTuning, { imageSource: 'cover-derived' }),
          }
          if (prefs.bgMode === 'nomand') return {
            nomandBackgroundTuning: Object.assign({}, prefs.nomandBackgroundTuning, { imageSource: 'uploaded-global' }),
          }
        }
        return { [field]: Object.assign({}, prefs[field], { [option]: files && files.length ? enabled : disabled }) }
      }).then(function () { return { ok: true } }, function (error) {
        return { ok: false, error: errorText(error) }
      })
    }
  }
  var portrait = change('monetPortraitImage', 'monetTuning', 'portraitSource', 'custom', 'cover')
  var emoji = change('cappellaCustomEmojiImages', 'cappellaTuning', 'emojiPackSource', 'custom', 'builtin')
  var avatar = change('cappellaCustomAvatarImages', 'cappellaTuning', 'avatarSource', 'custom', 'cover')
  var background = change('monetBackgroundImage', 'monetBackgroundTuning', 'backgroundSource', 'uploaded-global', 'cover-derived')
  return {
    handleUploadMonetPortraitImage: portrait, handleClearMonetPortraitImage: function () { return portrait([]) },
    handleImportCustomCappellaEmojiPack: emoji, handleClearCustomCappellaEmojiPack: function () { return emoji([]) },
    handleImportCustomCappellaAvatar: avatar, handleClearCustomCappellaAvatar: function () { return avatar([]) },
    handleUploadMonetBackgroundImage: background, handleClearMonetBackgroundImage: function () { return background([]) },
  }
}

function mpStudioBackgroundActions(settings) {
  function common(key) {
    return function (value) {
      savePrefs({ commonBackgroundTuning: Object.assign({}, readPrefs().commonBackgroundTuning, { [key]: value }) })
    }
  }
  function changeUrls(transform, selected) {
    var prefs = readPrefs()
    var list = foliaBackgroundConfig('url', prefs.bgUrl, false, null, null, prefs).url
    var items = transform(list.items).map(FOLIA_BG.sanitizeUrlBackgroundItem).filter(Boolean)
    var id = selected === undefined ? list.selectedId : selected
    var item = items.find(function (candidate) { return candidate.id === id }) || items[0]
    savePrefs({ bgUrls: items, bgUrlSelectedId: item ? item.id : null, bgUrl: item ? item.url : '' })
  }
  return {
    onModeChange: function (id) { savePrefs({ bgMode: id }) },
    common: {
      onCoverColorChange: common('useCoverColorBg'), onOpacityChange: common('opacity'),
      onDisableGeometricChange: common('disableGeometricBackground'), onDisableVignetteChange: common('disableVignette'),
    },
    customImage: { onUpload: settings.handleUploadMonetBackgroundImage, onClear: settings.handleClearMonetBackgroundImage },
    url: {
      onAdd: function (item) { changeUrls(function (items) { return items.concat(item) }, item.id) },
      onUpdate: function (id, patch) {
        changeUrls(function (items) { return items.map(function (item) { return item.id === id ? Object.assign({}, item, patch) : item }) })
      },
      onDelete: function (id) { changeUrls(function (items) { return items.filter(function (item) { return item.id !== id }) }) },
      onSelect: function (id) { changeUrls(function (items) { return items }, id) },
    },
  }
}

// Folia 的实时源只读取播放状态，使用独立 MotionValue，暂停预览不会暂停音乐。
function mpStudioFollow(host, notify, signals) {
  var frame
  var active = true
  var previous
  function tick() {
    if (!active) return
    var time = player.getPlaybackTime()
    var now = (Number(time.currentTime) || 0) + (Number(time.clipStartMs) || 0) / 1000
    var current = host.playback
    var clock = lyricClock(now, current.offset, current.globalOffset)
    signals.currentTime.set(now)
    signals.lyricCurrentTime.set(clock)
    var bands = foliaAudioBands(foliaAudioIsPlaying())
    if (bands) {
      signals.audioPower.set(bands.power)
      Object.keys(signals.audioBands).forEach(function (key) { signals.audioBands[key].set(bands[key]) })
    }
    var index = foliaLineIndex(current.lyrics.lines, clock)
    if (previous !== current || current.currentLineIndex !== index) {
      previous = current
      current.currentLineIndex = index
      notify()
    }
    if (active) frame = window.requestAnimationFrame(tick)
  }
  // 先让 Folia 挂好 MotionValue 的监听，再写第一帧。暂停的歌也能定位到当前时间。
  frame = window.requestAnimationFrame(tick)
  return function () { active = false; window.cancelAnimationFrame(frame) }
}

function MpStudioContent(props) {
  var prefs = usePrefs()
  var snap = usePlayerSnapshot()
  var track = snap.queue[snap.index] || null
  var lyric = useAmbientTrackLyrics(track, prefs)
  var host = props.host
  var api = props.api
  var cover = track ? foliaAbsoluteUrl(trackCoverSrc(track) || '') : ''
  var theme = useFoliaCoverTheme(cover, track ? track.path : 'studio', '#56b1f2', prefs)
  var playback = React.useMemo(function () {
    var time = player.getTime()
    return {
      song: track && { name: track.title, id: track.path },
      duration: track ? effectivePlayerDuration(time.duration, track.durationSec, time.preview === true) : 0,
      lyrics: { lines: lyric.lines.length ? foliaStyleLines(lyric.lines, track && track.title, track && track.artist) : [] },
      offset: lyric.offsetMs, globalOffset: prefs.lyricGlobalOffsetMs, coverUrl: cover, currentLineIndex: -1,
    }
  }, [track, cover, lyric.lines, lyric.offsetMs, prefs.lyricGlobalOffsetMs])
  var reroll = useState(null)
  var mode = React.useMemo(function () {
    return prefs.lyricStyle === MP_RANDOM_STYLE_ID && reroll[0] && reroll[0].track === track &&
      mpStyleRandomPool(prefs.lyricStyleRandomPool).includes(reroll[0].id) ? reroll[0].id :
      mpResolveLyricStyle(prefs.lyricStyle, { pool: prefs.lyricStyleRandomPool, duration: playback.duration, time: player.getTime().currentTime })
  }, [prefs.lyricStyle, prefs.lyricStyleRandomPool, playback, reroll[0]])
  var changeMode = React.useCallback(function (id, options) {
    if (options && options.preserveRandom) { reroll[1]({ id: id, track: track }); return }
    reroll[1](null)
    savePrefs({ lyricStyle: id, lyricStyleChosen: true })
  }, [track])
  var settings = React.useMemo(function () { return mpStudioSettings(api, prefs, mode, changeMode) }, [api, prefs, mode, changeMode])
  host.settings = settings
  host.playback = playback
  var background = React.useMemo(function () {
    var config = foliaBackgroundConfig(prefs.bgMode, prefs.bgUrl, false, prefs.latentDisplayMode, prefs.latentColorSource, prefs)
    // 舞台用 transparent 关闭背景。设置面板还需要真实选项 ID，以免误选默认的隐现。
    return config && config.transparent ? Object.assign({}, config, { mode: 'none' }) : config
  }, [prefs])
  var actions = React.useMemo(function () { return mpStudioBackgroundActions(settings) }, [settings])
  var bindings = {
    theme: theme, isDaylight: prefs.lyricColorMode === 'light', visualizerMode: mode,
    initialEditSection: props.section, onVisualizerModeChange: changeMode,
    backgroundConfig: background, backgroundActions: actions, onClose: props.close,
    customFontFamily: prefs.lyricFontFamily, customFontLabel: prefs.lyricFontFamily,
    onCustomFontChange: function (font) { savePrefs({ lyricFontFamily: font ? font.family : null }) },
    hideTranslationSubtitle: prefs.hideTranslationSubtitle,
    showSubtitleTranslation: prefs.showTranslation,
    subtitleContentMode: prefs.showTranslation ? prefs.subtitleContentMode : 'none',
    onSubtitleContentModeChange: function (id) {
      savePrefs(id === 'none' ? { showTranslation: false } : { showTranslation: true, subtitleContentMode: id })
    },
    subtitleOverlayLayout: prefs.subtitleOverlayLayout === 'auto' ? undefined : prefs.subtitleOverlayLayout,
  }
  function bind(prop, key, event) {
    bindings[prop] = prefs[key || prop]
    var name = prop[0].toUpperCase() + prop.slice(1)
    bindings[event === 'toggle' ? 'onToggle' + name : 'on' + name + 'Change'] = function (value) {
      savePrefs({ [key || prop]: value })
    }
  }
  bind('visualizerOpacity')
  bind('fontStyle', 'lyricFontStyle')
  bind('fontScale', 'lyricsFontScale')
  bind('fontWeight', 'lyricFontWeight')
  bind('fontFallbackFamilies', 'lyricFontFallbackFamilies')
  ;['subtitleFontScale', 'subtitleFontInheritsLyrics', 'subtitleFontStyle', 'subtitleFontFamily', 'subtitleFontWeight',
    'subtitleFontFallbackFamilies', 'subtitleOverlayOpacity'].forEach(function (name) { bind(name) })
  ;['hideTranslationSubtitle', 'subtitleOverlayBackground', 'subtitleUpcomingLyricsBlur', 'showHarmonySubtitle',
    'harmonySubtitleBackground'].forEach(function (name) { bind(name, name, 'toggle') })
  bindings.onToggleShowSubtitleTranslation = function (show) { savePrefs({ showTranslation: show }) }
  bindings.onSubtitleOverlayLayoutChange = function (layout) { savePrefs({ subtitleOverlayLayout: layout }) }
  return h(api.StudioContext.Provider, { value: settings }, h(api.VisPlayground, bindings))
}

// StudioWindow 在 Folia 自己占一个窗口。这里以音乐工作区为视口，窗口底部给播放卡留位。
function mpStudioBounds(width, height, transport) {
  var edge = width < 640 || height < 520 ? 8 : 16
  var bottom = Math.min(transport, Math.max(0, height - 340))
  var w = Math.max(0, Math.min(width - edge * 2, 1240, Math.max(980, Math.round(width * 0.78))))
  var h = Math.max(0, Math.min(height - bottom - edge * 2, 780, Math.max(640, Math.round(height * 0.72))))
  return {
    width: w, height: h, bottom: bottom, wide: w >= 880 && h >= 510,
    top: Math.max(edge, Math.min(Math.round((height - h) / 2), height - bottom - edge - h)),
  }
}

// 只替换面板内两个读窗口尺寸的上游模块，不影响宿主 window 或播放器。
function mpStudioViewport() {
  var view = new EventTarget()
  var wide = new EventTarget()
  view.matchMedia = function (query) {
    return query === '(min-width: 1024px)' ? wide : window.matchMedia(query)
  }
  Object.defineProperty(view, 'devicePixelRatio', { get: function () { return window.devicePixelRatio } })
  view.resize = function (width, height, split) {
    if (view.innerWidth !== width || view.innerHeight !== height) {
      view.innerWidth = width
      view.innerHeight = height
      view.dispatchEvent(new Event('resize'))
    }
    if (wide.matches !== split) {
      wide.matches = split
      wide.dispatchEvent(new Event('change'))
    }
  }
  return view
}

function useStudioWindow(root, playerPage, close) {
  var viewport = React.useMemo(mpStudioViewport, [])
  React.useLayoutEffect(function () {
    var node = root.current
    var panel = node.closest('.mpv3-root')
    var bar = playerPage && panel && panel.querySelector('.mp-np.is-open .mp-console')
    var dock = bar && bar.querySelector('.mp-console-dock')
    if (bar) bar.setAttribute('data-studio-open', '')
    function layout() {
      var width = node.clientWidth
      var height = node.clientHeight
      var transport = bar ? bar.offsetHeight + (parseFloat(getComputedStyle(bar).bottom) || 0) : 0
      var box = mpStudioBounds(width, height, transport)
      node.style.setProperty('--studio-width', box.width + 'px')
      node.style.setProperty('--studio-height', box.height + 'px')
      node.style.setProperty('--studio-top', box.top + 'px')
      node.style.setProperty('--studio-bottom', box.bottom + 'px')
      node.dataset.split = String(box.wide)
      viewport.resize(width, height, box.wide)
    }
    layout()
    var observer = new ResizeObserver(layout)
    observer.observe(node)
    if (bar) observer.observe(bar)
    if (dock) dock.addEventListener('click', close)
    return function () {
      observer.disconnect()
      if (bar) bar.removeAttribute('data-studio-open')
      if (dock) dock.removeEventListener('click', close)
    }
  }, [viewport, playerPage, close])
  return viewport
}

function FoliaStudioDialog(props) {
  var root = useRef(null)
  var loaded = useState(null)
  var attempt = useState(0)
  var portal = require('react-dom').createPortal
  var playerPage = !!(props.layer.props && props.layer.props.player)
  var close = React.useCallback(function () { removeLayer('lyricStudio') }, [])
  var viewport = useStudioWindow(root, playerPage, close)
  useEffect(function () {
    var previous = document.activeElement
    root.current.focus()
    return function () { if (previous && previous.isConnected) previous.focus({ preventScroll: true }) }
  }, [])
  useEffect(function () {
    var current = true
    Promise.all([mpLoadChunk('studio'), loadFoliaPart('backgrounds')]).then(function (results) {
      if (!current) return
      if (!results[0] || !FOLIA_BG) throw new Error('Folia Studio unavailable')
      if (results[0].setFrameScheduler) results[0].setFrameScheduler({ request: mpRequestVisualFrame, cancel: mpCancelVisualFrame })
      var host = {
        controls: { Button, Switch, KitInput, KitSegmented, KitSegmentedTabs, KitSelect, Tooltip: hostComponent('Tooltip') },
        PreviewScale: React.createContext(1), viewport: viewport, readImage: mpStudioReadImage, validateImage: mpValidateImage,
        resetPool: function () { savePrefs({ lyricStyleRandomPool: null }) },
        language: LANG, clock: fmtClock, rangeFill: mpRangeFill, entry: mpStudioEntry,
        Renderer: function (props) { return h(MpStudioPreview, { mode: props.mode, stage: props, portal: host.portal }) },
        toast: showToast, translate: t, thumbnail: mpLyricStyleThumb,
        cover: function (id) { return foliaAbsoluteUrl(API + 'assets/lyric-style-thumbs/placeholder_cover' + (id === 2 ? '-2' : '') + '.jpg') },
        portal: function (child, target, key) { return portal(child, target === document.body ? root.current : target, key) },
        follow: function (listener, signals) { return mpStudioFollow(host, listener, signals) },
      }
      loaded[1]({ host: host, api: results[0].studio(host) })
    }).catch(function (error) {
      if (!current) return
      console.warn('[Music:Studio]', error)
      loaded[1]({ failed: true })
    })
    return function () { current = false }
  }, [attempt[0]])
  // 内层选择器先处理 Escape。切页签时焦点可能回到 body，此时也只退一层。
  useEffect(function () {
    function back(event) {
      if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing || event.repeat) return
      if (root.current && (root.current.querySelectorAll('[role="dialog"]').length > 1 ||
        root.current.querySelector('.mp-select.is-open'))) return
      event.preventDefault()
      event.stopPropagation()
      close()
    }
    document.addEventListener('keydown', back)
    return function () { document.removeEventListener('keydown', back) }
  }, [loaded[0], close])
  var session = loaded[0]
  var content = session && session.api
    ? h(React.Fragment, null,
        h('style', null, session.api.windowCss + '@scope (.mp-folia-studio){' + session.api.css + '}'),
        h(MpStudioContent, { api: session.api, host: session.host, section: props.layer.props && props.layer.props.section, close: close }))
    : h('div', { role: 'status', className: 'mp-studio-ui', style: {
        position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)',
        display: 'flex', alignItems: 'center', gap: 12, padding: 16, whiteSpace: 'nowrap',
        borderRadius: 'var(--dsw-radius-lg)', background: 'var(--dsw-alias-bg-layer-2)', boxShadow: 'var(--dsw-elevation-prominent)',
      } },
        session ? h(Button, { variant: 'primary', onClick: function () {
          delete MP_CHUNK_STATE.studio
          loaded[1](null)
          attempt[1](attempt[0] + 1)
        } }, t('studio.retry')) : t('studio.loading'),
        h(Button, { variant: 'ghost', onClick: close }, t('studio.back')))
  var windowNode = h('div', {
    ref: root, tabIndex: -1, className: 'mp-folia-studio mp-folia-visualizer' + (playerPage ? ' is-player' : ''), 'aria-label': t('studio.title'),
    style: { position: 'absolute', inset: 0, zIndex: 'var(--mp-z-dialog,85)', color: 'var(--dsw-alias-label-primary)',
      '--text-primary': 'var(--dsw-alias-label-primary)', fontFamily: 'var(--dsw-font-family)', outline: 'none' },
    onClick: function (event) { event.stopPropagation() },
    onPointerDown: function (event) { event.stopPropagation() },
  }, h('div', { className: 'mp-studio-view' }, content))
  // 只有播放器本身已进入浏览器全屏时需要挂在该节点内，否则随 OverlayRoot 留在音乐窗口。
  var full = document.fullscreenElement
  return full && full.classList.contains('mp-np') ? portal(windowNode, full) : windowNode
}

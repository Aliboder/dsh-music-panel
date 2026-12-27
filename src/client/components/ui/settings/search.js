/**
 * 设置搜索。只索引静态选项名称和可登录的平台名，不挂载其他页，不读取输入值或账号。
 * 每组首项是分组的词典键。条件行尚未显示时，沿用 Folia 的 groupId 回到所在分组。
 */
var MP_SETTINGS_CATALOG = {
  appearance: [
    ['settings.groupComposer', 'settings.composerListButton'],
    ['settings.performance', 'settings.visualizerFrameRate', 'settings.lyricRenderScale', 'settings.lyricAntialias',
      'quality.style', 'quality.scale', 'quality.aa', 'settings.perfCheck'],
    ['settings.groupPlayerLook', 'sheet.lyricStyle', 'studio.open', 'studio.hint', 'sheet.lyricWordColors', 'sheet.lyricIcons', 'sheet.background', 'settings.lyricIntensity', 'sheet.themeSource', 'settings.themeAccent'],
    ['settings.groupAmbient', 'external.enable', 'settings.idleLyrics', 'settings.idleLyricsDelay', 'settings.chatLyricsBackground', 'settings.chatLyricsFrameRate'],
  ],
  lyrics: [
    ['settings.lyricGroupSource', 'settings.lyricAutoBest', 'settings.lyricMatchPriority', 'settings.lyricKeepProviderWordTiming', 'settings.lyricLocalPriority'],
    ['settings.lyricGroupTiming', 'settings.lyricGlobalOffset', 'settings.lyricFilter'],
    ['settings.lyricGroupFormat', 'studio.open', 'studio.hint', 'fia.external', 'settings.lyricFormatOrder'],
    ['settings.lyricGroupPlugin', 'page.translation', 'settings.subtitleOverlayBackground', 'settings.composerLyrics',
      'settings.composerFloatLongWords', 'settings.composerTranslation', 'settings.composerLyricColor'],
  ],
  playback: [
    ['settings.groupTransition', 'settings.transition', 'settings.automix', 'settings.crossfadeSeconds'],
    ['settings.groupSound', 'settings.outputDevice', 'settings.replayGain', 'settings.playbackFade'],
    ['settings.hifiGroup', 'settings.hifiEnabled', 'settings.hifiRuntime'],
    ['settings.hifiOutput', 'settings.hifiExclusive', 'settings.hifiDevice', 'settings.hifiDsd', 'settings.hifiSoftwareVolume'],
    ['settings.groupBehavior', 'settings.filteredOnly', 'settings.queueAddBehavior', 'settings.autoSkipUnplayable', 'settings.shuffleRoundNoRepeat',
      'settings.preventSleep', 'settings.voiceInputPause'],
    ['settings.groupPlugin', 'settings.resumeOnStart', 'settings.autoResume', 'settings.rememberPerTrack', 'settings.onlineQuality',
      'settings.playbackReports', 'reports.nas', 'settings.audioFocusDucking', 'settings.audioFocusDuckLevel',
      'settings.audioFocusFade', 'settings.sleepTimer'],
  ],
  online: [
    ['online.groupAccounts', 'online.login'],
    ['lx.name', 'lx.enable', 'lx.script', 'lx.platform', 'lx.probe'],
  ],
  library: [
    ['settings.foldersTitle', 'settings.addFolder', 'index.rebuild'],
    ['settings.scanSettings', 'settings.depth'],
    ['v2.trash', 'v2.trash'],
  ],
  cache: [
    ['data.groupMedia', 'data.cacheEnable', 'data.cacheDir', 'data.cacheLimit', 'data.cacheSongs'],
    ['data.groupDetails', 'data.rowPlaylists', 'data.rowLyrics', 'data.imageRow', 'data.rowCover', 'data.rowAudio',
      'data.rowEpisodes', 'data.rowProfile', 'data.rowBalance', 'data.clearAll'],
    ['data.groupWatch', 'data.watchEnable'],
    ['data.groupBackup', 'data.backupRow'],
    ['data.groupDanger', 'data.resetTitle'],
  ],
  about: [
    ['update.current', 'update.rowLabel', 'update.auto', 'update.interval'],
    ['about.diagnostics', 'v2.hostKit', 'about.componentTest'],
  ],
}

function mpSettingsEntries() {
  var groups = []
  var options = {}
  SETTINGS_TABS.forEach(function (tab) {
    if (tab.group) groups.push({ label: t(tab.group), items: [] })
    groups[groups.length - 1].items.push({ id: tab.key, label: t(tab.label) })
    var rows = []
    MP_SETTINGS_CATALOG[tab.key].forEach(function (keys) {
      var group = { id: keys[0], titleKey: keys[0] }
      var labels = keys.slice(1)
      if (group.id === 'online.groupAccounts') {
        mpSettingsAccounts().forEach(function (row) { labels.push('provider:' + row.providerId) })
      }
      labels.forEach(function (id) { rows.push({ id: id, labelKey: id, group: group }) })
    })
    options[tab.key] = rows
  })
  function translate(key) {
    return key.startsWith('provider:') ? sourceLabelOf(key.slice(9)) : t(key)
  }
  return mpLibraryTools().buildSettingsSearchEntries(groups, options, translate, { isElectron: true })
    .filter(function (entry) { return !entry.groupId || entry.targetId !== entry.groupId })
}

// 仅在设置正文内定位。聚焦内容容器，不执行开关、删除、登录等操作。
function mpRevealSetting(body, hit) {
  var anchors = Array.from(body.querySelectorAll('[data-setting]'))
  function anchor(id) { return anchors.find(function (el) { return el.dataset.setting === id }) }
  var group = anchor(hit.groupId)
  var target = hit.targetId ? anchor(hit.targetId) : null
  function row(labelText) {
    if (!group) return null
    var labels = group.querySelectorAll('.mp-set-row .mp-set-label, .mp-set-disclosure-title')
    var label = Array.from(labels).find(function (el) { return el.textContent.trim() === labelText })
    return label && label.closest('.mp-set-row,.mp-set-disclosure')
  }
  if (!target && group) target = row(hit.label)
  // 尚未展开的条件行要落到实际控制它的选项，不自动改偏好或打开对话框。
  if (!target && (hit.groupId === 'settings.hifiOutput' || hit.targetId === 'settings.hifiOutput')) {
    group = anchor('settings.hifiGroup')
    target = row(t('settings.hifiEnabled'))
  }
  if (!target && group) {
    if (hit.targetId === 'settings.themeAccent') target = row(t('sheet.themeSource'))
    if (hit.targetId === 'settings.chatLyricsFrameRate') target = row(t('settings.chatLyricsBackground'))
    if (hit.targetId === 'settings.crossfadeSeconds') {
      var transition = row(t('settings.transition'))
      target = transition?.querySelector('[aria-checked=true]') ? row(t('settings.automix')) : transition
    }
    if (hit.targetId === 'data.clearAll') target = group.querySelector('.mp-set-group-head')
    if (hit.targetId === 'index.rebuild') target = group.querySelector('.mp-set-row') || anchor('settings.addFolder')
    if (hit.groupId === 'lx.name') target = group.querySelector('.mp-set-card-head')
  }
  group = group || body
  var el = target || group
  var head = body.querySelector('.mp-set-page-head')
  el.tabIndex = -1
  el.focus({ preventScroll: true })
  // 整组放得下时保留前置开关，否则将目标行放在可视区中间。
  var top = head ? head.offsetHeight : 0
  var available = body.clientHeight - top
  var wholeGroup = group !== body && group.contains(el) && group.offsetHeight + 24 <= available
  var start = wholeGroup ? group : el
  var inset = wholeGroup ? 12 : Math.max(12, (available - el.offsetHeight) / 2)
  var offset = start.getBoundingClientRect().top - body.getBoundingClientRect().top
  body.scrollTop = el === body ? 0 : Math.max(0, body.scrollTop + offset - top - inset)
  if (el !== body) el.classList.add('is-setting-hit')
  return function () {
    el.classList.remove('is-setting-hit')
    el.removeAttribute('tabindex')
  }
}

function SettingsSearchResults(props) {
  return h('div', { className: 'mp-settings-hits' },
    h('div', { className: 'mp-set-page-head', role: 'status' },
      h('h2', null, t('settings.find')),
      h('span', { className: 'mp-set-page-meta' }, t('settings.findCount', { n: props.hits.length }))),
    props.hits.length === 0
      ? h(P3Empty, { icon: 'search', title: t('settings.noHits'), hint: t('settings.trySearch') })
      : props.hits.map(function (hit) {
          return h(Button, {
            key: hit.sectionId + '|' + hit.targetId, variant: 'ghost', className: 'mp-setting-result',
            onClick: function () { props.onPick(hit) },
          },
            h('span', { className: 'mp-setting-result-text' },
              h('span', null, hit.label), h('span', { className: 'mp-setting-path' }, hit.path)),
            icon('right', 14))
        }))
}

// 搜索输入独立更新。正文保留挂载，避免查询时重建整页设置、清掉表单草稿。
function SettingsFinder(props) {
  var [query, setQuery] = useState('')
  var field = useRef(null)
  var results = useRef(null)
  var active = !!query.trim()
  var entries = useMemo(function () { return active ? mpSettingsEntries() : [] }, [active, props.providers])
  var hits = active ? mpLibraryTools().searchSettings(entries, query, LANG) : []
  useLayoutEffect(function () {
    if (results.current) results.current.scrollTop = 0
  }, [query])
  function clear() {
    setQuery('')
    field.current.querySelector('input').focus()
  }
  function pick(hit) {
    setQuery('')
    props.onPick(hit)
  }
  function keys(event) {
    if (event.isComposing || event.nativeEvent?.isComposing || event.keyCode === 229) return
    if (event.key === 'Escape' && query) {
      event.stopPropagation()
      event.preventDefault()
      clear()
      return
    }
    if (!hits.length) return
    if (event.key === 'Enter' && event.target.tagName === 'INPUT') {
      event.preventDefault()
      pick(hits[0])
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      var buttons = Array.from(results.current.querySelectorAll('.mp-setting-result'))
      var index = buttons.indexOf(event.target)
      var next = index + (event.key === 'ArrowDown' ? 1 : -1)
      if (index < 0 && event.key === 'ArrowUp') next = buttons.length - 1
      if (next < 0 || next >= buttons.length) field.current.querySelector('input').focus()
      else buttons[next].focus()
    }
  }
  return h(React.Fragment, null,
    h('div', { className: 'mp-settings-find', ref: field, onKeyDown: keys },
      h('div', { className: 'mp-sheet-title' }, t('page.settings')),
      h('div', { className: 'mp-settings-field' },
        h(KitInput, { icon: 'search', value: query, label: t('settings.find'), placeholder: t('settings.find'), onChange: setQuery }),
        query ? h(IconButton, { className: 'mp-settings-clear', icon: 'x', title: t('p3.clearSearch'), onClick: clear }) : null)),
    active ? h('div', { className: 'mp-settings-results', ref: results, onKeyDown: keys },
      h(SettingsSearchResults, { key: query, hits: hits, onPick: pick })) : null)
}

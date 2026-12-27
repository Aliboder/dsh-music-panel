/**
 * 组件测试页：分区导航与全部用例。
 */
// 独立预览，调整字号、行数等不会改动用户的歌词偏好。
function GalleryLyricDisplay() {
  var [prefs, update] = useState(PREF_DEFAULTS)
  useFoliaStylePending('backgrounds')
  var pane = createLyricsPane(Object.assign({}, createSheetTuning(), {
    prefs: prefs,
    onDisplayChange: function (patch) { update(function (prev) { return Object.assign({}, prev, patch) }) },
  }))
  return h('div', { className: 'mp-set-card-body' }, pane.lyricDisplayBlock())
}

function GalleryFiaTimeline() {
  var [line, setLine] = useState(function () {
    return fiaTimelineLine({ startTime: 1, endTime: 3, fullText: 'A B C', words: [] })
  })
  var [word, setWord] = useState(0)
  return h('div', { className: 'mp-fia-editor', style: { width: '100%', minWidth: 0 } },
    h(FiaWordStrip, { line: line, selected: word, select: setWord, change: setLine }),
    h(FiaEditField, { label: t('fia.start'), numeric: true, value: MPFoliaLyrics.ms(line.words[word].startTime),
      commit: function (value) { setLine(MPFoliaLyrics.editTiming(line, word, 'startTime', Number(value) / 1000)) } }),
    h(FiaWordStrip, { line: line, selected: word, disabled: true }))
}

function ComponentGallery(props) {
  var sectionPair = useState('buttons')
  var section = sectionPair[0]
  var setSection = sectionPair[1]
  var modalPair = useState(false)
  var [pickerOpen, setPickerOpen] = useState(false)
  var modalOpen = modalPair[0]
  var setModalOpen = modalPair[1]

  var inputPair = useState('')
  var inputValue = inputPair[0]
  var setInputValue = inputPair[1]

  var [transferVia, setTransferVia] = useState('')
  var [statsSource, setStatsSource] = useState('local')
  var selectPair = useState('a')
  var selectValue = selectPair[0]
  var setSelectValue = selectPair[1]

  var [previewPlan, setPreviewPlan] = useState({ skipped: 1, groups: [
    { id: 'playback', selected: true, changes: [{ key: 'volume' }] },
    { id: 'folders', selected: false, changes: [{ key: 'depth' }] },
  ] })
  var [qualityPrefs, setQualityPrefs] = useState({})
  var [motionPrefs, setMotionPrefs] = useState({ composerLyrics: true })
  var [lxPlatform, setLxPlatform] = useState('wy')
  var [tuneCharacter, setTuneCharacter] = useState('original')
  var switchPair = useState(true)
  var switchOn = switchPair[0]
  var setSwitchOn = switchPair[1]

  var checkPair = useState(true)
  var checked = checkPair[0]
  var setChecked = checkPair[1]

  var rangePair = useState(48)
  var rangeValue = rangePair[0]
  var setRangeValue = rangePair[1]

  var volumePair = useState(0.8)
  var volumeValue = volumePair[0]
  var setVolumeValue = volumePair[1]
  var volumeMutedPair = useState(false)
  var volumeMuted = volumeMutedPair[0]
  var setVolumeMuted = volumeMutedPair[1]

  var pillPair = useState('lyrics')
  var pillValue = pillPair[0]
  var setPillValue = pillPair[1]

  var segmentPair = useState('all')
  var segmentValue = segmentPair[0]
  var setSegmentValue = segmentPair[1]

  var tabsPair = useState('songs')
  var tabsValue = tabsPair[0]
  var setTabsValue = tabsPair[1]

  var hostKit = hostComponent('Button') !== null ? 'native' : 'fallback'

  function buttonsSection() {
    return [
      h(
        'div',
        { key: 'variants' },
        h(
          'div',
          { className: 'mp-gallery-grid' },
          h(GalleryCase, {
            title: t('gallery.caseButtonVariants'),
            adapter: 'Button',
            code: "h(Button, { variant: 'primary' }, label)\nh(Button, { variant: 'outline' }, label)\nh(Button, { variant: 'ghost' }, label)\nh(Button, { variant: 'toolbar' }, label)",
          },
            h(Button, { variant: 'primary' }, t('gallery.primary')),
            h(Button, { variant: 'outline' }, t('gallery.outline')),
            h(Button, { variant: 'ghost' }, t('gallery.ghost')),
            h(Button, { variant: 'toolbar' }, t('gallery.toolbar')),
          ),
          h(GalleryCase, {
            title: t('p3.addHotQueue'), adapter: 'Button',
            code: "h(Button, { variant: 'ghost', icon: 'list' }, t('p3.addHotQueue'))",
          }, h(Button, { variant: 'ghost', icon: 'list' }, t('p3.addHotQueue')),
          h(Button, { variant: 'ghost', icon: 'list', disabled: true }, t('p3.addHotQueue'))),
          h(GalleryCase, {
            title: t('library.organize'),
            adapter: 'Button',
            code: "h(Button, { variant: 'ghost' }, t('library.organize'))",
          }, h(Button, { variant: 'ghost' }, t('library.organize')), h(Button, { variant: 'primary', disabled: true }, t('library.apply', { n: 0 }))),
          h(GalleryCase, {
            title: t('library.import'),
            adapter: 'Button',
            code: "h(Button, { variant: 'ghost' }, t('library.import'))",
          }, h(Button, { variant: 'ghost' }, t('library.import')), h(Button, { variant: 'ghost', disabled: true }, t('library.importing'))),
          h(GalleryCase, {
            title: t('sheet.lyricDisplay'), adapter: 'GalleryLyricDisplay',
            code: "h(GalleryLyricDisplay)", wide: true,
          }, h(GalleryLyricDisplay)),
          h(GalleryCase, {
            title: t('settings.tuneCharacter'),
            adapter: 'TuneCharacterPicker',
            code: "h(TuneCharacterPicker, { value: tuneCharacter, onChange: setTuneCharacter })",
            wide: true,
          }, h(TuneCharacterPicker, { value: tuneCharacter, onChange: setTuneCharacter })),
          h(GalleryCase, {
            title: t('p3.radioMore'),
            adapter: 'Button',
            code: "h(Button, { variant: 'outline' }, t('p3.radioMore'))\nh(Button, { variant: 'outline', disabled: true }, t('p3.radioLoading'))",
          },
            h(Button, { variant: 'outline' }, t('p3.radioMore')),
            h(Button, { variant: 'outline', disabled: true }, t('p3.radioLoading')),
          ),
          h(GalleryCase, {
            title: t('p3.removeOptions'),
            adapter: 'Button',
            code: "h(Button, { variant: 'outline' }, t('p3.deleteDisk'))\nh(Button, { variant: 'primary' }, t('p3.removeLibrary'))",
          },
            h(Button, { variant: 'outline' }, t('p3.deleteDisk')),
            h(Button, { variant: 'primary' }, t('p3.removeLibrary')),
            h(Button, { disabled: true }, t('p3.restoreLibrary')),
            h(Button, { variant: 'primary' }, t('v2.restoreAll')),
            h(Button, { variant: 'primary', disabled: true }, t('v2.restoring')),
            h(KitCheckbox, { checked: false, label: t('data.deleteOriginals', { n: 3 }), disabled: true }),
          ),
          h(GalleryCase, {
            title: t('gallery.caseButtonSizes'),
            adapter: 'Button',
            code: "h(Button, { size: 'md' }, label)\nh(Button, { size: 'sm' }, label)",
          },
            h(Button, { size: 'md' }, t('gallery.medium')),
            h(Button, { size: 'sm' }, t('gallery.small')),
          ),
          h(GalleryCase, {
            title: t('gallery.caseButtonIcon'),
            adapter: 'Button',
            code: "h(Button, { icon: 'plus' }, label)\nh(Button, { variant: 'primary', icon: 'play' }, label)",
          },
            h(Button, { icon: 'plus' }, t('gallery.withIcon')),
            h(Button, { variant: 'primary', icon: 'play' }, t('gallery.play')),
          ),
          h(GalleryCase, {
            title: t('gallery.caseButtonDisabled'),
            adapter: 'Button',
            code: "h(Button, { disabled: true }, label)",
          },
            h(Button, { disabled: true }, t('gallery.disabled')),
            h(Button, { variant: 'primary', disabled: true }, t('gallery.disabled')),
          ),
          h(GalleryCase, {
            title: t('gallery.caseDanger'),
            adapter: 'Button',
            code: "h(Button, { className: 'mp-data-danger-btn', icon: 'trash' }, label)",
          },
            h(Button, { className: 'mp-data-danger-btn', icon: 'trash' }, t('gallery.danger')),
          ),
          h(GalleryCase, {
            title: t('gallery.caseIconButton'),
            adapter: 'IconButton',
            code: "h(IconButton, { icon: 'note', title: label })\nh(IconButton, { icon: 'list', title: label, active: true })",
          },
            h(IconButton, { icon: 'note', title: t('gallery.iconButton') }),
            h(IconButton, { icon: 'list', title: t('gallery.iconButton'), active: true }),
            h(IconButton, { icon: 'refresh', title: t('gallery.iconButton'), disabled: true }),
          ),
        ),
      ),
    ]
  }

  function formSection() {
    return [
      h(
        'div',
        { key: 'grid', className: 'mp-gallery-grid' },
        h(GalleryCase, {
            title: t('gallery.caseInput'),
            adapter: 'KitInput',
            code: "h(KitInput, { value, placeholder, icon: 'search', label, onChange })",
          },
          h(KitInput, {
            value: inputValue,
            placeholder: t('gallery.inputPlaceholder'),
            icon: 'search',
            label: t('gallery.caseInput'),
            onChange: setInputValue,
          }),
        ),
        h(GalleryCase, {
            title: t('gallery.caseSelect'),
            adapter: 'KitSelect',
            code: "h(KitSelect, { value, label, options, onChange })",
          },
          h(KitSelect, {
            value: selectValue,
            label: t('gallery.caseSelect'),
            options: [
              { value: 'a', label: t('gallery.optLatest') },
              { value: 'b', label: t('gallery.optTitle') },
              { value: 'c', label: t('gallery.optArtist') },
            ],
            onChange: setSelectValue,
          }),
        ),
        h(GalleryCase, {
            title: t('library.playVia'), adapter: 'P3TransferSelect',
            code: "h(P3TransferSelect, { value, sources, onChange, disabled })",
          }, h(P3TransferSelect, { value: transferVia, sources: ['local','qq'], onChange: setTransferVia })),
        h(GalleryCase, {
            title: t('stats.source'), adapter: 'P3StatsSourceSelect',
            code: "h(P3StatsSourceSelect, { value, onChange, legacy })",
          },
          h(P3StatsSourceSelect, { value: statsSource, onChange: setStatsSource, legacy: ['qq'] }),
        ),
        h(GalleryCase, {
            title: t('data.backupTitle'), adapter: 'BackupPreview',
            code: "h(BackupPreview, { plan, onChange, busy })",
          }, h(BackupPreview, { plan: previewPlan, onChange: setPreviewPlan, busy: false })),
        h(GalleryCase, {
            title: t('gallery.caseSwitch'),
            adapter: 'Switch',
            code: "h(Switch, { value, label, onChange })",
          },
          h(Switch, { value: switchOn, label: t('gallery.caseSwitch'), onChange: setSwitchOn }),
          h(Switch, { value: !switchOn, label: t('gallery.caseSwitch'), onChange: setSwitchOn }),
          h(Switch, { value: false, label: t('gallery.caseSwitch'), disabled: true }),
        ),
        h(GalleryCase, {
            title: t('gallery.caseCheckbox'),
            adapter: 'KitCheckbox',
            code: "h(KitCheckbox, { checked, label, onChange })",
          },
          h(KitCheckbox, { checked: checked, label: t('gallery.caseCheckbox'), onChange: setChecked }),
          h(KitCheckbox, { checked: false, label: t('gallery.disabled'), disabled: true, onChange: function () {} }),
        ),
        h(GalleryCase, {
            title: t('gallery.caseRange'),
            adapter: 'mpRange',
            code: "mpRange({ min, max, value, 'aria-label': label, onChange })",
          },
          mpRange({
            min: 0,
            max: 100,
            value: rangeValue,
            'aria-label': t('gallery.caseRange'),
            onChange: function (event) {
              setRangeValue(Number(event.target.value))
            },
          }),
          h('span', { className: 'mp-set-val' }, rangeValue + '%'),
          mpRange({ min: -10, max: 10, value: 0, disabled: true, 'aria-label': t('gallery.disabled') }),
        ),
        h(GalleryCase, {
            title: t('gallery.caseVolume'),
            adapter: 'VolumeControl',
            code: "h(VolumeControl, { value, muted, onChange, onMutedChange, showValue: true })\n// 点击图标弹出竖向音量条；静音在面板内",
          },
          h(VolumeControl, {
            value: volumeValue,
            muted: volumeMuted,
            showValue: true,
            onChange: setVolumeValue,
            onMutedChange: setVolumeMuted,
          }),
        ),
        h(GalleryCase, {
            title: t('gallery.casePill'),
            adapter: 'KitPill',
            code: "h(KitPill, { active: value === id, onClick }, label)",
          },
          [
            ['lyrics', t('gallery.pillLyrics')],
            ['cover', t('gallery.pillCover')],
            ['info', t('gallery.pillInfo')],
          ].map(function (entry) {
            return h(
              KitPill,
              {
                key: entry[0],
                active: pillValue === entry[0],
                onClick: function () {
                  setPillValue(entry[0])
                },
              },
              entry[1],
            )
          }),
        ),
      ),
    ]
  }

  function navigationSection() {
    var tabItems = [
      { value: 'songs', label: t('gallery.tabSongs'), id: 'mp-gallery-tab-songs', panelId: 'mp-gallery-panel-songs' },
      { value: 'albums', label: t('gallery.tabAlbums'), id: 'mp-gallery-tab-albums', panelId: 'mp-gallery-panel-albums' },
      { value: 'artists', label: t('gallery.tabArtists'), id: 'mp-gallery-tab-artists', panelId: 'mp-gallery-panel-artists' },
    ]
    return [
      h(
        'div',
        { key: 'grid', className: 'mp-gallery-grid' },
        h(GalleryCase, {
            title: t('p3.selectionMore'),
            adapter: 'P3ActionMenu',
            code: "h(P3ActionMenu, { label, items })",
          }, h(P3ActionMenu, { label: t('p3.selectionMore'), items: [
            { key: 'all', label: t('v2.selAll'), icon: 'checkCircle', run: function () { showToast(t('v2.selAll')) } },
            { key: 'batch', label: t('page.batchEdit'), icon: 'edit', disabled: true },
          ] })),
        h(GalleryCase, {
            title: t('v2.albums'),
            adapter: 'P3Grid',
            code: "h(P3Grid, { items, onOpen, onPlay })",
          }, h(P3Grid, { items: [{ key: 'sample', name: t('v2.album'), glyph: 'disc', subtitle: t('v2.artist') }],
            onOpen: function () { showToast(t('v2.album')) }, onPlay: function () { showToast(t('page.playAll')) } })),
        h(GalleryCase, {
            title: t('gallery.caseSegmented'),
            adapter: 'KitSegmented',
            code: "h(KitSegmented, { id, value, label, options, onChange })",
          },
          h(KitSegmented, {
            id: 'mp-gallery-segment',
            value: segmentValue,
            label: t('gallery.caseSegmented'),
            options: [
              { value: 'all', label: t('gallery.segAll') },
              { value: 'local', label: t('gallery.segLocal') },
              { value: 'online', label: t('gallery.segOnline') },
            ],
            onChange: setSegmentValue,
          }),
        ),
        h(GalleryCase, {
            title: t('gallery.caseSegmentedTabs'),
            adapter: 'KitSegmentedTabs',
            code: "h(KitSegmentedTabs, { items, value, label, onChange })",
          },
          h(KitSegmentedTabs, {
            items: tabItems,
            value: tabsValue,
            label: t('gallery.caseSegmentedTabs'),
            onChange: setTabsValue,
          }),
        ),
        h(GalleryCase, {
            title: t('gallery.caseTabsSm'),
            adapter: 'KitSegmentedTabs',
            code: "h(KitSegmentedTabs, { items, value, size: 'sm', label, onChange })",
          },
          h(KitSegmentedTabs, {
            items: tabItems,
            value: tabsValue,
            size: 'sm',
            label: t('gallery.caseTabsSm'),
            onChange: setTabsValue,
          }),
        ),
        h(GalleryCase, {
            title: t('gallery.casePillsTab'),
            adapter: 'KitPill',
            code: "h(KitPill, { active, onClick }, label)",
          },
          h(KitPill, { active: true, onClick: function () {} }, t('gallery.pillTabOne')),
          h(KitPill, { active: false, onClick: function () {} }, t('gallery.pillTabTwo')),
          h(KitPill, { active: false, onClick: function () {} }, t('gallery.pillTabThree')),
        ),
        h(GalleryCase, {
            title: t('gallery.caseTag'),
            adapter: 'KitTag',
            code: "h(KitTag, { tone: 'success' }, label)",
          },
          h(KitTag, { tone: 'outline' }, t('gallery.tagOutline')),
          h(KitTag, { tone: 'neutral' }, t('gallery.tagNeutral')),
          h(KitTag, { tone: 'success' }, t('gallery.tagSuccess')),
          h(KitTag, { tone: 'warning' }, t('gallery.tagWarning')),
          h(KitTag, { tone: 'danger' }, t('gallery.tagDanger')),
          h(KitTag, { tone: 'info' }, t('gallery.tagInfo')),
        ),
      ),
      h(
        'div',
        { key: 'panel', className: 'mp-gallery-note', id: 'mp-gallery-panel-' + tabsValue, role: 'tabpanel', 'aria-labelledby': 'mp-gallery-tab-' + tabsValue },
        t('gallery.tabPanel') + ': ' + tabsValue,
      ),
    ]
  }

  function overlaysSection() {
    var menuItems = [
      { key: 'sort-latest', label: t('gallery.optLatest'), active: true, run: function () {} },
      { key: 'sort-title', label: t('gallery.optTitle'), run: function () {} },
      { key: 'sort-artist', label: t('gallery.optArtist'), run: function () {} },
      { key: 'separator', separator: true },
      { key: 'clear', label: t('gallery.menuClear'), danger: true, run: function () {} },
    ]
    return [
      h(
        'div',
        { key: 'grid', className: 'mp-gallery-grid' },
        h(GalleryCase, {
            title: t('gallery.caseMenu'),
            adapter: 'HeadMenu',
            code: "h(HeadMenu, { icon: 'more', title, items })",
        }, h(HeadMenu, { icon: 'more', title: t('gallery.caseMenu'), items: menuItems })),
        h(GalleryCase, {
            title: t('gallery.caseTooltip'),
            adapter: 'IconButton',
            code: "h(IconButton, { icon: 'info', title })",
          },
          h(IconButton, { icon: 'info', title: t('gallery.caseTooltip') }),
        ),
        h(GalleryCase, {
            title: t('library.addLocal'),
            adapter: 'PlaylistPickerBody',
            code: "h(PlaylistPickerBody, { phase: 'ready', songs, items, onPick, onCreate })",
          },
          h(Button, { icon: 'plus', onClick: function () { setPickerOpen(true) } }, t('v2.newPlaylist')),
          pickerOpen ? h(KitModal, { title: t('library.addLocal'), small: true, className: 'mp-playlist-picker',
            onClose: function () { setPickerOpen(false) } }, h(PlaylistPickerBody, {
            phase: 'ready', songs: [{ title: t('gallery.tabSongs') }],
            items: Array.from({ length: 8 }, function (_, i) {
              return { row: {}, id: i, name: t('v2.playlist') + ' ' + (i + 1), included: i === 1, count: i + 1 }
            }),
            onPick: function () { setPickerOpen(false) }, onCreate: function () { setPickerOpen(false) },
          })) : null),
        h(GalleryCase, {
            title: t('gallery.caseModal'),
            adapter: 'KitModal',
            code: "h(KitModal, { title, onClose, footer }, body)",
          },
          h(Button, { onClick: function () { setModalOpen(true) } }, t('gallery.openModal')),
        ),
        h(GalleryCase, {
            title: t('gallery.caseToast'),
            adapter: 'showToast',
            code: "showToast(text)",
          },
          h(Button, { onClick: function () { showToast(t('gallery.toastText')) } }, t('gallery.showToast')),
        ),
      ),
      modalOpen
        ? h(
            KitModal,
            {
              title: t('gallery.modalTitle'),
              onClose: function () { setModalOpen(false) },
              footer: [
                h(Button, { key: 'cancel', onClick: function () { setModalOpen(false) } }, t('gallery.cancel')),
                h(Button, { key: 'ok', variant: 'primary', onClick: function () { setModalOpen(false) } }, t('gallery.ok')),
              ],
            },
            h('p', { className: 'mp-set-desc' }, t('gallery.modalBody')),
          )
        : null,
    ]
  }

  function statesSection() {
    return [
      h(
        'div',
        { key: 'grid', className: 'mp-gallery-grid' },
        h(GalleryCase, {
          title: t('stats.hours'),
          adapter: 'P3StatsHours',
          code: "h(P3StatsHours, { hours: Array.from({ length: 24 }, (_, i) => (i + 1) * 60) })",
          wide: true,
        },
          h(P3StatsHours, { hours: Array.from({ length: 24 }, function (_, i) { return (i + 1) * 60 }) }),
          h(P3StatsHours, { hours: [] }),
        ),
        h(GalleryCase, {
          title: t('stats.songs'),
          adapter: 'P3StatsRow',
          code: "h(P3StatsRow, { row, rank: 1, onPlay })",
          wide: true,
        },
          h('ol', { className: 'mpv3-listening mpv3-stats-list', style: { width: '100%' } }, [true, false].map(function (available, i) {
            return h(P3StatsRow, {
              key: i, rank: i + 1, sort: 'seconds', max: 420,
              row: {
                path: 'preview-' + i, available: available, seconds: i ? 150 : 420, plays: i ? 1 : 3,
                track: { title: t('stats.songs') + ' ' + (i + 1), artist: t('page.artist') },
              },
              onPlay: function () { showToast(t('page.play')) },
            })
          })),
        ),
        h(GalleryCase, {
            title: t('gallery.caseState'),
            adapter: 'KitStateDot',
            code: "h(KitStateDot, { state: 'done' })",
          },
          h(KitStateDot, { state: 'done' }),
          h(KitStateDot, { state: 'warning' }),
          h(KitStateDot, { state: 'error' }),
          h(KitStateDot, { state: 'idle' }),
          h(KitStateDot, { state: 'ongoing' }),
        ),
        h(GalleryCase, {
            title: t('gallery.caseSpinner'),
            adapter: 'Spinner',
            code: "h(Spinner)",
        }, h(Spinner), h('span', { className: 'mp-gallery-note' }, t('gallery.loading'))),
        h(GalleryCase, {
            title: t('external.enable'), adapter: 'ExternalLyricsSettings',
            code: "h(ExternalLyricsSettings, { prefs, patch })",
        }, h(ExternalLyricsSettings, { prefs: qualityPrefs, patch: setQualityPrefs })),
        h(GalleryCase, {
          title: t('settings.composerFloatLongWords'), adapter: 'ComposerMotionControl', wide: true,
          code: "h(ComposerMotionControl, { prefs, patch })",
        }, h(ComposerMotionControl, {
          prefs: motionPrefs,
          patch: function (patch) { setMotionPrefs(Object.assign({}, motionPrefs, patch)) },
        }), h(ComposerMotionControl, { prefs: { composerLyrics: false } })),
        h(GalleryCase, {
            title: t('fia.external'), adapter: 'FiaFileTool',
            code: "pushLayer('fiaFile')",
        }, h(Button, { variant: 'outline', onClick: function () { pushLayer('fiaFile') } }, t('fia.open'))),
        h(GalleryCase, {
            title: t('fia.title'), adapter: 'FiaWordStrip / FiaEditField', wide: true,
            code: "h(FiaWordStrip, { line, selected, select, change })",
        }, h(GalleryFiaTimeline)),
        h(GalleryCase, {
            title: t('export.current'), adapter: 'LyricExportActions',
            code: "h(LyricExportActions, { entry, onError })",
        }, h(LyricExportActions, { entry: { song: { title: 'Demo' }, lyrics: { lines: [] } }, onError: showToast })),
        h(GalleryCase, {
            title: t('online.searchSource'), adapter: 'P3SearchSourceTabs',
            code: "h(P3SearchSourceTabs, { source, providers, hasLocal, onChange })",
        }, h(P3SearchSourceTabs, { source: 'local', hasLocal: true, onChange: function () {},
          providers: { qq: { capabilities: { search: true }, loggedIn: true } } })),
        h(GalleryCase, {
          title: t('online.groupAccounts'), adapter: 'LoginAccountView', wide: true,
          code: "h(LoginAccountView, { provider, account, busy, onSync, onLogout })",
        }, ['netease', 'qq'].map(function (id) {
          return h('div', { key: id, className: 'mp-login-pro-main', 'data-provider': id, style: { flex: '1 1 230px' } },
            h(LoginAccountView, {
              provider: id, account: { nickname: 'Demo' }, busy: id === 'qq',
              onSync: function () { showToast(t('online.syncAccount')) },
              onLogout: function () { showToast(t('p3.logout')) },
            }))
        })),
        h(GalleryCase, {
          title: t('batch.createAdd'), adapter: 'PlaylistPickerBody', wide: true,
          code: "h(PlaylistPickerBody, { phase: 'ready', provider, songs, items, busy, onPick, onCreate })",
        }, ['', 'demo'].map(function (busy) {
          return h('div', { key: busy, style: { flex: '1 1 230px', minWidth: 0 } },
            h(PlaylistPickerBody, {
              phase: 'ready', provider: 'qq', busy: busy,
              songs: [{ title: t('gallery.tabSongs') }],
              items: [{ id: 'demo', row: {}, name: t('v2.playlist'), count: 1 }],
              onPick: function () { showToast(t('v2.playlist')) },
              onCreate: function (name) { showToast(name) },
            }))
        })),
        h(GalleryCase, {
            title: t('batch.open'), adapter: 'QueueManagerButton',
            code: "h(QueueManagerButton, { snap })",
        }, h(QueueManagerButton, { snap: { index: -1, queue: [] } }),
          h(QueueManagerButton, { snap: { index: 0, queue: [{ path: 'online:demo:1', title: 'Demo', onlineProvider: 'demo', onlineId: '1' }] } })),
        h(GalleryCase, {
            title: t('settings.find'), adapter: 'SettingsSearchResults', wide: true,
            code: "h(SettingsSearchResults, { hits, onPick })",
        }, h(SettingsSearchResults, { hits: mpLibraryTools().searchSettings(mpSettingsEntries(), 'fps', LANG), onPick: function () {} })),
        h(GalleryCase, {
            title: t('p3.searchTitle', { q: 'Demo' }), adapter: 'P3SearchMatch', wide: true,
            code: "h(P3SearchMatch, { name, subtitle, round: true, onClick })",
        }, h(P3SearchMatch, { name: 'Demo', subtitle: t('v2.lyrics'), round: true, onClick: function () {} })),
        h(GalleryCase, {
            title: t('quality.style'), adapter: 'StyleQualityRows', wide: true,
            code: "h(StyleQualityRows, { prefs, styleId, patch })",
        }, h(StyleQualityRows, { prefs: qualityPrefs, styleId: 'tune', patch: setQualityPrefs })),
        h(GalleryCase, {
            title: t('lx.platform'),
            adapter: 'LxPlatformTabs',
            code: "h(LxPlatformTabs, { platforms, platform, pending, onChange })",
            wide: true,
        },
        h(LxPlatformTabs, { platforms: ['kw', 'kg', 'tx', 'wy'], platform: lxPlatform, onChange: setLxPlatform }),
        h(LxPlatformTabs, { platforms: ['kg', 'wy'], platform: 'wy', pending: 'kg' }),
        ),
        h(GalleryCase, {
            title: t('lx.name'),
            adapter: 'LxMusicCard',
            code: "h(LxMusicCard, { state, busy, onChange, onPending, choose, confirm, retry })",
            wide: true,
          },
          h(LxMusicCard, { state: { enabled: false, scripts: [], platforms: [] }, onChange: function () {} }),
          h(LxMusicCard, { busy: true, state: {
            enabled: true, scripts: [{ id: 'demo', name: 'Demo', fileName: 'demo.js', version: '1.0' }],
            activeId: 'demo', platform: 'kw', platforms: ['kw', 'kg', 'tx', 'wy'],
          } }),
          h(LxProbeRows, { current: 'tx', platforms: ['kw', 'kg', 'tx'], results: {
            kw: { stage: 'resolve', case: 'lx-short', elapsedMs: 1300 },
            kg: { stage: 'ready', elapsedMs: 1700 },
          } }),
        ),
        h(GalleryCase, {
            title: t('gallery.caseSetRow'),
            adapter: 'SetRow',
            code: "h(SetRow, { label, desc }, control)",
            wide: true,
          },
          h(SetRow, { label: t('gallery.caseSetRow'), desc: t('gallery.caseSetRowDesc') }, h(Button, null, t('gallery.action'))),
        ),
      ),
      h('div', { key: 'empty', className: 'mp-gallery-section' }, h(Empty, { title: t('gallery.emptyTitle'), hint: t('gallery.emptyHint') })),
    ]
  }

  function sectionBody() {
    if (section === 'form') return formSection()
    if (section === 'navigation') return navigationSection()
    if (section === 'overlays') return overlaysSection()
    if (section === 'states') return statesSection()
    return buttonsSection()
  }

  return h(
    'div',
    { className: 'mp-gallery' },
    h(
      'div',
      { className: 'mp-gallery-head' },
      h(IconButton, { icon: 'chevronLeft', title: t('gallery.back'), onClick: props.onClose }),
      h('div', { className: 'mp-gallery-title' }, t('gallery.title')),
      h('span', { className: 'mp-gallery-hint' }, t('gallery.usageHint')),
      h('span', { className: 'mp-gallery-hint' }, t('gallery.hostKit') + ': ' + (hostKit === 'native' ? t('gallery.native') : t('gallery.fallback'))),
    ),
    h(
      'div',
      { className: 'mp-gallery-body' },
      h(
        'div',
        { className: 'mp-gallery-nav', role: 'tablist', 'aria-label': t('gallery.title') },
        GALLERY_SECTIONS.map(function (entry) {
          return h(
            'button',
            {
              key: entry.key,
              type: 'button',
              role: 'tab',
              'aria-selected': section === entry.key ? 'true' : 'false',
              className: cx('mp-gallery-navbtn', section === entry.key && 'is-on'),
              onClick: function () {
                setSection(entry.key)
              },
            },
            t(entry.labelKey),
          )
        }),
      ),
      h('div', { className: 'mp-gallery-main', role: 'tabpanel' }, sectionBody()),
    ),
  )
}

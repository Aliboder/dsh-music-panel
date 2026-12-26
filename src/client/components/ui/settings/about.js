/**
 * 关于页：版本检查卡片与关于页内容。
 *
 * 从 settings.js 的 SettingsSheet 内部提出；AboutUpdateCard 自足，aboutTab 的 gallery 开关由 scope 传入。
 */
function AboutUpdateCard() {
  var update = useStore(updateStore)
  var library = useStore(libraryStore)
  var config = library.config || {}
  var busyPair = useState(false)
  var busy = busyPair[0]
  var setBusy = busyPair[1]
  useEffect(function () {
    void checkForUpdate()
  }, [])
  function checkNow() {
    setBusy(true)
    Promise.resolve(checkForUpdate({ force: true })).then(function () {
      setBusy(false)
    }, function () {
      setBusy(false)
    })
  }
  var checking = busy || update.phase === 'checking'
  var status = ''
  if (config.updateCheck === false || update.disabled === true) status = t('update.disabled')
  else if (checking) status = t('update.checking')
  else if (update.phase === 'offline') status = t('update.offline')
  else if (update.phase === 'error' || update.failed === true) status = t('update.failed')
  else if (update.updateAvailable === true && update.latest !== '') status = t('update.available', { version: 'v' + update.latest })
  else if (update.phase === 'ready') status = t(update.latest ? 'update.upToDate' : 'update.unknown')
  // 版本信息用 About 页的既有信息表（mp-about-rows），操作项走设置页的标准卡片，
  // 这样和同页其他选项一样有卡片内的 14px 横向留白，不会贴着边框。
  return h('div', { key: 'update', 'data-setting': 'update.current', className: 'mp-about-update' },
    h('div', { key: 'info', className: 'mp-about-rows' },
      h('div', { className: 'mp-about-row' }, h('span', null, t('update.current')), h('strong', null, update.current || APP_VERSION)),
      h('div', { className: 'mp-about-row' }, h('span', null, t('update.latest')), h('strong', null, update.latest || '—')),
      h('div', { className: 'mp-about-row' }, h('span', null, t('update.checkedAt')), h('strong', null, updateCheckedLabel(update.checkedAt))),
    ),
    h('div', { key: 'actions', className: 'mp-set-group' },
      h('div', { className: 'mp-set-card' },
        h('div', { className: 'mp-set-card-body' },
          h(SetRow, { key: 'update-check', label: t('update.rowLabel'), desc: t('update.rowDesc', { hours: Number(config.updateCheckIntervalHours) || 1 }) },
            h(Button, { variant: 'ghost', icon: 'refresh', disabled: checking, onClick: checkNow }, checking ? t('update.checking') : t('update.check')),
          ),
          status !== '' ? h('div', { key: 'update-status', className: 'mp-set-desc mp-about-update-status' }, status) : null,
          h(SetRow, { key: 'update-auto', label: t('update.auto'), desc: t('update.autoDesc') },
            h(Switch, {
              label: t('update.auto'),
              value: config.updateCheck !== false,
              onChange: function (value) { void saveHostConfig({ updateCheck: value }) },
            }),
          ),
          h(SetRow, { key: 'update-interval', label: t('update.interval'), desc: t('update.intervalDesc') },
            h(KitSegmented, {
              options: [
                { value: '1', label: t('update.interval1') },
                { value: '6', label: t('update.interval6') },
                { value: '24', label: t('update.interval24') },
              ],
              value: String(Number(config.updateCheckIntervalHours) || 1),
              onChange: function (value) { void saveHostConfig({ updateCheckIntervalHours: Number(value) }) },
            }),
          ),
        ),
      ),
    ),
  )
}

function aboutTab(scope) {
  var setGalleryOpen = scope.setGalleryOpen
    var kit = typeof hostKitState === 'function' ? hostKitState() : { state: hostUi ? 'native' : 'fallback', missing: [] }
    return [
      settingsPageHead('settings.tabAbout'),
      h(
        'div',
        { key: 'card', className: 'mp-about-card' },
        h('img', { className: 'mp-about-logo', src: BRAND_LOGO, alt: '' }),
        h(
          'div',
          { className: 'mp-about-main' },
          h('div', { className: 'mp-about-name' }, 'dsh-music-panel'),
          h('div', { className: 'mp-about-version' }, t('about.version') + ' ' + APP_VERSION),
          h('div', { className: 'mp-about-tagline' }, t('about.tagline')),
        ),
      ),
      h(
        'div',
        { key: 'meta', className: 'mp-about-rows' },
        h('div', { className: 'mp-about-row' }, h('span', null, t('about.project')), h('strong', null, 'DeepSeek Harness Music Panel')),
        h('div', { className: 'mp-about-row' }, h('span', null, t('about.license')), h('strong', null, 'AGPL-3.0-only')),
        h('div', { className: 'mp-about-row' }, h('span', null, t('about.author')), h('strong', null, 'Aliboder')),
        h(
          'div',
          { className: 'mp-about-row' },
          h('span', null, t('about.feedback')),
          h(
            'a',
            { href: 'https://github.com/Aliboder/dsh-music-panel/issues', target: '_blank', rel: 'noreferrer' },
            'GitHub Issues',
          ),
        ),
      ),
      h(AboutUpdateCard, { key: 'update-card' }),
      h(
        'div',
        { key: 'links', className: 'mp-about-links' },
        h(
          'a',
          { href: 'https://github.com/Aliboder/dsh-music-panel', target: '_blank', rel: 'noreferrer' },
          t('about.source'),
        ),
        h(
          'a',
          { href: 'https://www.npmjs.com/package/dsh-music-panel', target: '_blank', rel: 'noreferrer' },
          t('about.npm'),
        ),
      ),
      settingsGroup(
        'diagnostics',
        'about.diagnostics',
        [
          h(
            SetRow,
            { key: 'hostkit', label: t('v2.hostKit'), desc: t('v2.hostKitDesc') },
            h(
              KitTag,
              { tone: kit.state === 'native' ? 'info' : kit.state === 'partial' ? 'warning' : 'neutral' },
              kit.state === 'native'
                ? t('v2.hostKitNative')
                : kit.state === 'partial'
                  ? t('v2.hostKitPartial', { n: kit.missing.length })
                  : t('v2.hostKitFallback'),
            ),
          ),
          h(
            SetRow,
            { key: 'gallery', label: t('about.componentTest'), desc: t('about.componentTestDesc') },
            h(Button, { icon: 'list', onClick: function () { setGalleryOpen(true) } }, t('about.componentTestOpen')),
          ),
        ],
        h('p', { key: 'desc', className: 'mp-set-desc' }, t('about.description')),
      ),
    ]
  }

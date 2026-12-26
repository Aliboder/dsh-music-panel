/**
 * 顶栏：更新胶囊、标题、搜索与账号入口。
 */
/** 新版本角标：Host 确认有更新时出现；点击优先打开插件面板，打不开再回到 release 页。 */
function P3UpdatePill() {
  var update = useStore(updateStore)
  if (update.updateAvailable !== true || update.latest === '') return null
  var tip = t('update.pillTip', { version: 'v' + update.latest })
  return h('a', {
    className: 'mpv3-update-pill',
    href: 'https://github.com/Aliboder/dsh-music-panel/releases/latest',
    target: '_blank',
    rel: 'noreferrer noopener',
    title: tip,
    'aria-label': tip,
    onClick: function (event) {
      // Same as dsh-context: open the plugin's page in DSH when the navigation service
      // exists; the href stays as the fallback for builds without it.
      if (p3OpenPluginPanel() && event && typeof event.preventDefault === 'function') event.preventDefault()
    },
  },
    icon('download', 12),
    h('span', null, t('update.label')),
    h('strong', null, 'v' + update.latest),
  )
}

// Folia 的 search-platform 命令按当前脚本列出曲库。DSH 把同一组选项直接放到搜索框旁。
function LxPlatformTabs(props) {
  if (!props.platforms || props.platforms.length < 2) return null
  return h('div', { className: 'mpv3-lx-platforms', 'aria-busy': Boolean(props.pending) },
    h(P3TabStrip, {
      label: t('lx.platform'), size: 'sm',
      items: props.platforms.map(function (id) { return { value: id, label: lxPlatformName(id) } }),
      value: props.platform,
      onChange: props.onChange,
    }),
    props.pending ? h('span', { role: 'status', 'aria-label': t('lx.working') }, h(Spinner)) : null,
  )
}

function P3TopBar(props) {
  var route = useStore(p3RouteStore)
  var search = useStore(p3SearchStore)
  var collection = useStore(p3CollectionNavStore)
  var online = useStore(onlineStore)
  var prefs = usePrefs()
  var sourceRef = useRef(null)
  var searchRef = useRef(null)
  var [sourceOpen, setSourceOpen] = useState(false)
  var [lxPending, setLxPending] = useState('')
  var [draft, setDraft] = useState('')
  var [historyOpen, setHistoryOpen] = useState(false)
  var [contactOpen, setContactOpen] = useState(false)
  var source = route.source
  var info = p3SourceInfo(source)
  var lx = source === 'lxmusic'
  var lxPlatforms = lx && Array.isArray(info.platforms) ? info.platforms : []
  var lxSearch = lx && info.platform ? t('lx.searchOn', { platform: lxPlatformName(info.platform) }) : ''
  var meta = p3PageMeta(route, props.library, online, prefs)
  var loggedIn = p3SourceLoggedIn(source)
  var checking = p3SourceChecking(source)
  var avatarUrl = p3AccountPictureSrc(info.avatarUrl)
  var history = Array.isArray(prefs.searchHistory) ? prefs.searchHistory : []
  var sourceItems = p3SourceList().map(function (item) {
    return {
      key: item.id,
      label: item.name,
      logo: item.id === 'local' || item.pending === true ? null : item.id,
      icon: item.id === 'local' ? 'hardDrive' : item.pending === true ? 'server' : null,
      status: item.pending === true ? t('p3.statusLoading') : p3SourceStatus(item.id),
      disabled: item.pending === true,
      active: item.id === source,
    }
  })
  sourceItems.push({ separator: true, key: 'source-sep' })
  sourceItems.push({ key: 'manage', label: t('p3.manageSources'), icon: 'settings' })
  var accountItems = loggedIn
    ? [
        { key: 'relogin', label: t('p3.relogin'), icon: 'refresh' },
        { key: 'logout', label: t('p3.logout'), icon: 'logout', danger: true },
        { key: 'accountSettings', label: t('p3.sourceSettings'), icon: 'settings' },
      ]
    : checking
      ? [
          { key: 'accountSettings', label: t('p3.sourceSettings'), icon: 'settings' },
        ]
      : [
          { key: 'login', label: t('p3.login'), icon: 'user' },
          { key: 'accountSettings', label: t('p3.sourceSettings'), icon: 'settings' },
        ]
  // 洛雪无需账号，菜单里直接切换当前脚本支持的搜索平台。
  if (lx) {
    accountItems = lxPlatforms.map(function (id) {
      return { key: 'lx-' + id, label: lxPlatformName(id), status: t('lx.platform'), active: id === info.platform }
    })
  }
  var menuItems = source !== 'local'
    ? accountItems.concat([{ separator: true, key: 'account-sep' }], sourceItems)
    : sourceItems

  // Keep the editable draft separate from the submitted query: typing must not
  // navigate or hit the search APIs; Enter commits, Escape backs out.
  useEffect(function () {
    setDraft(search.open ? String(search.query || '') : '')
    setHistoryOpen(false)
  }, [search.open, search.query])
  useEffect(function () {
    if (!historyOpen || typeof document === 'undefined') return undefined
    function onPointerDown(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) setHistoryOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    return function () {
      document.removeEventListener('pointerdown', onPointerDown, true)
    }
  }, [historyOpen])

  function searchValue() {
    return draft
  }

  function rememberSearch(text) {
    var value = String(text || '').trim()
    if (value === '') return
    var next = [value].concat(
      (Array.isArray(prefs.searchHistory) ? prefs.searchHistory : []).filter(function (item) {
        return item !== value
      }),
    ).slice(0, 8)
    setPrefs({ searchHistory: next })
  }

  function submitSearch(value) {
    var text = String(value || '').trim()
    if (text === '') return
    setDraft(text)
    setHistoryOpen(false)
    rememberSearch(text)
    // Folia commits library/search view changes as a transition so a large result
    // list cannot hold up the input frame.
    if (typeof startTransition === 'function') startTransition(function () { p3SetSearchQuery(text) })
    else p3SetSearchQuery(text)
  }

  function onFocusSearch() {
    if (!search.open && draft.trim() === '' && history.length > 0) setHistoryOpen(true)
  }

  function onChangeSearch(event) {
    var value = event.target.value
    setDraft(value)
    var empty = value.trim() === ''
    setHistoryOpen(!search.open && empty && history.length > 0)
    // Erasing the whole field exits an open result page immediately; everything
    // else waits for Enter instead of firing a request per keystroke.
    if (empty && search.open) p3SetSearchQuery('')
  }

  function onSearchKey(event) {
    // Chinese IME commits with Enter too; never submit the composition.
    if (event.isComposing || event.nativeEvent?.isComposing || event.keyCode === 229) return
    if (event.key === 'Enter') {
      event.preventDefault()
      submitSearch(draft)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      if (historyOpen) {
        setHistoryOpen(false)
        return
      }
      if (p3CanGoBack()) p3GoBack()
      else setDraft('')
    }
  }

  function pickHistory(text) {
    submitSearch(text)
  }

  function removeHistory(text) {
    var next = (Array.isArray(prefs.searchHistory) ? prefs.searchHistory : []).filter(function (item) {
      return item !== text
    })
    setPrefs({ searchHistory: next })
    if (next.length === 0) setHistoryOpen(false)
  }

  function clearHistory() {
    setPrefs({ searchHistory: [] })
    setHistoryOpen(false)
  }

  function clearSearch() {
    setDraft('')
    setHistoryOpen(false)
    if (search.open) p3CloseSearch()
  }

  // 菜单和快捷页签共用一次切换，不改变当前搜索词、导航栈或播放队列。
  async function switchLxPlatform(platform) {
    if (lxPending || platform === info.platform || lxPlatforms.indexOf(platform) < 0) return
    setLxPending(platform)
    try {
      await lxMusicChange({ action: 'setPlatform', value: platform })
    } catch (error) {
      showToast(lxMusicError(error))
    } finally {
      setLxPending('')
    }
  }

  function pickMenuItem(item) {
    setSourceOpen(false)
    if (!item) return
    if (lx && item.key.indexOf('lx-') === 0) {
      void switchLxPlatform(item.key.slice(3))
      return
    }
    if (item.key === 'manage') {
      pushLayer('settings', { tab: 'online' })
      return
    }
    if (item.key === 'login' || item.key === 'relogin') {
      if ((source === 'navidrome' || source === 'fnmusic')) pushLayer('settings', { tab: 'online' })
      else pushLayer('login', { provider: source })
      return
    }
    if (item.key === 'logout') {
      postJson(API + 'online/logout', { provider: source }).then(function () {
        resetOnlineAccountData(source)
        void loadProviders()
        showToast(t('p3.loggedOut'))
      }).catch(function (error) { showToast(errorText(error)) })
      return
    }
    if (item.key === 'accountSettings') {
      pushLayer('settings', { tab: 'online' })
      return
    }
    p3SwitchSource(item.key)
  }

  function refresh() {
    if (source === 'local') {
      if (libraryStore.get().scanning) return
      void loadLibrary(true, 'background')
      showToast(t('p3.refreshLocal'))
    } else {
      void loadProviders(source)
      if (p3SourceCaps(source).userPlaylists) void loadMyPlaylists(source)
      var playlist = p3Collection.get().playlist
      if (route.page === 'playlist' && playlist) void openOnlinePlaylist(playlist, true, source, true)
      // 手动刷新才清缓存并让推荐/探索/收藏专辑重读；页签切换与窗口切换都不再自动刷新。
      p3PageRefreshAll(source)
      showToast(t('p3.refreshOnline'))
    }
  }

  return h(
    'header',
    { className: cx('mpv3-topbar', lxPlatforms.length > 1 && 'has-lx-platforms') },
    h('a', {
      className: 'mpv3-brand',
      href: 'https://github.com/Aliboder/dsh-music-panel',
      target: '_blank',
      rel: 'noreferrer noopener',
      title: t('p3.openGithub'),
      'aria-label': t('p3.openGithub'),
    }, h('img', { src: P3_BRAND_ICON, alt: '', draggable: false })),
    h(P3UpdatePill, null),
    // 返回用宿主的主按钮（DSH 官方 Button / primary），不用自定义样式。
    p3CanGoBack() ? h(Button, {
      variant: 'primary',
      size: 'sm',
      icon: 'back',
      className: 'mpv3-back-btn',
      title: t('page.back'), 'aria-label': t('page.back'),
      onClick: function () { p3GoBack() },
    }, h('span', { className: 'mpv3-tool-label' }, t('page.back'))) : null,
    h('div', { className: 'mpv3-source-wrap' },
      h('button', {
        type: 'button',
        ref: sourceRef,
        className: 'mpv3-source-btn',
        'aria-haspopup': 'menu',
        'aria-expanded': sourceOpen ? 'true' : 'false',
        'aria-label': t('p3.switchSource') + ' · ' + p3SourceLabel(source),
        onClick: function () { setSourceOpen(!sourceOpen) },
        title: t('p3.switchSource') + ' · ' + p3SourceLabel(source),
      },
        h('span', { className: cx('mpv3-source-avatar', source === 'local' && 'is-local') },
          avatarUrl
            ? h('img', { src: avatarUrl, alt: '' })
            : loggedIn && info.nickname
              ? h('span', { className: 'mpv3-source-initial' }, p3Initial(info.nickname || info.name))
              : source === 'local'
                ? icon('hardDrive', 14)
                : h('span', { className: 'mpv3-source-logo' }, providerLogo(source, 24)),
          source !== 'local' && (avatarUrl || (loggedIn && info.nickname))
            ? h('span', { className: 'mpv3-source-badge' }, providerLogo(source, 14))
            : null,
        ),
        h('span', { className: 'mpv3-source-name' }, p3SourceLabel(source)),
        loggedIn && info.vip === true ? h('span', { className: 'mpv3-source-vip', title: info.vipExpiresAt ? t('p3.vipUntil', { date: info.vipExpiresAt }) : t('p3.vip') }, 'VIP') : null,
        !loggedIn && source !== 'lxmusic' ? h('i', { className: 'mpv3-source-dot' }) : null,
        icon('chevronDown', 12),
      ),
      h(P3Menu, { open: sourceOpen, anchor: sourceRef.current, items: menuItems, align: 'left', onSelect: pickMenuItem, onClose: function () { setSourceOpen(false) } }),
    ),
    lxPlatforms.length > 1 ? h(LxPlatformTabs, {
      platforms: lxPlatforms, platform: info.platform, pending: lxPending, onChange: switchLxPlatform,
    }) : null,
    h('div', { className: 'mpv3-grow' }),
    // 交流群入口放在顶栏右侧：用宿主 Button 的主按钮样式，比之前的纯文字按钮显眼。
    h(Button, {
      variant: 'primary',
      size: 'sm',
      icon: 'user',
      className: 'mpv3-contact-btn',
      title: t('contact.title'), 'aria-label': t('contact.title'),
      onClick: function () { setContactOpen(true) },
    }, h('span', { className: 'mpv3-tool-label' }, t('contact.join'))),
    h('div', {
      ref: searchRef,
      className: 'mpv3-search',
      onBlur: function (event) {
        var next = event.relatedTarget
        if (next === null || next === undefined || !event.currentTarget.contains(next)) setHistoryOpen(false)
      },
    },
      icon('search', 14),
      h('input', {
        id: 'p3-search',
        type: 'search',
        value: searchValue(),
        placeholder: lxSearch || t('p3.searchPlaceholder'),
        autoComplete: 'off',
        onFocus: onFocusSearch,
        onChange: onChangeSearch,
        onKeyDown: onSearchKey,
        'aria-label': lxSearch || t('page.search'),
      }),
      !collection.snapshot && searchValue() !== ''
        ? h('button', { type: 'button', className: 'mpv3-search-clear', title: t('p3.clearSearch'), onClick: clearSearch }, icon('close', 13))
        : null,
      historyOpen && !search.open && searchValue().trim() === '' && history.length > 0
        ? h(
            'div',
            {
              className: 'mpv3-search-history',
            },
            h(
              'div',
              { className: 'mpv3-search-history-head' },
              h('span', { className: 'mpv3-search-history-title' }, t('p3.searchHistory')),
              h(
                'button',
                {
                  type: 'button',
                  className: 'mpv3-search-history-clear',
                  onMouseDown: function (event) { event.preventDefault() },
                  onClick: clearHistory,
                },
                t('p3.clearSearchHistory'),
              ),
            ),
            h(
              'div',
              { className: 'mpv3-search-history-chips' },
              history.map(function (text) {
                return h(
                  'span',
                  { key: text, className: 'mpv3-search-history-chip' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'mpv3-search-history-chip-text',
                      title: text,
                      onMouseDown: function (event) { event.preventDefault() },
                      onClick: function () { pickHistory(text) },
                    },
                    text,
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'mpv3-search-history-chip-remove',
                      title: t('p3.removeSearchHistory'),
                      'aria-label': t('p3.removeSearchHistory'),
                      onMouseDown: function (event) { event.preventDefault() },
                      onClick: function (event) {
                        event.stopPropagation()
                        removeHistory(text)
                      },
                    },
                    icon('close', 11),
                  ),
                )
              }),
            ),
          )
        : null,
    ),
    h(IconButton, { icon: 'settings', size: 16, title: t('page.settings'), onClick: function () { pushLayer('settings') } }),
    contactOpen ? h(P3ContactDialog, { onClose: function () { setContactOpen(false) } }) : null,
  )
}

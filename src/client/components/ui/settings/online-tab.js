/**
 * 设置页「在线平台」页签：各平台登录状态、扫码入口与本地服务状态。
 *
 * 它自带一个头像助手（accountAvatar），
 * 其余依赖都是「当前在线状态」与导航表单草稿。
 */

// 用 Folia 平台行排序和状态。DSH 的 configured 也表示用户还没有填服务器地址，
// 只要有登录能力就要保留连接入口。宿主恢复账号时不要闪现登录或退出按钮。
function mpSettingsAccounts() {
  var rows = availableSources().filter(function (id) {
    return id !== 'local' && (supports(id, 'loginQr') || supports(id, 'loginPassword'))
  }).map(function (id) {
    var info = providerInfoOf(id)
    var checking = info.status === 'unknown' || info.hydration === 'loading'
    return {
      providerId: id, availability: { configured: true, reason: info.availability?.reason },
      status: checking ? 'unknown' : info.loggedIn ? 'authenticated' : 'anonymous',
      error: info.error,
    }
  })
  return mpLibraryTools().orderRows(rows, p3RouteStore.get().source)
}

/**
 * @param {{online: object, busy: boolean, navForm: object, navOpen: string, setNavOpen: Function}} deps
 */
function createOnlineTab(deps) {
  var online = deps.online
  var busy = deps.busy
  var navForm = deps.navForm
  var navOpen = deps.navOpen
  var setNavOpen = deps.setNavOpen

  function accountAvatar(info) {
    if (info.avatarUrl) {
      return h('img', {
        className: 'mp-account-avatar',
        src: API + 'online/cover?url=' + encodeURIComponent(info.avatarUrl),
        alt: '',
      })
    }
    return h('span', { className: 'mp-account-avatar is-fallback' }, (info.nickname || '?').slice(0, 1))
  }

  function onlineTab() {
    var providers = online.providers || {}
    var rows = mpSettingsAccounts()
    var loading = online.providersPhase === 'loading'
    var statusOf = mpLibraryTools().rowStatus
    var logged = rows.filter(function (row) { return statusOf(row) === 'signed-in' }).length
    function accountState(status) {
      if (status === 'signed-in') return t('online.loggedIn')
      if (status === 'checking') return t('online.checking')
      if (status === 'ran-out') return t('login.rowRanOut')
      return t('online.loggedOut')
    }
    function providerLabel(provider) {
      return sourceLabelOf(provider)
    }
    /**
     * Navidrome / Subsonic: a URL + credential form instead of a QR flow.
     * The password only travels once, to be traded for a salted token.
     */
    function navidromeCard(info, status, form, open, setOpen) {
      var provider = form.provider || 'navidrome'
      var fn = provider === 'fnmusic'
      var busy = form.phase === 'loading'
      return h(
        'div',
        { key: provider, 'data-setting': 'provider:' + provider, className: cx('mp-online-card', 'is-navidrome', status === 'signed-in' && 'is-logged', open && status !== 'signed-in' && status !== 'checking' && 'is-expanded') },
        h(
          'div',
          { className: 'mp-online-card-head' },
          // Official logo, verbatim and unmodified (navidrome.org/brand allows
          // it for a server-connection screen). Sized to match the other
          // provider logos rather than above them, as the guidelines require.
          h('span', { className: 'mp-online-logo', title: sourceLabelOf(provider) }, providerLogo(provider, 38)),
          h(
            'div',
            { className: 'mp-online-title' },
            h('div', { className: 'mp-online-name' }, sourceLabelOf(provider)),
            h(
              'div',
              { className: 'mp-online-state' },
              accountState(status),
            ),
          ),
        ),
        status === 'checking' ? h(Spinner) : status === 'signed-in'
          ? h(
              'div',
              { className: 'mp-online-body' },
              h(
                'div',
                { className: 'mp-online-meta' },
                h('strong', { className: 'mp-online-nick' }, info.nickname || info.username || t('online.loggedIn')),
                info.server ? h('span', { className: 'mp-online-hint-text' }, info.server) : null,
                h(
                  'span',
                  { className: 'mp-online-hint-text' },
                  fn ? t('online.fnMusicConnected') : t(info.nativeSongs === true ? 'online.navidromeNativeOn' : 'online.navidromeNativeOff'),
                ),
              ),
              h(IconButton, {
                icon: 'logout',
                size: 15,
                title: t('online.logout'),
                onClick: function () {
                  form.reset()
                  void logoutProvider(provider)
                },
              }),
            )
          : open !== true
            ? h(
                'div',
                { className: 'mp-online-body is-out mp-navidrome-body is-compact' },
                h(Button, {
                  variant: 'outline',
                  icon: 'server',
                  title: fn ? t('online.fnMusicHint') : t('online.navidromeCompactHint'),
                  'aria-label': providerLabel(provider) + ' · ' + t('online.navidromeConnect'),
                  className: 'mp-online-connect-btn',
                  onClick: function (event) {
                    var row = event.currentTarget.closest('.mp-online-card')
                    setOpen(true)
                    requestAnimationFrame(function () {
                      if (!row || !row.isConnected || !row.offsetHeight) return
                      var address = row.querySelector('input[type=url]')
                      if (!address) return
                      address.focus({ preventScroll: true })
                      var body = row.closest('.mp-sheet-body')
                      var head = body.querySelector('.mp-set-page-head')
                      body.scrollTop += row.getBoundingClientRect().top - head.getBoundingClientRect().bottom - 8
                    })
                  },
                  children: t('online.navidromeConnect'),
                }),
              )
            : h(
              'div',
              { className: 'mp-online-body is-out mp-navidrome-body' },
              h('span', { className: 'mp-online-hint-text' }, fn ? t('online.fnMusicHint') : t('online.navidromeHint')),
              h(KitInput, {
                type: 'url',
                placeholder: fn ? t('online.fnMusicAddress') : t('online.navidromeServerPlaceholder'),
                label: fn ? t('online.fnMusicAddress') : t('online.navidromeServerPlaceholder'),
                value: form.server,
                disabled: busy,
                onChange: function (value) {
                  form.setServer(value)
                },
              }),
              h(KitInput, {
                type: 'text',
                placeholder: t('online.navidromeUser'),
                label: t('online.navidromeUser'),
                value: form.username,
                disabled: busy,
                onChange: function (value) {
                  form.setUsername(value)
                },
              }),
              h(KitInput, {
                type: 'password',
                placeholder: t('online.navidromePassword'),
                label: t('online.navidromePassword'),
                value: form.password,
                disabled: busy,
                onChange: function (value) {
                  form.setPassword(value)
                },
              }),
              fn ? null : h(
                'div',
                {
                  className: 'mp-online-hint-text',
                  style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' },
                },
                h('span', null, t('online.navidromeKeep')),
                h(Switch, {
                  value: form.keepPassword === true,
                  label: t('online.navidromeKeep'),
                  disabled: busy,
                  onChange: function (next) {
                    form.setKeepPassword(next === true)
                  },
                }),
              ),
              form.keepPassword === true
                ? h('span', { className: 'mp-online-hint-text' }, t('online.navidromeKeepWarn'))
                : null,
              form.error !== ''
                ? h('span', { className: 'mp-online-error' }, form.error)
                : form.notice !== ''
                  ? h('span', { className: 'mp-online-ok' }, form.notice)
                  : null,
              h(
                'div',
                { className: 'mp-navidrome-footer' },
                h(Button, {
                  variant: 'ghost',
                  onClick: function () {
                    setOpen(false)
                  },
                  children: t('online.navidromeCollapse'),
                }),
                h(Button, {
                  variant: 'primary',
                  icon: 'checkCircle',
                  disabled: busy,
                  onClick: function () {
                    void form.connect()
                  },
                  children: busy ? t('online.navidromeConnecting') : t('online.navidromeConnect'),
                }),
              ),
            ),
      )
    }

    function card(row) {
      var provider = row.providerId
      var info = providers[provider] || {}
      var status = statusOf(row)
      // Navidrome signs in with credentials, not a QR code, so it gets its own
      // body instead of the shared "scan to sign in" branch below.
      if (provider === 'fnmusic') return navidromeCard(info, status, deps.fnForm, deps.fnPair[0], deps.fnPair[1])
      if (provider === 'navidrome') return navidromeCard(info, status, navForm, navOpen, setNavOpen)
      return h(
        'div',
        { key: provider, 'data-setting': 'provider:' + provider, className: cx('mp-online-card', 'is-' + provider, status === 'signed-in' && 'is-logged') },
        h(
          'div',
          { className: 'mp-online-card-head' },
          h('span', { className: 'mp-online-logo' }, providerLogo(provider, 38)),
          h(
            'div',
            { className: 'mp-online-title' },
            h('div', { className: 'mp-online-name' }, providerLabel(provider)),
            h(
              'div',
              { className: 'mp-online-state' },
              accountState(status),
            ),
          ),
        ),
        status === 'signed-in'
          ? h(
              'div',
              { className: 'mp-online-body' },
              accountAvatar(info),
              h(
                'div',
                { className: 'mp-online-meta' },
                h('strong', {
                  className: 'mp-online-nick',
                  title: info.nickname || (provider === 'qq' ? t('online.qqAccount') : t('online.loggedIn')),
                }, info.nickname || (provider === 'qq' ? t('online.qqAccount') : t('online.loggedIn'))),
                info.accountId
                  ? h('span', { className: 'mp-online-id', title: 'ID ' + info.accountId }, 'ID ' + info.accountId)
                  : null,
                info.vip === true ? h('span', { className: 'mp-online-vip' }, 'VIP') : null,
              ),
              h(IconButton, {
                icon: 'logout',
                size: 15,
                title: t('online.logout'),
                onClick: function () {
                  void logoutProvider(provider)
                },
              }),
            )
          : status === 'checking'
            ? h('span', { title: t('online.checkingHint') }, h(Spinner))
            : h(
                'div',
                { className: 'mp-online-body is-out' },
                h(Button, {
                  variant: 'outline',
                  title: t('online.accountHint'),
                  'aria-label': providerLabel(provider) + ' · ' + t('online.login'),
                  icon: 'qr',
                  onClick: function () {
                    pushLayer('login', { provider: provider })
                  },
                  children: t('online.login'),
                }),
              ),
      )
    }
    var accounts = rows.length
      ? h('div', { className: 'mp-online-grid' }, rows.map(card))
      : h('div', { className: 'mp-online-empty', role: 'status' },
          loading ? h(Spinner) : null,
          h('span', null, t(loading ? 'p3.refreshOnline' : 'online.noAccounts')),
          loading ? null : h(Button, { icon: 'refresh', onClick: function () { void loadProviders() } }, t('p3.retry')))
    return [
      settingsPageHead('settings.tabOnline', rows.length ? t('online.loggedCount', { n: logged, total: rows.length }) : null),
      h(SettingsNowPlayingCard, { key: 'now-playing' }),
      settingsGroup('accounts', 'online.groupAccounts', accounts, rows.length ? t('online.settingsHint') : null),
      h(LxMusicSettings, { key: 'lxmusic' }),
    ]
  }


  return { tab: onlineTab, accountAvatar: accountAvatar }
}

/**
 * 设置页「在线平台」页签：各平台登录状态、扫码入口与本地服务状态。
 *
 * 它自带一个头像助手（accountAvatar），
 * 其余依赖都是「当前在线状态」与导航表单草稿。
 */

// 搜索和实际卡片都只列出宿主已注册、支持登录的平台。
function mpSettingsProviders() {
  return availableSources().filter(function (provider) {
    return provider !== 'local' && (supports(provider, 'loginQr') || supports(provider, 'loginPassword'))
  })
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
    var ids = mpSettingsProviders()
    var logged = ids.filter(function (provider) {
      return providers[provider] && providers[provider].loggedIn === true
    }).length
    function providerLabel(provider) {
      return sourceLabelOf(provider)
    }
    /**
     * Navidrome / Subsonic: a URL + credential form instead of a QR flow.
     * The password only travels once, to be traded for a salted token.
     */
    function navidromeCard(info, form, open, setOpen) {
      var provider = form.provider || 'navidrome'
      var fn = provider === 'fnmusic'
      var busy = form.phase === 'loading'
      return h(
        'div',
        { key: provider, 'data-setting': 'provider:' + provider, className: cx('mp-online-card', 'is-navidrome', info.loggedIn === true && 'is-logged', open === true && info.loggedIn !== true && 'is-expanded') },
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
              info.loggedIn === true ? t('online.loggedIn') : t('online.loggedOut'),
            ),
          ),
        ),
        info.loggedIn === true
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
                h('span', { className: 'mp-online-hint-text' }, fn ? t('online.fnMusicHint') : t('online.navidromeCompactHint')),
                h(Button, {
                  variant: 'primary',
                  icon: 'server',
                  className: 'mp-online-connect-btn',
                  onClick: function () {
                    setOpen(true)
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

    function card(provider) {
      var info = providers[provider] || {}
      var checking = info.status === 'unknown' || info.hydration === 'loading'
      // Navidrome signs in with credentials, not a QR code, so it gets its own
      // body instead of the shared "scan to sign in" branch below.
      if (provider === 'fnmusic') return navidromeCard(info, deps.fnForm, deps.fnPair[0], deps.fnPair[1])
      if (provider === 'navidrome') return navidromeCard(info, navForm, navOpen, setNavOpen)
      return h(
        'div',
        { key: provider, 'data-setting': 'provider:' + provider, className: cx('mp-online-card', 'is-' + provider, info.loggedIn === true && 'is-logged') },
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
              info.loggedIn === true ? t('online.loggedIn') : checking ? t('online.checking') : t('online.loggedOut'),
            ),
          ),
        ),
        info.loggedIn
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
          : checking
            ? h(
                'div',
                { className: 'mp-online-body is-out' },
                h('span', { className: 'mp-online-hint-text' }, t('online.checkingHint')),
              )
            : h(
                'div',
                { className: 'mp-online-body is-out' },
                h('span', { className: 'mp-online-hint-text' }, t('online.accountHint')),
                h(Button, {
                  variant: 'primary',
                  icon: 'qr',
                  onClick: function () {
                    pushLayer('login', { provider: provider })
                  },
                  children: t('online.login'),
                }),
              ),
      )
    }
    return [
      settingsPageHead('v2.online', t('online.loggedCount', { n: logged, total: ids.length })),
      h(SettingsNowPlayingCard, { key: 'now-playing' }),
      h(LxMusicSettings, { key: 'lxmusic' }),
      h('div', { key: 'accounts-head', 'data-setting': 'online.groupAccounts', className: 'mp-set-label' }, t('online.groupAccounts')),
      h('div', { key: 'grid', className: 'mp-online-grid' }, ids.map(card)),
      h(
        'div',
        { key: 'hint', className: 'mp-online-foot' },
        icon('info', 13),
        h('span', null, t('online.settingsHint')),
      ),
    ]
  }


  return { tab: onlineTab, accountAvatar: accountAvatar }
}

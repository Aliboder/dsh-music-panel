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
  function storageBytes(keys) {
    var total = 0
    if (typeof window === 'undefined' || !window.localStorage) return total
    for (var index = 0; index < keys.length; index += 1) {
      try {
        var raw = window.localStorage.getItem(keys[index])
        if (raw !== null) total += raw.length * 2
      } catch (error) {
        /* private mode */
      }
    }
    return total
  }

  function clearStorageKeys(keys) {
    if (typeof window === 'undefined' || !window.localStorage) return
    for (var index = 0; index < keys.length; index += 1) {
      try {
        window.localStorage.removeItem(keys[index])
      } catch (error) {
        /* private mode */
      }
    }
  }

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
    // Only platforms that declare a sign-in flow get a card here; the list comes
    // from whatever the host registered, so a new platform needs no client edit.
    var ids = availableSources().filter(function (provider) {
      return provider !== 'local' && (supports(provider, 'loginQr') || supports(provider, 'loginPassword'))
    })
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
      var busy = form.phase === 'loading'
      return h(
        'div',
        { key: 'navidrome', className: cx('mp-online-card', 'is-navidrome', info.loggedIn === true && 'is-logged', open === true && info.loggedIn !== true && 'is-expanded') },
        h(
          'div',
          { className: 'mp-online-card-head' },
          // Official logo, verbatim and unmodified (navidrome.org/brand allows
          // it for a server-connection screen). Sized to match the other
          // provider logos rather than above them, as the guidelines require.
          h('span', { className: 'mp-online-logo', title: 'Navidrome' }, providerLogo('navidrome', 38)),
          h(
            'div',
            { className: 'mp-online-title' },
            h('div', { className: 'mp-online-name' }, t('online.providerNavidrome')),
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
                  t(info.nativeSongs === true ? 'online.navidromeNativeOn' : 'online.navidromeNativeOff'),
                ),
              ),
              h(IconButton, {
                icon: 'logout',
                size: 15,
                title: t('online.logout'),
                onClick: function () {
                  form.reset()
                  void logoutProvider('navidrome')
                },
              }),
            )
          : open !== true
            ? h(
                'div',
                { className: 'mp-online-body is-out mp-navidrome-body is-compact' },
                h('span', { className: 'mp-online-hint-text' }, t('online.navidromeCompactHint')),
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
              h('span', { className: 'mp-online-hint-text' }, t('online.navidromeHint')),
              h(KitInput, {
                type: 'url',
                placeholder: t('online.navidromeServerPlaceholder'),
                label: t('online.navidromeServerPlaceholder'),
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
              h(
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
      if (provider === 'navidrome') return navidromeCard(info, navForm, navOpen, setNavOpen)
      return h(
        'div',
        { key: provider, className: cx('mp-online-card', 'is-' + provider, info.loggedIn === true && 'is-logged') },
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
      h('div', { key: 'accounts-head', className: 'mp-set-label' }, t('online.groupAccounts')),
      h('div', { key: 'grid', className: 'mp-online-grid' }, ids.map(card)),
      h(
        'div',
        { key: 'hint', className: 'mp-online-foot' },
        icon('info', 13),
        h('span', null, t('online.settingsHint')),
      ),
    ]
  }

  function libraryTab() {
    var config = library.config || { roots: [], hiddenRoots: [], depth: 4 }
    var roots = Array.isArray(config.roots) ? config.roots : []
    var hiddenRoots = Array.isArray(config.hiddenRoots) ? config.hiddenRoots : []
    var scanning = library.phase === 'loading'
    function setRootVisible(root, visible) {
      var next = hiddenRoots.slice()
      var at = next.indexOf(root)
      if (visible && at >= 0) next.splice(at, 1)
      if (!visible && at < 0) next.push(root)
      void saveConfig({ hiddenRoots: next })
    }
    function removeRoot(root) {
      pushLayer('confirm', {
        title: t('page.delete'),
        text: t('settings.removeConfirm'),
        onConfirm: function () {
          var next = roots.filter(function (item) {
            return item !== root
          })
          void saveConfig({ roots: next })
        },
      })
    }
    function rescan() {
      if (scanning) return
      void loadLibrary(true)
      showToast(t('page.scanning'))
    }
    var folderRows =
      roots.length === 0
        ? [h('div', { key: 'empty', className: 'mp-set-empty-card' }, t('v2.noTracksHint'))]
        : roots.map(function (root) {
            var hidden = hiddenRoots.indexOf(root) >= 0
            return h(
              'div',
              { key: root, className: cx('mp-root-row', hidden && 'is-hidden') },
              h('span', { className: 'mp-root-icon' }, icon('folder', 16)),
              h(
                'div',
                { className: 'mp-root-main' },
                h('div', { className: 'mp-root-path', title: root }, root),
                h('div', { className: 'mp-root-state' }, hidden ? t('v2.folderHidden') : t('v2.folderVisible')),
              ),
              h(
                'div',
                { className: 'mp-root-actions' },
                h(Switch, {
                  value: !hidden,
                  label: hidden ? t('v2.folderHidden') : t('v2.folderVisible'),
                  onChange: function (visible) {
                    setRootVisible(root, visible)
                  },
                }),
                h(IconButton, {
                  icon: 'trash',
                  size: 15,
                  title: t('page.delete'),
                  onClick: function () {
                    removeRoot(root)
                  },
                }),
              ),
            )
          })
    return [
      settingsPageHead(
        'v2.library',
        t('settings.scannedTracks', { n: (library.tracks || []).length })
          + ((library.warnings || []).length > 0
            ? ' · ' + t('settings.scanWarnings', { n: library.warnings.length })
            : '')
          + (library.truncated === true ? ' · ' + t('page.truncated') : ''),
      ),
      h(
        'section',
        { key: 'folders', className: 'mp-set-card' },
        h(
          'div',
          { className: 'mp-set-card-head' },
          h('div', { className: 'mp-set-card-title' }, icon('folder', 13), t('settings.foldersTitle')),
          h(Button, {
            variant: 'ghost',
            icon: 'refresh',
            disabled: scanning,
            onClick: rescan,
            children: scanning ? t('page.scanning') : t('page.refresh'),
          }),
        ),
        h('div', { className: 'mp-set-card-body' }, folderRows),
        h(
          'div',
          { className: 'mp-root-add' },
          h(KitInput, {
            value: rootDraft,
            placeholder: 'D:\\Music',
            label: t('settings.addFolder'),
            onChange: function (value) {
              setRootDraft(value)
            },
            onKeyDown: function (event) {
              if (event.key === 'Enter') addRoot()
            },
          }),
          h(
            Button,
            { variant: 'ghost', icon: 'folder', onClick: function () { pushLayer('folderPicker') } },
            t('v2.folderBrowse'),
          ),
          h(Button, {
            variant: 'primary',
            icon: 'plus',
            disabled: busy || rootDraft.trim() === '',
            onClick: addRoot,
            children: t('settings.addFolderAction'),
          }),
        ),
      ),
      h(
        'section',
        { key: 'scan', className: 'mp-set-card' },
        h(
          'div',
          { className: 'mp-set-card-head' },
          h('div', { className: 'mp-set-card-title' }, icon('settings', 13), t('settings.scanSettings')),
        ),
        h(
          'div',
          { className: 'mp-set-card-body' },
          h(
            SetRow,
            { key: 'depth', label: t('settings.depth'), desc: t('settings.depthHint') },
            h(KitSelect, {
              value: String(config.depth === undefined ? 4 : config.depth),
              label: t('settings.depth'),
              options: [0, 1, 2, 3, 4, 5, 6].map(function (n) {
                return { value: String(n), label: String(n) }
              }),
              onChange: function (value) {
                void saveConfig({ depth: Number(value) })
              },
            }),
          ),
          h('div', { className: 'mp-set-hint-line' }, t('settings.formatsHint')),
        ),
      ),
      h(
        'section',
        { key: 'trash', className: 'mp-set-card' },
        h(
          'div',
          { className: 'mp-set-card-head' },
          h('div', { className: 'mp-set-card-title' }, icon('trash', 13), t('v2.trash')),
          h(Button, { variant: 'ghost', icon: 'trash', onClick: function () { pushLayer('trash', {}) } }, t('settings.openTrash')),
        ),
        h('div', { className: 'mp-set-card-body' }, h('p', { className: 'mp-set-desc' }, t('v2.trashHint'))),
      ),
    ]
  }

  function addRoot() {
    var value = rootDraft.trim()
    if (value === '' || busy) return
    var config = library.config || { roots: [] }
    var roots = Array.isArray(config.roots) ? config.roots.slice() : []
    if (roots.indexOf(value) >= 0) return
    roots.push(value)
    setBusy(true)
    saveConfig({ roots: roots }).then(function (ok) {
      setBusy(false)
      if (ok) {
        setRootDraft('')
        showToast(t('settings.foldersAdded', { n: roots.length }))
      }
    })
  }

  function cacheTab() {
    // Sizes below are read fresh each render; clearing localStorage rows bumps storageTick.
    void storageTick
    var config = library.config || {}
    var stats = cache || { songs: 0, files: 0, bytes: 0, categories: { audio: { files: 0, bytes: 0 }, cover: { files: 0, bytes: 0 } } }
    var dataStats = data || { files: 0, bytes: 0, categories: [] }
    var categories = Array.isArray(dataStats.categories) ? dataStats.categories : []
    function categoryBytes(id) {
      for (var index = 0; index < categories.length; index += 1) {
        if (categories[index].id === id) return Number(categories[index].bytes) || 0
      }
      return 0
    }
    var audioBytes = Number(stats.categories && stats.categories.audio && stats.categories.audio.bytes) || 0
    var coverBytes = Number(stats.categories && stats.categories.cover && stats.categories.cover.bytes) || 0
    var playlistsBytes = categoryBytes('favorites') + categoryBytes('playlists')
    var lyricClientKeys = ['lyric_timeline_offsets', 'lyric_segmentations']
    var lyricsBytes = categoryBytes('lyrics') + storageBytes(lyricClientKeys)
    var profileBytes = storageBytes(['music.profile.v1'])
    var balanceBytes = storageBytes(['music.balance.v1'])
    var limitGb = prefs.onlineCacheLimitGb === undefined ? 5 : Number(prefs.onlineCacheLimitGb)
    var limitOptions = [
      { value: '1', label: '1 GB' },
      { value: '2', label: '2 GB' },
      { value: '5', label: '5 GB' },
      { value: '10', label: '10 GB' },
      { value: '20', label: '20 GB' },
      { value: '50', label: '50 GB' },
      { value: '0', label: t('data.cacheNoLimit') },
    ]
    var cacheDir = library.cacheDir || library.defaultCacheDir || ''
    var customCache = typeof config.cacheDir === 'string' && config.cacheDir !== ''

    function refreshStorage() {
      getJson(API + 'online/cache').then(function (body) { setCache(body) }).catch(function () { setCache(null) })
      getJson(API + 'data').then(function (body) { setData(body) }).catch(function () { setData(null) })
      void loadConfig()
      setStorageTick(function (value) { return value + 1 })
    }

    function clearHostCategory(category) {
      return postJson(API + 'data/clear', { category: category })
    }

    function clearCacheCategory(category) {
      return postJson(API + 'online/cache', { category: category })
    }

    function runClear(run) {
      Promise.resolve().then(run).then(function () {
        showToast(t('data.cacheCleared'))
        refreshStorage()
      }).catch(function (error) {
        showToast(errorText(error))
      })
    }

    function confirmClear(titleKey, textKey, run) {
      pushLayer('confirm', {
        title: t(titleKey),
        text: t(textKey),
        onConfirm: function () {
          runClear(run)
        },
      })
    }

    function clearPlaylistsData() {
      runClear(function () {
        return Promise.all([clearHostCategory('favorites'), clearHostCategory('playlists')]).then(function () {
          void loadLibrary(false)
          void loadFavorites()
          void loadPlaylists()
        })
      })
    }

    function clearLyricClient() {
      if (typeof clearLyricClientCaches === 'function') {
        clearLyricClientCaches()
        return
      }
      clearStorageKeys(lyricClientKeys)
    }

    function clearLyricsData() {
      runClear(function () {
        return clearHostCategory('lyrics').then(function () {
          clearLyricClient()
        })
      })
    }

    function clearCoverData() {
      runClear(function () {
        return clearCacheCategory('cover')
      })
    }

    function clearAudioData() {
      runClear(function () {
        return clearCacheCategory('audio')
      })
    }

    function clearProfileData() {
      runClear(function () {
        if (typeof clearProfileStore === 'function') clearProfileStore()
        else clearStorageKeys(['music.profile.v1'])
      })
    }

    function clearBalanceData() {
      runClear(function () {
        if (typeof clearBalanceStore === 'function') clearBalanceStore()
        else clearStorageKeys(['music.balance.v1'])
      })
    }

    function clearAllDetails() {
      runClear(function () {
        return Promise.all([
          clearHostCategory('favorites'),
          clearHostCategory('playlists'),
          clearHostCategory('lyrics'),
          clearCacheCategory('cover'),
          clearCacheCategory('audio'),
        ]).then(function () {
          clearLyricClient()
          if (typeof clearProfileStore === 'function') clearProfileStore()
          else clearStorageKeys(['music.profile.v1'])
          if (typeof clearBalanceStore === 'function') clearBalanceStore()
          else clearStorageKeys(['music.balance.v1'])
          void loadLibrary(false)
          void loadFavorites()
          void loadPlaylists()
        })
      })
    }

    function exportLyrics() {
      if (busy) return
      setBusy(true)
      postJson(API + 'data/export-lyrics', {})
        .then(function (body) {
          setBusy(false)
          if (!body || !body.count) {
            showToast(t('data.exportEmpty'))
            return
          }
          showToast(t('data.exportDone', { n: body.count }))
          void revealHostDir('exports')
        })
        .catch(function (error) {
          setBusy(false)
          showToast(errorText(error))
        })
    }

    function clearButton(onClick) {
      return h(Button, { variant: 'ghost', icon: 'trash', onClick: onClick }, t('data.cacheClear'))
    }

    function detailRow(key, label, bytes, actions) {
      return h(
        SetRow,
        { key: 'detail-' + key, label: label },
        h('span', { className: 'mp-data-size' }, fmtBytes(bytes)),
        actions,
      )
    }

    var mediaRows = [
      h(
        SetRow,
        { key: 'cache-enable', label: t('data.cacheEnable'), desc: t('data.cacheEnableDesc') },
        h(Switch, {
          value: prefs.onlineCacheEnabled === true,
          onChange: function (value) {
            patchPrefs({ onlineCacheEnabled: value })
          },
        }),
      ),
      h(
        SetRow,
        {
          key: 'cache-dir',
          label: t('data.cacheDir'),
          desc: t(customCache ? 'data.cacheDirCustom' : 'data.cacheDirDefault'),
        },
        h('span', { className: 'mp-data-path', title: cacheDir }, cacheDir || t('data.cacheDirUnset')),
        h(IconButton, {
          icon: 'folder',
          size: 15,
          title: t('data.cacheDirOpen'),
          onClick: function () {
            void revealHostDir('cache')
          },
        }),
        h(
          Button,
          {
            variant: 'ghost',
            onClick: function () {
              pushLayer('folderPicker', { mode: 'cacheDir' })
            },
          },
          t('data.cacheDirPick'),
        ),
      ),
      h(
        SetRow,
        { key: 'cache-limit', label: t('data.cacheLimit'), desc: t('data.cacheLimitDesc') },
        h(KitSelect, {
          value: String(limitGb),
          label: t('data.cacheLimit'),
          options: limitOptions,
          onChange: function (value) {
            patchPrefs({ onlineCacheLimitGb: Number(value) })
          },
        }),
      ),
      h(
        SetRow,
        { key: 'cache-songs', label: t('data.cacheSongs'), desc: t('data.cacheSongsDesc') },
        h('span', { className: 'mp-data-size' }, t('data.cacheSongsValue', {
          songs: stats.songs || 0,
          size: fmtBytes(stats.bytes || 0),
        })),
      ),
    ]

    var detailRows = [
      detailRow('playlists', t('data.rowPlaylists'), playlistsBytes, clearButton(function () {
        confirmClear('data.clearPlaylistsTitle', 'data.clearPlaylistsText', clearPlaylistsData)
      })),
      detailRow('lyrics', t('data.rowLyrics'), lyricsBytes, [
        h(Button, { key: 'export', variant: 'ghost', icon: 'download', disabled: busy, onClick: exportLyrics }, t('data.rowLyricsExport')),
        clearButton(function () {
          confirmClear('data.clearLyricsTitle', 'data.clearLyricsText', clearLyricsData)
        }),
      ]),
      detailRow('cover', t('data.rowCover'), coverBytes, clearButton(function () {
        confirmClear('data.clearCoverTitle', 'data.clearCoverText', clearCoverData)
      })),
      detailRow('audio', t('data.rowAudio'), audioBytes, clearButton(function () {
        confirmClear('data.clearAudioTitle', 'data.clearAudioText', clearAudioData)
      })),
      detailRow('profile', t('data.rowProfile'), profileBytes, clearButton(function () {
        confirmClear('data.clearProfileTitle', 'data.clearProfileText', clearProfileData)
      })),
      detailRow('balance', t('data.rowBalance'), balanceBytes, clearButton(function () {
        confirmClear('data.clearBalanceTitle', 'data.clearBalanceText', clearBalanceData)
      })),
    ]

    var watchRows = [
      h(
        SetRow,
        { key: 'watch-folders', label: t('data.watchEnable'), desc: t('data.watchEnableDesc') },
        h(Switch, {
          value: config.watchFolders === true,
          onChange: function (value) {
            void saveHostConfig({ watchFolders: value })
          },
        }),
      ),
    ]

    var backupRows = [
      h(
        SetRow,
        { key: 'backup-row', label: t('data.backupRow'), desc: t('data.backupDesc') },
        h(
          Button,
          {
            variant: 'ghost',
            onClick: function () {
              setBackupOpen(true)
            },
          },
          t('data.backupOpen'),
        ),
      ),
    ]

    return [
      settingsPageHead('v2.dataTab'),
      settingsGroup('mediaCache', 'data.groupMedia', mediaRows),
      settingsGroup(
        'cacheDetails',
        'data.groupDetails',
        detailRows,
        null,
        h(
          Button,
          {
            variant: 'ghost',
            onClick: function () {
              confirmClear('data.clearAllTitle', 'data.clearAllText', clearAllDetails)
            },
          },
          t('data.clearAll'),
        ),
      ),
      settingsGroup('watch', 'data.groupWatch', watchRows),
      settingsGroup('backup', 'data.groupBackup', backupRows),
      h('div', { key: 'reset-head', className: 'mp-set-label' }, t('data.groupDanger')),
      h(
        'div',
        { key: 'danger', className: 'mp-data-danger' },
        h('div', { className: 'mp-data-danger-title' }, t('data.resetTitle')),
        h('p', { className: 'mp-data-danger-desc' }, t('data.resetHint')),
        h(
          Button,
          {
            variant: 'primary',
            className: 'mp-data-danger-btn',
            onClick: function () {
              setResetStage(1)
            },
          },
          t('data.resetAction'),
        ),
      ),
      backupDialog(),
    ]
  }

  return {
    refreshOutputDevices: refreshOutputDevices,
    clearPluginLocalStorage: clearPluginLocalStorage,
    clearAllData: clearAllData,
    resetDialog: resetDialog,
    patchPrefs: patchPrefs,
    lyricFilterPresets: lyricFilterPresets,
    toggleLyricFilterPreset: toggleLyricFilterPreset,
    perfSummary: perfSummary,
    runPerfCheck: runPerfCheck,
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
    lyricsTab: lyricsTab,
    lyricOffsetDialog: lyricOffsetDialog,
    lyricFilterDialog: lyricFilterDialog,
    accountAvatar: accountAvatar,
    onlineTab: onlineTab,
    libraryTab: libraryTab,
    addRoot: addRoot,
    cacheTab: cacheTab,
    exportBackup: exportBackup,
    pickBackupFile: pickBackupFile,
    readBackupFile: readBackupFile,
    backupDialog: backupDialog,
  }
}

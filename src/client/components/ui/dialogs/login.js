/**
 * Split from src/client/components/ui/dialogs.js.
 */
function LoginDialog(props) {
  var onlineState = useStore(onlineStore)
  var initial = props.layer.props.provider || 'netease'
  var selectedPair = useState(initial)
  var provider = selectedPair[0]
  var setProvider = selectedPair[1]
  var runPair = useState({ mode: props.layer.props.mode || '', seq: 0 })
  var run = runPair[0]
  var setRun = runPair[1]
  var qrPair = useState(null)
  var qr = qrPair[0]
  var setQr = qrPair[1]
  var statusPair = useState('waiting')
  var status = statusPair[0]
  var setStatus = statusPair[1]
  var errorPair = useState('')
  var error = errorPair[0]
  var setError = errorPair[1]
  var [syncing, setSyncing] = useState({})
  var servicePair = useState(null)
  var service = servicePair[0]
  var setService = servicePair[1]
  var expiresAtRef = useRef(0)
  var scannedAtRef = useRef(0)
  var finishedRef = useRef(false)
  var providerInfo = (onlineState.providers || {})[provider] || {}
  var providerKnown = Object.prototype.hasOwnProperty.call(onlineState.providers || {}, provider)
  var signedIn = providerInfo.loggedIn === true
  // Folia keeps server connections (Navidrome) in Settings; this window is for the
  // online platforms that sign in with a QR code.
  var providers = availableSources().filter(function (id) {
    return id !== 'local' && supports(id, 'loginQr')
  })

  useEffect(
    function () {
      void loadProviders()
    },
    [],
  )

  useEffect(
    function () {
      var cancelled = false
      getJson(API + 'online/login/local-service?provider=' + encodeURIComponent(provider))
        .then(function (body) {
          if (!cancelled) setService(body.localService || null)
        })
        .catch(function () {
          if (!cancelled) setService(null)
        })
      return function () {
        cancelled = true
      }
    },
    [provider],
  )

  function restartService() {
    setService(function (previous) {
      return Object.assign({}, previous || {}, { restarting: true })
    })
    void postJson(API + 'online/login/local-service/restart', { provider: provider })
      .then(function (body) {
        setService(body.localService || null)
        retry(run.mode)
      })
      .catch(function (error) {
        setService(function (previous) {
          return Object.assign({}, previous || {}, { restarting: false, error: errorText(error) })
        })
      })
  }

  function selectProvider(id) {
    if (id === provider) return
    setProvider(id)
    setError('')
    setStatus('waiting')
    setQr(null)
    finishedRef.current = false
    expiresAtRef.current = 0
    scannedAtRef.current = 0
    setRun({ mode: '', seq: run.seq + 1 })
  }

  function cancel(key) {
    // Attempt-scoped: a window closing after a newer attempt started must only release
    // the QR it owns, never the newer one.
    var attemptKey = typeof key === 'string' && key !== '' ? key : (qr && qr.key) || ''
    void postJson(API + 'online/login/cancel', { provider: provider, key: attemptKey }).catch(function () {
      // The key may already have expired; closing the window is enough.
    })
  }

  function close() {
    cancel()
    popLayer()
  }

  function retry(nextMode) {
    setError('')
    setStatus('waiting')
    setQr(null)
    finishedRef.current = false
    expiresAtRef.current = 0
    scannedAtRef.current = 0
    setRun({ mode: nextMode || run.mode, seq: run.seq + 1 })
  }

  useEffect(
    function () {
      if (!providerKnown || signedIn) return undefined
      var cancelled = false
      var timer = null
      var polling = false
      var current = null

      function stop(nextStatus) {
        if (timer !== null) {
          clearTimeout(timer)
          timer = null
        }
        if (!cancelled) setStatus(nextStatus)
      }

      function expire() {
        stop('expired')
        cancel(current && current.key)
      }

      function schedule() {
        if (cancelled) return
        timer = setTimeout(poll, 2000)
      }

      function poll() {
        if (cancelled || polling || current === null) return
        if (expiresAtRef.current > 0 && Date.now() > expiresAtRef.current) {
          expire()
          return
        }
        if (scannedAtRef.current > 0 && Date.now() - scannedAtRef.current > 60 * 1000) {
          expire()
          return
        }
        polling = true
        checkProviderLogin(provider, current.key, current.mode || run.mode)
          .then(function (next) {
            if (cancelled) return
            if (next === 'success') {
              finishedRef.current = true
              stop('success')
              resetOnlineAccountData(onlineStore.get().providers[provider]?.loggedIn ? provider : null)
              // 外壳在当前账号确认后统一读取歌单，避免与恢复登录态并发。
              void loadProviders()
              showToast(t('online.loginSuccess'))
              popLayer()
              return
            }
            if (next === 'scanned') {
              if (scannedAtRef.current === 0) scannedAtRef.current = Date.now()
            } else if (next === 'waiting') {
              scannedAtRef.current = 0
            }
            setStatus(next)
            if (next === 'expired' || next === 'failed') {
              stop(next)
              cancel(current && current.key)
              return
            }
            schedule()
          })
          .catch(function (pollError) {
            if (cancelled) return
            if (pollError && pollError.body && pollError.body.error && pollError.body.error.code === 'LOGIN_STALE') {
              stop('failed')
              return
            }
            setError(errorText(pollError))
          })
          .finally(function () {
            polling = false
          })
      }

      startProviderLogin(provider, run.mode)
        .then(function (body) {
          if (cancelled) {
            // The window was closed while the key was being created.
            void postJson(API + 'online/login/cancel', { provider: provider, key: body.key }).catch(function () {})
            return
          }
          setQr(body)
          current = body
          expiresAtRef.current = Number(body.expiresAt) || 0
          scannedAtRef.current = 0
          schedule()
        })
        .catch(function (startError) {
          if (cancelled) return
          setError(errorText(startError))
          setStatus('failed')
        })
      return function () {
        cancelled = true
        if (timer !== null) clearTimeout(timer)
        // The key belongs to this attempt: after a refresh/newer start, releasing it is
        // harmless and the newer attempt is left untouched.
        if (!finishedRef.current) {
          void postJson(API + 'online/login/cancel', {
            provider: provider,
            key: current === null ? '' : current.key,
          }).catch(function () {})
        }
      }
    },
    [provider, run.mode, run.seq, providerKnown, signedIn],
  )

  var providerLabel = sourceLabelOf(provider)
  var failed = error !== '' || status === 'expired' || status === 'failed'
  var statusLabel =
    error !== ''
      ? error
      : status === 'scanned'
        ? t('online.statusscanned')
        : status === 'success'
          ? t('online.statussuccess')
          : status === 'expired'
            ? t('online.statusexpired')
            : status === 'failed'
              ? t('online.statusfailed')
              : t('online.statuswaiting')

  async function syncAccount() {
    if (!signedIn || syncing[provider]) return
    var session = onlineAccountSession(provider)
    setSyncing(function (previous) { return { ...previous, [provider]: true } })
    try {
      await postJson(API + 'online/account-sync', { provider: provider })
      await loadProviders(provider)
      if (!onlineSessionCurrent(session)) return
      refreshAccountLikedList(provider)
      showToast(t('online.syncDone'))
    } catch (syncError) {
      showToast(errorText(syncError))
    } finally {
      setSyncing(function (previous) { return { ...previous, [provider]: false } })
    }
  }

  function confirmLogout() {
    pushLayer('confirm', {
      title: t('p3.sourceLogoutTitle', { source: providerLabel }),
      text: t('p3.sourceLogoutHint'), warning: true, confirmLabel: t('p3.logout'),
      onConfirm: function () { void logoutProvider(provider) },
    })
  }

  // 汽水使用抖音授权，不能只用当前平台名拼接扫码提示。
  var loginNoteText =
    provider === 'qishui'
      ? t('online.loginNoteQishui')
      : provider === 'bodian'
        ? t('online.loginNoteBodian')
        : provider === 'kugou' || provider === 'kugouLite'
          ? t('online.loginNoteKugou')
          : t('online.qrDesc', { provider: providerLabel })

  function loginProviderItem(id) {
    var info = onlineState.providers[id] || {}
    var active = id === provider
    var state = info.loggedIn ? t('online.loggedIn') : t('online.loggedOut')
    var name = sourceLabelOf(id)
    return h(Button, {
      key: id, variant: 'ghost', size: 'md', className: 'mp-login-pro-item',
      'aria-pressed': active, 'aria-label': [name, state, info.loggedIn && info.nickname].filter(Boolean).join(' · '),
      onClick: function () { selectProvider(id) },
    },
      providerLogo(id, 30),
      h('span', { className: 'mp-login-pro-item-copy' },
        h('strong', null, name),
        h('small', null, (info.loggedIn && info.nickname) || state),
      ),
      h(KitStateDot, { state: info.loggedIn ? 'done' : 'idle' }),
    )
  }

  function navigateProviders(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!step && event.key !== 'Home' && event.key !== 'End') return
    var list = event.currentTarget.querySelectorAll('button')
    var index = Array.prototype.indexOf.call(list, event.target)
    if (index < 0) return
    event.preventDefault()
    var next = event.key === 'Home' ? 0 : event.key === 'End' ? list.length - 1 : (index + step + list.length) % list.length
    list[next].focus()
    selectProvider(providers[next])
  }

  var qrSrc = qr?.imageDataUrl || (qr?.url ? API + 'online/cover?provider=' + encodeURIComponent(provider) + '&url=' + encodeURIComponent(qr.url) : '')
  var connected = providers.filter(function (id) { return onlineState.providers[id]?.loggedIn }).length
  var Shield = hostComponent('IconShieldOutlineRegular')
  var title = t('online.groupAccounts')
  return h(KitModal, { headless: true, className: 'mp-login-window', title: title, onClose: close },
    h('div', { className: 'mp-login-pro' },
      h('aside', { className: 'mp-login-pro-rail' },
        h('div', { className: 'mp-login-pro-brand' },
          h('h2', null, title),
          h('span', null, t('online.loggedCount', { n: connected, total: providers.length }))),
        h('div', { className: 'mp-login-pro-list', role: 'group', 'aria-label': t('online.platforms'), onKeyDown: navigateProviders },
          providers.map(loginProviderItem)),
      ),
      h('div', { className: 'mp-login-pro-secure' },
        Shield ? h(Shield, { size: 15, 'aria-hidden': true }) : null, t('online.loginSecureNote')),
      h('section', { className: 'mp-login-pro-main', 'data-provider': provider, 'aria-label': providerLabel },
        h('header', { className: 'mp-login-pro-head' },
          providerLogo(provider, 24), h('strong', null, providerLabel),
          h(IconButton, { icon: 'x', title: t('v2.close'), size: 18, onClick: close })),
        signedIn ? h(LoginAccountView, {
          key: provider, provider: provider, account: providerInfo, busy: !!syncing[provider],
          onSync: syncAccount, onLogout: confirmLogout,
        }) : h('div', { className: 'mp-login-pro-scan' },
          h('div', { className: cx('mp-login-pro-qr', status === 'scanned' && 'is-scanned') },
            failed ? icon('warning', 36) : qrSrc
              ? h('img', { key: qr.key, src: qrSrc, alt: t('online.scanLogin'),
                  onError: function () { setError(t('online.statusfailed')) } })
              : h(Spinner)),
          h('div', { role: 'status', className: cx('mp-login-pro-status', failed && 'is-error') },
            failed ? statusLabel : !qrSrc ? t('online.qrLoading') : statusLabel),
          !failed ? h('p', null, loginNoteText) : null,
          h(Button, { variant: failed ? 'primary' : 'outline', size: 'md', icon: 'refresh',
            onClick: function () { retry(run.mode) } }, t('online.qrRefresh')),
        ),
      ),
    ),
  )
}

// 只展示账号。组件测试页也能传入样例数据，不会启动登录轮询。
function LoginAccountView(props) {
  var account = props.account
  var avatar = account.avatarUrl ? API + 'online/cover?url=' + encodeURIComponent(account.avatarUrl) : ''
  var [broken, setBroken] = useState('')
  var name = account.nickname || sourceLabelOf(props.provider)
  return h('div', { className: 'mp-login-pro-account' },
    h('div', { className: 'mp-login-pro-art', 'aria-hidden': true },
      h('svg', { viewBox: '0 0 500 120', preserveAspectRatio: 'none', fill: 'none', stroke: 'currentColor' },
        Array.from({ length: 13 }, function (_, i) {
          return h('path', { key: i, d: 'M0 ' + (63 - i) + ' C90 ' + (4 + i * 8) + ' 114 ' + (146 - i * 8) +
            ' 187 60 S304 ' + (28 + i * 5) + ' 356 60 S443 ' + (108 - i * 8) + ' 500 ' + (54 + i) })
        })),
      h('div', { className: 'mp-login-pro-avatar' },
        avatar && avatar !== broken
          ? h('img', { src: avatar, alt: '', onError: function () { setBroken(avatar) } })
          : providerLogo(props.provider, 54))),
    h('h3', { title: name }, name),
    h(KitTag, { tone: 'success' }, t('online.loggedIn')),
    h('div', { className: 'mp-login-pro-actions', 'aria-busy': props.busy },
      h(Button, { variant: 'primary', size: 'md', icon: 'refresh', onClick: props.onSync, disabled: props.busy },
        props.busy ? t('online.syncing') : t('online.syncAccount')),
      h(Button, { variant: 'outline', size: 'md', icon: 'logout', onClick: props.onLogout, disabled: props.busy }, t('p3.logout'))))
}

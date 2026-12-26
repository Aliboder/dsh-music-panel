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
  /** One provider mark in the switcher row; a dot marks accounts already signed in. */
  function syncAccount() {
    void postJson(API + 'online/account-sync', { provider: provider })
      .then(function () {
        return loadProviders(provider)
      })
      .then(function () {
        refreshAccountLikedList(provider)
        showToast(t('online.loginSuccess'))
      })
      .catch(function (error) {
        showToast(errorText(error))
      })
  }
  // Folia's provider-specific notes: Qishui's code is a Douyin authorization (scan it in
  // the Douyin app), and Bodian/Kugou name their own app. Everything else is generic.
  var loginTitleText =
    provider === 'qishui'
      ? t('online.loginTitleQishui')
      : provider === 'bodian'
        ? t('online.loginTitleBodian')
        : provider === 'kugou' || provider === 'kugouLite'
          ? t('online.loginTitleKugou')
          : t('online.loginTitle', { provider: providerLabel })
  var loginNoteText =
    provider === 'qishui'
      ? t('online.loginNoteQishui')
      : provider === 'bodian'
        ? t('online.loginNoteBodian')
        : provider === 'kugou' || provider === 'kugouLite'
          ? t('online.loginNoteKugou')
          : t('online.qrDesc', { provider: providerLabel })

  function loginProviderState(id) {
    var info = (onlineState.providers || {})[id] || {}
    if (info.loggedIn === true) return info.nickname ? t('online.loggedInAs', { name: info.nickname }) : t('online.loggedIn')
    return t('online.loggedOut')
  }
  function loginProviderItem(id) {
    var info = (onlineState.providers || {})[id] || {}
    var active = id === provider
    return h(
      'button',
      {
        key: 'provider-' + id,
        type: 'button',
        role: 'option',
        'aria-selected': active,
        className: cx('mp-login-pro-item', active && 'is-on', info.loggedIn === true && 'is-signed'),
        onClick: function () { selectProvider(id) },
      },
      h('span', { className: 'mp-login-pro-item-logo' }, providerLogo(id, 30)),
      h('span', { className: 'mp-login-pro-item-copy' },
        h('strong', null, sourceLabelOf(id)),
        h('small', null, info.loggedIn === true ? loginProviderState(id) : t('online.loggedOut')),
      ),
      info.loggedIn === true ? h('i', { className: 'mp-login-pro-item-dot', 'aria-hidden': 'true' }) : null,
    )
  }
  var qrSrc = qr ? (qr.imageDataUrl || (qr.url ? API + 'online/cover?provider=' + encodeURIComponent(provider) + '&url=' + encodeURIComponent(qr.url) : '')) : ''
  var signedUser = providerInfo || {}
  var accountSrc = signedUser.avatarUrl ? API + 'online/cover?url=' + encodeURIComponent(signedUser.avatarUrl) : ''
  var foliaBody = signedIn
    ? h('div', { className: 'mp-login-pro-account' },
        h('div', { className: 'mp-login-pro-avatar' },
          accountSrc ? h('img', { src: accountSrc, alt: '' }) : providerLogo(provider, 56),
          h('i', { className: 'mp-login-pro-avatar-dot', 'aria-hidden': 'true' }),
        ),
        h('h3', null, signedUser.nickname || providerLabel),
        h('p', null, t('online.loggedInAs', { name: signedUser.nickname || providerLabel })),
        h('div', { className: 'mp-login-pro-account-actions' },
          h(Button, { variant: 'primary', icon: 'refresh', onClick: syncAccount }, t('online.syncAccount')),
          h(Button, { variant: 'ghost', onClick: function () { void logoutProvider(provider) } }, t('online.logout')),
        ),
      )
    : h('div', { className: 'mp-login-pro-scan' },
        h('div', { className: cx('mp-login-pro-qr', status === 'scanned' && 'is-scanned') },
          qrSrc
            ? h('img', { src: qrSrc, alt: '', onError: function (event) { var img = event.currentTarget; if (img && img.getAttribute('data-direct') !== '1' && qr && qr.url) { img.setAttribute('data-direct', '1'); img.src = qr.url } } })
            : h('div', { className: 'mp-login-pro-qr-loading' }, h('span', { className: 'mp-login-spinner' }), h('span', null, t('online.qrLoading'))),
          h('span', { className: 'mp-login-pro-qr-corner tl' }), h('span', { className: 'mp-login-pro-qr-corner tr' }),
          h('span', { className: 'mp-login-pro-qr-corner bl' }), h('span', { className: 'mp-login-pro-qr-corner br' }),
        ),
        h('div', { className: cx('mp-login-pro-status', status === 'scanned' && 'is-scanned', failed && 'is-error') },
          h('i', { 'aria-hidden': 'true' }), h('span', null, statusLabel),
        ),
        h('p', { className: 'mp-login-pro-note' }, loginNoteText),
        error !== '' ? h('div', { className: 'mp-login-pro-error', role: 'alert' }, error) : null,
        h('div', { className: 'mp-login-pro-actions' },
          h(Button, { variant: 'primary', icon: 'refresh', onClick: function () { retry(run.mode) } }, t('online.qrRefresh')),
          h(Button, { variant: 'ghost', onClick: close }, t('online.close')),
        ),
      )
  return h(
    KitModal,
    { title: '', className: 'mp-login-window is-pro', onClose: close },
    h('div', { className: 'mp-login-pro' },
      h('aside', { className: 'mp-login-pro-rail' },
        h('div', { className: 'mp-login-pro-brand' },
          h('span', { className: 'mp-login-pro-brand-mark' }, providerLogo(provider, 24)),
          h('span', null, h('strong', null, t('online.loginWindowTitle')), h('small', null, t('online.loginBrandNote'))),
        ),
        h('div', { className: 'mp-login-pro-list', role: 'listbox', 'aria-label': t('online.loginAccounts') }, providers.map(loginProviderItem)),
        h('div', { className: 'mp-login-pro-secure' }, h('span', { className: 'mp-login-pro-secure-dot', 'aria-hidden': 'true' }), t('online.loginSecureNote')),
      ),
      h('section', { className: 'mp-login-pro-main' },
        h('header', { className: 'mp-login-pro-head' },
          h('span', { className: 'mp-login-pro-head-logo' }, providerLogo(provider, 42)),
          h('div', { className: 'mp-login-pro-head-copy' },
            h('h2', null, signedIn ? (signedUser.nickname || providerLabel) : loginTitleText),
            h('p', null, signedIn ? t('online.loginAccountSub') : t('online.loginScanSub', { provider: providerLabel })),
          ),
          signedIn ? h('span', { className: 'mp-login-pro-badge is-on' }, t('online.loggedIn')) : null,
        ),
        foliaBody,
      ),
    ),
  )
}

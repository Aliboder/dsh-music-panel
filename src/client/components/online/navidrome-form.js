/**
 * Navidrome 登录表单的本地状态与提交。
 */
/**
 * Navidrome credentials form state.
 *
 * The password never leaves this component except in the one POST that trades
 * it for a salted token; the Host stores only salt + token.
 */
function useNavidromeForm(provider) {
  provider = provider || 'navidrome'
  var online = useStore(onlineStore)
  var known = online && online.providers && online.providers[provider] ? online.providers[provider] : null
  var serverPair = useState(known && typeof known.server === 'string' ? known.server : '')
  var userPair = useState(known && typeof known.nickname === 'string' ? known.nickname : '')
  var passPair = useState('')
  var phasePair = useState('idle') // idle | loading
  var errorPair = useState('')
  var noticePair = useState('')
  // Opt-in: keeping the password is what unlocks paging the whole library through
  // the native API; the Host otherwise stores only a salted token.
  var keepPair = useState(false)

  var setServer = serverPair[1]
  var setUsername = userPair[1]
  var setPassword = passPair[1]
  var setPhase = phasePair[1]
  var setError = errorPair[1]
  var setNotice = noticePair[1]
  var setKeepPassword = keepPair[1]

  // The providers endpoint already carries the stored server/username; fill them when the
  // form is opened after a load instead of making the listener retype a known server.
  useEffect(
    function () {
      if (known === null) return
      if (serverPair[0] === '' && typeof known.server === 'string' && known.server !== '') setServer(known.server)
      var name = typeof known.nickname === 'string' ? known.nickname : ''
      if (userPair[0] === '' && name !== '') setUsername(name)
    },
    [known, known && known.server, known && known.nickname, serverPair, userPair],
  )

  function reset() {
    setServer('')
    setUsername('')
    setPassword('')
    setPhase('idle')
    setError('')
    setNotice('')
    setKeepPassword(false)
  }

  async function connect() {
    var server = String(serverPair[0] || '').trim()
    var username = String(userPair[0] || '').trim()
    var password = String(passPair[0] || '')
    setError('')
    setNotice('')
    if (!(provider === 'fnmusic' && /^[\w-]+$/.test(server)) && !/^https?:\/\//i.test(server)) {
      setError(t('online.navidromeBadServer'))
      return
    }
    if (username === '' || password === '') {
      setError(t('online.credentialsRequired'))
      return
    }
    setPhase('loading')
    try {
      var result = await postJson(API + 'online/' + provider + '/login', {
        server: server,
        username: username,
        password: password,
        storePassword: keepPair[0] === true,
      })
      setPassword('')
      setPhase('idle')
      setNotice(provider === 'fnmusic' ? t('online.loginSuccess') : t('online.navidromeOk', { version: (result && result.serverVersion) || 'ok' }))
      resetOnlineAccountData(provider)
      await loadProviders()
      showToast(t('online.loginSuccess'))
    } catch (error) {
      setPhase('idle')
      setError(errorText(error))
    }
  }

  return {
    provider: provider,
    server: serverPair[0],
    username: userPair[0],
    password: passPair[0],
    phase: phasePair[0],
    error: errorPair[0],
    notice: noticePair[0],
    keepPassword: keepPair[0],
    setServer: setServer,
    setUsername: setUsername,
    setPassword: setPassword,
    setError: setError,
    setNotice: setNotice,
    setKeepPassword: setKeepPassword,
    connect: connect,
    reset: reset,
  }
}

/**
 * 在线账号：provider 列表刷新、扫码登录/轮询/登出。
 */
// 与 Folia 首屏相同，最多等三秒。未就绪的来源保留队列，等用户回来再播。
function mpWaitForSources() {
  var tools = mpPlaybackTools()
  var ready = new Promise(function (resolve) {
    function done() { stop(); clearTimeout(timer); resolve() }
    var stop = onlineStore.subscribe(function (state) {
      if (state.providersPhase === 'ready') done()
    })
    var timer = setTimeout(done, 3000)
    var phase = onlineStore.get().providersPhase
    if (phase === 'ready') done()
    else if (phase !== 'loading') void loadProviders()
  })
  tools.setBuiltinSourcesSettled(ready)
  return tools.builtinSourcesSettled()
}

// Folia accountRead 按代次忽略失效任务。DSH 还需在发出请求前拦住旧的延时轮询，
// 否则它会取得更新的 token，让用户刚发出的刷新失效。
function scheduleProvidersRetry(token) {
  if (token !== providersLoadToken || providersRetryCount >= 6) return
  providersRetryTimer = setTimeout(function () {
    if (token !== providersLoadToken) return
    providersRetryTimer = null
    providersRetryCount += 1
    void loadProviders()
  }, 1500)
}

async function loadProviders(forceProvider) {
  var token = ++providersLoadToken
  var pending = providersRetryTimer !== null
  if (pending) {
    clearTimeout(providersRetryTimer)
    providersRetryTimer = null
  }
  onlineStore.set({ providersPhase: 'loading' })
  try {
    var body = await getJson(API + 'online/providers')
    if (token !== providersLoadToken) return
    var providers = body.providers || {}
    var previous = onlineStore.get().providers
    Object.keys(previous).forEach(function (id) {
      if (onlineLikeUser(previous[id]) === onlineLikeUser(providers[id])) return
      if (previous[id].loggedIn && previous[id].status !== 'unknown' && previous[id].hydration !== 'loading' &&
          providers[id] && providers[id].status !== 'unknown' &&
          providers[id].hydration !== 'loading' && typeof player !== 'undefined' && player.dropProviderSongs) {
        player.dropProviderSongs(id)
        if (typeof MPLyricLoader !== 'undefined') MPLyricLoader.invalidate()
      }
      forgetOnlineSession(id)
      forgetOnlineLikes(id)
      invalidateProviderPlaylists(id)
    })
    onlineStore.set({ providers: providers, providersPhase: 'ready' })
    // Folia: a provider whose account is still being verified stays 'unknown'.
    // Poll the fast status route until the background read has settled.
    var waiting = Object.keys(providers).some(function (id) {
      var row = providers[id]
      return row && (row.status === 'unknown' || row.hydration === 'loading')
    })
    if (waiting) scheduleProvidersRetry(token)
    else providersRetryCount = 0
    // Folia hydrates the liked set together with the source list. Without this
    // the heart had no state to read and rendered empty even for a liked song.
    Object.keys(providers).forEach(function (provider) {
      var info = providers[provider]
      if (info && info.loggedIn === true && info.status !== 'unknown' && info.hydration !== 'loading') {
        void loadLikedIds(provider, { force: provider === forceProvider }).catch(function () {})
      }
    })
  } catch (error) {
    if (token !== providersLoadToken) return
    // 手动刷新临时失败时，继续之前尚未完成的确认，仍受原轮询上限约束。
    if (pending) scheduleProvidersRetry(token)
    // Provider status only drives labels. Mark ready so the source menu never
    // waits forever for a failed background request.
    onlineStore.set({ providersPhase: 'ready' })
  }
}

async function startProviderLogin(provider, mode) {
  var body = await postJson(API + 'online/login/start', { provider: provider, mode: mode })
  return body
}

async function checkProviderLogin(provider, key, mode) {
  var body = await getJson(
    API +
      'online/login/status?provider=' +
      encodeURIComponent(provider) +
      '&key=' +
      encodeURIComponent(key) +
      '&mode=' +
      encodeURIComponent(mode || 'qq'),
  )
  return body.status
}


async function getLoginSession(provider) {
  return getJson(API + 'online/login/session?provider=' + encodeURIComponent(provider))
}

async function logoutProvider(provider) {
  try {
    await postJson(API + 'online/logout', { provider: provider })
    resetOnlineAccountData(provider)
    await loadProviders()
    showToast(t('online.logoutDone'))
  } catch (error) {
    showToast(errorText(error))
  }
}

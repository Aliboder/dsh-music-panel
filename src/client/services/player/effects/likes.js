/**
 * 账号只保存本次登录的确认结果。按键合并、旧读取保护、局部核对与回到窗口时的
 * 数量检查由 Folia 处理。这里负责在线曲目键、Host HTTP 和界面通知。
 */
var onlineLikeAccounts = new Map()

function onlineLikeUser(info) {
  if (!info || !info.loggedIn) return ''
  return JSON.stringify([info.libraryScope || info.server || '', String((info.user && info.user.id) || info.accountId || info.nickname || '')])
}

function likeMediaId(provider, value) {
  var key = String(value == null ? '' : value)
  var prefix = 'online:' + provider + ':'
  if (key.indexOf(prefix) === 0) key = key.slice(prefix.length)
  return provider === 'kugouLite' ? key.toLowerCase() : key
}

function likeAccountCurrent(account) {
  return onlineLikeAccounts.get(account.provider) === account &&
    onlineLikeUser(onlineStore.get().providers[account.provider]) === account.userId
}

function publishLikes(account) {
  if (!likeAccountCurrent(account)) return
  var liked = Object.assign({}, onlineStore.get().liked)
  liked[account.provider] = { ids: account.ids, wanted: account.wanted }
  onlineStore.set({ liked: liked })
}

function forgetOnlineLikes(provider) {
  var liked = Object.assign({}, onlineStore.get().liked)
  onlineLikeAccounts.forEach(function (account, id) {
    if (provider && provider !== id) return
    onlineLikeAccounts.delete(id)
    account.presses.forget()
    delete liked[id]
  })
  onlineStore.set({ liked: provider ? liked : {} })
}

function onlineLikeAccount(provider) {
  var info = onlineStore.get().providers[provider]
  var userId = onlineLikeUser(info)
  var existing = onlineLikeAccounts.get(provider)
  if (existing && existing.userId === userId) return existing
  if (existing) forgetOnlineLikes(provider)
  if (!userId || !info.capabilities || !info.capabilities.likes) return null
  var account = {
    provider: provider, userId: userId, ids: new Set(), wanted: {},
    order: 0, newest: 0, loading: null, canCount: false, canCheck: false,
  }
  account.presses = MPOnlineLikes.createLikePresses({
    name: provider,
    onChange: function (wanted) { account.wanted = wanted; publishLikes(account) },
  })
  account.checks = MPOnlineLikes.createLikedChecks({
    signedIn: function () { return likeAccountCurrent(account) ? userId : null },
    asker: function () {
      if (!account.canCheck) return null
      return async function (ids) {
        var query = ids.map(function (id) { return '&check=' + encodeURIComponent(id) }).join('')
        var body = await readLikeData(provider, query)
        return body.states
      }
    },
    beginLikedRead: function () { return beginOnlineLikeRead(account) },
    applyLikedCheck: function (read, yes, no) { applyOnlineLikeRead(read, yes, false, no) },
  })
  account.moment = MPOnlineLikes.createAccountMoments({
    account: function () { return likeAccountCurrent(account) ? { userId: userId, likedHeld: account.ids.size } : null },
    likedCount: function () {
      if (account.canCount && !account.loading) return readLikeData(provider, '&count=1').then(function (body) { return body.count })
    },
    readLikedWhole: function (_, user, countedEmpty) {
      if (!likeAccountCurrent(account)) return Promise.resolve(false)
      return loadLikedIds(provider, { countedEmpty: countedEmpty, refreshList: true })
    },
    now: Date.now,
  })
  onlineLikeAccounts.set(provider, account)
  return account
}

function beginOnlineLikeRead(account) {
  return { account: account, userId: account.userId, beganAt: Date.now(), order: ++account.order }
}

function applyOnlineLikeRead(read, ids, whole, notKept) {
  var account = read.account
  if (!likeAccountCurrent(account)) return null
  var result = MPOnlineLikes.keptAfterRead({
    read: read, answer: { ids: ids, whole: whole }, notKept: notKept || [],
    held: Array.from(account.ids), signedInUserId: account.userId,
    newestApplied: account.newest, touchedSince: account.presses.touchedSince,
  })
  if (result.refused) return null
  if (whole) account.newest = read.order
  if (result.added || result.removed) {
    var before = account.ids
    account.ids = new Set(result.ids)
    publishLikes(account)
    if (result.removed) removeMissingLikedRows(account, before)
  }
  return result
}

function readLikeData(provider, query) {
  var url = API + 'online/liked-ids?provider=' + encodeURIComponent(provider) + (query || '')
  return MPOnlineLikes.answeredWithin(getJson(url), MPOnlineLikes.ANSWER_LIMIT_MS)
}

function loadLikedIds(provider, options) {
  var account = onlineLikeAccount(provider)
  if (!account) return Promise.resolve(false)
  options = options || {}
  if (account.loading && !options.force) return account.loading
  var read = beginOnlineLikeRead(account)
  var request = (async function () {
    var body = await readLikeData(provider)
    if (!likeAccountCurrent(account) || !Array.isArray(body.ids)) return false
    var ids = body.ids.map(function (id) { return likeMediaId(provider, id) }).filter(Boolean)
    var whole = body.whole === true
    read.countedEmpty = options.countedEmpty === true
    if (whole && !ids.length && account.ids.size && !read.countedEmpty && body.canCount) {
      read.countedEmpty = (await readLikeData(provider, '&count=1')).count === 0
    }
    var result = applyOnlineLikeRead(read, ids, whole)
    if (!result) return false
    account.canCheck = !whole && body.canCheck === true
    account.canCount = body.canCount === true
    account.checks.likedRead(provider, account.userId, whole)
    if (!whole && account.canCheck && typeof player !== 'undefined') {
      var snap = player.getSnapshot()
      checkPlayingLikes(snap.queue, snap.index)
    }
    if (options.refreshList && (result.added || result.removed)) refreshAccountLikedList(provider)
    return whole && result.pressed.size === 0
  })().finally(function () { if (account.loading === request) account.loading = null })
  account.loading = request
  return request
}

// 只核对读到部分收藏的平台。Folia 自行去重并将待查歌曲按每批 50 首切分。
function checkPlayingLikes(queue, index) {
  if (!Array.isArray(queue)) return
  onlineLikeAccounts.forEach(function (account, provider) {
    if (!account.canCheck) return
    var songs = []
    function add(track) {
      if (track && track.onlineProvider === provider && track.onlineId) songs.push({ providerId: provider, mediaId: track.onlineId })
    }
    add(queue[index])
    queue.forEach(add)
    account.checks.songsInPlay(songs)
  })
}

function checkLikeMoment(moment) {
  onlineLikeAccounts.forEach(function (account) {
    if (account.canCount) void account.moment(moment, account.provider)
  })
}

function likeStateOf(track, favoriteSet) {
  if (!track) return { isLiked: false, disabled: true, reason: '', onLike: function () {} }
  var provider = track.onlineProvider
  var isLiked = Boolean(favoriteSet && favoriteSet[track.path] === true)
  var reason = ''
  if (['account','source-off','source-missing','navidrome-unconfigured','local-missing','local-offline','local-ignored','local-pending','matching-only'].includes(track.unavailableReason)) {
    return { isLiked: false, disabled: true, reason: track.unavailableLabel, onLike: function () {} }
  }
  if (provider) {
    var info = onlineStore.get().providers[provider]
    var data = onlineStore.get().liked[provider]
    var id = likeMediaId(provider, track.onlineId || track.path)
    isLiked = !!data && (Object.prototype.hasOwnProperty.call(data.wanted, id) ? data.wanted[id] : data.ids.has(id))
    if ((provider === 'navidrome' || provider === 'fnmusic') && (!track.libraryScope || track.libraryScope !== info?.libraryScope)) reason = t('library.connectServer')
    else if (!info || !info.capabilities || !info.capabilities.likeWrite || !info.capabilities.likes) reason = t('p3.onlineWriteUnsupported')
    else if (!info.loggedIn) reason = t('sheet.loginToLike')
  }
  return {
    isLiked: isLiked, disabled: !!reason, reason: reason,
    onLike: function () { return toggleLikeTrack(track) },
  }
}

function toggleLikeTrack(track, requested) {
  if (!track) return
  var provider = track.onlineProvider
  if (!provider) {
    if (track.path) void toggleFavorite(track.path)
    return
  }
  var state = likeStateOf(track)
  if (state.disabled) { showToast(state.reason); return }
  var account = onlineLikeAccount(provider)
  var id = likeMediaId(provider, track.onlineId || track.path)
  if (!account || !id) return
  var before = account.ids.has(id)
  var next = typeof requested === 'boolean' ? requested : !state.isLiked
  var writeScope = onlineStore.get().providers[provider]?.statsScope
  var press = account.presses.press(id, next, async function (on, signal) {
    if (signal.aborted || !likeAccountCurrent(account)) throw new Error(t('batch.accountChanged'))
    await postJson(API + 'online/like', { provider: provider, song: track, on: on, ...(writeScope ? { writeScope: writeScope } : {}) }, { signal: signal })
    if (signal.aborted || !likeAccountCurrent(account)) return
    account.ids = new Set(account.ids)
    if (on) account.ids.add(id)
    else account.ids.delete(id)
    publishLikes(account)
  })
  // 同一轮只调整一次列表。中间成功、最后失败时保留最后一次已确认的状态。
  if (!press.joined) void press.settled.then(function (outcome) {
    if (!likeAccountCurrent(account)) return
    var confirmed = outcome.ok ? outcome.liked : outcome.confirmed
    if (confirmed !== undefined && (confirmed !== before || requested === false)) commitLikedTrack(provider, track, confirmed)
    if (!outcome.ok) showToast(errorText(outcome.error))
  })
  return press.settled
}

/**
 * 在线电台会话（私人 FM / 猜你喜欢）：跨批续歌与界面状态。
 *
 * 上游的电台一次只给一批（约 5 首），播到队尾要再向宿主取下一批。
 * 这里记下会话、已见过的歌曲 id 与已备歌曲数，并挂到播放器的电台钩子上：
 * 到队尾续一批按歌曲 id 去重后接到队列后面；连续两批没有新歌或请求失败就判定耗尽。
 * 会话只是内存态：切去播普通歌单、清空队列、主动切播放模式时由播放器退出并还原模式。
 */

var P3_RADIO_EMPTY_LIMIT = 2

var p3RadioStore = createStore({
  active: false,
  key: '',
  source: '',
  name: '',
  queued: 0,
  loading: false,
  exhausted: false,
})

/** 当前电台会话（同一时间只有一个）；null 表示没有在播电台。 */
var p3RadioSession = null

function p3RadioTrackKey(track) {
  if (!track) return ''
  // Folia src/utils/appPlaybackGuards.ts#getPlaybackSongKey: source + media id.
  if (track.onlineId === undefined || track.onlineId === null || track.onlineId === '') return track.path || ''
  return 'online:' + String(track.onlineProvider || '') + ':' + String(track.onlineId)
}

// Folia src/utils/fmQueue.ts#freshFmSongs. The same Set also remembers
// earlier batches after songs have been removed from the visible queue.
function p3FreshFmSongs(seen, batch) {
  return batch.filter(function (song) {
    var key = p3RadioTrackKey(song)
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function p3RadioPublish() {
  var session = p3RadioSession
  if (session === null) {
    p3RadioStore.set({ active: false, key: '', source: '', name: '', queued: 0, loading: false, exhausted: false })
    return
  }
  p3RadioStore.set({
    active: true,
    key: session.key,
    source: session.source,
    name: session.name,
    queued: session.queued,
    loading: session.request !== null,
    exhausted: session.exhausted === true,
  })
}

function p3RadioSessionQuery(session) {
  var launch = session.launch && typeof session.launch === 'object' ? session.launch : {}
  var query = ''
  if (launch.mode) query += '&mode=' + encodeURIComponent(String(launch.mode))
  if (launch.scene) query += '&scene=' + encodeURIComponent(String(launch.scene))
  if (launch.submode) query += '&submode=' + encodeURIComponent(String(launch.submode))
  if (launch.station) query += '&station=' + encodeURIComponent(String(launch.station))
  return query
}

function p3RadioFetchBatch(session) {
  return getJson(API + 'online/personal-fm?provider=' + encodeURIComponent(session.source) + p3RadioSessionQuery(session))
    .then(function (body) {
      return p3OnlineTrackList(Array.isArray(body && body.songs) ? body.songs : [])
    })
}

/** 会话退出时（播放器内部换队列/清空/切模式/换电台）清掉本层的会话与界面状态。 */
function p3RadioHandleExit(session, reason) {
  if (session === null || p3RadioSession !== session) return
  p3RadioSession = null
  p3RadioPublish()
}

/**
 * 取一批（必要时连续取，直到有过新歌或连续 P3_RADIO_EMPTY_LIMIT 批全听过）。
 * 手动入口会先把 exhausted 归零再试；自动续播（manual=false）在耗尽后直接返回 false。
 */
function p3RadioRequestMore(session, manual) {
  if (session === null || p3RadioSession !== session) return Promise.resolve(false)
  if (session.request !== null) return session.request
  if (session.exhausted === true && manual !== true) return Promise.resolve(false)
  if (manual === true) {
    session.exhausted = false
    session.emptyStreak = 0
  }

  function pullOnce() {
    return p3RadioFetchBatch(session).then(function (tracks) {
      if (session !== p3RadioSession) return false
      // Folia personalFmLookahead: also check the live queue after the
      // await, since a user may have enqueued a song while we were waiting.
      player.getSnapshot().queue.forEach(function (song) { session.seen.add(p3RadioTrackKey(song)) })
      var fresh = p3FreshFmSongs(session.seen, tracks)
      if (fresh.length > 0) {
        session.emptyStreak = 0
        session.queued += fresh.length
        player.appendTracks(fresh)
        return true
      }
      session.emptyStreak += 1
      if (session.emptyStreak < P3_RADIO_EMPTY_LIMIT) return null
      session.exhausted = true
      return false
    })
  }
  function attempt() {
    return pullOnce().then(function (result) {
      return result === null ? attempt() : result
    })
  }

  var request = attempt().then(
    function (appended) { return { appended: appended === true } },
    function (error) { return { appended: false, error: error } },
  ).then(function (outcome) {
    if (outcome.appended !== true) session.exhausted = true
    if (session.request === request) {
      session.request = null
      if (session === p3RadioSession) p3RadioPublish()
    }
    if (session !== p3RadioSession) return false
    if (outcome.appended !== true) {
      if (manual === true) {
        if (outcome.error !== undefined) showToast(errorText(outcome.error))
        else showToast(t('p3.radioNoMore'))
      } else if (outcome.error !== undefined) {
        showToast(errorText(outcome.error))
      }
    }
    return outcome.appended === true
  })
  session.request = request
  p3RadioPublish()
  return request
}

/** 播放器到队尾/点了下一首时调用；返回 Promise<boolean>：是否已追加新歌。 */
function p3RadioContinue(session) {
  if (session === null || p3RadioSession !== session) return Promise.resolve(false)
  return p3RadioRequestMore(session, false)
}

/** 界面「推荐更多歌曲」：手动再要一批（已耗尽时允许重试）。 */
function p3RadioMore() {
  var session = p3RadioSession
  if (session === null) return Promise.resolve(false)
  return p3RadioRequestMore(session, true)
}

/**
 * 用首批歌曲开始一个电台会话（私人 FM / 猜你喜欢卡）。会把首批替换进播放队列并立即开播。
 * options: { key, source, name, launch, tracks }
 */
function p3RadioStartSession(options) {
  var opts = options && typeof options === 'object' ? options : {}
  var seen = new Set()
  var tracks = p3FreshFmSongs(seen, Array.isArray(opts.tracks) ? opts.tracks : [])
  if (tracks.length === 0) return false
  var context = typeof p3ActivePlaylistContext === 'function' ? p3ActivePlaylistContext() : null
  var queue = context === null
    ? tracks
    : tracks.map(function (item) {
        return item && typeof item === 'object' ? Object.assign({}, item, { sourcePlaylist: context }) : item
      })
  var session = {
    key: String(opts.key || ''),
    source: String(opts.source || ''),
    name: String(opts.name || ''),
    launch: opts.launch && typeof opts.launch === 'object' ? Object.assign({}, opts.launch) : {},
    seen: seen,
    queued: queue.length,
    emptyStreak: 0,
    exhausted: false,
    request: null,
  }
  p3RadioSession = session
  p3RadioPublish()
  player.startRadio(
    queue,
    0,
    function () { return p3RadioContinue(session) },
    function (reason) { p3RadioHandleExit(session, reason) },
  )
  if (queue[0] && queue[0].onlineProvider && typeof rememberOnline === 'function') rememberOnline(queue[0])
  return true
}

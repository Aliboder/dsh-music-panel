/**
 * 探索页自己的两个分区：最近播放 / 再听一次。
 *
 * 规则照搬 Folia 的 recentPlays.ts + ownSections.ts：每首歌只记一条；7 天内算「最近播放」；
 * 听过不止一次的歌按权重进「再听一次」（30 天保留、凌晨 4 点换天、按天记次数、
 * 7 天半衰期、同一天多次按 log2(1+n) 计权）；给平台页面的 listened 最多 30 首。
 * 记录按「平台:账号」隔离，存在本机 localStorage；播放器侧由 recent-plays-recorder.js 上报。
 */

var MP_PLAYS_STORAGE_KEY = 'dsh-music:recent-plays'
var MP_PLAYS_KEPT_MS = 30 * 24 * 60 * 60 * 1000
var MP_PLAYS_RECENT_MS = 7 * 24 * 60 * 60 * 1000
var MP_PLAYS_MAX = 300
var MP_REPLAYED_MAX = 30
var MP_PLAYS_DAY_BEGINS_HOUR = 4
var MP_PLAYS_HALF_LIFE_DAYS = 7
var MP_PLAYS_LISTENING_KEEP_DAYS = MP_PLAYS_KEPT_MS / (24 * 60 * 60 * 1000)
var MP_LISTENED_MAX = 30

var recentPlaysStore = createStore({ plays: {} })
var mpPlaysWatchers = []

function mpPlaysStorage() {
  try { return typeof localStorage !== 'undefined' ? localStorage : null } catch (error) { return null }
}

function mpPlaysDayOf(at) {
  var offset = new Date(at).getTimezoneOffset() * 60 * 1000
  return Math.floor((at - offset - MP_PLAYS_DAY_BEGINS_HOUR * 60 * 60 * 1000) / (24 * 60 * 60 * 1000))
}

function mpPlaysCountedOn(days, day) {
  return (Array.isArray(days) ? days : []).filter(function (entry) {
    return Array.isArray(entry) && day - entry[0] < MP_PLAYS_LISTENING_KEEP_DAYS
  })
}

function mpPlaysListeningsIn(days) {
  return (Array.isArray(days) ? days : []).reduce(function (sum, entry) { return sum + (Number(entry[1]) || 0) }, 0)
}

function mpPlaysWithListening(days, day) {
  var counted = mpPlaysCountedOn(days, day)
  var before = 0
  counted.forEach(function (entry) { if (entry[0] === day) before = Number(entry[1]) || 0 })
  return [[day, before + 1]].concat(counted.filter(function (entry) { return entry[0] !== day }))
}

function mpPlaysWeightOf(days, day) {
  return (Array.isArray(days) ? days : []).reduce(function (sum, entry) {
    return sum + Math.log2(1 + (Number(entry[1]) || 0)) * Math.pow(0.5, Math.max(0, day - entry[0]) / MP_PLAYS_HALF_LIFE_DAYS)
  }, 0)
}

function mpPlaysRead() {
  var now = Date.now()
  var plays = {}
  try {
    var stored = JSON.parse((mpPlaysStorage() && mpPlaysStorage().getItem(MP_PLAYS_STORAGE_KEY)) || 'null')
    if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
      Object.keys(stored).forEach(function (scope) {
        var entries = stored[scope]
        if (!Array.isArray(entries)) return
        plays[scope] = entries.filter(function (entry) {
          return entry && typeof entry === 'object' && entry.song && Number.isFinite(entry.at) && now - entry.at <= MP_PLAYS_KEPT_MS
        }).slice(0, MP_PLAYS_MAX)
      })
    }
  } catch (error) { plays = {} }
  recentPlaysStore.set({ plays: plays })
  return plays
}

function mpPlaysWrite(plays) {
  recentPlaysStore.set({ plays: plays })
  try {
    var storage = mpPlaysStorage()
    if (storage) storage.setItem(MP_PLAYS_STORAGE_KEY, JSON.stringify(plays))
  } catch (error) {}
}

function mpPlaysScope(provider, accountId) {
  return String(provider || '') + ':' + String(accountId || '')
}

function mpPlaysOf(provider, accountId) {
  var plays = mpPlaysRead()
  return plays[mpPlaysScope(provider, accountId)] || []
}

function mpPlaysKeyOf(track) {
  if (!track) return ''
  return String(track.onlineProvider || track.provider || '') + ':' + String(track.onlineId || track.id || '')
}

/** 7 天内听过、最新在前。 */
function mpRecentPlaysOf(provider, accountId) {
  var now = Date.now()
  return mpPlaysOf(provider, accountId).filter(function (play) {
    return now - play.at <= MP_PLAYS_RECENT_MS
  }).map(function (play) { return play.song })
}

/** 听过不止一次的歌，按权重（近期多听优先）排；同权重听的时间靠后在前。 */
function mpReplayedSongsOf(provider, accountId) {
  var now = Date.now()
  var today = mpPlaysDayOf(now)
  return mpPlaysOf(provider, accountId).map(function (play) {
    var days = mpPlaysCountedOn(play.days, today)
    return { play: play, days: days, listenings: mpPlaysListeningsIn(days), weight: mpPlaysWeightOf(days, today) }
  }).filter(function (entry) { return entry.listenings > 1 })
    .sort(function (one, other) { return other.weight - one.weight || other.play.at - one.play.at })
    .slice(0, MP_REPLAYED_MAX)
    .map(function (entry) { return entry.play.song })
}

/** 交给平台页面的 listened：去重、最多 30 首，取 Folia 音源的歌形状（id/title/artists/variant）。 */
function mpListenedSongsOf(provider, accountId) {
  var seen = {}
  var songs = []
  var source = mpReplayedSongsOf(provider, accountId).concat(mpRecentPlaysOf(provider, accountId))
  source.forEach(function (track) {
    var key = mpPlaysKeyOf(track)
    if (key === '' || seen[key]) return
    seen[key] = true
    songs.push(mpFoliaSongOf(track))
  })
  return songs.slice(0, MP_LISTENED_MAX)
}

function mpFoliaSongOf(track) {
  var detail = Array.isArray(track.artistsDetail) ? track.artistsDetail : []
  var artists = detail.length > 0
    ? detail.map(function (artist) { return { id: String(artist.id || ''), name: String(artist.name || '') } })
    : (track.artist ? String(track.artist).split(' / ').map(function (name) { return { id: '', name: name } }) : [])
  var song = {
    id: String(track.onlineId || track.id || ''),
    title: String(track.title || ''),
    artists: artists,
    album: { id: String(track.albumId || ''), name: String(track.album || '') },
    durationMs: Number(track.durationMs) || (Number(track.durationSec) || 0) * 1000,
  }
  if (track.coverUrl) song.coverUrl = String(track.coverUrl)
  if (track.variant) song.variant = String(track.variant)
  if (track.lyricIds && typeof track.lyricIds === 'object') song.lyricIds = track.lyricIds
  return song
}

function mpPlaysNote(track, provider, accountId, listening) {
  if (!track) return
  var key = mpPlaysKeyOf(track)
  if (key === '' || key.indexOf(':') === 0) return
  var scope = mpPlaysScope(provider, accountId)
  var now = Date.now()
  var plays = mpPlaysRead()
  var list = (plays[scope] || []).filter(function (play) { return now - play.at <= MP_PLAYS_KEPT_MS })
  var again = null
  list.forEach(function (play) { if (play.key === key) again = play })
  var counted = listening !== undefined && listening !== null
  if (counted && again && now >= (Number(again.heardAt) || 0) && now - (Number(again.heardAt) || 0) < Number(listening.lengthMs || 0) && listening.wentStraightOn !== true) counted = false
  var play = {
    key: key,
    song: track,
    at: now,
    heardAt: counted ? now : (again ? Number(again.heardAt) || 0 : 0),
    days: counted ? mpPlaysWithListening(again ? again.days : [], mpPlaysDayOf(now)) : (again ? again.days : []),
  }
  var next = [play].concat(list.filter(function (other) { return other !== again })).slice(0, MP_PLAYS_MAX)
  plays[scope] = next
  mpPlaysWrite(plays)
  mpPlaysWatchers.slice().forEach(function (watcher) { try { watcher() } catch (error) {} })
}

function mpNoteSongPlayed(track, provider, accountId) {
  mpPlaysNote(track, provider, accountId, null)
}

function mpNoteSongListened(track, provider, accountId, lengthMs, wentStraightOn) {
  mpPlaysNote(track, provider, accountId, { lengthMs: Number(lengthMs) || 0, wentStraightOn: wentStraightOn === true })
}

function mpWatchRecentPlays(watcher) {
  mpPlaysWatchers.push(watcher)
  return function () {
    var at = mpPlaysWatchers.indexOf(watcher)
    if (at >= 0) mpPlaysWatchers.splice(at, 1)
  }
}

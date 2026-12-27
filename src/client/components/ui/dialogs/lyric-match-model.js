/**
 * 歌词匹配的纯函数：标题、查询、来源与候选选择。
 */
/**
 * 匹配歌词 — the manual lyric-match window, laid out from Folia's
 * `LyricMatchWindow` and drawn with the plugin's DSH primitives:
 *
 *   host modal  KitModal(headless) — focus, Escape and stacking
 *   window      .mp-lym-window, 62% search/results | 38% preview
 *   header      title, song line, file name for local songs only
 *   footer      no-match / instrumental actions, cancel / save
 *
 * The window opens on the song title and searches immediately.
 * An online song picks the first result (Folia's pickOnlineResult); a local song
 * waits for a click. The local cover and metadata follow their respective switches.
 */

function lyricMatchTitle(target) {
  var title = String(target.title || '').trim()
  var artist = String(target.artist || '').trim()
  if (title === '' || artist === '') return title
  var separator = title.match(/^(.+?)\s+-\s+(.+)$/u)
  if (separator === null) return title
  var normalize = function (value) { return String(value || '').toLowerCase().replace(/[\s\-_/]/g, '') }
  return normalize(separator[1]) === normalize(artist) ? separator[2].trim() : title
}

/**
 * The search box starts on the song title alone: providers search on one string, and
 * "title - artist - album" buries the title in a query they do not split the same way.
 * Artist/album/duration still go along as metadata, so ranking keeps using them.
 */
function lyricMatchSongQuery(target) {
  return lyricMatchTitle(target)
}

function lyricMatchSourceLabel(entry) {
  var id = entry && entry.id ? String(entry.id) : ''
  var key = 'lyricSource.' + id
  var translated = t(key)
  if (translated !== key) return translated
  return entry && entry.label ? String(entry.label) : id
}

// Folia LyricMatchWindow.resultKeyOf。AMLL 库的不同平台可以出现相同的数字 ID。
function lyricMatchResultKey(result) {
  return result.source + '-' + (result.platform || 'base') + '-' + result.id
}

function lyricMatchPickResult(results, track, onlineTrack) {
  if (!onlineTrack || !Array.isArray(results) || results.length === 0) return null
  if (track && track.onlineProvider === 'navidrome') {
    var wanted = String(track.title || '').trim().toLowerCase()
    for (var index = 0; index < results.length; index += 1) {
      if (String(results[index].title || '').trim().toLowerCase() === wanted) return results[index]
    }
  }
  return results[0]
}

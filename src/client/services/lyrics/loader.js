/**
 * One lyric load per song, shared by the player and every surface that shows lyrics.
 *
 * Folia loads a song's lyric where playback starts, not where a panel happens to be
 * open: the visualizer and the player's start gate both need it. This module is that
 * place — `load()` answers the resolved lyric (local file, matched online lyric, or the
 * platform's own). Local files start while any missing lyrics are matched.
 *
 * It does not run the optional word-by-word upgrade: that is a display decision with a
 * toast and diagnostics, and it stays where the lyrics are shown.
 *
 * @module dsh-music-panel/lyric-loader
 */

var MPLyricLoader = (function () {
  /** Songs whose resolved lyric is kept (both decks and the panel rarely exceed this). */
  var CACHE_LIMIT = 12
  /** The gate never holds playback hostage to a slow network. */
  var GATE_TIMEOUT_MS = 8000

  var cache = new Map()
  var inflight = new Map()
  var controllers = new Map()
  var expiry = new WeakMap()
  function begin(key) {
    if (typeof AbortController !== 'function') return {}
    var controller = new AbortController()
    controllers.set(key, controller)
    return { signal: controller.signal }
  }
  function cached(key) {
    var hit = cache.get(key)
    if (hit && expiry.get(hit) <= Date.now()) {
      cache.delete(key)
      return undefined
    }
    return hit
  }
  /** key -> Set of listeners waiting for the upgrade that replaces the first lyric. */
  var listeners = new Map()

  /** The identity of a song, the same key the Host's lyric record uses. */
  function isPodcastTrack(track) {
    return Boolean(track && typeof track === 'object' && (track.kind === 'podcast' || track.podcastProgramId))
  }

  function keyOf(track) {
    if (track === null || typeof track !== 'object') return ''
    if (isPodcastTrack(track)) return 'podcast:' + String(track.podcastProgramId || track.path || '')
    if (track.onlineProvider) {
      return 'online:' + String(track.onlineProvider) + ':' + String(track.onlineId || '') + (track.variant === 'cloud' ? ':cloud:' + (track.cloudOwner || '') : '')
    }
    return String(track.path || '')
  }

  function emptyResult(key) {
    return {
      key: key,
      lyrics: [],
      document: null,
      source: null,
      pureMusic: false,
      isWordByWord: false,
      offsetMs: 0,
      chorusRanges: [],
      matchedUpdated: false,
    }
  }

  function remember(key, result) {
    if (!result.pureMusic && result.source !== 'imported') {
      expiry.set(result, Date.now() + (result.lyrics.length ? 30 : 10) * 60000)
    }
    cache.set(key, result)
    while (cache.size > CACHE_LIMIT) {
      var oldest = cache.keys().next().value
      if (oldest === undefined) break
      cache.delete(oldest)
      controllers.get(oldest)?.abort()
      controllers.delete(oldest)
    }
  }

  /**
   * The listener's preferences, read from the store. A component's `prefs` is its own
   * `usePrefs()` value, so this service must not borrow that name — it would throw.
   */
  function lyricPrefs() {
    if (typeof prefsStore !== 'undefined' && prefsStore !== null && typeof prefsStore.get === 'function') {
      var state = prefsStore.get()
      if (state !== null && typeof state === 'object') return state
    }
    return {}
  }

  async function loadOnline(track, request) {
    var key = keyOf(track)
    var wanted = lyricPrefs()
    var query = MPLyricUrls.onlineLyric(track, wanted)
    // The hook lines are part of the display pass (Folia marks them with the provider's
    // own ranges), so the chorus window is asked alongside the lyric.
    var chorusPromise = getJson(MPLyricUrls.onlineChorus(track), request).catch(function () {
      return null
    })
    var body = await getJson(query, request)
    var chorusRanges = mpChorusRanges(await chorusPromise)
    var result = emptyResult(key)
    result.chorusRanges = chorusRanges
    result.source = body.source === 'imported' ? 'imported' : 'online'
    result.override = body.override === true
    // What is on screen is the platform's own lyric (not an imported one, not a match from
    // another source): only then can Folia's keepProviderWordTiming apply.
    result.ownPlatform = result.source !== 'imported' && result.override !== true
    result.offsetMs = readSavedLyricOffset(key)
    if (body.pureMusic === true) {
      result.pureMusic = true
      return result
    }
    return Object.assign(result, await parseOnlineBody(track, body, chorusRanges))
  }

  /**
   * The lyric document of one platform answer (or of a borrowed match). Shared by the
   * first load and the upgrade, so both parse through Folia's pipeline the same way.
   */
  async function parseOnlineBody(track, body, chorusRanges) {
    var key = keyOf(track)
    var parsed = { lyrics: [], document: null, pureMusic: false, isWordByWord: false }
    var document = null
    // 旧缓存与无词曲目可能带 {}：Folia 解析器需要明确的 source.type，空对象只会报
    // "Unknown lyric source type"，随后仍回退 legacy，这里直接跳过。
    if (body.raw && typeof body.raw === 'object' && typeof body.raw.type === 'string' && typeof MPFoliaLyrics !== 'undefined' && MPFoliaLyrics !== null) {
      try {
        var doc = await MPFoliaLyrics.parse(body.raw, { songId: Number(track.onlineId) || 0 })
        if (doc && Array.isArray(doc.lines) && doc.lines.length > 0) document = doc
      } catch (error) {
        document = null
      }
    }
    if (document !== null) {
      var shown = mpPrepareLyrics(document, key, chorusRanges)
      parsed.lyrics = shown.lyrics
      parsed.document = document
      parsed.pureMusic = shown.pureMusic === true
      parsed.isWordByWord = shown.isWordByWord === true
      return parsed
    }
    // No document the pipeline can parse (an older cache): the Host's LRC and its word
    // timeline, converted the way the legacy producers are.
    var lines = parseLrcText(body.lrc || '')
    if (body.translation) mergeLyricTranslation(lines, body.translation)
    attachWordTimeline(lines, body.lines)
    // A legacy answer has no document to prepare, but the line rules still apply.
    parsed.lyrics = mpApplyLineRulesToFolia(legacyLinesToFolia(lines))
    parsed.isWordByWord = body.wordLevel === true
    return parsed
  }

  async function loadLocal(track, request) {
    var key = keyOf(track)
    var wanted = lyricPrefs()
    var url = MPLyricUrls.local(track, wanted)
    var body = await getJson(url, request)
    var matchedUpdated = false
    var transient = false
    // Folia's `matchLyrics`: none of the file's own lyrics is usable (or the listener chose
    // online) — ask once, then read the resolved lyric again.
    if (body.needsAutoMatch === true) {
      var auto = await getJson(MPLyricUrls.autoMatch(track, wanted, 'play'), request).catch(function () {
        return null
      })
      transient = !auto || auto.unreached === true
      if (auto !== null && auto.matched) {
        body = await getJson(url, request)
        matchedUpdated = true
      }
    }
    var shown = await mpLocalLyricLines(body, key)
    return {
      key: key,
      lyrics: shown.lyrics,
      document: shown.document,
      source: body.pureMusic === true ? 'pure' : String(body.source || ''),
      pureMusic: body.pureMusic === true || shown.pureMusic === true,
      isWordByWord: shown.isWordByWord === true,
      offsetMs: Number(body.offsetMs) || readSavedLyricOffset(key),
      chorusRanges: [],
      matchedUpdated: matchedUpdated,
      transient: transient,
    }
  }

  /** The resolved lyric for one song; concurrent callers share the same request. */
  function load(track) {
    var key = keyOf(track)
    if (key === '') return Promise.resolve(emptyResult(''))
    if (isPodcastTrack(track)) return Promise.resolve(emptyResult(key))
    if (track.externalLyric) {
      if (!track.lyricResult) track.lyricResult = externalLyricResult(track).catch(function () { return emptyResult(key) })
      return track.lyricResult
    }
    var hit = cached(key)
    if (hit !== undefined) return Promise.resolve(hit)
    var running = inflight.get(key)
    if (running !== undefined) return running
    var request = begin(key)
    var promise = (track.onlineProvider ? loadOnline(track, request) : loadLocal(track, request))
      .then(function (result) {
        if (inflight.get(key) !== promise) return emptyResult(key)
        if (!result.transient) {
          remember(key, result)
          maybeUpgrade(track, result)
        }
        return result
      }).catch(function () {
        // 网络错误不是来源的空答复。下次加载允许重试。
        return emptyResult(key)
      }).finally(function () {
        if (inflight.get(key) === promise) inflight.delete(key)
        if (!cache.has(key) && controllers.get(key)?.signal === request.signal) controllers.delete(key)
      })
    inflight.set(key, promise)
    return promise
  }

  /**
   * Folia's light prefetch window: warm the lyric cache for neighbouring tracks so a queue
   * move starts with its lyric already local. Best effort, deduped like a normal load.
   */
  var nextMatchTimer = null
  var nextMatchKey = ''
  var warmController = null
  function prematch(next, current) {
    if (nextMatchTimer !== null) clearTimeout(nextMatchTimer)
    var wanted = lyricPrefs()
    var nav = next && next.onlineProvider === 'navidrome' && wanted.autoUseBestLyric !== false
    var local = next && !next.onlineProvider && next.path && !isPodcastTrack(next)
    if (!nav && !local && !nextMatchKey) return
    if (warmController) warmController.abort()
    nextMatchKey = nav || local ? keyOf(next) : ''
    // Skip transient selections while the user is paging through the queue.
    nextMatchTimer = setTimeout(function () {
      nextMatchTimer = null
      var url = nav ? MPLyricUrls.bestLyric(next, wanted) + '&warm=1'
        : local ? MPLyricUrls.autoMatch(next, wanted, 'warm')
        : API + 'lyrics/prematch?path='
      warmController = typeof AbortController === 'function' ? new AbortController() : null
      getJson(url + '&current=' + encodeURIComponent(keyOf(current)), { signal: warmController?.signal }).catch(function () {})
    }, 400)
  }

  function prefetch(tracks, next, current) {
    prematch(next, current)
    if (!Array.isArray(tracks)) return
    for (var index = 0; index < tracks.length; index += 1) {
      var track = tracks[index]
      if (!track || isPodcastTrack(track) || !track.onlineProvider) continue
      load(track).catch(function () {})
    }
  }

  /**
   * A source with better timing for this song, or nothing. Never awaited by playback.
   * `options.only` restricts the search to one source and `options.requireWordLevel` makes
   * a line-level answer a miss: Folia's `keepProviderWordTiming` asks the preferred source
   * alone, for word timing or nothing.
   */
  async function upgrade(track, base, options) {
    if (isPodcastTrack(track)) return null
    var key = keyOf(track)
    var provider = String(track.onlineProvider || '')
    var wanted = lyricPrefs()
    var opts = options !== null && typeof options === 'object' ? options : {}
    try {
      var answer = await getJson(MPLyricUrls.bestLyric(track, wanted, opts), { signal: controllers.get(key)?.signal })
      if (cache.get(key) !== base) return null
      var match = answer && answer.match !== null && typeof answer.match === 'object' ? answer.match : null
      if (match === null) return null
      // The switch may have been turned off while the search was in flight; the answer must
      // not replace the lyric against the listener's current choice.
      if (lyricPrefs().autoUseBestLyric === false) return null
      // The platform's own lyric cannot replace itself.
      if (String(match.source || '') === provider) return null
      var parsed = await parseOnlineBody(
        track,
        {
          raw: match.raw && typeof match.raw === 'object' ? match.raw : null,
          lrc: typeof match.lrc === 'string' ? match.lrc : '',
          translation: typeof match.translation === 'string' ? match.translation : '',
          lines: Array.isArray(match.lines) ? match.lines : null,
          wordLevel: match.wordLevel === true,
        },
        base.chorusRanges,
      )
      if (parsed.pureMusic === true || parsed.lyrics.length === 0) return null
      // A line-level answer is no answer when word timing is what was asked for.
      if (opts.requireWordLevel === true && parsed.isWordByWord !== true) return null
      var next = Object.assign({}, base, parsed, {
        upgraded: {
          source: String(match.source || ''),
          id: String(match.id || ''),
          wordLevel: match.wordLevel === true,
        },
      })
      if (cache.get(key) !== base || lyricPrefs().autoUseBestLyric === false) return null
      remember(key, next)
      notify(key, next)
      return next
    } catch (error) {
      return null
    }
  }

  function maybeUpgrade(track, result) {
    if (!track || !track.onlineProvider) return
    var wanted = lyricPrefs()
    if (wanted.autoUseBestLyric === false) return
    if (result.pureMusic === true || result.source === 'imported') return
    if (result.override === true) return
    // Folia's `keepProviderWordTiming`: the platform's own word timing is kept over every
    // source but the preferred one, and only a word-timed answer there replaces it.
    var preferred = String(wanted.lyricPreferredSource || '')
    var keepOwn = wanted.lyricKeepProviderWordTiming !== false
      && result.isWordByWord === true
      && result.ownPlatform === true
    if (keepOwn) {
      // AMLL is looked up under a platform id, so it cannot be asked on its own; the song's
      // own platform has nothing better to offer than what is already on screen.
      if (preferred === '' || preferred === 'amll' || preferred === String(track.onlineProvider || '')) return
      upgrade(track, result, { only: preferred, requireWordLevel: true }).catch(function () {})
      return
    }
    // Folia searches even when the platform has no lyric at all: the other sources may, and
    // a full "nothing anywhere" answer still tells the surface to stop looking.
    upgrade(track, result).catch(function () {})
  }

  function notify(key, result) {
    var set = listeners.get(key)
    if (set === undefined) return
    set.forEach(function (listener) {
      try {
        listener(result)
      } catch (error) {
        // A surface that throws must not stop the others.
      }
    })
  }

  /**
   * Listen for the upgrade that replaces a song's first lyric. The listener is called
   * immediately when the upgrade already landed (a slow subscriber would otherwise miss
   * the notification). Returns the unsubscribe function.
   */
  function subscribe(key, listener) {
    if (typeof listener !== 'function') return function () {}
    var id = String(key)
    var set = listeners.get(id)
    if (set === undefined) {
      set = new Set()
      listeners.set(id, set)
    }
    set.add(listener)
    var current = cached(id)
    if (current !== undefined && current.upgraded !== undefined) {
      try {
        listener(current)
      } catch (error) {
        // Same: one bad surface does not break the others.
      }
    }
    return function () {
      var live = listeners.get(id)
      if (live === undefined) return
      live.delete(listener)
      if (live.size === 0) listeners.delete(id)
    }
  }

  /**
   * What the player's start gate waits on. Always resolves: a timeout, a failed request
   * and "no loader" all mean "start the song anyway", never "never start".
   *
   * @param {object} track
   * @param {number} [timeoutMs]
   */
  function whenReady(track, timeoutMs) {
    // #46: even a local file can trigger an online match. Warm the shared request
    // for the lyric surfaces without putting network latency on the audio path.
    if (timeoutMs === undefined && track && track.path && !track.onlineProvider
        && !track.externalLyric && !isPodcastTrack(track)) {
      var ready = cached(keyOf(track))
      if (ready !== undefined) return Promise.resolve(ready)
      load(track).catch(function () {})
      return Promise.resolve(null)
    }
    var ms = typeof timeoutMs === 'number' && timeoutMs >= 0 ? timeoutMs : GATE_TIMEOUT_MS
    return new Promise(function (resolve) {
      var settled = false
      var timer = setTimeout(function () {
        if (settled) return
        settled = true
        if (typeof console !== 'undefined' && typeof console.info === 'function') {
          console.info('[dsh-music] lyric gate timed out for ' + keyOf(track))
        }
        resolve(null)
      }, ms)
      load(track).then(
        function (result) {
          if (settled) return
          settled = true
          clearTimeout(timer)
          resolve(result)
        },
        function () {
          if (settled) return
          settled = true
          clearTimeout(timer)
          resolve(null)
        },
      )
    })
  }

  // 跟随 Folia 的资源键：只重载仍在订阅这首歌的界面。改偏移无需重新联网。
  function refresh(key) {
    if (!key) return
    invalidate(key)
    notify(key, { key: key, invalidated: true })
  }

  function rebake(key) {
    var result = cache.get(key)
    if (!result || !result.document) return false
    result.lyrics = mpPrepareLyrics(result.document, key, result.chorusRanges).lyrics
    notify(key, Object.assign({}, result, { rebaked: true }))
    return true
  }

  function updateOffset(key, value) {
    var result = cache.get(key)
    if (result) result.offsetMs = value
    notify(key, { key: key, offsetOnly: true, offsetMs: value })
  }

  // 多个界面同时响应首选来源变化时，只有第一个清理共享请求。
  var priority
  function syncPriority(next) {
    if (priority !== undefined && priority !== next) invalidate()
    priority = next
  }

  /** Forget one song's resolved lyric (after the listener changes its source), or all. */
  function invalidate(key) {
    if ((key === undefined || key === nextMatchKey) && warmController) {
      warmController.abort()
      warmController = null
    }
    if (key === undefined) {
      if (nextMatchTimer !== null) clearTimeout(nextMatchTimer)
      nextMatchTimer = null
      nextMatchKey = ''
      controllers.forEach(function (controller) { controller.abort() })
      controllers.clear()
      inflight.clear()
      cache.clear()
      return
    }
    key = String(key)
    if (nextMatchKey === key) {
      if (nextMatchTimer !== null) clearTimeout(nextMatchTimer)
      nextMatchKey = ''
      nextMatchTimer = null
    }
    controllers.get(key)?.abort()
    controllers.delete(key)
    inflight.delete(key)
    cache.delete(key)
  }

  function cachedLines(track) {
    var result = cached(keyOf(track))
    var lines = result && (result.document ? result.document.lines : result.lyrics)
    return Array.isArray(lines) && lines.every(function (line) { return typeof line.fullText === 'string' }) ? lines : null
  }
  return { refresh: refresh, rebake: rebake, updateOffset: updateOffset, syncPriority: syncPriority, load: load, prefetch: prefetch, whenReady: whenReady, cachedLines: cachedLines, invalidate: invalidate, keyOf: keyOf, subscribe: subscribe }
})()

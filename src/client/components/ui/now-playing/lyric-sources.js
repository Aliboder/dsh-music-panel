/**
 * 播放页「这首歌的歌词来源有哪些」：来源清单的读取与它依赖的设置键。
 *
 * 从 now-playing/index.js 提出（批次 5）。这段原先是一个 effect 加一段键计算，夹在
 * 播放状态与 ICU 装配之间；它只关心一件事：这首歌有哪些来源可用（内嵌/本地/在线/导入）。
 *
 * 两处细节原样保留：
 * - 优先级键用 \u0000 拼接四项设置（优先级、首选来源、逐字保留规则、格式顺序）；
 *   换一首歌或改任一项都要重读，否则面板会显示上一次的结论。
 * - 在线歌曲没有本地文件：「有没有导入」由歌曲自己的记录回答，而不是文件扫描。
 */

/**
 * 本地歌词的择源取决于这几项设置；任一项变化都应重读当前这首歌。
 * 用 \u0000 分隔，避免两项取值拼起来恰好一样（如 'a'+'bc' 与 'ab'+'c'）。
 */
function nowPlayingLyricPriorityKey(prefs) {
  return (prefs.lyricLocalPriority === 'online' ? 'online' : 'local')
    + '\u0000' + String(prefs.lyricPreferredSource || '')
    // The own-word-timing rule changes which source the upgrade asks: a change re-reads.
    + '\u0000' + (prefs.lyricKeepProviderWordTiming !== false ? 'keep-own' : 'all-sources')
    // A new sidecar order must re-read the current file, not wait for the next track.
    + '\u0000' + (Array.isArray(prefs.lyricFormatOrder) ? prefs.lyricFormatOrder.join(',') : '')
}

/**
 * @param {{track: object|null, trackPath: string, prefs: object, lyricReload: number}} props
 */
function useNowPlayingLyricSources(props) {
  var prefs = props.prefs
  var lyricPriorityKey = nowPlayingLyricPriorityKey(prefs)
  var sourceInfoPair = useState(null)
  var sourceInfo = sourceInfoPair[0]
  var setSourceInfo = sourceInfoPair[1]

  useEffect(
    function () {
      setSourceInfo(null)
      if (props.trackPath === '') return undefined
      var cancelled = false
      if (props.track !== null && props.track.onlineProvider) {
        // A platform song has no file lyric: its record says "the platform's own" or
        // "the imported one" (Folia's SourceTab for an online track).
        getJson(
          API +
            'online/lyric-state?provider=' +
            encodeURIComponent(props.track.onlineProvider) +
            '&id=' +
            encodeURIComponent(props.track.onlineId || ''),
        )
          .then(function (body) {
            if (cancelled) return
            setSourceInfo({
              embedded: false,
              local: false,
              online: true,
              imported: String(body.imported || '') !== '',
              active: body.source === 'imported' ? 'imported' : 'online',
              source: body.source === undefined ? null : body.source,
              markedPureMusic: body.pureMusic === true,
            })
          })
          .catch(function () {
            if (!cancelled) {
              setSourceInfo({ embedded: false, local: false, online: true, imported: false, active: 'online', source: null, markedPureMusic: false })
            }
          })
        return function () {
          cancelled = true
        }
      }
      getJson(API + 'lyrics/sources?path=' + encodeURIComponent(props.trackPath) + '&priority=' + (prefs.lyricLocalPriority === 'online' ? 'online' : 'local'))
        .then(function (body) {
          if (!cancelled) setSourceInfo(body)
        })
        .catch(function () {
          if (!cancelled) setSourceInfo(null)
        })
      return function () {
        cancelled = true
      }
    },
    [props.trackPath, props.lyricReload, lyricPriorityKey],
  )

  return { sourceInfo: sourceInfo, setSourceInfo: setSourceInfo, priorityKey: lyricPriorityKey }
}

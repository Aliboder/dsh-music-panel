/**
 * 播放器内核（createPlayer）：唯一持有播放状态的地方。
 *
 * 依赖 10-base / 20-api / 30-prefs 里的助手（保持原名）。文件从上到下三段：
 *
 *   1. 状态与元件：prefs、两个 deck（audio / audioB）、foliaGraph 与 foliaTransport、
 *      媒体会话、队列与播放状态容器。
 *   2. 机制：加载与回退链、在线取流（MSE / blob / direct）、交叉淡入、增益、EQ、
 *      队列运算、播放条自动隐藏。
 *   3. facade：函数末尾返回的 player 对象，面板与其它片段只通过它说话。
 *
 * 独立成文件、这里只调用的：
 *   engine/playback-state      播放状态容器（merge / patch）
 *   engine/queue-ops           队列纯运算
 *   engine/output              输出音量与 duck
 *   engine/eq-control          均衡器支持与曲线
 *   engine/gain-policy         增益策略（模式 → dB）
 *   engine/gain-records        每首歌的增益记录表
 *   engine/gain-ramp           线性增益写入（纯函数）
 *   engine/online-failure      在线失败分类
 *   engine/online-source-plan  取流路径选择（MSE / blob / direct）
 *   engine/mse-format          MSE 类型串与缓冲区间判断
 *   engine/track-blob          取字节 / 解码 / 量包络
 *   engine/control-drainer     命令泵
 *   engine/leader              多实例主从仲裁
 *   host/folia-graph           音频图边界
 *   host/folia-transport       传输层（播放/暂停/跳转）
 *   host/media-session         系统媒体会话
 *   host/{audio-focus,wakelock,sleep-timer,hifi}  浏览器集成
 *   rules/{online-fallback,playback-neighbors,replay-gain}  纯规则
 *   session/{listening-stats,persist}  听歌统计与播放位置持久化
 *   effects/*                  均衡曲线、响度、交叉淡入策略、音量平衡
 *
 * 留在这个闭包里的三块，以及为什么：
 *   - deck 事件桥与 attachAudio 的接线：19 个闭包引用，抽出去只多一层间接；
 *   - MSE 会话：15 个闭包 + 与 core 的双向状态（session.seek / pendingAutoplay）；
 *   - 加载生命周期：token、自动播放意图、回退链互相改写，拆开会让时序更难读。
 *   这三块里能独立成纯函数的规则都已经在 engine/ 下（track-blob、mse-format、
 *   online-source-plan），闭包里只留对时序的编排。
 */


/**
 * Playback engine, one per page.
 *
 * The <audio> element is owned by the `shell.overlay` seat (a resident
 * floating layer) and handed in through `attachAudio`. That keeps the
 * element inside the document — browsers treat detached media elements
 * differently for background playback, system media keys and autoplay —
 * while this engine stays the single source of playback state.
 */
function createPlayer() {
  if (typeof window !== 'undefined' && window[PLAYER_KEY]) {
    // Reaching here means this module was evaluated a second time in the same page (a plugin
    // hot swap): the engine on window belongs to the first evaluation, with that evaluation's
    // prefs store. The two must not be paired — see reloadForPlayerApi.
    reloadForPlayerApi(playerApiComplete(window[PLAYER_KEY]) ? 'module evaluated again' : 'engine api missing')
    return window[PLAYER_KEY]
  }
  var prefs = readPrefs()
  /** Folia's SET_RAMP_SEC: how a gain set before a song sounds is put in. */
  var GAIN_SET_RAMP_SEC = 0.1
  var audio = null
  /** Folia graph/transport boundary; one per player instance. */
  var foliaGraph = null
  var foliaTransport = null
  /**
   * Second element used only for the incoming side of a crossfade. The active
   * deck is always the one in `audio`; the two swap roles when a fade lands, so
   * everything below keeps talking about "the current element".
   */
  var audioB = null
  var fadeNode = null
  var fadeNodeB = null
  /** The active deck's Folia `replayGain` node — where every mode's gain is written. */
  var replayGainNode = null
  var replayGainNodeB = null
  var objectUrlB = null
  /** Crossfade controller: token cancels stale fetches, timer lands the swap. */
  var xfadeToken = 0
  var xfadeActive = false
  var xfadePending = false
  var xfadeAdopted = false
  var xfadeTimer = null
  var xfadeNext = -1
  /** Blob of the track on the active deck, kept for the tail analysis. */
  var currentBlob = null
  /** Measured plan + fetched audio for the incoming side. */
  var xfadePrepared = null
  var xfadeAbort = null
  var xfadeDeclined = null
  var xfadeRateElement = null
  var transitionPrefs = [prefs.crossfadeEnabled, prefs.automixEnabled, prefs.crossfadeSeconds, prefs.onlineQuality].join('/')
  /** The track leaving on the ghost deck, kept until the fade lands (cache report, balance reading). */
  var xfadeOutgoing = null
  var xfadeOutgoingMeter = null
  /** Background download of the next track, so an uncached online song is ready. */
  var prefetchedNext = null
  var prefetchAbort = null
  var prefetchToken = 0
  /** Web Audio graph used by the bar visualizer (lazy, user-gesture bound). */
  var audioContext = null
  var analyser = null
  var gainNode = null
  /** `[{ band, node }]` — bands above Nyquist are skipped, so keep the mapping. */
  var eqNodes = []
  /** Resolved EQ settings; persisted through prefs on every change. */
  var eq = normalizeEqPrefs(prefs)
  // 均衡器的归一化/落盘/下发在 player/engine/eq-control.js；这里只提供七个口子。
  var eqControl = createEqControl({
    get: function () { return eq },
    set: function (next) { eq = next },
    savePrefs: savePrefs,
    ensureAnalyser: function () { api.ensureAnalyser() },
    applyEq: applyEq,
    graphReady: function () { return analyser !== null },
    canRoute: function () { return audio === null || canRouteThroughWebAudio(audio) },
  })
  var waveData = null
  /**
   * What the chosen 音频增益 mode applied to the active deck, in dB (Folia's
   * `replayGainAppliedDb`). One value, one node: the mode is the only authority on gain.
   */
  var appliedGainDb = 0
  var appliedGainEstimated = false
  var appliedGainAvailable = false
  /**
   * A song's ReplayGain figures, by track path — Folia's `song.replayGain`. They are not the
   * current track's alone: a local file's tags, a Navidrome song's own gain or a streaming
   * platform's own gain (from the stream's headers) all land here, and the panel, the tag
   * modes and the balance read the one record.
   */
  // 记录本身在 player/engine/gain-records.js：「补字段不覆盖已知值」与「超限淘汰」只在那里实现。
  var GAIN_RECORD_LIMIT = 200
  var gainRecords = createGainRecords({
    limit: GAIN_RECORD_LIMIT,
    // The panel reads the current song's record, so a late figure can show without a re-apply.
    onChange: function (path, record) {
      var item = currentItem()
      if (item !== null && item.path === path) patch({ gainTags: record })
    },
  })
  var replayGainToken = 0
  /** The mode the engine last applied, to notice a change from any UI (Folia's store select). */
  var gainModeSeen = ''
  var loudnessToken = 0
  /** Resolves when the source is ready with its initial gain, or the load ends. */
  var loudnessGate = null
  /** Active `blob:` URL for the loaded track (local media seeks reliably). */
  var objectUrl = null
  /** Live meter tapped ahead of the balance gain (see 49-balance-meter.js). */
  var balanceMeter = null
  /** What the balance asked for this play (null until it set one), and whether it already moved once. */
  var balanceMoved = false
  var balanceAppliedDb = null
/** The normal song queue to restore after an independent podcast queue. */
var savedPodcastPlayback = null
// 独占模式里第一次拖音量时只提示一次「已自动开启软件音量」。
var mpHifiVolumePromiseHinted = false

var prefetchedProfilePath = ''
var profileToken = 0
var profileAbort = null
var onlineMse = null
/** One direct-element retry per load when MSE cannot decode the stream (Folia plays direct). */
var mseFallbackToken = -1
  var currentLoudnessBlob = null
  /** In-flight track download. */
  var fetchAbort = null
  /** 缓存查询、取流和等待元数据期间只保留最后一次手动定位。 */
  var onlineLoad = null
  var renewalToken = -1
  var cacheHit = false
  var retryAt = null
  var cacheRetryToken = -1
  var playbackTools = typeof __mpAudioBundle === 'function' ? __mpAudioBundle() : null
  var onlineRequests = createOnlineRequests(playbackTools, function (key, params) {
    showToast(t(key, params))
  })

  function resolveAddress(item, options) {
    return onlineRequests.run(item.onlineProvider, options, function () {
      return onlineStreamInfo(item.onlineProvider, item.onlineId || '', options.quality, options)
    })
  }

  async function requestMedia(item, url, options, cached) {
    var result = await onlineRequests.run(item.onlineProvider, { signal: options.signal, cached: cached }, async function () {
      var response = await fetch(url, options)
      if (response.ok) return response
      var failure = await onlineStreamFailure(response)
      failure.ok = false
      return failure
    })
    if (result.ok === false) {
      result.onlineStreamRefused = true
      throw result
    }
    return result
  }

  var progressive = null
  /** Bumped per load so a stale download cannot overwrite a newer track. */
  var loadToken = 0
  var pendingAutoplay = false
  /**
   * Where the next load should resume, in seconds. Owned by the engine (not by the
   * session module) because every loader path reads it; the session module sets it
   * when it restores a saved queue, through `setPendingResume` below.
   */
  var pendingResumeSeconds = null
  var pendingResumePath = null
  var errorStreak = 0
  // 失败后不立刻跳：先把提示留在屏幕上，到点再换下一首（Folia 的做法）。
  // 连续失败过多由 PlayerOnlineFailure.MAX_CONSECUTIVE_SKIPS 兜住。
  var failureSkipTimer = 0
  var failureSkipToken = 0

  /** 取消排队中的「失败后跳下一首」。任何手动操作与新的一次加载都会调它。 */
  function cancelFailureSkip() {
    failureSkipToken += 1
    if (failureSkipTimer !== 0) {
      window.clearTimeout(failureSkipTimer)
      failureSkipTimer = 0
    }
  }

  /**
   * 电台会话（在线 FM / 猜你喜欢）：上游一批一批给歌，播到队尾要再取下一批。
   * 会话期间临时按顺序播，不写 prefs；退出（换普通歌单、清空队列、主动切模式）时还原进入前的模式。
   */
  var radioSession = null
  var radioPending = false
  var radioWaitToken = 0
  var radioStarting = false

  /** 让排队中的电台续批作废（用户已经切歌/切队列时）。 */
  function cancelRadioWait() {
    radioPending = false
    radioWaitToken += 1
  }

  /** 退出电台会话并还原用户原先的播放模式；返回是否真的退出了。 */
  function leaveRadio(reason) {
    if (radioSession === null) return false
    var session = radioSession
    radioSession = null
    cancelRadioWait()
    var current = currentItem()
    if (session.playMode === 'random') {
      var base = state.queue.slice()
      var table = shuffledTable(base, current)
      state = playbackState.merge({
        playMode: 'random',
        loop: LOOP_OF_MODE.random,
        baseQueue: base,
        queue: table,
        index: current === null ? state.index : queueIndexOf(table, current),
      })
    } else {
      state = playbackState.merge({ playMode: session.playMode, loop: LOOP_OF_MODE[session.playMode] || session.loop })
    }
    if (!radioStarting) emit()
    if (typeof session.onExit === 'function') {
      try { session.onExit(reason || 'exit') } catch (error) {
        // 会话清理失败不能影响播放器本身的退出流程。
      }
    }
    return true
  }

  /**
   * 到队尾时向电台会话要下一批：onContinue 同步返回 true 或 Promise<boolean>。
   * 有结果时自动加载新追加的那首；没有电台会话时返回 false，让调用方按原逻辑停下。
   */
  function radioTryContinue() {
    if (radioSession === null || typeof radioSession.onContinue !== 'function') return false
    if (radioPending) return true
    if (state.index < state.queue.length - 1) return false
    radioPending = true
    var token = radioWaitToken
    var result
    try {
      result = radioSession.onContinue()
    } catch (error) {
      result = false
    }
    Promise.resolve(result).catch(function () { return false }).then(function (appended) {
      if (token !== radioWaitToken || radioSession === null) return
      radioPending = false
      if (appended === true && state.index < state.queue.length - 1) {
        var next = mpPlayableIndex(state.queue, state.index, 'none')
        if (next >= 0) load(next, true)
      }
    })
    return true
  }

  /** 排队跳下一首：提示停留 SKIP_DELAY_MS 后执行，期间换了歌或用户动手就作废。 */
  function scheduleFailureSkip(next) {
    cancelFailureSkip()
    var mine = failureSkipToken
    var forLoad = loadToken
    failureSkipTimer = window.setTimeout(function () {
      failureSkipTimer = 0
      if (mine !== failureSkipToken || forLoad !== loadToken) return
      load(next, true)
    }, PlayerOnlineFailure.SKIP_DELAY_MS)
  }
  // Media Session artwork: Windows SMTC does not reliably load the Host's proxy URL,
  // but it accepts a data URL. Cache one compressed image per cover source, fetch it
  // after the audio settles, and never rebuild metadata on every position tick.
  // The media element keeps the previous source's duration until the new source's
  // loadedmetadata; do not publish a new track against that stale timeline.
  // The slider saves every change through savePrefs; a new engine must start from
  // that value, or a restart resets the visible and audible level to 1.
  var savedVolume = Number(prefs.volume)
  if (!isFinite(savedVolume)) savedVolume = 1
  var initialPlayMode = storedPlayMode(prefs)
  var playbackState = createPlaybackState({
    initial: {
    // The order being played. In random mode this is a permutation of `baseQueue`.
    queue: [],
    /** The original order, kept as the restore point for 顺序播放. */
    baseQueue: [],
    index: -1,
    playMode: initialPlayMode,
    // Neighbour rules still speak loop modes: sequence stops, random wraps, one repeats.
    loop: LOOP_OF_MODE[initialPlayMode],
    volume: clamp(savedVolume, 0, 1),
    muted: false,
    currentTime: 0,
    duration: 0,
    buffered: 0,
    /** Folia's replayGainAppliedDb / replayGainEstimated, and whether the mode had data to apply. */
    gainAppliedDb: 0,
    gainEstimated: false,
    gainAvailable: false,
    /** The current song's own figures (Folia's `currentSong.replayGain`), for the panel's readout. */
    gainTags: null,
    /** What this song actually got: '', 'local', or a quality level returned by the source/cache. */
    quality: '',
    /** The preference this load asked for; changing the preference does not rewrite it. */
    qualityRequested: 'standard',
    qualitySource: '',
    /** True while the queue is a podcast queue, not the listener's music queue. */
    podcastMode: false,
    },
  })
  /** 读路径保持不变：state 永远指向容器里的当前对象；改写必须经 playbackState。 */
  var state = playbackState.get()

  var waitingForLeader = false
  function emit() {
    if (pendingSelection && pendingSelection.origin !== state.queue) cancelSelection()
    // 当前行之前的歌曲移到下一首时，旧目标的下标和对象都可能没变。
    if (xfadeNext >= 0 && xfadeAbort && (xfadeAbort.item !== state.queue[xfadeNext] ||
        xfadeNext !== mpPlayableIndex(state.queue, state.index, state.loop))) abortCrossfade()
    if (sessionApi && actualPlaying()) scheduleNearby()
    playbackState.emit()
  }

  /**
   * 播放状态的唯一真相：元素本身（HiFi 模式下是 HiFi 自己的状态）。
   * `state` 里不再存 playing——存了就会和元素脱节：资源换源时元素已经 paused、
   * 事件却不一定来，图标就一直停在「正在播」。
   */
  var hifiPlaying = false
  var playingEmitted = null
  function actualPlaying() {
    // HiFi 的真相在外部播放器（mpv）手里，读它自己的状态，别再用一份镜像变量。
    if (mpHifiActive()) return typeof mpHifiPlayingNow === 'function' ? mpHifiPlayingNow() : hifiPlaying === true
    return playingOfElement(audio) === true
  }

  /** 给渲染的只读快照：playing 现算，其余字段原样。 */
  function snapshot() {
    return Object.assign({}, state, { playing: actualPlaying() })
  }

  /**
   * 事实变了才通知。元素自己的事件（play / playing / pause / ended / emptied / loadstart）
   * 与 HiFi 状态变化都走这里；UI 每次渲染读 snapshot()，所以缓存不可能再失真。
   */
  function syncPlaying() {
    var now = actualPlaying()
    if (now === playingEmitted) return
    playingEmitted = now
    wakeLockController.syncWakeLock(now)
    media.syncMediaSession()
    emit()
  }

  /** 让声音真的停下（不是只把状态改掉）。 */
  function stopElement() {
    pendingAutoplay = false
    if (mpHifiActive()) {
      mpHifiPause()
      return
    }
    if (audio !== null && typeof audio.pause === 'function') audio.pause()
  }

  function emitTime() {
    playbackState.emitTime()
  }

  var wakeLockController = createWakeLock({ getState: function () { return snapshot() } })
  function patch(next) {
    // playing 不在这里写：它由 snapshot() 现算，写进来只会制造第二份真相。
    state = playbackState.patch(next).state
  }

  function currentItem() {
    return state.index >= 0 && state.queue[state.index] ? state.queue[state.index] : null
  }
  var leaderElection = createLeaderElection({
    emit: emit,
    yieldPlayback: yieldPlayback,
  })

  function otherWindowPlaying() {
    if (leaderElection.isLeader()) return false
    showToast(t('page.otherTabPlaying'))
    return true
  }

  var media = createMediaSession({
    getState: function () { return snapshot() },
    getAudio: function () { return audio },
    currentItem: currentItem,
    getApi: function () { return api },
  })

  var sessionApi = createPlayerSession({
    getState: function () {
      // The radio session ends on reload. Persist the listener's mode, not
      // the temporary sequential order used to reach the end of each batch.
      var saved = snapshot()
      if (radioSession !== null) {
        saved.playMode = radioSession.playMode
        saved.loop = radioSession.loop
      }
      return saved
    },
    getAudio: function () { return audio },
    patch: patch,
    emit: emit,
    currentItem: currentItem,
    getMedia: function () { return media },
    load: load,
    musicSession: function () { return savedPodcastPlayback },
    restoreMusic: function (value) { savedPodcastPlayback = value },
    setPendingResume: function (value, path) { pendingResumeSeconds = value; pendingResumePath = path || null },
    isLeader: function () { return leaderElection.isLeader() },
  })

  /**
   * 随机播放的队列表：当前歌固定第一位，其余按原顺序随机。
   * `base` 是原顺序（baseQueue）；当前歌不在其中时不钉，整队随机。
   * 「一轮不重复」开着时用 Folia 的按轮洗牌（上一张表里听过的排在后面）；
   * 关着时就是普通洗牌。
   */
  function shuffledTable(base, pinnedTrack) {
    var pinnedIndex = pinnedTrack === null || pinnedTrack === undefined ? -1 : queueIndexOf(base, pinnedTrack)
    if (readPrefs().shuffleRoundNoRepeat === true) {
      var round = shuffleForRound({
        songs: base,
        keyOf: shuffleRoundKeyOf,
        pinnedIndex: pinnedIndex,
        state: readShuffleRoundState(),
        counts: shuffleRoundPlayable,
      })
      writeShuffleRoundState(round.state)
      return round.queue
    }
    return shuffleTracks(base.slice(), pinnedTrack)
  }

  /** Restore the original order and point the index at the song that is still playing. */
  function restoreBaseOrder(nextMode) {
    var canonical = state.baseQueue.length > 0 ? state.baseQueue.slice() : state.queue.slice()
    var current = currentItem()
    var at = queueIndexOf(canonical, current)
    if (current && at < 0 && canonical.length > 0) at = Math.min(Math.max(state.index, 0), canonical.length - 1)
    return {
      queue: canonical,
      index: canonical.length === 0 ? -1 : at,
      playMode: nextMode,
      loop: LOOP_OF_MODE[nextMode],
    }
  }


  // ── audio element wiring ───────────────────────────────────────────

  /**
   * Events from the spare deck must not touch state. Handlers receive the
   * Event when registered and a plain reason string when called internally.
   */
  function isActiveEvent(event) {
    return event === null || event === undefined || !event.target || event.target === audio
  }

  function stopOnlineMse() {
    if (onlineMse === null) return
    var session = onlineMse
    onlineMse = null
    session.stopped = true
    try { if (session.controller !== null) session.controller.abort() } catch (error) {}
    try { if (session.reader !== null) session.reader.cancel().catch(function () {}) } catch (error) {}
    if (session.url !== '') {
      try { URL.revokeObjectURL(session.url) } catch (error) {}
    }
  }

  function readReplayGainHeaders(headers) {
    if (!headers || typeof headers.get !== 'function') return null
    var fields = {
      trackGain: headers.get('x-music-track-gain'),
      albumGain: headers.get('x-music-album-gain'),
      trackPeak: headers.get('x-music-track-peak'),
      albumPeak: headers.get('x-music-album-peak'),
    }
    var out = {}
    Object.keys(fields).forEach(function (key) {
      if (fields[key] === null || fields[key] === '') return
      var value = Number(fields[key])
      if (Number.isFinite(value)) out[key] = value
    })
    return Object.keys(out).length > 0 ? out : null
  }

  /**
   * Folia's BalanceInputs, in its own order: what is known of the song (`file`, `played`,
   * `profile`), then its tag or the platform's gain, then the stand-ins.
   */
  function balanceInputs(item, extra) {
    var kind = playbackSourceKind(item)
    var info = gainRecordFor(item)
    var record = item === null || item === undefined ? null : balanceRecordFor(item.path)
    var prof = item === null || item === undefined ? null : profileFor(item.path, item)
    return {
      file: record && record.file ? record.file : null,
      played: record && record.played ? record.played : null,
      profile: prof && !prof.partial
        ? { loudness: prof.programLoudness, peak: prof.peak }
        : null,
      tag: kind !== 'online' && info && typeof info.trackGain === 'number'
        ? { gainDb: info.trackGain, peak: typeof info.trackPeak === 'number' ? info.trackPeak : null }
        : null,
      head: prof && prof.partial ? prof.programLoudness : null,
      live: extra && typeof extra.live === 'number' ? extra.live : null,
      platformDb: kind === 'online' && info && typeof info.trackGain === 'number' ? info.trackGain : null,
      typicalDb: typicalGainDb(balanceTypicalGains()),
    }
  }

  function applyBalancePlan(choice, plan, rampSec) {
    if (!choice) return
    if (plan === 'set') {
      applyBalanceChoice(choice, rampSec === undefined ? GAIN_SET_RAMP_SEC : rampSec)
      return
    }
    if (plan === 'hold' || plan === null || plan === undefined) return
    if (typeof plan === 'object' && typeof plan.rampSec === 'number') {
      balanceMoved = true
      applyBalanceChoice(choice, plan.rampSec)
    }
  }

  /**
   * 智能平衡 re-decides the song: before it sounds a better reading sets it, during a play
   * the rules allow one move, and never while a blend can be heard. The other modes never
   * reach here (Folia runs these rules only for `replayGainMode === 'auto'`).
   */
  function reconsiderBalance(live, rampSec) {
    if (!balancing()) return
    var choice = chooseBalance(balanceInputs(currentItem(), { live: live }))
    if (balanceAppliedDb === null) {
      applyBalanceChoice(choice, rampSec === undefined ? GAIN_SET_RAMP_SEC : rampSec)
      return
    }
    var plan = planBalanceMove({
      playSec: audio === null ? 0 : audio.currentTime,
      moved: balanceMoved,
      currentDb: balanceAppliedDb,
      nextDb: choice.effectiveGainDb,
      blendAudible: crossfadeActive(),
    })
    applyBalancePlan(choice, plan, rampSec)
  }

  /** `playOnlineMse` declares its own `session`; this reads the module-level playback sessionApi.get(). */
  function isPreviewSession() {
    return sessionApi.get().preview === true
  }

  function onTime(event) {
    if (balanceMeter !== null && balancing()) {
      reconsiderBalance(balanceMeter.liveLoudness())
    }
    if (!isActiveEvent(event)) return
    if (audio === null) return
    // 时间在走就说明元素在播：顺手把派生状态对齐一次（正常路径上一条事件已经做过）。
    syncPlaying()
    state = playbackState.merge({ currentTime: audio.currentTime })
    // Folia's stage duration is the element's own duration. A preview clip is the whole
    // file (about 30 s), so the bar and the clock must follow it rather than the catalogue
    // length; MSE reports only appended data, hence the buffered fallback.
    if (sessionApi.get().preview === true) {
      var mediaDuration = Number(audio.duration)
      if (!isFinite(mediaDuration) || mediaDuration <= 0) {
        var buffered = audio.buffered
        if (buffered !== null && buffered !== undefined && buffered.length > 0) {
          mediaDuration = Number(buffered.end(buffered.length - 1))
        }
      }
      if (isFinite(mediaDuration) && mediaDuration > 0 && Math.abs((Number(state.duration) || 0) - mediaDuration) > 0.25) {
        state = playbackState.merge({ duration: mediaDuration })
      }
    }
    emitTime()
    if (!mpHifiActive()) sessionApi.trackListening()
    maybeCrossfade()
  }

  function onPlaying(event) {
    if (!isActiveEvent(event)) return
    if (sessionApi.get().episodeEnded) sessionApi.resetSession(currentItem())
    errorStreak = 0
    retryAt = null
    scheduleNearby()
    // `play` only asks the element to start; `playing` means media is actually
    // advancing. The pause icon must not appear while a seek is still buffering.
    syncPlaying()
  }

  function onPlay(event) {
    if (!isActiveEvent(event)) return
    // Warm the next online track while this one plays (crossfade only).
    maybePrefetchNext()
  }

  function onPause(event) {
    if (!isActiveEvent(event)) return
    sessionApi.flushListening(true)
    sessionApi.flushSessionPosition()
    sessionApi.savePlaybackState()
    // 状态是派生的：元素已经 paused，通知一次让 UI 重新取快照即可。
    syncPlaying()
  }

  function onEnded(event) {
    if (!leaderElection.isLeader() || !isActiveEvent(event)) return
    // The song was heard whole: keep its reading for the next play. Only 智能平衡 measures.
    if (balancing()) commitBalanceReading(currentItem(), audio === null ? 0 : audio.duration)
    // Folia's cache rule: the song was heard whole, so the Host may keep it.
    sessionApi.reportPlayed(currentItem())
    sessionApi.reportProviderPlayback()
    sessionApi.flushListening(true)
    var item = currentItem()
    if (item && item.kind === 'podcast' && !sessionApi.get().preview) {
      // 实际结束优先于标称时长。后到的暂停、切歌和关闭事件也不能再写回旧时间。
      sessionApi.get().episodeEnded = true
      sessionApi.episodePosition(item, null)
      sessionApi.savePlaybackState()
    } else {
      sessionApi.flushSessionPosition()
    }
    if (pendingSelection || state.queue.length === 0) return
    if (state.loop === 'one') {
      sessionApi.resetSession(currentItem())
      state = playbackState.merge({ currentTime: 0 })
      emitTime()
      if (mpHifiActive()) {
        mpHifiSeek(0)
        mpHifiPlay()
      } else if (audio) {
        audio.currentTime = 0
        audio.play().catch(function () {})
      }
      return
    }
    if (state.loop === 'none' && state.index >= state.queue.length - 1) {
      stopElement()
      radioTryContinue()
      return
    }
    var nextAtEnd = mpPlayableIndex(state.queue, state.index, state.loop)
    if (nextAtEnd < 0) { stopElement(); return }
    load(nextAtEnd, true)
  }

  /** Preserve what the listener asked for before MSE is torn down and playback restarts. */
  function captureMseFallbackIntent() {
    var intent = mpFallbackPlaybackState({
      pendingAutoplay: pendingAutoplay,
      playing: actualPlaying(),
      paused: audio === null ? true : audio.paused,
      ended: audio === null ? true : audio.ended,
      currentTime: audio === null ? 0 : audio.currentTime,
    })
    if (intent.resumeAt !== null && pendingResumeSeconds === null) pendingResumeSeconds = intent.resumeAt
    return intent.shouldResume
  }
  function onError(eventOrReason) {
    if (
      eventOrReason !== null &&
      typeof eventOrReason === 'object' &&
      eventOrReason.target &&
      eventOrReason.target !== audio
    ) {
      return
    }
    var reason =
      typeof eventOrReason === 'string'
        ? eventOrReason
        : eventOrReason && typeof eventOrReason.message === 'string'
          ? eventOrReason.message
          : ''
    // Chromium's pipeline text is a kernel detail: keep it in the log and say the rest in words.
    if (isBrowserMediaFailureText(reason)) {
      console.warn('[Player] Media pipeline failure:', reason)
      reason = ''
    }
    // 给用户看的只能是通俗句子：上游原文（英文错误码、平台包名、HTTP 文本）进日志就够。
    // 本插件自己的文案都是中文，所以「没有汉字」就是「技术信息」。
    if (reason !== '' && !/[\u4e00-\u9fff]/.test(reason)) {
      console.warn('[Music:Player] playback failure:', reason)
      reason = ''
    }
    var failedTrack = state.queue[state.index] || null
    // Folia never decodes an online song through MediaSource: it hands the address to the
    // media element, which sniffs the container itself. Keep that as the safety net when an
    // MSE append/decoder rejects a stream whose declared type was wrong (issue #28).
    if (
      failedTrack !== null && failedTrack.onlineProvider &&
      onlineMse !== null &&
      mseFallbackToken !== loadToken
    ) {
      mseFallbackToken = loadToken
      var fallbackPlaying = captureMseFallbackIntent()
      console.warn('[Music:Player] MSE could not decode the stream; playing it directly like Folia')
      stopOnlineMse()
      pendingAutoplay = fallbackPlaying
      startOnlineBlob(failedTrack, loadToken, { promise: Promise.resolve(), resolve: function () {} }, null)
      return
    }
    errorStreak += 1
    // 失败先停在原地：提示要留给人看清，跳曲由 scheduleFailureSkip 延后执行。
    // An online track that could not be played says so: the queue stops on it, so the
    // "skipped to the next track" wording would be wrong there.
    if (reason === '' && failedTrack !== null && failedTrack.onlineProvider) reason = t('page.playbackFailedMedia')
    if (failedTrack && failedTrack.onlineProvider) {
      retryAt = { token: loadToken, item: failedTrack, seconds: state.currentTime || pendingResumeSeconds || 0 }
      if (cacheHit && recoverCachedTrack(failedTrack)) return
    }
    playbackState.emitError({ track: failedTrack, streak: errorStreak, reason: reason || '' })
    // An online track that cannot be fetched (expired sign-in, rights restriction, provider
    // refusal) must not spin the queue: stop on it and let the toast name the reason.
    if (failedTrack !== null && failedTrack.onlineProvider) {
      // Folia's autoSkipUnplayable: a track the account cannot play is skipped like a
      // taken-down one instead of parking the queue on it. A run of failures stops.
      var onlineDecision = PlayerOnlineFailure.afterFailure('audio-unplayable', {
        autoSkip: readPrefs().autoSkipUnplayable === true,
        streak: errorStreak,
        queueLength: state.queue.length,
      })
      var skipTo = onlineDecision.action === 'skip' ? mpPlayableIndex(state.queue, state.index, state.loop) : -1
      if (skipTo < 0) {
        stopElement()
        if (onlineDecision.action === 'skip' && radioTryContinue()) return
        errorStreak = 0
        return
      }
      stopElement()
      scheduleFailureSkip(skipTo)
      return
    }
    // 本地曲目解码失败：同样先停一下再跳，连续失败到上限就停住。
    if (errorStreak > PlayerOnlineFailure.MAX_CONSECUTIVE_SKIPS || state.queue.length <= 1) {
      errorStreak = 0
      stopElement()
      return
    }
    var nextAfterError = mpPlayableIndex(state.queue, state.index, state.loop)
    if (nextAfterError < 0) {
      errorStreak = 0
      stopElement()
      return
    }
    stopElement()
    scheduleFailureSkip(nextAfterError)
  }

  function releaseObjectUrl() {
    if (objectUrl === null) return
    try {
      URL.revokeObjectURL(objectUrl)
    } catch (error) {
      // Revoking twice is harmless.
    }
    objectUrl = null
  }

  function cancelPendingFetch() {
    onlineLoad = null
    progressive = null
    if (fetchAbort === null) return
    try {
      fetchAbort.abort()
    } catch (error) {
      // Already settled.
    }
    fetchAbort = null
  }

  /**
   * Load one track through a local Blob URL.
   *
   * Playing from `blob:` is deliberate: on the Desktop (Electron) media
   * stack, writes to `currentTime` on this plugin's HTTP stream are
   * silently dropped while readyState is already 4, so seeking restarted
   * the track. A Blob is local media and seeks reliably. The download is a
   * loopback request, so it costs one disk read, not a network hop.
   */
  // 音量与 duck 在 player/engine/output.js；这里只把七个读口子交给它。
  var output = createOutput({
    getState: function () { return snapshot() },
    getAudio: function () { return audio },
    getAudioB: function () { return audioB },
    getGraph: function () { return foliaGraph },
    getMasterGain: function () { return gainNode },
    getAppliedGainDb: function () { return appliedGainDb },
    emit: emit,
  })

  function applyOutputVolume(fadeSeconds) {
    output.apply(fadeSeconds)
  }

  function gainDbToLinear(db) {
    return output.gainDbToLinear(db)
  }

  /** 线性增益写入在 engine/gain-ramp.js（纯函数，时间点显式传入）。 */
  function applyTrimGain(node, linear, paused, rampSec) {
    if (audioContext === null) return
    applyTrimGainAt(node, linear, paused, rampSec, audioContext.currentTime)
  }

  /**
   * Write the song's gain where Folia writes it: the active deck's own `replayGain` node.
   * Every mode ends here, so exactly one of them is in effect, and the song fading out
   * keeps its own gain on its own deck.
   */
  function writeDeckGain(db, rampSec) {
    var next = Number(db)
    appliedGainDb = Number.isFinite(next) ? next : 0
    if (replayGainNode !== null && audioContext !== null) {
      applyTrimGain(replayGainNode, gainDbToLinear(appliedGainDb), audio === null || audio.paused === true, rampSec)
    } else {
      applyOutputVolume()
    }
    patch({ gainAppliedDb: appliedGainDb, gainEstimated: appliedGainEstimated === true, gainAvailable: appliedGainAvailable === true })
  }

  /**
   * Routing a cross-origin media element through Web Audio silences it: the
   * browser has no CORS grant, so the graph only outputs zeros. The plugin
   * normally plays blobs (same-origin), but the stream fallback assigns a
   * remote URL, and one media element can only enter Web Audio once.
   */
  function canRouteThroughWebAudio(el) {
    var source = ''
    try {
      source = String(el.currentSrc || el.src || '')
    } catch (error) {
      source = ''
    }
    if (source === '') return true
    if (source.indexOf('blob:') === 0 || source.indexOf('data:') === 0) return true
    // The Host grants CORS to the desktop origin for this one temporary source.
    if (progressive !== null && el.crossOrigin === 'anonymous' && source === progressive.local) return true
    try {
      return new URL(source, window.location.href).origin === window.location.origin
    } catch (error) {
      return false
    }
  }

  /**
   * Push the current EQ settings into Folia's graph. The old preamp/headroom
   * path is gone: Folia owns the ten filters and the effect chain.
   */
  function applyEq(immediate) {
    if (foliaGraph === null) return
    foliaGraph.setEq({
      enabled: eq.enabled,
      gains: eq.bands,
      preset: 'custom1',
      effects: eq.effects,
    })
  }


  function createLoudnessGate() {
    var resolveGate = null
    var promise = new Promise(function (resolve) {
      resolveGate = resolve
    })
    loudnessGate = promise
    return {
      promise: promise,
      resolve: function () {
        if (resolveGate !== null) {
          var finish = resolveGate
          resolveGate = null
          finish()
        }
      },
    }
  }

  /**
   * Online playback waits for the first lyric, local files warm it in parallel.
   * The optional word-by-word upgrade is separate. Always resolves, and is a no-op
   * when the loader is absent (tests, or a client built without the lyric surface).
   */
  function whenLyricReady(item) {
    var loader = typeof MPLyricLoader === 'undefined' ? null : MPLyricLoader
    if (loader === null || typeof loader !== 'object' || typeof loader.whenReady !== 'function') {
      return Promise.resolve(null)
    }
    try {
      return loader.whenReady(item).catch(function () {
        return null
      })
    } catch (error) {
      return Promise.resolve(null)
    }
  }

  function playAfterLoudness(token) {
    var gate = loudnessGate === null ? Promise.resolve() : loudnessGate
    // Lyrics have their own loading state. Never hold an audible deck for network text.
    void whenLyricReady(currentItem())
    gate
      .then(function () {
        if (token !== loadToken || pendingAutoplay !== true || audio === null || !leaderElection.isLeader()) return
        pendingAutoplay = false
        var context = api.ensureAnalyser()
        if (context !== null && audioContext !== null && audioContext.state === 'suspended') {
          audioContext.resume().catch(function () {
            // If the context cannot start, leave the media element untouched.
          })
        }
        if (foliaTransport !== null) {
          foliaTransport.play(foliaTransport.getActiveDeck()).catch(function () {
            // Autoplay may still be blocked; the play event will update the UI.
          })
        } else {
          audio.play().catch(function () {
            // Autoplay may still be blocked; the play event will update the UI.
          })
        }
      })
  }

  /** Apply the balance's decision to the active deck (Folia's balancePlay.setGain). */
  function applyBalanceChoice(choice, rampSec) {
    if (!choice) return
    balanceAppliedDb = Number(choice.effectiveGainDb) || 0
    appliedGainEstimated = choice.estimated === true
    appliedGainAvailable = true
    writeDeckGain(balanceAppliedDb, rampSec)
  }

  /** A whole play becomes a reading for this song, and joins the typical gains (Folia's learnPlayedSong). */
  function commitBalanceReading(item, durationSec, meter) {
    var heardBy = meter === undefined || meter === null ? balanceMeter : meter
    if (heardBy === null) return
    var play = heardBy.play()
    if (typeof heardBy.reset === 'function') heardBy.reset()
    if (!item) return
    var prof = profileFor(item.path, item)
    if (balanceWholePlayIssue(play, durationSec, prof ? prof.leadIn : 0) !== null) return
    noteBalanceMeasurement(item.path, 'played', play)
  }

  /** Folia's profile look-ahead: measure the next local track while this one plays. */
  function prefetchNextProfile() {
    var token = profileToken
    var stillCurrent = function () { return token === profileToken }
    if (state.index < 0 || state.queue.length < 2) return
    var next = mpPlayableIndex(state.queue, state.index, state.loop)
    if (next < 0 || next === state.index) return
    var item = state.queue[next]
    if (!item || typeof item.path !== 'string' || item.path === '') return
    if (prefetchedProfilePath === item.path || profileFor(item.path, item) !== null) return
    if (profileAbort) profileAbort.abort()
    var controller = typeof AbortController === 'function' ? new AbortController() : null
    profileAbort = controller
    var signal = controller ? controller.signal : undefined
    stillCurrent = function () { return token === profileToken && (!signal || !signal.aborted) }
    if (item.onlineProvider && item.onlineProvider !== 'navidrome') {
      // Folia analyses an online track only when its bytes are already in hand:
      // the crossfade prefetch, or the Host's played-through media cache.
      if (prefetchedNext !== null && prefetchedNext.path === item.path) {
        prefetchedProfilePath = item.path
        analyzeLoudnessBlob(
          item,
          prefetchedNext.blob,
          stillCurrent,
          function () { /* the store is the result */ },
        ).catch(function () { /* optional */ })
        return
      }
      getJson(API + 'online/cache-info?provider=' + encodeURIComponent(item.onlineProvider) + '&id=' + encodeURIComponent(item.onlineId || ''))
        .then(function (info) {
          if (!stillCurrent() || !info || info.cached !== true) return null
          prefetchedProfilePath = item.path
          return fetch(streamUrl(item.path), { signal: signal })
            .then(function (response) {
              if (!response.ok) throw new Error('HTTP ' + response.status)
              return response.blob()
            })
            .then(function (blob) {
              return analyzeLoudnessBlob(
                item,
                blob,
                stillCurrent,
                function () { /* the store is the result */ },
              )
            })
        })
        .catch(function () { /* optional */ })
      return
    }
    prefetchedProfilePath = item.path
    var request = item.onlineProvider === 'navidrome'
      ? fetch(onlineUrlFor(item), { signal: signal, headers: { Range: 'bytes=0-1572863' } })
      : fetch(streamUrl(item.path), { signal: signal })
    request
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status)
        return response.blob()
      })
      .then(function (blob) {
        if (item.onlineProvider === 'navidrome') return analyzePartialLoudnessBlob(item, blob, stillCurrent)
        return analyzeLoudnessBlob(
          item,
          blob,
          stillCurrent,
          function () { /* the store is the result */ },
        )
      })
      .catch(function () {
        // A profile is optional; playback never waits for it.
      })
  }

  // Folia's audio bridge applies a known gain first, then reconsiders it when a
  // profile arrives. A cache hit is synchronous; a cold decode must not hold play.
  function scheduleLoudness(item, blob) {
    var token = (loudnessToken += 1)
    currentLoudnessBlob = blob || null
    if (!item || !blob) return
    function current() { return token === loudnessToken }
    analyzeLoudnessBlob(item, blob, current, function () {
      if (current()) reconsiderBalance(null)
    })
      .catch(function () { /* The initial gain is still valid. */ })
      .then(function (measured) {
        if (!current()) return
        if (!measured) reconsiderBalance(null)
        prefetchNextProfile()
      })
  }

  /** Point the active deck at a source through Folia's transport. */
  function loadActiveSource(url) {
    if (foliaTransport !== null) {
      return foliaTransport.load(foliaTransport.getActiveDeck(), url, { autoplay: false })
    }
    if (audio !== null) {
      audio.src = url
      audio.load()
    }
    return Promise.resolve(true)
  }

  function prepareOnlineElement() {
    if (audio === null) return
    audio.pause()
    audio.removeAttribute('src')
    audio.load()
    releaseObjectUrl()
    currentBlob = null
    audio.preload = 'auto'
  }

  function applyPlatformGain(headers) {
    var gain = readReplayGainHeaders(headers)
    if (gain === null) return false
    // The gain belongs to the song (Folia's `song.replayGain`), so it is kept where the panel
    // and the balance can read it too — not only on the audio graph.
    rememberGainRecord(currentItem(), gain)
    // Folia gives an online song the platform's own figures in the tag modes too, not only
    // to the balance, so the mode is re-decided rather than only re-balanced.
    applyModeGain(GAIN_SET_RAMP_SEC)
    return true
  }

  /**
   * What the Host's answer itself says about this stream: the quality really served, and whether
   * it is a preview clip. The pre-check before playback normally says this too, but it can fail
   * or be overtaken by a preference change; Folia learns the same from the URL it was handed
   * (omni.ts isPreviewAudioSource / previewClipStartMsOf), so the answer's own headers decide here.
   */
  // Folia handleOnlineMediaFailure：只针对失败的缓存重取一次。DSH 在线流也使用 Blob，
  // 所以按 Host 的真实命中标记区分来源，不能用 blob: 前缀判断。
  function recoverCachedTrack(item) {
    if (cacheRetryToken === loadToken || pendingSelection || !cacheHit) return false
    var token = cacheRetryToken = loadToken
    var target = (onlineLoad && onlineLoad.target) || state.currentTime || pendingResumeSeconds || 0
    var autoplay = pendingAutoplay || actualPlaying() || !!(progressive && progressive.autoplay)
    cacheHit = false
    cancelPendingFetch()
    stopOnlineMse()
    pendingAutoplay = autoplay
    onlineLoad = { target: target, recovering: true }
    var controller = fetchAbort = new AbortController()
    function current() { return token === loadToken && !controller.signal.aborted && item === currentItem() }
    Promise.resolve(sessionApi.reportCacheDistrust(item)).then(function () {
      if (!current()) return
      return resolveAddress(item, { signal: controller.signal, renew: true })
    }).then(function (info) {
      if (!current()) return
      if (info && info.ok === false) { reportOnlineFailure(item, info); return }
      startOnlineBlob(item, token, createLoudnessGate())
    }).catch(function (error) {
      if (current()) reportOnlineFailure(item, { case: error.case || 'network' })
    })
    return true
  }

  function syncOnlineStreamInfo(headers) {
    if (!headers || typeof headers.get !== 'function') return
    cacheHit = headers.get('x-music-cache-hit') === '1'
    var level = headers.get('x-music-quality')
    var source = cacheHit ? 'cache' : 'online'
    if (state.qualitySource !== source || (level && state.quality !== level)) {
      patch({ quality: level || state.quality, qualitySource: source })
    }
    if (headers.get('x-music-preview') === '1' && sessionApi.get().preview !== true) {
      sessionApi.get().preview = true
      sessionApi.get().clipStartMs = Math.max(0, Number(headers.get('x-music-preview-start-ms')) || 0)
      showToast(t('online.previewOnly'))
    }
  }

  /** Gain is metadata: HEAD only when the stream response did not carry it. */
  function loadOnlineHeadGain(item, token) {
    fetch(onlineUrlFor(item), { method: 'HEAD' })
      .then(function (response) {
        if (!response.ok || token !== loadToken) return
        applyPlatformGain(response.headers)
      })
      .catch(function () { /* metadata only */ })
  }

  /** A cached copy can supply the full profile without delaying sound. */
  function loadCachedOnlineProfile(item, token) {
    getJson(API + 'online/cache-info?provider=' + encodeURIComponent(item.onlineProvider) + '&id=' + encodeURIComponent(item.onlineId || ''))
      .then(function (info) {
        if (!info || info.cached !== true || token !== loadToken) return null
        return fetch(streamUrl(item.path))
          .then(function (response) {
            if (!response.ok) throw new Error('HTTP ' + response.status)
            return response.blob()
          })
          .then(function (blob) {
            return analyzeLoudnessBlob(
              item,
              blob,
              function () { return token === loadToken },
              function () { /* the store is the result */ },
            )
          })
      })
      .catch(function () { /* optional */ })
  }

  /**
   * The Host answers a refused stream with a failure case or an unclassified
   * message (for example a CDN refusal). Keep both for the playback decision.
   * The media element cannot see an HTTP answer at all: given the same URL it reports the
   * kernel's demuxer text instead, so the reason has to be read here.
   */
  function onlineStreamFailure(response) {
    return response.json().catch(function () { return null }).then(function (body) {
      var message = body && body.error && typeof body.error.message === 'string' ? body.error.message.trim() : ''
      var failure = new Error(message === '' ? 'HTTP ' + response.status : message)
      failure.onlineStreamRefused = true
      var detail = body && body.error || {}
      failure.status = Number(detail.upstreamStatus || detail.status) || 0
      failure.retryAfterMs = Number(detail.retryAfterMs) || 0
      failure.timedOut = detail.timedOut === true
      failure.case = body && body.error && typeof body.error.case === 'string' ? body.error.case : ''
      if (!failure.case && failure.status === 429) failure.case = 'retry-later'
      if (!failure.case && failure.status >= 500) failure.case = 'unreachable'
      return failure
    })
  }

  /** The direct-element fallback cannot use the MSE session's seek queue; wait for metadata. */
  function applyDirectSavedStart(item, token) {
    function seekTo(seconds) {
      if (token !== loadToken || audio === null) return
      try {
        audio.currentTime = seconds
      } catch (error) {
        return
      }
      if (pendingAutoplay && audio.paused) playAfterLoudness(token)
    }
    // A preview clip starts at its own beginning; a position saved from a whole-song play
    // (or the catalogue clock) would land past its end.
    if (sessionApi.get().preview === true) {
      pendingResumeSeconds = null
      return
    }
    function whenReady(seconds) {
      if (audio === null) return
      if (audio.readyState >= 1) {
        seekTo(seconds)
        return
      }
      audio.addEventListener('loadedmetadata', function () { seekTo(seconds) }, { once: true })
    }
    if (pendingResumeSeconds !== null) {
      var savedSeconds = pendingResumeSeconds
      pendingResumeSeconds = null
      if (savedSeconds > 0) whenReady(savedSeconds)
      return
    }
    if (!sessionApi.isLocalTrack(item)) return
    if (readPrefs().rememberPerTrack !== true || typeof item.path !== 'string' || item.path === '') return
    getJson(API + 'position?path=' + encodeURIComponent(item.path))
      .then(function (body) {
        if (token !== loadToken) return
        var seconds = Number(body.lastPositionSec)
        if (isFinite(seconds) && seconds > 1) whenReady(seconds)
      })
      .catch(function () {})
  }

  function finishOnlineLoad(item, token, loudness) {
    if (token !== loadToken || audio === null) return
    var target = onlineLoad === null ? null : onlineLoad.target
    if (onlineLoad && onlineLoad.recovering) showToast(t('online.streamRecovered'))
    onlineLoad = null
    if (target !== null && !isPreviewSession()) {
      pendingResumeSeconds = null
      api.seek(target)
    } else {
      applyDirectSavedStart(item, token)
    }
    loudness.resolve()
    if (pendingAutoplay) playAfterLoudness(token)
  }

  // A native stream may outlive its signed address. Refresh it once on a
  // network error or long pause, without creating another listening session.
  function renewProgressive(session) {
    if (!session || session !== progressive || session.cached || !session.item.onlineId ||
        session.token !== loadToken || renewalToken === loadToken || pendingSelection ||
        typeof onlineStreamInfo !== 'function') return false
    var target = onlineLoad && onlineLoad.target !== null ? onlineLoad.target : session.target
    if (target === null) target = Number(state.currentTime) || Number(audio.currentTime) || 0
    renewalToken = loadToken
    cancelPendingFetch()
    pendingAutoplay = session.autoplay
    onlineLoad = { target: target, recovering: true }
    var controller = fetchAbort = new AbortController()
    showToast(t('online.refreshingStream'))
    resolveAddress(session.item, { signal: controller.signal, renew: true }).then(function (info) {
      if (controller.signal.aborted || session.token !== loadToken) return
      if (info && info.ok === false) { reportOnlineFailure(session.item, info); return }
      startOnlineBlob(session.item, session.token, createLoudnessGate())
    }).catch(function (error) {
      if (!controller.signal.aborted && session.token === loadToken) onError(error.message)
    })
    return true
  }

  /** A rejected Range or an unusable timeline gets one complete-file retry at the same time. */
  function retryProgressiveAsBlob() {
    var session = progressive
    if (session === null || session.token !== loadToken) return
    var target = onlineLoad !== null ? onlineLoad.target : session.target
    if (target === null && state.currentTime > 0) target = state.currentTime
    cancelPendingFetch()
    pendingAutoplay = session.autoplay
    onlineLoad = { target: target, complete: true }
    startOnlineBlob(session.item, session.token, createLoudnessGate())
  }

  /** Folia seeks on the native element. On Desktop it needs a host URL with Content-Length. */
  function startOnlineDirect(item, token, loudness, headers) {
    if (token !== loadToken) return
    syncOnlineStreamInfo(headers)
    stopOnlineMse()
    var local = mpDesktopMediaUrl(headers)
    if (mpDesktopPlayback() && !local) {
      if (onlineLoad === null) onlineLoad = { target: null }
      onlineLoad.complete = true
      startOnlineBlob(item, token, loudness, headers)
      return
    }
    prepareOnlineElement()
    var resolved = local || onlineUrlFor(item, true)
    if (resolved === '') {
      loudness.resolve()
      onError(t('page.playbackFailedNoReason'))
      return
    }
    if (headers === undefined || headers === null || !applyPlatformGain(headers)) loadOnlineHeadGain(item, token)
    if (local) audio.crossOrigin = 'anonymous'
    var session = { item: item, token: token, target: null, autoplay: pendingAutoplay, local: local,
      cached: !!(onlineLoad && onlineLoad.cached), pausedAt: 0 }
    progressive = session
    var controller = new AbortController()
    fetchAbort = controller
    audio.addEventListener('seeked', function () {
      if (progressive !== session || session.target === null || audio.seeking) return
      if (session.target > 0.5 && audio.currentTime === 0) retryProgressiveAsBlob()
      else session.target = null
    }, { signal: controller.signal })
    loadActiveSource(resolved)
    function ready() {
      if (progressive !== session || token !== loadToken || !audio) return
      if (audio.seekable && (!audio.seekable.length || !audio.seekable.end(0))) {
        retryProgressiveAsBlob()
        return
      }
      finishOnlineLoad(item, token, loudness)
    }
    if (audio.readyState < 1) audio.addEventListener('loadedmetadata', ready, { once: true, signal: controller.signal })
    else ready()
  }

  /**
   * Folia hands the media element a CDN URL and seeks natively. Behind the Host proxy,
   * writing currentTime on the HTTP stream is dropped by the Electron media stack (the old
   * reason MSE exists), so download the response into a Blob: local media seeks reliably and
   * has none of MSE's SourceBuffer quota. Large songs still use the direct route.
   */
  function startOnlineBlob(item, token, loudness, headers) {
    if (token !== loadToken) return
    stopOnlineMse()
    prepareOnlineElement()
    var prepared = takePreparedStream()
    var controller = prepared ? prepared.controller : typeof AbortController !== 'undefined' ? new AbortController() : null
    fetchAbort = controller
    var complete = onlineLoad !== null && onlineLoad.complete === true
    var podcast = item.kind === 'podcast'
    var url = onlineUrlFor(item)
    var options = controller === null ? {} : { signal: controller.signal }
    options.headers = complete ? {} : mpOnlineRequestHeaders()
    // A failed native range gets a fresh sequential read, even if the source lies about Range.
    if (podcast && !complete) options.headers.Range = audioByteRange(0, null)
    var request = prepared ? Promise.resolve(prepared.response) : requestMedia(item, url, options, onlineLoad && onlineLoad.cached)
    request
      .then(function (response) {
        if (token !== loadToken) {
          if (response.body !== null) response.body.cancel().catch(function () {})
          loudness.resolve()
          return null
        }
        if (!response.ok) return onlineStreamFailure(response).then(function (failure) { throw failure })
        syncOnlineStreamInfo(response.headers)
        // The Host repeats the size as x-music-total-bytes. A large song must not be
        // collected with one response.blob() behind the desktop shell.
        var web = typeof window !== 'undefined' && window.location && /^https?:$/.test(window.location.protocol)
        var canStream = mpDesktopPlayback() ? !!mpDesktopMediaUrl(response.headers) : web || !podcast
        if (!complete && canStream && mpMseStreamTooLarge(response.headers)) {
          if (response.body !== null) response.body.cancel().catch(function () {})
          if (fetchAbort === controller) fetchAbort = null
          startOnlineDirect(item, token, loudness, response.headers)
          return null
        }
        var gainHeaders = headers === undefined || headers === null ? response.headers : headers
        if (!applyPlatformGain(gainHeaders)) loadOnlineHeadGain(item, token)
        if (podcast || complete || mpMseStreamTooLarge(response.headers)) {
          return readSeekableBlob(url, response, options.signal, onlineStreamFailure, function (fraction) {
            if (token !== loadToken || !(item.durationSec > 0) || sessionApi.get().preview) return
            state = playbackState.merge({ buffered: item.durationSec * fraction })
            emitTime()
          })
        }
        return response.blob()
      })
      .then(function (blob) {
        if (blob === null || token !== loadToken) return
        if (audio === null) {
          fetchAbort = null
          onlineLoad = null
          loudness.resolve()
          return
        }
        releaseObjectUrl()
        objectUrl = URL.createObjectURL(blob)
        // Do not decode a whole episode a second time for music crossfade / loudness analysis.
        var analyze = !podcast && !complete && blob.size <= MP_MSE_MAX_STREAM_BYTES
        if (analyze) currentBlob = blob
        loadActiveSource(objectUrl)
        function ready() {
          if (token !== loadToken || audio === null) return
          fetchAbort = null
          finishOnlineLoad(item, token, loudness)
        }
        if (audio.readyState < 1) audio.addEventListener('loadedmetadata', ready, { once: true, signal: options.signal })
        else ready()
        if (analyze) loadCachedOnlineProfile(item, token)
      })
      .catch(function (error) {
        if (token !== loadToken) {
          loudness.resolve()
          return
        }
        fetchAbort = null
        onlineLoad = null
        loudness.resolve()
        if (error && error.name === 'AbortError') return
        if (error && error.onlineStreamRefused === true) {
          reportOnlineFailure(item, error)
          return
        }
        onError(error && typeof error.message === 'string' ? error.message : '')
      })
  }

  // 失败分类与「停 / 跳 / 重试」规则在 player/engine/online-failure.js（PlayerOnlineFailure）。
  // 这里只负责执行：翻译文案、累加错误连击、决定跳下一首还是停住。
  function onlineFailureText(caseId, params) {
    return t(PlayerOnlineFailure.keyOf(caseId), params)
  }

  // The session can expire between stream-info and the real request (#40).
  // Use the same translation and stop/skip policy for preflight, Blob and MSE.
  function reportOnlineFailure(item, info) {
    if (item === currentItem()) retryAt = { token: loadToken, item: item,
      seconds: onlineLoad && onlineLoad.target || state.currentTime || pendingResumeSeconds || 0 }
    onlineLoad = null
    if (info.case === 'taken-down' && manualToken === loadToken && item === currentItem()) {
      manualToken = -1
      return offerReplacement(state.queue, state.index)
    }
    if (info.onlineStreamRefused && !info.case) {
      onError(info.message)
      return
    }
    showToast(
      onlineFailureText(info.case, { source: sourceLabelOf(item.onlineProvider) }),
      PlayerOnlineFailure.SKIP_DELAY_MS,
    )
    onlineFailureSkipOrStop(info.case)
  }

  /** Folia's stop/skip decision for one classified failure. */
  function onlineFailureSkipOrStop(caseId) {
    var autoSkip = readPrefs().autoSkipUnplayable === true
    errorStreak += 1
    var next = PlayerOnlineFailure.afterFailure(caseId, {
      autoSkip: autoSkip,
      streak: errorStreak,
      queueLength: state.queue.length,
    }).action === 'skip' ? mpPlayableIndex(state.queue, state.index, state.loop) : -1
    if (next < 0) {
      errorStreak = 0
      stopElement()
      return
    }
    // 先把声音真的停下，再排队跳：提示停留期间列表不能继续滚动。
    stopElement()
    scheduleFailureSkip(next)
  }

  // Keep the current deck and session intact until the Host has accepted the next
  // media request. The response is handed to MSE/Blob once, including the first Range.
  // 仅主动点播且平台明确下架时查其他版本。请求完成、确认播放各核对一次。
  var alternativeRequest = null
  var manualToken = -1
  function offerReplacement(list, at) {
    var item = list[at]
    cancelSelection()
    if (!item || !['netease', 'qq'].includes(item.onlineProvider) || !item.onlineId) return showToast(p3UnavailableText(item))
    var owner = onlineAccountSession(item.onlineProvider)
    var task = alternativeRequest = new AbortController()
    var original = state.queue
    var token = loadToken
    var current = function () {
      return alternativeRequest === task && original === state.queue && token === loadToken && onlineSessionCurrent(owner)
    }
    return getJson(API + 'online/replacement?provider=' + encodeURIComponent(item.onlineProvider) +
      '&id=' + encodeURIComponent(item.onlineId), { signal: task.signal }).then(function (body) {
      if (!current()) return
      if (body.error) throw Error(body.error)
      var answer = body.replacement
      var song = answer && answer.song && onlineTrackOf(answer.song)
      if (!song || !mpCanPlayTrack(song) || song.path === item.path) return showToast(t('online.noReplacement'))
      pushLayer('confirm', {
        title: t('online.replacement'),
        text: [item.title, '→', song.title, song.artist, song.album, answer.label].filter(Boolean).join('  '),
        confirmLabel: t('online.replacementPlay'),
        onConfirm: function () {
          if (!current() || !mpCanPlayTrack(song)) return
          var queue = list.slice()
          queue[at] = song
          api.playList(queue, at)
        },
      })
    }).catch(function () { if (current()) showToast(t('online.replacementError')) })
  }
  var pendingSelection = null
  var nearby = null

  function cancelSelection() {
    if (alternativeRequest) alternativeRequest.abort()
    alternativeRequest = null
    var pending = pendingSelection
    pendingSelection = null
    if (pending && pending.controller) pending.controller.abort()
  }

  function cancelNearby() {
    if (nearby === null) return
    clearTimeout(nearby.timer)
    if (nearby.controller) nearby.controller.abort()
    nearby = null
  }

  function scheduleNearby() {
    if (typeof onlineStreamInfo !== 'function' || !sessionApi || !sessionApi.nearbyTracks) return
    var quality = normalizeAudioQuality(readPrefs().onlineQuality)
    if (nearby && nearby.queue === state.queue && nearby.index === state.index &&
        nearby.loop === state.loop && nearby.quality === quality) return
    cancelNearby()
    var tracks = sessionApi.nearbyTracks()
    if (!tracks.length) return
    var job = nearby = { queue: state.queue, index: state.index, loop: state.loop, quality: quality,
      controller: typeof AbortController === 'function' ? new AbortController() : null }
    job.timer = setTimeout(async function () {
      if (nearby !== job) return
      if (!actualPlaying()) { cancelNearby(); return }
      sessionApi.prefetchLyricsAround()
      for (var track of tracks) {
        if (nearby !== job) return
        if (!track.onlineProvider || !track.onlineId || track.podcastPaid || track.kind === 'podcast' ||
            track.onlineProvider === 'fnmusic' || track.onlineProvider === 'navidrome') continue
        try {
          if (typeof Image === 'function' && typeof trackCoverSrc === 'function') {
            var src = trackCoverSrc(track)
            if (src) new Image().src = src
          }
          await resolveAddress(track, { quality: quality, prefetch: true, signal: job.controller && job.controller.signal })
        } catch (error) { /* Optional work never interrupts playback. */ }
      }
    }, 400)
  }

  async function prepareStream(item, controller) {
    var signal = controller && controller.signal
    var url = API + 'online/cache-info?provider=' + encodeURIComponent(item.onlineProvider)
      + '&id=' + encodeURIComponent(item.onlineId || '')
    var cached = await getJson(url, { signal: signal }).catch(function () { return null })
    if (signal && signal.aborted) return null
    if (cached && cached.cached === true) return cached
    if (item.kind === 'podcast' || typeof onlineStreamInfo !== 'function') return {}
    return resolveAddress(item, { signal: signal })
  }

  function playOnlineEntry(item, token, loudness, prepared) {
    onlineLoad = { target: null, prepared: prepared }
    var controller = prepared ? prepared.controller : typeof AbortController === 'function' ? new AbortController() : null
    fetchAbort = controller
    var infoPromise = prepared ? Promise.resolve(prepared.info) : prepareStream(item, controller)
    infoPromise.then(function (info) {
      if (token !== loadToken || !info) { loudness.resolve(); return }
      if (info.cached === true) {
        onlineLoad.cached = true
        var requested = normalizeAudioQuality(readPrefs().onlineQuality)
        patch({ quality: requested, qualitySource: 'cache' })
        startOnlineBlob(item, token, loudness)
        return
      }
      if (item.kind === 'podcast') {
        if (item.podcastPaid === true) {
          onlineLoad = null
          loudness.resolve()
          stopElement()
          showToast(t('p3.podcastPaidHint'), PlayerOnlineFailure.SKIP_DELAY_MS)
          return
        }
        startOnlineBlob(item, token, loudness)
        return
      }
      if (info.ok === false) {
        loudness.resolve()
        reportOnlineFailure(item, info)
        return
      }
      if (info.quality) patch({ quality: String(info.quality), qualitySource: 'online' })
      if (info.preview === true && sessionApi.get().preview !== true) {
        sessionApi.get().preview = true
        sessionApi.get().clipStartMs = Math.max(0, Number(info.clipStartMs) || 0)
        showToast(t('online.previewOnly'))
      }
      playOnlineMse(item, token, loudness)
    }, function () {
      if (token === loadToken) playOnlineMse(item, token, loudness)
      else loudness.resolve()
    })
  }

  function takePreparedStream() {
    var prepared = onlineLoad && onlineLoad.prepared
    if (onlineLoad) onlineLoad.prepared = null
    return prepared
  }

  /** Folia-like current song, but with MediaSource owning the seekable ranges. */
  function playOnlineMse(item, token, loudness) {
    var MediaSourceCtor = typeof window !== 'undefined' ? (window.MediaSource || window.webkitMediaSource) : null
    if (typeof MediaSourceCtor !== 'function') {
      startOnlineBlob(item, token, loudness)
      return
    }
    var prepared = takePreparedStream()
    var controller = prepared ? prepared.controller : typeof AbortController !== 'undefined' ? new AbortController() : null
    fetchAbort = controller
    var request = prepared ? Promise.resolve(prepared.response) : requestMedia(item, onlineUrlFor(item), { signal: controller ? controller.signal : undefined, headers: mpOnlineRequestHeaders() })
    request
      .then(function (response) {
        if (token !== loadToken) {
          if (response.body !== null) response.body.cancel().catch(function () {})
          loudness.resolve()
          return null
        }
        // A refused answer is the Host speaking about this request, not audio. Read what it
        // said; the catch below reports it instead of handing the answer to the media element.
        if (!response.ok) return onlineStreamFailure(response).then(function (failure) { throw failure })
        syncOnlineStreamInfo(response.headers)
        // 走哪条路在 engine/online-source-plan.js：太大 → 直接交给媒体元素；MSE 接不住
        // 但有字节流 → 也交给媒体元素（Folia 的路线）；只有已知很小或没有字节流才整块 blob。
        var mseMime = mseMimeFor(response.headers.get('content-type'))
        var plan = onlineSourcePlan({
          tooLarge: mpMseStreamTooLarge(response.headers),
          totalBytes: mpStreamTotalBytes(response.headers),
          limit: MP_MSE_MAX_STREAM_BYTES,
          supportsMse: true,
          hasBody: response.body !== null,
          typeSupported: MediaSourceCtor.isTypeSupported(mseMime),
        })
        if (plan !== 'mse') {
          if (response.body !== null) response.body.cancel().catch(function () {})
          if (plan === 'direct') startOnlineDirect(item, token, loudness, response.headers)
          else startOnlineBlob(item, token, loudness, response.headers)
          return null
        }
        applyPlatformGain(response.headers)
        prepareOnlineElement()
        var mediaSource = new MediaSourceCtor()
        var objectUrl = URL.createObjectURL(mediaSource)
        var session = {
          controller: controller,
          reader: null,
          stopped: false,
          url: objectUrl,
          seek: function (target) {
            if (covers(target)) {
              pendingSeek = null
              try { audio.currentTime = target } catch (error) {}
              return
            }
            pendingSeek = target
            if (audio !== null && !audio.paused) {
              resumeAfterSeek = true
              audio.pause()
            }
          },
          seeking: function () { return pendingSeek !== null },
        }
        onlineMse = session
        // Reuse the bounded stream already on its way to MSE for the local
        // analysis. No second request, no collection for unknown/large files.
        var total = mpStreamTotalBytes(response.headers)
        var mixPrefs = readPrefs()
        var parts = mixPrefs.automixEnabled && mixPrefs.crossfadeEnabled && total > 0 &&
          total <= MP_MSE_MAX_STREAM_BYTES && !isPreviewSession() ? [] : null
        var received = 0
        var sourceBuffer = null
        var queue = []
        var appending = false
        var done = false
        var ended = false
        var started = false
        var pendingSeek = null
        var resumeAfterSeek = false
        var failed = false
        if (onlineLoad !== null && onlineLoad.target !== null && !isPreviewSession()) {
          pendingResumeSeconds = null
          session.seek(onlineLoad.target)
        }
        onlineLoad = null
        function fallbackToDirect(reason) {
          if (failed || session.stopped) return
          failed = true
          // The first chunk may already have started playback, which clears pendingAutoplay.
          // Carry the listener's intent and position into the direct element or the song
          // ends up paused at 0:00 with no error and no ended event.
          if (captureMseFallbackIntent()) pendingAutoplay = true
          if (reason !== undefined && reason !== null) console.warn('[Player] MSE fell back to direct playback:', reason)
          // An unreadable size after a failed MSE session is still a file too big for the
          // SourceBuffer: it goes direct, never into a Blob (rules/online-fallback.js).
          if (mpMseFallbackRoute(response.headers) === 'direct') startOnlineDirect(item, token, loudness, response.headers)
          else startOnlineBlob(item, token, loudness, response.headers)
        }
        function covers(target) {
          return sourceBuffer === null ? false : timeRangesCover(sourceBuffer.buffered, target)
        }
        function trySeek() {
          if (pendingSeek === null || sourceBuffer === null) return
          if (!covers(pendingSeek)) return
          var target = pendingSeek
          pendingSeek = null
          try {
            audio.currentTime = target
            state = playbackState.merge({ currentTime: target })
            emitTime()
          } catch (error) { /* waits for a later updateend */ }
          if (resumeAfterSeek) {
            resumeAfterSeek = false
            if (pendingAutoplay) playAfterLoudness(token)
            else audio.play().catch(function () {})
          } else if (pendingAutoplay && (audio === null || audio.paused)) {
            // The saved position was known before the first chunk arrived: seeking paused
            // the deck, so start it again at the restored point.
            playAfterLoudness(token)
          }
        }
        function pump() {
          if (sourceBuffer === null || appending || failed) return
          if (queue.length === 0) {
            if (done && !ended && mediaSource.readyState === 'open') {
              ended = true
              try { mediaSource.endOfStream() } catch (error) {}
              session.complete = true
            }
            return
          }
          var chunk = queue.shift()
          appending = true
          try {
            sourceBuffer.appendBuffer(chunk)
          } catch (error) {
            fallbackToDirect(error)
          }
        }
        function maybeStart() {
          if (started || failed) return
          if (sourceBuffer === null || sourceBuffer.buffered.length === 0) return
          started = true
          loudness.resolve()
          if (pendingAutoplay) playAfterLoudness(token)
        }
        /** Folia's startAtSec / 每首歌记住播放位置 on the MSE path too. */
        function applySavedStart() {
          if (isPreviewSession()) {
            pendingResumeSeconds = null
            return
          }
          if (pendingResumeSeconds !== null) {
            var savedSeconds = pendingResumeSeconds
            pendingResumeSeconds = null
            if (savedSeconds > 0) session.seek(savedSeconds)
            return
          }
          if (!sessionApi.isLocalTrack(item)) return
          if (readPrefs().rememberPerTrack !== true || typeof item.path !== 'string' || item.path === '') return
          getJson(API + 'position?path=' + encodeURIComponent(item.path))
            .then(function (body) {
              if (token !== loadToken) return
              var seconds = Number(body.lastPositionSec)
              if (isFinite(seconds) && seconds > 1) session.seek(seconds)
            })
            .catch(function () {})
        }

        mediaSource.addEventListener('sourceopen', function () {
          if (session.stopped) return
          try {
            sourceBuffer = mediaSource.addSourceBuffer(mseMime)
          } catch (error) {
            console.warn('[OnlineMse] addSourceBuffer failed, falling back to direct media', error)
            fallbackToDirect(error)
            return
          }
          // Duration is metadata for the seek bar, not part of SourceBuffer
          // creation. A failure here must not throw away the MSE path.
          if (Number(item.durationSec) > 0 && Number.isFinite(Number(item.durationSec))) {
            try { mediaSource.duration = Number(item.durationSec) } catch (error) {}
          }
          sourceBuffer.addEventListener('updateend', function () {
            appending = false
            maybeStart()
            trySeek()
            pump()
          })
          // SourceBuffer can report a quota/decoder failure asynchronously; without this
          // listener the session would stall and never reach fallbackToDirect().
          sourceBuffer.addEventListener('error', function () {
            if (typeof window.__mpMusicLog === 'function') {
              window.__mpMusicLog('warn', 'Player', 'SourceBuffer error; falling back to direct playback')
            }
            fallbackToDirect('SourceBuffer error')
          })
          session.reader = response.body.getReader()
          applySavedStart()
          function read() {
            session.reader.read().then(function (result) {
              if (failed || session.stopped) return
              if (result.done) {
                if (parts && received === total && session === onlineMse && token === loadToken) {
                  currentBlob = new Blob(parts, { type: mseMime })
                }
                parts = null
                done = true
                pump()
                return
              }
              if (parts) {
                received += result.value.byteLength
                if (received > total) parts = null
                else parts.push(result.value)
              }
              queue.push(result.value)
              pump()
              read()
            }).catch(function (error) {
              if (session.stopped) return
              fallbackToDirect(error)
            })
          }
          read()
        })
        loadActiveSource(objectUrl)
        if (!pendingAutoplay) loudness.resolve()
        return null
      })
      .catch(function (error) {
        if (token !== loadToken) {
          loudness.resolve()
          return
        }
        // The Host refused this stream: the same URL through the media element cannot become
        // audio, it only turns the answer into Chromium's DEMUXER_ERROR_COULD_NOT_OPEN.
        if (error && error.onlineStreamRefused === true) {
          loudness.resolve()
          reportOnlineFailure(item, error)
          return
        }
        startOnlineBlob(item, token, loudness)
      })
      .then(function () {
        if (token === loadToken && fetchAbort === controller) fetchAbort = null
      })
  }

  function normalizeGainMode(mode) {
    return PlayerGainPolicy.normalizeMode(mode)
  }

  function replayGainModeOf() {
    return normalizeGainMode(readPrefs().replayGainMode)
  }

  /**
   * Folia's store select on `replayGainMode`: a change from any entry point re-decides the
   * playing song at once. Leaving 智能平衡 ends the play it was in (Folia's balancePlay.reset).
   */
  function syncGainMode(nextPrefs) {
    var mode = nextPrefs === undefined || nextPrefs === null
      ? replayGainModeOf()
      : normalizeGainMode(nextPrefs.replayGainMode)
    if (mode === gainModeSeen) return
    gainModeSeen = mode
    applyModeGain(GAIN_SET_RAMP_SEC)
  }

  function replayGainEndpoint(item) {
    // Folia reads Navidrome's gain from OpenSubsonic; a streaming platform's own gain is
    // what its play URL stated, which the Host keeps with the cached audio — the live copy
    // arrives with the stream's headers and wins over this answer.
    return PlayerGainPolicy.endpointOf(item, API)
  }

  function balancing() {
    return replayGainModeOf() === 'auto'
  }

  /** Folia's getPlaybackSourceRef kinds: a local file, a library server, or a streaming platform. */
  function playbackSourceKind(item) {
    return PlayerGainPolicy.sourceKind(item)
  }

  /** The song's own figures, from wherever they were learned (tag, library server, platform). */
  function gainRecordFor(item) {
    return gainRecords.get(item)
  }

  /**
   * Keep a song's figures where Folia keeps them — on the song. A source that states only some
   * fields adds those; nothing ever overwrites a known figure with "no figure".
   */
  function rememberGainRecord(item, info) {
    // 面板同步由 store 的 onChange 负责（见文件头的 gainRecords 构造）。
    gainRecords.remember(item, info)
  }

  /** Read the Host's ReplayGain answer into the four figures, dropping anything unusable. */
  function replayGainInfoOf(body) {
    return PlayerGainPolicy.infoOf(body)
  }

  /**
   * Folia's applyReplayGain: one mode decides this song's gain. 智能平衡 asks the balance
   * rules; 单曲 / 专辑 read the source's own figures; 关闭 is unity. Leaving 智能平衡 ends the
   * play it was balancing (Folia's balancePlay.reset()).
   */
  function applyModeGain(rampSec) {
    var ramp = rampSec === undefined ? GAIN_SET_RAMP_SEC : rampSec
    var mode = replayGainModeOf()
    if (mode === 'auto') {
      reconsiderBalance(balanceMeter === null ? null : balanceMeter.liveLoudness(), ramp)
      return
    }
    balanceAppliedDb = null
    balanceMoved = false
    appliedGainEstimated = false
    if (mode === 'off') {
      appliedGainAvailable = false
      writeDeckGain(0, ramp)
      return
    }
    var info = gainRecordFor(currentItem())
    var available = PlayerGainPolicy.hasFigures(info)
    appliedGainAvailable = available
    writeDeckGain(PlayerGainPolicy.dbFor(info, mode), ramp)
  }

  /**
   * Ask the Host for the song's figures (Folia's applyReplayGain reads them from the local
   * metadata / Navidrome carrier / the platform's cached answer). What is already known — a
   * file's tags, a platform's gain from the stream, a previous play this session — is applied
   * first, so a slow answer never keeps the previous song's gain.
   */
  function loadReplayGainFor(item) {
    var token = (replayGainToken += 1)
    applyModeGain(GAIN_SET_RAMP_SEC)
    fetchReplayGainInfo(item).then(function (info) {
      if (token !== replayGainToken) return
      rememberGainRecord(item, info)
      applyModeGain(GAIN_SET_RAMP_SEC)
    })
  }

  /** The song's ReplayGain figures from the Host; never rejects, and null means it has none. */
  function fetchReplayGainInfo(item) {
    var url = replayGainEndpoint(item)
    if (url === null) return Promise.resolve(null)
    return getJson(url)
      .then(function (body) {
        return replayGainInfoOf(body)
      })
      .catch(function () {
        return null
      })
  }

  /**
   * What the mode decides for a song that is not playing yet (the incoming side of a blend):
   * the same inputs `applyModeGain` would see, minus the live meter.
   */
  function modeGainFor(item) {
    var mode = replayGainModeOf()
    if (mode === 'off') return { db: 0, available: false }
    var info = gainRecordFor(item)
    if (mode !== 'auto') {
      return {
        db: PlayerGainPolicy.dbFor(info, mode),
        available: PlayerGainPolicy.hasFigures(info),
      }
    }
    var choice = chooseBalance(balanceInputs(item, { live: null }))
    return { db: choice ? choice.effectiveGainDb : 0, available: true }
  }

  /**
   * 随机表放完一轮回到表头循环，不重洗；但「一轮不重复」仍要记住这一张表里听过哪些歌，
   * 下次进入随机时把没听过的排在前面。这里只记录，不触发任何重排。
   */
  function trackRandomRoundProgress() {
    if (readPrefs().shuffleRoundNoRepeat !== true) return
    if (state.playMode !== 'random' || state.index < 0) return
    var current = currentItem()
    if (current === null) return
    var keys = state.baseQueue.map(shuffleRoundKeyOf).filter(function (key) { return key !== '' })
    var saved = readShuffleRoundState()
    if (saved === null || saved.fingerprint !== shuffleRoundFingerprint(keys)) return
    var key = shuffleRoundKeyOf(current)
    if (key === '' || keys.indexOf(key) < 0 || saved.played.indexOf(key) >= 0) return
    writeShuffleRoundState({
      fingerprint: saved.fingerprint,
      orderHash: saved.orderHash,
      played: saved.played.concat([key]),
    })
  }

  /**
   * Folia resolves a stream URL when it asks the provider for audio, not when the row was
   * built: the quality preference is read at play time. Do the same here, so changing
   * 在线音质 affects the next play even for songs already in the queue.
   */
  function onlineUrlFor(item, direct) {
    if (item === null || item === undefined) return ''
    if (
      typeof item.onlineProvider === 'string' && item.onlineProvider !== '' &&
      typeof item.onlineId === 'string' && item.onlineId !== '' &&
      typeof onlineStreamUrl === 'function'
    ) {
      return onlineStreamUrl(item.onlineProvider, item.onlineId, undefined, direct === true)
    }
    return typeof item.onlineUrl === 'string' ? item.onlineUrl : ''
  }

  function load(at, autoplay, replacement, manual) {
    var item = (replacement || state).queue[at]
    if (!item) return
    if (!leaderElection.isLeader()) {
      if (item === currentItem()) waitingForLeader = true
      return
    }
    if (manual && item.unavailableReason === 'taken-down') return offerReplacement((replacement || state).queue, at)
    if (!mpCanPlayTrack(item)) return showToast(p3UnavailableText(item))
    cancelSelection()
    cancelFailureSkip()
    cancelRadioWait()
    if (!autoplay || !actualPlaying() || mpHifiActive() || mpHifiEligible(item) ||
        !onlineUrlFor(item) || item === currentItem() || item.podcastPaid) {
      commitLoad(at, autoplay, replacement)
      manualToken = manual ? loadToken : -1
      return
    }
    abortCrossfade()
    var controller = typeof AbortController === 'function' ? new AbortController() : null
    var pending = pendingSelection = { at: at, origin: state.queue, replacement: replacement, controller: controller,
      quality: normalizeAudioQuality(readPrefs().onlineQuality) }
    void whenLyricReady(item)
    prepareStream(item, controller).then(async function (info) {
      if (pendingSelection !== pending || !info) return
      if (info.ok === false) throw info
      var headers = mpOnlineRequestHeaders()
      if (item.kind === 'podcast') headers.Range = audioByteRange(0, null)
      var response = await requestMedia(item, onlineUrlFor(item), { headers: headers, signal: controller && controller.signal }, info.cached)
      if (pendingSelection !== pending) {
        if (response.body) void response.body.cancel().catch(function () {})
        return
      }
      if (!response.ok) throw await onlineStreamFailure(response)
      pendingSelection = null
      commitLoad(at, true, replacement, { info: info, response: response, controller: controller })
    }).catch(function (error) {
      if (pendingSelection !== pending) return
      cancelSelection()
      if (manual && error.case === 'taken-down') return offerReplacement((replacement || state).queue, at)
      showToast(onlineFailureText(error.case || 'unreachable', { source: sourceLabelOf(item.onlineProvider) }),
        PlayerOnlineFailure.SKIP_DELAY_MS)
    })
  }

  function commitLoad(at, autoplay, replacement, prepared) {
    cancelNearby()
    cacheHit = false
    retryAt = null
    xfadeDeclined = null
    var item = (replacement || state).queue[at]
    if (!item || !mpCanPlayTrack(item)) {
      if (prepared?.response?.body) void prepared.response.body.cancel().catch(function () {})
      return
    }
    waitingForLeader = false
    if (item.resumeWaiting) delete item.resumeWaiting
    // A cancelled resume must not seek a different song to the previous position.
    if (pendingResumePath !== null && pendingResumePath !== item.path) pendingResumeSeconds = null
    if (item.kind === 'podcast' && pendingResumeSeconds === null) {
      pendingResumeSeconds = sessionApi.episodePosition(item) || null
    }
    pendingResumePath = pendingResumeSeconds === null ? null : item.path
    // 新的加载（无论手动还是失败后排队的那次）让旧的「失败后跳曲」与排队中的电台续批作废。
    cancelFailureSkip()
    cancelRadioWait()
    // 用户「点了这首歌」：出事时这一条比任何堆栈都先说明问题在哪儿。
    if (typeof mpAction === 'function') {
      mpAction('load', {
        title: String(item.title || ''),
        artist: String(item.artist || ''),
        provider: String(item.onlineProvider || ''),
        id: String(item.onlineId || ''),
        autoplay: autoplay === true,
      })
    }
    // 在线节目准备期间音乐仍在播放，点播还可能被取消。只在真正切入播客时保留一次音乐队列。
    if (replacement && replacement.podcastMode === true && !state.podcastMode) {
      savedPodcastPlayback = {
        currentTime: state.currentTime, duration: state.duration, playing: actualPlaying(),
        baseQueue: state.baseQueue.slice(),
        queue: state.queue.slice(),
        index: state.index,
        playMode: state.playMode,
        loop: state.loop,
      }
    }
    if (mpHifiActive() && !mpHifiEligible(item)) mpHifiStop()
    abortCrossfade()
    stopOnlineMse()
    cancelPrefetch()
    currentBlob = null
    // Close the previous listening session before switching tracks.
    sessionApi.reportProviderPlayback()
    sessionApi.flushListening(true)
    sessionApi.flushSessionPosition()
    var token = (loadToken += 1)
    cancelPendingFetch()
    mseFallbackToken = -1
    cancelProfilePrefetch()
    if (replacement) {
      if (replacement.podcastMode === false) savedPodcastPlayback = null
      state = playbackState.merge(replacement)
    }
    state = playbackState.merge({
      index: at,
      // 退出播客时原音乐还要重新装载。此时立即关闭窗口也应保存切入前的进度。
      currentTime: replacement?.currentTime || 0,
      duration: replacement?.duration || 0,
      buffered: 0,
      // The panel reads this song's own figures, whether this is its first play or its tenth.
      gainTags: gainRecordFor(item),
      // A new load reads the preference now; the previous song's served level must not leak
      // into this one before the cache/stream answer arrives.
      qualityRequested: normalizeAudioQuality(readPrefs().onlineQuality),
      quality: item.onlineProvider ? '' : 'local',
      qualitySource: item.onlineProvider ? 'online' : 'local',
    })
    emit()
    if (!leaderElection.isLeader()) {
      waitingForLeader = true
      if (prepared?.response?.body) void prepared.response.body.cancel().catch(function () {})
      return
    }
    media.syncMediaSession()
    pendingAutoplay = autoplay === true
    // A new session starts here. The play count is recorded later, and
    // only when the Last.fm / MusicBee threshold is reached.
    sessionApi.resetSession(item)
    // 「一轮不重复」: remember what this random table has played (no reshuffle).
    trackRandomRoundProgress()
    // Folia's light prefetch window: the next two and the previous track's lyrics.
    sessionApi.prefetchLyricsAround()
    currentLoudnessBlob = null
    loudnessToken += 1
    // A new play: the balance starts over, and the mode sets the gain before sound
    // (Folia's balancePlay + SET_RAMP_SEC) — from what is known now, then again when
    // the source's own figures arrive.
    balanceMoved = false
    balanceAppliedDb = null
    if (balanceMeter !== null && typeof balanceMeter.reset === 'function') balanceMeter.reset()
    loadReplayGainFor(item)
    if (mpHifiEligible(item)) {
      // The Host owns mpv for this song; the Web Audio deck must not play at all.
      if (audio !== null) {
        audio.pause()
        audio.removeAttribute('src')
        audio.load()
      }
      var hifiToken = token
      state = playbackState.merge({ duration: Number(item.durationSec) || 0 })
      emit()
      void mpHifiLoad(item, pendingResumeSeconds || 0, autoplay, state).then(function (ok) {
        if (hifiToken !== loadToken || ok === undefined) return
        if (ok === false) {
          // 配置和加载期间可能已手动暂停、跳转或改序。回退也必须沿用最新的意图和当前行。
          load(state.index, pendingAutoplay)
          return
        }
        pendingResumeSeconds = null
        media.syncMediaSession()
      })
      return
    }
    var loudness = createLoudnessGate()
    if (audio === null) {
      loudness.resolve()
      return
    }
    if (autoplay === true) {
      var visualizerContext = api.ensureAnalyser()
      if (visualizerContext !== null && audioContext !== null && audioContext.state === 'suspended') {
        audioContext.resume().catch(function () {
          // The visualizer simply stays flat if the context cannot start.
        })
      }
    }

    // MediaSource owns the online byte stream, so seek is decided by this
    // client rather than by Chromium's judgement of a proxy response. The
    // first appended chunk starts sound; no full-file blob and no analysis gate.
    if (onlineUrlFor(item) !== '') {
      prepareOnlineElement()
      playOnlineEntry(item, token, loudness, prepared)
      return
    }
    // Detach the old blob before revoking it: a revoked URL still
    // assigned to the element fires a spurious `error`.
    audio.pause()
    audio.removeAttribute('src')
    audio.load()
    releaseObjectUrl()
    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null
    fetchAbort = controller

    fetch(streamUrl(item.path), controller === null ? {} : { signal: controller.signal })
      .then(function (response) {
        if (response.ok) return response.blob()
        return response
          .json()
          .catch(function () {
            return null
          })
          .then(function (body) {
            // 取流失败也带分类：按 case 取本地化文案（Folia 的 noAudio 是「{{provider}}未返回音频」），
            // 分类不出来才退回上游原文——英文错误码不该直接进 toast。
            var caseId = body && body.error && typeof body.error.case === 'string' ? body.error.case : ''
            var reason = caseId !== ''
              ? onlineFailureText(caseId, { source: sourceLabelOf(item.onlineProvider) })
              : body && body.error && typeof body.error.message === 'string' ? body.error.message : ''
            throw new Error(reason || 'HTTP ' + response.status)
          })
      })
      .then(function (blob) {
        if (token !== loadToken) {
          loudness.resolve()
          return
        }
        fetchAbort = null
        if (audio === null) {
          loudness.resolve()
          return
        }
        releaseObjectUrl()
        objectUrl = URL.createObjectURL(blob)
        currentBlob = blob
        loadActiveSource(objectUrl)
        scheduleLoudness(item, blob)
        loudness.resolve()
        if (pendingResumeSeconds !== null) {
          var resumeAt = pendingResumeSeconds
          pendingResumeSeconds = null
          api.seek(resumeAt)
        } else if (readPrefs().rememberPerTrack === true && sessionApi.isLocalTrack(item)) {
          getJson(API + 'position?path=' + encodeURIComponent(item.path))
            .then(function (body) {
              if (token !== loadToken) return
              var seconds = Number(body.lastPositionSec)
              if (isFinite(seconds) && seconds > 1) api.seek(seconds)
            })
            .catch(function () {})
        }
        if (pendingAutoplay) playAfterLoudness(token)
      })
      .catch(function (error) {
        if (token !== loadToken) {
          loudness.resolve()
          return
        }
        fetchAbort = null
        loudness.resolve()
        if (error && error.name === 'AbortError') return
        onError(error && typeof error.message === 'string' ? error.message : '')
      })
  }

  // ── crossfade: two decks, equal-power overlap ───────────────────────
  //
  // The outgoing track keeps playing on the active element while the incoming
  // track starts on the spare one, each deck carrying its own song's gain. When the
  // fade lands, the two decks swap roles, so every other part of the engine keeps
  // working with `audio` and `replayGainNode`.

  function releaseObjectUrlB() {
    if (objectUrlB === null) return
    try {
      URL.revokeObjectURL(objectUrlB)
    } catch (error) {
      // Revoking twice is harmless.
    }
    objectUrlB = null
  }

  function releasePrefetched() {
    prefetchedNext = null
  }

  function cancelPrefetch() {
    prefetchToken += 1
    prefetchedNext = null
    if (prefetchAbort !== null) {
      try {
        prefetchAbort.abort()
      } catch (error) {
        // Already settled.
      }
      prefetchAbort = null
    }
  }

  /**
   * Warm the next online track while the current one plays. The 14 s prepare
   * window is not enough for a first-time download of a large file, so start
   * early instead of at the end; cached tracks make this a no-op.
   */
  function maybePrefetchNext() {
    if (xfadeActive || xfadePending || xfadePrepared !== null) return
    var settings = readPrefs()
    if (crossfadeFadeSeconds(settings) <= 0 || state.loop === 'one' || progressive || isPreviewSession()) return
    if (state.index < 0 || state.queue.length < 2) return
    var next = mpPlayableIndex(state.queue, state.index, state.loop)
    if (next < 0 || next === state.index) return
    var item = state.queue[next]
    if (!item || onlineUrlFor(item) === '') return
    if (onlineRequests.cooling(item.onlineProvider, 'prefetch')) return
    if (!crossfadeNextAllowed(settings, currentItem(), item)) return
    if (prefetchedNext !== null && prefetchedNext.path === item.path) return
    if (prefetchAbort !== null) return
    if (item === xfadeDeclined) return
    var token = prefetchToken
    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null
    prefetchAbort = controller
    var itemPath = item.path
    var itemGain = null
    var streamInfo = transitionStreamInfo(item, settings)
    fetchTrackBlob(item, controller === null ? null : controller.signal, function (headers) {
      // The platform's own gain comes with the stream's headers; keep it for the blend.
      itemGain = readReplayGainHeaders(headers)
      streamInfo.capture(headers)
    })
      .then(function (blob) {
        if (token !== prefetchToken) return
        prefetchAbort = null
        prefetchedNext = { path: itemPath, blob: blob, gain: itemGain, info: streamInfo.value }
      })
      .catch(function () {
        if (token === prefetchToken) {
          prefetchAbort = null
          xfadeDeclined = item
        }
      })
  }

  // 独立保存下一轨的请求和响应，只有交接时才切换播放器显示与缓存恢复状态。
  function transitionStreamInfo(item, settings) {
    var requested = normalizeAudioQuality(settings.onlineQuality)
    var value = {
      qualityRequested: requested,
      quality: item.onlineProvider ? requested : 'local',
      qualitySource: item.onlineProvider ? 'online' : 'local',
    }
    return { value: value, capture: function (headers) {
      if (!item.onlineProvider || !headers || typeof headers.get !== 'function') return
      value.quality = headers.get('x-music-quality') || requested
      value.qualitySource = headers.get('x-music-cache-hit') === '1' ? 'cache' : 'online'
    } }
  }

  /** Fetch one track the same way `load()` does, without touching the decks. */
  // 取字节 / 解码 / 量包络在 engine/track-blob.js。
  var trackBlob = createTrackBlobReader({
    onlineUrlFor: onlineUrlFor,
    streamUrl: streamUrl,
    loudnessContext: loudnessContext,
    analyzeTransitionBuffer: analyzeTransitionBuffer,
  })
  var fetchTrackBlob = trackBlob.fetchTrackBlob
  var decodeBlob = trackBlob.decodeBlob
  var analyzeTransitionBlob = trackBlob.analyzeTransitionBlob
  /** Phase one: measure both sides while there is still time to fetch B. */
  function prepareCrossfade(nextAt) {
    var item = state.queue[nextAt]
    if (!mpCanPlayTrack(item) || audio === null || analyser === null) return
    var token = (xfadeToken += 1)
    xfadePending = true
    xfadeNext = nextAt
    var original = currentItem()
    var smart = readPrefs().automixEnabled === true
    var controller = typeof AbortController === 'function' ? new AbortController() : null
    xfadeAbort = { controller: controller, item: item }
    var current = function () { return token === xfadeToken && state.queue[nextAt] === item && currentItem() === original }
    var outgoingBlob = currentBlob
    var nextBlob = null
    /** The platform's own gain, seen on the incoming stream's headers. */
    var nextPlatformGain = null
    var cached = prefetchedNext !== null && prefetchedNext.path === item.path ? prefetchedNext : null
    var cachedBlob = cached === null ? null : cached.blob
    var streamInfo = transitionStreamInfo(item, readPrefs())
    Promise.all([
      outgoingBlob
        ? analyzeTransitionBlob(outgoingBlob, original, smart, current).catch(function () { return null })
        : Promise.resolve(null),
      (cachedBlob !== null
        ? Promise.resolve(cachedBlob).then(function (blob) {
            nextPlatformGain = cached === null ? null : cached.gain || null
            return blob
          })
        : fetchTrackBlob(item, controller && controller.signal, function (headers) {
            nextPlatformGain = readReplayGainHeaders(headers)
            streamInfo.capture(headers)
          })
      )
        .then(function (blob) {
          nextBlob = blob
          return current() ? analyzeTransitionBlob(blob, item, smart, current) : null
        })
        .catch(function () {
          return null
        }),
      // The incoming song's own figures, so its deck can carry the mode's gain before it sounds.
      fetchReplayGainInfo(item),
    ]).then(function (results) {
      if (!current() || audio === null) return
      var outgoing = results[0] && results[0].envelope
      var incoming = results[1]
      if (nextBlob === null || incoming === null) {
        xfadeDeclined = item
        abortCrossfade()
        return
      }
      // The prefetched blob now lives in the prepared plan.
      releasePrefetched()
      var duration = state.duration > 0 ? state.duration : isFinite(audio.duration) ? audio.duration : 0
      var currentProfile = results[0] && results[0].profile || profileFor(original.path, original)
      var nextProfile = incoming.profile || profileFor(item.path, item)
      var audioApi = playbackTools
      var autoPlan = null
      if (smart && audioApi && typeof audioApi.planForMode === 'function') {
        var lyricLines = typeof MPLyricLoader !== 'undefined' && MPLyricLoader && MPLyricLoader.cachedLines
        autoPlan = audioApi.planForMode(
          { mode: 'automix', performance: false },
          { duration: duration, profile: currentProfile, lines: lyricLines ? lyricLines(original) : null },
          { duration: incoming.envelope.duration, profile: nextProfile, lines: lyricLines ? lyricLines(item) : null },
          currentProfile && currentProfile.bpm || null, audio.currentTime,
        )
        if (autoPlan.kind !== 'fade') {
          xfadeDeclined = item
          abortCrossfade()
          return
        }
      }
      var plan = autoPlan ? { startInNext: autoPlan.inStart, overlap: autoPlan.overlap } : crossfadePlan(
        {
          duration: duration,
          outroQuietSec: outgoing && typeof outgoing.outroQuietSec === 'number'
            ? outgoing.outroQuietSec
            : currentProfile && typeof currentProfile.bodyOut === 'number' ? currentProfile.bodyOut : 0,
        },
        {
          durationSec: incoming.envelope ? incoming.envelope.duration : 0,
          introQuietSec: incoming.envelope ? incoming.envelope.introQuietSec : 0,
          introSilentSec: incoming.envelope && incoming.envelope.introSilentSec > 0
            ? incoming.envelope.introSilentSec
            : nextProfile && typeof nextProfile.leadIn === 'number' ? nextProfile.leadIn : 0,
        },
        { prefs: readPrefs(), remaining: duration - audio.currentTime },
      )
      if (plan === null) {
        xfadeDeclined = item
        abortCrossfade()
        return
      }
      // Plain crossfade keeps the chosen maximum. Automix shapes the window
      // when the spare deck actually starts.
      var shape = !autoPlan && audioApi ? audioApi.planBlendShape({
        overlap: plan.overlap,
        outgoingDb: outgoing ? outgoing.loudnessDb : null,
        nextBeatIn: null,
        periodSec: null,
        minOverlap: CROSSFADE_MIN_SECONDS,
        maxOverlap: crossfadeFadeSeconds(readPrefs()),
      }) : null
      // The incoming song's figures are kept on the song now, so its deck can carry the
      // mode's gain before it sounds and the panel already knows them when it arrives.
      rememberGainRecord(item, playbackSourceKind(item) === 'online'
        ? nextPlatformGain
        : results[2] === undefined ? null : results[2])
      xfadePrepared = {
        nextAt: nextAt,
        info: cachedBlob !== null ? cached.info : streamInfo.value,
        plan: plan,
        item: item,
        autoPlan: autoPlan,
        fromProfile: currentProfile,
        toProfile: nextProfile,
        outgoingDb: outgoing ? outgoing.loudnessDb : null,
        crossover: shape !== null ? shape.crossover : 0.5,
        blob: nextBlob,
        duration: incoming.envelope ? incoming.envelope.duration : 0,
      }
      xfadePending = false
      maybeCrossfade()
    }).catch(function () {
      if (token !== xfadeToken) return
      xfadeDeclined = item
      abortCrossfade()
    })
  }

  function maybeCrossfade() {
    if (pendingSelection || progressive || isPreviewSession() || state.duration > 720) return
    if (onlineMse && !onlineMse.complete) return
    if (xfadeActive || audio === null || analyser === null || audioContext === null || fadeNodeB === null) return
    var settings = readPrefs()
    if (crossfadeFadeSeconds(settings) <= 0) {
      abortCrossfade()
      return
    }
    var duration = state.duration > 0 ? state.duration : isFinite(audio.duration) ? audio.duration : 0
    var remaining = duration - audio.currentTime
    if (xfadePrepared !== null) {
      var transition = xfadePrepared.autoPlan
      var start = transition ? transition.outStart : duration - xfadePrepared.plan.overlap
      if (!actualPlaying() || state.queue[xfadePrepared.nextAt] !== xfadePrepared.item) return abortCrossfade()
      if (audio.currentTime >= start - 0.25) {
        if (remaining > 0.05) beginCrossfadePlayback(xfadePrepared)
        else abortCrossfade()
      }
      return
    }
    if (xfadePending) return
    if (state.index < 0 || state.queue.length < 2) return
    var next = mpPlayableIndex(state.queue, state.index, state.loop)
    if (next < 0 || next === state.index) return
    if (state.queue[next] === xfadeDeclined || prefetchAbort !== null) return
    if (onlineRequests.cooling(state.queue[next].onlineProvider, 'prefetch')) return
    if (!crossfadeNextAllowed(settings, currentItem(), state.queue[next])) return
    var should = crossfadeShouldStart({
      prefs: settings,
      playing: actualPlaying(),
      hasGraph: true,
      loop: state.loop,
      index: state.index,
      queueLength: state.queue.length,
      duration: duration,
      currentTime: audio.currentTime,
    })
    if (!should) return
    prepareCrossfade(next)
  }

  function beginCrossfadePlayback(prepared) {
    if (!prepared || !mpCanPlayTrack(prepared.item)) return abortCrossfade()
    if (audioB === null || audioContext === null || foliaTransport === null) return abortCrossfade()
    var remaining = (state.duration > 0 ? state.duration : audio.duration || 0) - audio.currentTime
    var fade = Math.min(prepared.plan.overlap, remaining - 0.05)
    // Folia's beatCut is intentionally a few milliseconds; only a zero/negative window is refused.
    if (!(fade >= 0.02)) return abortCrossfade()
    var token = xfadeToken
    // The outgoing song never fires `ended` once the fade takes it off the active deck; its
    // "played whole" report is made when the fade lands, from this capture.
    xfadeOutgoing = {
      item: currentItem(), duration: state.duration > 0 ? state.duration : audio.duration || 0,
      quality: state.quality || state.qualityRequested,
      clipStart: (Number(sessionApi.get().clipStartMs) || 0) / 1000,
    }
    // Its deck's meter too: a blended song's balance reading is taken where the blend lands.
    xfadeOutgoingMeter = balanceMeter
    var incomingDeck = foliaGraph !== null && audio === foliaGraph.getDeckElement('A') ? 'B' : 'A'
    // The incoming song's own mode gain, on the incoming song's own deck (Folia's per-deck node).
    var incomingGain = modeGainFor(state.queue[prepared.nextAt])
    prepared.gainDb = incomingGain.db
    prepared.gainAvailable = incomingGain.available
    releaseObjectUrlB()
    objectUrlB = URL.createObjectURL(prepared.blob)
    xfadeActive = true
    xfadePending = false
    xfadeAdopted = false
    var options = {
      valid: function () { return token === xfadeToken && state.queue[prepared.nextAt] === prepared.item && actualPlaying() },
      timing: prepared.autoPlan ? function () {
        var timing = playbackTools.automixTiming(prepared.autoPlan, prepared.fromProfile, prepared.toProfile,
          audio.currentTime, audio.duration || state.duration, prepared.outgoingDb)
        if (!timing) return null
        xfadeRateElement = audio
        playbackTools.applyTempoBend(audio, timing.applied)
        fade = timing.hold + timing.seconds
        return timing
      } : null,
      seconds: fade,
      crossover: prepared.crossover,
      hold: 0,
      together: 0,
      startAt: prepared.plan.startInNext,
      replayGainDb: prepared.gainDb,
      setActive: false,
    }
    foliaTransport
      .crossfadeTo(incomingDeck, objectUrlB, options)
      .then(function (started) {
        if (token !== xfadeToken) return
        if (!started) {
          xfadeDeclined = prepared.item
          return abortCrossfade()
        }
        // crossfadeTo 已按 Automix 的实际 timing 排好增益，交接使用同一音频时钟。
        if (xfadeOutgoing) {
          xfadeOutgoing.start = audioContext.currentTime
          xfadeOutgoing.overlap = fade
        }
        adoptIncoming(token)
        if (xfadeTimer !== null) clearTimeout(xfadeTimer)
        xfadeTimer = setTimeout(function () {
          xfadeTimer = null
          finishCrossfade(token)
        }, fade * 1000 + 150)
      })
      .catch(function () {
        if (token === xfadeToken) abortCrossfade()
      })
  }

  function swapDecks() {
    var nextDeck = foliaGraph !== null && audio === foliaGraph.getDeckElement('A') ? 'B' : 'A'
    var element = audio
    audio = audioB
    audioB = element
    var fade = fadeNode
    fadeNode = fadeNodeB
    fadeNodeB = fade
    var gain = replayGainNode
    replayGainNode = replayGainNodeB
    replayGainNodeB = gain
    var url = objectUrl
    objectUrl = objectUrlB
    objectUrlB = url
    if (foliaTransport !== null) foliaTransport.setActiveDeck(nextDeck)
    if (foliaGraph !== null) balanceMeter = foliaGraph.getDeckChain(nextDeck).balanceMeter
  }

  /**
   * The fade has started, so the incoming deck is already audible: switch the
   * UI and every track-bound piece of state to it at once. The outgoing
   * element keeps playing (and fading) as a ghost until the curve lands.
   */
  function adoptIncoming(token) {
    if (token !== xfadeToken || xfadeAdopted) return
    var prepared = xfadePrepared
    if (prepared === null || audio === null || audioB === null) return abortCrossfade()
    var nextAt = prepared.nextAt
    if (nextAt < 0 || !state.queue[nextAt]) return abortCrossfade()
    sessionApi.reportProviderPlayback()
    sessionApi.flushListening(true)
    sessionApi.flushSessionPosition()
    // The outgoing element can drain its completed SourceBuffer. A seek on
    // the new deck must never go through the previous track's MSE session.
    stopOnlineMse()
    if (progressive !== null) cancelPendingFetch()
    swapDecks()
    loadToken += 1
    cacheHit = prepared.info.qualitySource === 'cache'
    retryAt = null
    var item = state.queue[nextAt]
    var duration = prepared.duration > 0 ? prepared.duration : item.durationSec > 0 ? item.durationSec : 0
    state = playbackState.merge({
      index: nextAt,
      quality: prepared.info.quality,
      qualitySource: prepared.info.qualitySource,
      qualityRequested: prepared.info.qualityRequested,
      currentTime: audio.currentTime || 0,
      duration: duration,
      buffered: 0,
    })
    currentBlob = prepared.blob
    currentLoudnessBlob = prepared.blob
    // The incoming song starts on the gain its deck was given, so 智能平衡 reasons from it
    // rather than from the song that is fading out.
    balanceAppliedDb = balancing() ? prepared.gainDb : null
    balanceMoved = false
    appliedGainDb = Number(prepared.gainDb) || 0
    appliedGainEstimated = false
    appliedGainAvailable = prepared.gainAvailable === true
    patch({
      gainAppliedDb: appliedGainDb,
      gainEstimated: false,
      gainAvailable: appliedGainAvailable,
      gainTags: gainRecordFor(item),
    })
    xfadePrepared = null
    xfadeDeclined = null
    xfadeAbort = null
    xfadeAdopted = true
    xfadeNext = -1
    sessionApi.resetSession(item)
    sessionApi.get().lastTime = audio.currentTime || 0
    media.syncMediaSession()
    applyOutputVolume()
    trackRandomRoundProgress()
    emit()
    sessionApi.savePlaybackState()
    loadReplayGainFor(item)
    sessionApi.prefetchLyricsAround()
    maybePrefetchNext()
  }

  function resetMix() {
    if (xfadeAbort && xfadeAbort.controller) xfadeAbort.controller.abort()
    xfadeAbort = null
    if (xfadeRateElement === null) return
    playbackTools.resetTempoBend(xfadeRateElement)
    xfadeRateElement = null
    if (foliaGraph && foliaGraph.resetMix) foliaGraph.resetMix()
  }

  /** The overlap is over: silence and release the outgoing element. */
  function finishCrossfade(token) {
    if (token !== xfadeToken) return
    // Timers can race under throttling; never leave the UI on the ghost.
    if (!xfadeAdopted && xfadePrepared !== null) adoptIncoming(token)
    resetMix()
    xfadeActive = false
    xfadePending = false
    xfadeAdopted = false
    if (audioContext !== null) {
      var now = audioContext.currentTime
      if (fadeNode !== null) {
        try {
          fadeNode.gain.cancelScheduledValues(now)
          fadeNode.gain.setValueAtTime(1, now)
        } catch (error) {
          // Already at unity.
        }
      }
      if (fadeNodeB !== null) {
        try {
          fadeNodeB.gain.cancelScheduledValues(now)
          fadeNodeB.gain.setValueAtTime(0, now)
        } catch (error) {
          // Already silenced.
        }
      }
    }
    // The song that just faded out was heard whole: its balance reading lands here, where the
    // blend does (Folia's settle path — a blended song never fires `ended`).
    if (balancing() && xfadeOutgoing !== null) {
      commitBalanceReading(xfadeOutgoing.item, xfadeOutgoing.duration, xfadeOutgoingMeter)
    }
    xfadeOutgoingMeter = null
    if (audioB !== null) {
      try {
        // Before the ghost is silenced: did it reach the end of the song? The fade is
        // clamped to `remaining - 0.05`, so a completed crossfade always did.
        var reachedEnd =
          xfadeOutgoing !== null &&
          isFinite(audioB.duration) &&
          audioB.duration > 0 &&
          audioB.duration - audioB.currentTime <= 1.5
        if (reachedEnd) sessionApi.reportPlayed(xfadeOutgoing.item, xfadeOutgoing.quality)
        audioB.pause()
        audioB.removeAttribute('src')
        audioB.load()
      } catch (error) {
        // Detached element: nothing to stop.
      }
    }
    xfadeOutgoing = null
    releaseObjectUrlB()
    maybePrefetchNext()
  }

  function abortCrossfade() {
    if (!xfadePending && !xfadeActive && xfadeTimer === null && xfadePrepared === null) return
    xfadeToken += 1
    resetMix()
    xfadePending = false
    xfadeActive = false
    xfadeAdopted = false
    xfadeNext = -1
    xfadePrepared = null
    xfadeOutgoing = null
    xfadeOutgoingMeter = null
    if (xfadeTimer !== null) {
      clearTimeout(xfadeTimer)
      xfadeTimer = null
    }
    if (audioB !== null) {
      try {
        audioB.pause()
        audioB.removeAttribute('src')
        audioB.load()
      } catch (error) {
        // Detached element: nothing to stop.
      }
    }
    releaseObjectUrlB()
    if (audioContext !== null) {
      var now = audioContext.currentTime
      if (fadeNode !== null) {
        try {
          fadeNode.gain.cancelScheduledValues(now)
          fadeNode.gain.setValueAtTime(1, now)
        } catch (error) {
          // Already at unity.
        }
      }
      if (fadeNodeB !== null) {
        try {
          fadeNodeB.gain.cancelScheduledValues(now)
          fadeNodeB.gain.setValueAtTime(0, now)
        } catch (error) {
          // Already silenced.
        }
      }
    }
  }

  function crossfadeActive() {
    return xfadeActive === true
  }

  /** Forward a transport event only when it belongs to the deck on screen. */
  function transportIsActive(info) {
    return foliaTransport !== null && info !== null && info.deck === foliaTransport.getActiveDeck()
  }

  /**
   * 元素状态事件的唯一入口（play / playing / pause / ended / emptied / loadstart）。
   * 只有「真的从停到播 / 从播到停」才触发副作用；其余情况只同步派生状态，
   * 所以换源、seek、跨淡交接时不会再误判成一次暂停。
   */
  var lastKnownPlaying = false
  function transportStateChanged(info) {
    if (!transportIsActive(info)) return
    var now = playingOfElement(audio) === true
    if (now && !lastKnownPlaying) {
      lastKnownPlaying = true
      onPlaying({ target: audio })
      onPlay({ target: audio })
    } else if (!now && lastKnownPlaying) {
      lastKnownPlaying = false
      onPause({ target: audio })
    }
    syncPlaying()
  }

  function transportTimeChanged(info) {
    // 智能平衡 meters every deck as it plays — either deck, so a blend's incoming side is
    // measured too — and no other mode meters at all (Folia's `balancing` gate).
    if (balancing() && foliaTransport !== null && foliaGraph !== null && audioContext !== null) {
      var chain = foliaGraph.getDeckChain(info.deck)
      if (chain !== null && chain.balanceMeter && typeof chain.balanceMeter.tick === 'function') {
        chain.balanceMeter.tick(audioContext.currentTime)
      }
    }
    if (!transportIsActive(info) || !currentItem()) return
    if (onlineLoad !== null && audio.readyState < 1) return
    var hadDuration = Number(state.duration) > 0
    state = playbackState.merge({
      duration: Number(info.duration) || state.duration,
      buffered: Number(info.buffered) || 0,
    })
    if (!hadDuration && Number(state.duration) > 0) media.syncMediaSession()
    // 元数据到达时元素会先报告 0 秒，不能覆盖用户在加载期间选定的位置。
    if (onlineLoad !== null && onlineLoad.target !== null && !sessionApi.get().preview) return
    if (progressive !== null && progressive.target > 0.5 && audio.currentTime === 0) return
    if (onlineMse !== null && typeof onlineMse.seeking === 'function' && onlineMse.seeking()) return
    onTime({ target: audio })
    media.syncMediaPosition(false)
  }

  function transportFailed(info) {
    if (!transportIsActive(info)) {
      if (xfadeActive && !xfadeAdopted) abortCrossfade()
      return
    }
    if (audio && audio.error && audio.error.code === 1) return
    if (cacheHit && currentItem() && recoverCachedTrack(currentItem())) return
    if (progressive !== null) {
      if (audio && audio.error && (audio.error.code === 2 || audio.error.code === 4) && renewProgressive(progressive)) return
      retryProgressiveAsBlob()
      return
    }
    if (onlineLoad !== null) cancelPendingFetch()
    onError(info)
  }

  function transportEnded(info) {
    if (!transportIsActive(info)) return
    onEnded({ target: audio })
  }

  // The engine starts on the stored mode, and follows every later write (Folia's store select).
  gainModeSeen = replayGainModeOf()
  if (typeof prefsStore !== 'undefined' && prefsStore !== null && typeof prefsStore.subscribe === 'function') {
    prefsStore.subscribe(function (next) {
      syncGainMode(next)
      var transition = [next.crossfadeEnabled, next.automixEnabled, next.crossfadeSeconds, next.onlineQuality].join('/')
      if (transitionPrefs !== transition) {
        transitionPrefs = transition
        xfadeDeclined = null
        abortCrossfade()
        cancelPrefetch()
        if (actualPlaying()) maybePrefetchNext()
      }
      if (pendingSelection && pendingSelection.quality !== normalizeAudioQuality(next.onlineQuality)) {
        load(pendingSelection.at, true, pendingSelection.replacement)
      }
      if (actualPlaying()) scheduleNearby()
    })
  }

  mpHifiSetHandlers({
    onState: function (snapshot) {
      if (!mpHifiActive()) return
      sessionApi.trackListening(snapshot)
      if (hifiPlaying && !snapshot.playing) sessionApi.flushListening(true)
      hifiPlaying = snapshot.playing === true
      state = playbackState.merge({
        currentTime: snapshot.position,
        duration: snapshot.duration > 0 ? snapshot.duration : state.duration,
      })
      syncPlaying()
      emit()
      emitTime()
    },
    onEnded: function () {
      onEnded({ target: audio })
    },
  })

  // Folia 只移动此次点选的曲目。用单独的行标识区分原歌单里重复的当前曲目。
  function addToMusicQueue(tracks, behavior) {
    if (!api.canAppendMusic()) return 0
    var songs = tracks.filter(function (row) {
      return row && row.path && row.kind !== 'podcast' && !row.podcastProgramId && mpCanPlayTrack(row)
    }).map(asSong)
    if (!songs.length) return 0
    function asSong(row) {
      return { id: row.path, providerId: 'queue', track: row }
    }
    var current = currentItem()
    function plan(rows, at) {
      var queue = rows.map(function (row, i) {
        if (i !== at && current && current.path === row.path) {
          return { id: i, providerId: 'duplicate', track: row }
        }
        return asSong(row)
      })
      return mpLibraryTools().applyQueueAddBehavior({
        queue: queue, currentSong: queue[at] || null, songs: songs,
        behavior: at >= 0 && behavior === 'next' ? 'next' : 'append',
      })
    }
    function unwrap(song) { return song.track }
    var result = plan(state.queue, state.index)
    if (!result.changed) return 0
    var list = result.nextQueue.map(unwrap)
    var index = current ? result.nextQueue.findIndex(function (row) { return row.providerId === 'queue' && row.id === current.path }) : -1
    var base = state.playMode === 'random'
      ? plan(state.baseQueue, current ? queueIndexOf(state.baseQueue, current) : -1).nextQueue.map(unwrap)
      : list.slice()
    var nextChanged = current && state.queue[mpPlayableIndex(state.queue, state.index, state.loop)] !==
      list[mpPlayableIndex(list, index, state.loop)]
    if (nextChanged) cancelPrefetch()
    state = playbackState.merge({ queue: list, index: index, baseQueue: base })
    emit()
    sessionApi.savePlaybackState(true)
    if (current) sessionApi.prefetchLyricsAround()
    if (nextChanged && actualPlaying()) maybePrefetchNext()
    return result.affectedSongs.length
  }

  // 纯追加不会改变已有行及其下标。保留同一队列中正在准备的跳转。
  function extendQueue(queue, baseQueue) {
    if (pendingSelection && !pendingSelection.replacement && pendingSelection.origin === state.queue) {
      pendingSelection.origin = queue
    }
    state = playbackState.merge({ queue: queue, baseQueue: baseQueue })
    emit()
    sessionApi.savePlaybackState()
  }

  function cancelProfilePrefetch() {
    if (profileAbort) profileAbort.abort()
    profileAbort = null
    prefetchedProfilePath = ''
    profileToken += 1
  }

  function cancelPlaybackLoad() {
    cancelRadioWait()
    pendingAutoplay = false
    retryAt = null
    cancelFailureSkip()
    api.clearOnlineRequests()
    loadToken += 1
    stopOnlineMse()
    cancelPendingFetch()
    cancelProfilePrefetch()
    loudnessToken += 1
    currentBlob = null
    currentLoudnessBlob = null
  }

  // 清空和删掉最后一首可播歌曲都要卸载音频。后者保留其他行和播客前的音乐队列。
  function unloadPlayback(queue, baseQueue, podcastMode) {
    pendingResumeSeconds = pendingResumePath = null
    waitingForLeader = false
    cancelPlaybackLoad()
    // stop 可能同步触发暂停回调，先移走旧行，避免回调重新保存已清空的队列。
    state = playbackState.merge({
      queue: queue, podcastMode: podcastMode,
      baseQueue: baseQueue,
      index: -1,
      currentTime: 0,
      duration: 0,
      buffered: 0,
    })
    releasePlaybackSource()
    emit()
    media.syncMediaSession(true)
  }

  function rememberPlaybackPosition(item) {
    var session = sessionApi.get()
    var currentTime = mpHifiActive() ? mpHifiPosition() : state.currentTime
    pendingResumeSeconds = item.kind === 'podcast' && (session.preview || session.episodeEnded)
      ? null : currentTime || pendingResumeSeconds
    pendingResumePath = pendingResumeSeconds === null ? null : item.path
  }

  // 交出播放权时，旧选择、自动续播、两条音轨和 mpv 都不能继续出声。
  // 队列与已听位置留在本窗口，重新取得播放权后等用户手动继续。
  function yieldPlayback() {
    var item = currentItem()
    if (item) {
      sessionApi.flushListening(true)
      sessionApi.flushSessionPosition()
      waitingForLeader = true
      rememberPlaybackPosition(item)
    }
    cancelPlaybackLoad()
    releasePlaybackSource()
    media.syncMediaSession(true)
  }

  function releasePlaybackSource() {
    if (mpHifiActive()) mpHifiStop()
    if (foliaTransport !== null) {
      foliaTransport.stop(foliaTransport.getActiveDeck())
    } else if (audio) {
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
    }
    releaseObjectUrl()
  }

  function detachAudio() {
    // 只拆播放器，保留队列。加载中的流和淡出回调都属于旧元素。
    var item = currentItem()
    if (item) {
      sessionApi.flushListening(true)
      sessionApi.flushSessionPosition()
      sessionApi.savePlaybackState()
      rememberPlaybackPosition(item)
    }
    cancelPlaybackLoad()
    if (mpHifiActive()) mpHifiStop()
    var primary = foliaGraph !== null ? foliaGraph.getDeckElement('A') : audio
    if (foliaTransport !== null) {
      foliaTransport.dispose()
      foliaTransport = null
    }
    // 跨淡后活动元素可能是 B。B 由 graph.dispose 清理，挂载时接线的始终是 A。
    if (primary) {
      primary.removeEventListener('loadedmetadata', media.noteMediaTimelineReady)
      primary.removeEventListener('durationchange', media.noteMediaTimelineReady)
      primary.removeEventListener('playing', media.syncMediaSession)
      primary.pause()
      primary.removeAttribute('src')
      primary.load()
    }
    if (foliaGraph !== null) {
      foliaGraph.dispose()
      foliaGraph = null
    }
    audio = audioB = null
    lastKnownPlaying = false
    releaseObjectUrl()
    releaseObjectUrlB()
    audioContext = analyser = gainNode = null
    balanceMeter = null
    fadeNode = fadeNodeB = replayGainNode = replayGainNodeB = null
    eqNodes = []
    waveData = null
    syncPlaying()
  }

  var api = {
    subscribe: function (fn) {
      return playbackState.subscribe(fn)
    },
    subscribeTime: function (fn) {
      return playbackState.subscribeTime(fn)
    },
    subscribeError: function (fn) {
      return playbackState.subscribeError(fn)
    },
    getSnapshot: function () {
      // 渲染读到的 playing 是现算的：元素停了就一定是 false。
      return snapshot()
    },
    getTime: function () {
      if (mpHifiActive()) {
        return {
          currentTime: mpHifiPosition(),
          duration: mpHifiDuration(),
          buffered: 0,
          preview: false,
          clipStartMs: 0,
        }
      }
      return {
        currentTime: state.currentTime,
        duration: state.duration,
        buffered: state.buffered,
        // Folia's `preview`/`clipStartMs` of the handed-out source, for the lyric clock.
        preview: sessionApi.get().preview === true,
        clipStartMs: Number(sessionApi.get().clipStartMs) || 0,
      }
    },
    /**
     * The active deck's media time, read at frame rate. `getTime()` is driven by
     * timeupdate (~4 Hz) and is not enough for a lyric clock; this follows the deck
     * that is actually sounding, including after a crossfade swaps A and B.
     */
    getPlaybackTime: function () {
      if (onlineLoad !== null) return api.getTime()
      if (mpHifiActive()) {
        return {
          currentTime: mpHifiPosition(),
          duration: mpHifiDuration(),
          buffered: 0,
          preview: false,
          clipStartMs: 0,
        }
      }
      var source = audio
      var currentTime = source !== null && isFinite(source.currentTime) ? source.currentTime : state.currentTime
      var duration = source !== null && isFinite(source.duration) ? source.duration : state.duration
      return {
        currentTime: Number(currentTime) || 0,
        duration: Number(duration) || 0,
        buffered: Number(state.buffered) || 0,
        preview: sessionApi.get().preview === true,
        clipStartMs: Number(sessionApi.get().clipStartMs) || 0,
      }
    },
    /** The deck currently producing sound; the Folia stages read it instead of the first DOM audio. */
    getActiveAudio: function () {
      return audio
    },
    // Folia 的节拍时钟只读取输出延迟，不创建或唤醒音频上下文。
    getVisualizerAudioContext: function () { return audioContext },
    /** Restore the last queue/position once (called by the resident host). */
    tryRestore: sessionApi.tryRestore,
    /** Flush statistics + resume state when the page is hidden/closed. */
    flushOnHide: sessionApi.flushOnHide,
    finishListening: sessionApi.reportProviderPlayback,
    clearListening: function () {
      var previous = sessionApi.get()
      sessionApi.resetSession(currentItem())
      sessionApi.get().preview = previous.preview
      sessionApi.get().clipStartMs = previous.clipStartMs
      sessionApi.get().lastTime = previous.lastTime
    },
    /**
     * Lazily build Folia's graph. Called from a user gesture so the
     * AudioContext can start; connecting a media element source silences
     * the element until the context runs, so it must never be automatic.
     */
    ensureAnalyser: function () {
      if (audio === null || foliaGraph === null) return null
      if (analyser !== null) return analyser
      if (!canRouteThroughWebAudio(audio)) return null
      var built = foliaGraph.ensure()
      if (built === null) return null
      audioContext = foliaGraph.getContext()
      analyser = foliaGraph.getAnalyser()
      gainNode = foliaGraph.getMasterGain()
      if (audioContext === null || analyser === null || gainNode === null) {
        analyser = null
        return null
      }
      var chainA = foliaGraph.getDeckChain('A')
      var chainB = foliaGraph.getDeckChain('B')
      if (chainA === null) {
        analyser = null
        return null
      }
      // Compatibility aliases while the transport half is still the old code:
      // the deck chain's fade and ReplayGain stages now back the old names. The old
      // preamp/limiter are not created any more.
      fadeNode = chainA.fade
      fadeNodeB = chainB === null ? null : chainB.fade
      replayGainNode = chainA.replayGain
      replayGainNodeB = chainB === null ? null : chainB.replayGain
      balanceMeter = chainA.balanceMeter
      eqNodes = []
      waveData = new Uint8Array(analyser.frequencyBinCount)
      writeDeckGain(appliedGainDb, 0)
      applyEq(true)
      applyOutputVolume(0)
      try {
        if (typeof navigator !== 'undefined' && navigator.audioSession) navigator.audioSession.type = 'playback'
      } catch (error) {
        // audioSession is optional.
      }
      if (audioContext.state === 'suspended') audioContext.resume().catch(function () {})
      return analyser
    },
    /** Latest frequency data (0..255 per bin) or null when unavailable. */
    getWave: function () {
      if (analyser === null || waveData === null) return null
      analyser.getByteFrequencyData(waveData)
      return waveData
    },
    /** Hand the resident <audio> element to the engine (null detaches). */
    attachAudio: function (el) {
      if (audio === el && (el === null || foliaGraph !== null)) return
      if (audio !== null) detachAudio()
      audio = el
      if (el === null) return
      foliaGraph = createFoliaGraph()
      foliaGraph.attach(el)
      foliaGraph.setOutputDevice(readPrefs().audioOutputDeviceId || '')
      audioB = foliaGraph.getDeckElement('B')
      foliaTransport = createFoliaTransport({
        graph: foliaGraph,
        playbackFade: readPrefs().playbackFade !== false,
        onState: transportStateChanged,
        onTime: transportTimeChanged,
        onError: transportFailed,
        onBlocked: function () { showToast(t('status.clickToPlay')) },
        onEnded: transportEnded,
      })
      el.preload = 'metadata'
      // Publish the system metadata only once the element has a timeline; a track
      // switch starts at duration 0 and Chromium drops the platform session if
      // metadata is replaced before this point.
      el.addEventListener('loadedmetadata', media.noteMediaTimelineReady)
      el.addEventListener('durationchange', media.noteMediaTimelineReady)
      // Re-publish after the new source starts in case Chromium delivered the old
      // source's late clear after the track switch (Folia's playing listener).
      el.addEventListener('playing', media.syncMediaSession)
      applyOutputVolume(0)
      var item = currentItem()
      if (item !== null && !item.resumeWaiting && !mpHifiActive()) {
        load(state.index, pendingAutoplay, { queue: state.queue, currentTime: state.currentTime, duration: state.duration })
      }
      media.syncMediaSession()
    },
    setQueue: function (list) {
      // Never replace a queue that is already playing or paused mid-track.
      if (state.index >= 0) return
      var base = copyQueueRows(list)
      var queue = state.playMode === 'random' ? shuffledTable(base, null) : base.slice()
      state = playbackState.merge({ baseQueue: base, queue: queue, index: -1 })
      emit()
    },
    /**
     * 进入电台会话：先存下用户原先的播放模式（不写 prefs），会话期间临时顺序播，
     * 到队尾由 onContinue 续下一批；退出时 onExit 通知上层清掉电台状态。
     */
    startRadio: function (list, at, onContinue, onExit) {
      if (!Array.isArray(list) || list.length === 0 || otherWindowPlaying()) return false
      radioStarting = true
      if (radioSession !== null) leaveRadio('replaced')
      radioSession = {
        playMode: state.playMode,
        loop: state.loop,
        onContinue: typeof onContinue === 'function' ? onContinue : null,
        onExit: typeof onExit === 'function' ? onExit : null,
      }
      radioPending = false
      radioWaitToken += 1
      state = playbackState.merge({ playMode: 'sequence', loop: 'none' })
      try {
        api.playList(list, at)
      } finally {
        radioStarting = false
      }
      return true
    },
    /** 电台续到的一批直接接在队尾（不打断正在播的这首）。 */
    appendTracks: function (list) {
      if (!Array.isArray(list) || list.length === 0) return 0
      var rows = copyQueueRows(list, state.baseQueue)
      extendQueue(state.queue.concat(rows), state.baseQueue.concat(rows))
      return list.length
    },
    /** 主动退出电台会话（外部没有别的出口时用；内部换队列/切模式也会自动退出）。 */
    exitRadio: function () {
      return leaveRadio('api')
    },
    offerReplacement: offerReplacement,
    playList: function (list, at, podcastMode) {
      if (!list || list.length === 0 || otherWindowPlaying()) return
      if (!radioStarting && radioSession !== null) leaveRadio('replaced')
      var base = copyQueueRows(list)
      var mode = podcastMode ? 'sequence' : state.podcastMode && savedPodcastPlayback && !radioStarting
        ? savedPodcastPlayback.playMode : state.playMode
      var random = mode === 'random'
      var table = random ? shuffledTable(base, base[at] || null) : base.slice()
      var change = { baseQueue: base, queue: table, podcastMode: podcastMode === true, playMode: mode, loop: LOOP_OF_MODE[mode] }
      load(random ? 0 : at, true, change, true)
      // 只允许补齐这一次点播的原始队列。改序、删除、清空和下一次点播都会换掉数组。
      return function appendPlaylistPage(more) {
        if (!more.length) return true
        var pending = pendingSelection && pendingSelection.replacement === change
        if (!pending && (state.queue !== change.queue || (pendingSelection && pendingSelection.replacement))) return false
        more = copyQueueRows(more, change.baseQueue)
        change.baseQueue = change.baseQueue.concat(more)
        change.queue = change.queue.concat(random ? shuffledTable(more, null) : more)
        if (!pending) {
          extendQueue(change.queue, change.baseQueue)
          sessionApi.prefetchLyricsAround()
        }
        return true
      }
    },
    /** Play an episode list without mixing it into the listener's music queue. */
    playPodcastList: function (list, at) {
      if (!Array.isArray(list) || list.length === 0 || otherWindowPlaying()) return
      if (radioSession !== null) leaveRadio('podcast')
      api.playList(list, at, true)
    },
    /** Leave podcast playback and restore the music queue the listener had before it. */
    exitPodcast: function () {
      if (!state.podcastMode) {
        if (pendingSelection?.replacement?.podcastMode) cancelSelection()
        return
      }
      var saved = savedPodcastPlayback
      savedPodcastPlayback = null
      if (saved === null) {
        // 旧版快照可能只有节目，没有原音乐。退出时不能把节目留在音乐队列中。
        api.clearQueue()
        return
      }
      var selected = saved.queue[saved.index]
      if (!selected || !mpCanPlayTrack(selected)) {
        sessionApi.reportProviderPlayback()
        sessionApi.flushListening(true)
        sessionApi.flushSessionPosition()
        api.clear()
        if (selected) {
          selected.resumeWaiting = true
          pendingResumeSeconds = saved.currentTime || null
          pendingResumePath = selected.path
        }
        state = playbackState.merge(Object.assign({}, saved, { podcastMode: false }))
        emit()
      } else {
        pendingResumeSeconds = saved.currentTime || null
        pendingResumePath = selected.path
        commitLoad(saved.index, saved.playing === true, Object.assign({}, saved, { podcastMode: false }))
      }
      sessionApi.savePlaybackState(true)
    },
    enqueueNext: function (track) { return addToMusicQueue([track], 'next') },
    canAppendMusic: function () { return !state.podcastMode && radioSession === null },
    enqueueMany: function (tracks) { return addToMusicQueue(tracks, readPrefs().queueAddBehavior) },
    enqueue: function (track) { return addToMusicQueue([track], 'append') },
    select: function (list, at) {
      if (!list || list.length === 0 || at < 0 || otherWindowPlaying()) return
      if (at === state.index && sameQueue(list, state.queue)) {
        api.toggle()
        return
      }
      if (!sameQueue(list, state.queue)) {
        api.playList(list, at)
        return
      }
      load(at, true, null, true)
    },
    // Folia createLibraryAccountPort.dropProviderSongs。两个顺序、播客前的队列和正在
    // 等待地址的点播必须同时更新。保留其他来源的音轨、进度和暂停状态。
    dropProviderSongs: function (provider) {
      if (!provider) return
      function keep(row) { return !row || row.onlineProvider !== provider }
      function trim(list) {
        var queue = list.queue.filter(keep)
        var old = list.queue[list.index]
        var index = keep(old) && old ? list.queue.slice(0, list.index).filter(keep).length : -1
        return { queue: queue, baseQueue: list.baseQueue.filter(keep), index: index }
      }
      sessionApi.invalidateRestore()
      if (savedPodcastPlayback) {
        var music = trim(savedPodcastPlayback)
        savedPodcastPlayback = Object.assign({}, savedPodcastPlayback, music,
          music.index < 0 ? { currentTime: 0, duration: 0, playing: false } : {})
      }
      if (pendingSelection) {
        var pendingQueue = (pendingSelection.replacement || state).queue
        if (pendingQueue.some(function (row) { return !keep(row) })) cancelSelection()
      }
      var next = trim(state)
      if (next.queue.length === state.queue.length && !state.podcastMode) return
      if (!keep(currentItem()) && state.podcastMode && savedPodcastPlayback) {
        api.exitPodcast()
        return
      }
      if (!keep(currentItem())) {
        api.clear()
        next.podcastMode = false
      } else {
        cancelNearby()
        cancelPrefetch()
        abortCrossfade()
      }
      state = playbackState.merge(next)
      emit()
      media.syncMediaSession()
      sessionApi.savePlaybackState(true)
      if (next.index >= 0) {
        sessionApi.prefetchLyricsAround()
        maybePrefetchNext()
      }
    },
    clearOnlineRequests: function () {
      xfadeDeclined = null
      abortCrossfade()
      cancelSelection()
      cancelNearby()
      cancelPrefetch()
      onlineRequests.reset()
    },
    clearQueue: function () {
      sessionApi.reportProviderPlayback()
      sessionApi.flushListening(true)
      if (radioSession !== null) leaveRadio('cleared')
      sessionApi.flushSessionPosition()
      api.clear()
      sessionApi.savePlaybackState(true)
    },
    moveQueue: function (from, to) {
      // 列表与位置的算术都在 player/engine/queue-ops.js，这里只落状态。
      var list = PlayerQueueOps.move(state.queue, from, to)
      if (list === null) return
      var index = PlayerQueueOps.indexAfterMove(state.index, from, to)
      // Outside random mode the queue IS the original order; keep the restore point in sync.
      var patch = { queue: list, index: index }
      if (state.playMode !== 'random') patch.baseQueue = list.slice()
      state = playbackState.merge(patch)
      emit()
      // 只入队还没选歌时也要保存显式编辑，不能等播放进度触发。
      sessionApi.savePlaybackState(true)
    },
    /**
     * Reorder the queue to match the displayed order (drag & drop).
     * `indices` are original queue indices in their new visual order.
     * In random mode this edits the random table only; the original order stays put.
     */
    reorderQueue: function (indices) {
      var list = PlayerQueueOps.reorder(state.queue, indices)
      if (list === null) return
      var current = PlayerQueueOps.indexAfterReorder(indices, state.index)
      var patch = { queue: list, index: current }
      if (state.playMode !== 'random') patch.baseQueue = list.slice()
      state = playbackState.merge(patch)
      emit()
      sessionApi.savePlaybackState(true)
    },
    batchQueue: function (expected, targets, action) {
      if (state.queue !== expected) return false
      var patch = PlayerQueueOps.batch(state, targets, action, mpLibraryTools().applyQueueBatchOperation)
      if (!patch) return true
      if (!patch.queue.length) { api.clearQueue(); return true }
      state = playbackState.merge(patch)
      emit()
      sessionApi.savePlaybackState(true)
      sessionApi.prefetchLyricsAround()
      return true
    },
    removeQueueAt: function (at) {
      var length = state.queue.length
      if (!Number.isInteger(at) || at < 0 || at >= length) return
      var removed = state.queue[at]
      var list = state.queue.slice()
      list.splice(at, 1)
      if (list.length === 0) {
        api.clearQueue()
        return
      }
      // The song leaves the original order too, whatever order is playing now.
      var base = state.playMode === 'random' ? PlayerQueueOps.leftInBase(state.baseQueue, [removed]) : list.slice()
      if (at === state.index) {
        // 先在剩余行里找可播的后继，队尾才向前找。结算旧曲目之前不能换掉当前行。
        var nextIndex = mpPlayableIndex(list, at - 1, 'none')
        if (nextIndex < 0) nextIndex = mpPlayableIndex(list, at, 'none', true)
        if (nextIndex >= 0) {
          cancelSelection()
          commitLoad(nextIndex, actualPlaying() || pendingAutoplay, { queue: list, baseQueue: base })
        } else {
          sessionApi.reportProviderPlayback()
          sessionApi.flushListening(true)
          sessionApi.flushSessionPosition()
          sessionApi.resetSession(null)
          unloadPlayback(list, base, state.podcastMode)
        }
        sessionApi.savePlaybackState(true)
        return
      }
      var index = at < state.index ? state.index - 1 : state.index
      state = playbackState.merge({ queue: list, baseQueue: base, index: index })
      emit()
      sessionApi.savePlaybackState(true)
    },
    /** Move a queue entry to play right after the current track. */
    playNext: function (at) {
      if (!mpCanPlayTrack(state.queue[at])) return
      var order = state.queue.map(function (_, i) { return i })
      var next = mpLibraryTools().moveQueueItemToNext(order, at, state.index)
      if (next !== order) api.reorderQueue(next)
    },
    play: function () {
      cancelRadioWait()
      cancelFailureSkip()
      if (typeof mpAction === 'function') mpAction('play')
      if (otherWindowPlaying()) return
      var selected = currentItem()
      if (selected?.unavailableReason === 'taken-down') return offerReplacement(state.queue, state.index)
      if (selected && !mpCanPlayTrack(selected)) return showToast(p3UnavailableText(selected))
      if (selected && (selected.resumeWaiting || waitingForLeader)) return load(state.index, true)
      if (progressive !== null) {
        progressive.autoplay = true
        if (progressive.pausedAt && Date.now() - progressive.pausedAt >= 240000 && renewProgressive(progressive)) return
        progressive.pausedAt = 0
      }
      if (onlineLoad && onlineLoad.recovering) { pendingAutoplay = true; return }
      if (retryAt && retryAt.token === loadToken && retryAt.item === currentItem()) {
        var retry = retryAt
        retryAt = null
        pendingResumePath = retry.item.path
        pendingResumeSeconds = retry.seconds || null
        commitLoad(state.index, true)
        return
      }
      if (mpHifiActive()) {
        pendingAutoplay = true
        mpHifiPlay()
        syncPlaying()
        return
      }
      if (state.index < 0) {
        var firstPlayable = mpPlayableIndex(state.queue, -1, state.loop)
        if (firstPlayable >= 0) load(firstPlayable, true)
        return
      }
      if (audio === null) return
      // Folia usePlaybackTransportController：淡出尚未暂停元素，直接撤销待执行的暂停。
      if (foliaTransport?.isFadingOut() && !audio.paused && foliaTransport.cancelPendingPause()) {
        syncPlaying()
        return
      }
      var context = api.ensureAnalyser()
      if (context !== null && audioContext !== null && audioContext.state === 'suspended') {
        audioContext.resume().catch(function () {
          // If the context cannot start, leave the media element untouched.
        })
      }
      pendingAutoplay = true
      // The deck must have its source and initial gain before resuming.
      playAfterLoudness(loadToken)
    },
    /** Called by the cross-tab coordinator; never plays in a follower tab. */
    setLeader: function (value) {
      leaderElection.setLeader(value)
    },
    isLeader: function () {
      return leaderElection.isLeader()
    },
    /** Test/diagnostic view of the two-deck hand-over (no controls). */
    getVisualizerHandoff: function () {
      // 接管后 audio 是新歌，audioB 是还在淡出的上一首。只暴露时间，不把音频元素留在 UI。
      if (!xfadeAdopted || !xfadeActive || !xfadeOutgoing || !audioB || !audioContext) return null
      var previous = xfadeOutgoing
      if (!previous.item || !(previous.overlap > 0)) return null
      return {
        path: previous.item.path,
        currentTime: audioB.currentTime + previous.clipStart,
        progress: Math.min(1, Math.max(0, (audioContext.currentTime - previous.start) / previous.overlap)),
      }
    },
    getCrossfadeState: function () {
      return {
        active: xfadeActive,
        pending: xfadePending,
        adopted: xfadeAdopted,
        secondary: audioB !== null,
        wired: foliaGraph !== null && analyser !== null,
        next: xfadeNext,
      }
    },
    pause: function () {
      cancelSelection()
      cancelNearby()
      cancelRadioWait()
      cancelFailureSkip()
      if (typeof mpAction === 'function') mpAction('pause')
      if (progressive !== null) {
        progressive.autoplay = false
        progressive.pausedAt = Date.now()
      }
      pendingAutoplay = false
      if (mpHifiActive()) {
        mpHifiPause()
        syncPlaying()
        return
      }
      abortCrossfade()
      if (foliaTransport !== null) foliaTransport.pause(foliaTransport.getActiveDeck())
      else if (audio) audio.pause()
    },
    /** Re-read the wake-lock preference after the settings switch changed. */
    refreshWakeLock: function () {
      wakeLockController.syncWakeLock(actualPlaying())
    },
    toggle: function () {
      // 淡出期间元素仍在发声，此时再次按切换键是撤销暂停。
      if (actualPlaying() && (mpHifiActive() || !foliaTransport?.isFadingOut())) api.pause()
      else api.play()
    },
    next: function () {
      if (otherWindowPlaying()) return
      if (typeof mpAction === 'function') mpAction('next')
      if (state.queue.length === 0) return
      var change = pendingSelection && pendingSelection.replacement
      var next = mpPlayableIndex((change || state).queue, pendingSelection ? pendingSelection.at : state.index, state.loop)
      if (next < 0 && pendingSelection) return
      if (next < 0) {
        radioTryContinue()
        return
      }
      load(next, true, change)
    },
    prev: function () {
      if (otherWindowPlaying()) return
      if (typeof mpAction === 'function') mpAction('prev')
      var change = pendingSelection && pendingSelection.replacement
      var previous = mpPlayableIndex((change || state).queue, pendingSelection ? pendingSelection.at : state.index, state.loop, true)
      if (previous < 0) return
      load(previous, true, change)
    },
    seek: function (seconds) {
      cancelSelection()
      var item = currentItem()
      if (item && item.kind === 'podcast' && !isPreviewSession() && Number.isFinite(seconds)) {
        if (sessionApi.get().episodeEnded) sessionApi.resetSession(item)
        if (seconds <= 0) sessionApi.episodePosition(item, null)
      }
      // 短距离手动跳转也不应计入收听时间。
      sessionApi.get().lastTime = NaN
      if (typeof mpAction === 'function') mpAction('seek', { seconds: Math.round(Number(seconds) || 0) })
      if (mpHifiActive()) {
        mpHifiSeek(seconds)
        state = playbackState.merge({ currentTime: mpHifiPosition() })
        if (mpHifi.loading && currentItem()) {
          pendingResumeSeconds = state.currentTime
          pendingResumePath = currentItem().path
        }
        emitTime()
        return
      }
      if (audio === null) return
      // A seek during a fade would desync the two decks; drop the fade first.
      abortCrossfade()
      var el = audio
      // Media duration is unavailable or still growing until metadata/data lands.
      // With MediaSource el.duration is only what has been appended so far, so
      // clamping a 90%-of-track seek to the current appended prefix would land at
      // its end (e.g. 98s of a 276s song). The track's known duration is the ceiling
      // until MSE reports the whole duration.
      var mediaDuration = isFinite(el.duration) && el.duration > 0 ? el.duration : 0
      var scannedDuration = item && Number(item.durationSec) > 0 ? Number(item.durationSec) : 0
      if (onlineLoad !== null) {
        var requested = clamp(seconds, 0, scannedDuration || seconds)
        if (!isFinite(requested)) return
        onlineLoad.target = requested
        state = playbackState.merge({ currentTime: requested })
        emitTime()
        return
      }
      var limit = onlineMse !== null && scannedDuration > 0
        ? Math.max(mediaDuration, scannedDuration)
        : mediaDuration > 0
          ? mediaDuration
          : scannedDuration
      var target = clamp(seconds, 0, limit > 0 ? limit : seconds)
      if (!isFinite(target)) return

      if (onlineMse !== null) {
        onlineMse.seek(target)
        state = playbackState.merge({ currentTime: target })
        emitTime()
        return
      }

      if (progressive !== null) progressive.target = target
      if (foliaTransport !== null) {
        foliaTransport.seek(foliaTransport.getActiveDeck(), target)
        state = playbackState.merge({ currentTime: target })
        emitTime()
        return
      }

      function apply() {
        try {
          el.currentTime = target
        } catch (error) {
          return
        }
        state = playbackState.merge({ currentTime: target })
        emitTime()
      }

      if (el.readyState >= 1) {
        apply()
        return
      }
      var seekToken = loadToken
      var once = function () {
        el.removeEventListener('loadedmetadata', once)
        if (seekToken === loadToken && el === audio) apply()
      }
      el.addEventListener('loadedmetadata', once)
      try {
        el.currentTime = target
      } catch (error) {
        // The listener above retries once metadata is ready.
      }
    },
    /**
     * The 音频增益 mode (Folia's `replayGainMode`) — the only switch the engine reads.
     * Writing it is enough: the prefs subscription below re-decides the playing song at
     * once, so every entry point (设置 · 播放控制, the panel sheet, the quick panel) lands
     * on the same path. `normalizeVolume` is kept as the legacy mirror older builds read.
     */
    setGainMode: function (mode) {
      var next = mode === 'off' || mode === 'track' || mode === 'album' ? mode : 'auto'
      savePrefs({ replayGainMode: next, normalizeVolume: next === 'auto' })
      syncGainMode()
    },
    /**
     * What the mode applied and what the deck's own node holds. The panel reads the
     * snapshot (Folia's replayGainAppliedDb); `deckDb` is the same value at the node,
     * for diagnosing a path that bypassed `writeDeckGain`.
     */
    getGainState: function () {
      var deck = replayGainNode === null ? null : replayGainNode.gain.value
      return {
        mode: replayGainModeOf(),
        appliedDb: appliedGainDb,
        estimated: appliedGainEstimated === true,
        available: appliedGainAvailable === true,
        deckDb: replayGainNode === null ? null : 20 * Math.log10(Math.max(1e-6, deck)),
      }
    },
    /**
     * Update the equalizer. Every call persists, so the panel can drive this
     * directly without a second write path. Enabling builds the graph on the
     * spot: the click that flips the switch is the user gesture Web Audio needs.
     */
    setEq: function (patch) {
      eqControl.set(patch)
    },
    getEq: function () {
      return eqControl.get()
    },
    setVolume: function (value) {
      var next = clamp(value, 0, 1)
      state = playbackState.merge({ volume: next, muted: next > 0 ? state.muted : false })
      applyOutputVolume()
      // 独占模式下 Windows 混音器被绕过，软件音量关着时 mpv 固定 100：
      // 用户拖音量就自动打开软件音量，否则滑块怎么拖都不会有变化。
      if (mpHifiActive() && readPrefs().hifiExclusive !== false && readPrefs().hifiSoftwareVolume !== true) {
        savePrefs({ hifiSoftwareVolume: true })
        if (!mpHifiVolumePromiseHinted) {
          mpHifiVolumePromiseHinted = true
          showToast(t('settings.hifiSoftwareVolumeAuto'))
        }
      }
      mpHifiSendVolume(next, state.muted)
      savePrefs({ volume: next })
      emit()
    },
    /**
     * Lower the audible master gain without changing the saved volume. Used by
     * host audio focus (TTS ducking); level is the remaining volume and fadeMs the ramp.
     */
    setDuck: function (level, fadeMs) {
      return output.setDuck(level, fadeMs)
    },
    getDuck: function () {
      return output.getDuck()
    },
    /** Select the AudioContext sink; harmless when the engine has no setSinkId. */
    setOutputDevice: function (deviceId) {
      var next = deviceId === undefined || deviceId === null ? '' : String(deviceId)
      savePrefs({ audioOutputDeviceId: next })
      if (foliaGraph !== null) foliaGraph.setOutputDevice(next)
      return next
    },
    setPlaybackFade: function (enabled) {
      var next = enabled !== false
      savePrefs({ playbackFade: next })
      if (foliaTransport !== null) foliaTransport.setPlaybackFade(next)
      return next
    },
    setMuted: function (value) {
      state = playbackState.merge({ muted: value })
      applyOutputVolume()
      mpHifiSendVolume(state.volume, value)
      emit()
    },
    /**
     * 顺序播放 → 单曲循环 → 随机播放 → 顺序播放。
     *
     * 进入随机：原顺序存进 baseQueue，当前歌固定为新表的第一位，其余随机。
     * 离开随机：队列按 baseQueue 还原，并把 index 指回正在播的歌。
     * 再次进入随机：基于 baseQueue 重新生成一张新表（不复用上一张）。
     */
    setPlayMode: function (value) {
      var next = value === 'one' ? 'one' : value === 'random' ? 'random' : 'sequence'
      // 用户主动切模式即退出电台会话（会先还原进入前的模式，再按新值切）。
      if (radioSession !== null) leaveRadio('mode')
      if (next === state.playMode) return state.playMode
      if (next === 'one') abortCrossfade()
      if (next === 'random') {
        var base = state.playMode === 'random' ? state.baseQueue.slice() : state.queue.slice()
        var current = currentItem()
        var table = shuffledTable(base, current)
        state = playbackState.merge({
          baseQueue: base,
          queue: table,
          index: current === null ? state.index : queueIndexOf(table, current),
          playMode: 'random',
          loop: LOOP_OF_MODE.random,
        })
      } else if (state.playMode === 'random') {
        state = playbackState.merge(restoreBaseOrder(next))
      } else {
        state = playbackState.merge({ playMode: next, loop: LOOP_OF_MODE[next] })
      }
      savePrefs({ playMode: next })
      emit()
      if (state.queue.length) sessionApi.savePlaybackState(true)
      // The neighbour changed; drop the old prefetch and warm the new one.
      cancelPrefetch()
      maybePrefetchNext()
      return next
    },
    clear: function () {
      // 清空数据或注销账号时丢弃待上报的会话。
      sessionApi.resetSession(null)
      if (radioSession !== null) leaveRadio('cleared')
      sessionApi.invalidateRestore()
      savedPodcastPlayback = null
      unloadPlayback([], [], false)
    },
    suspend: function () {
      api.pause()
    },
    destroy: function () {
      sessionApi.reportProviderPlayback()
      if (radioSession !== null) leaveRadio('destroyed')
      detachAudio()
      leaderElection.stopLeaderElection()
    },
  }


  try {
    leaderElection.startLeaderElection()
  } catch {
    // localStorage can be unavailable in private/browser test modes.
  }

  media.syncMediaHandlers()
  /** The bundle that built this engine, so a later evaluation can tell it is not its own. */
  api.build = currentClientBuild()
  if (typeof window !== 'undefined') window[PLAYER_KEY] = api
  return api
}

var player = createPlayer()

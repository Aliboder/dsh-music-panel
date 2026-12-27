/**
 * 在线播放失败策略（纯表 + 纯决策）。
 *
 * 从 core.js 提出：17 种失败分类的「停 / 跳 / 重试」规则与提示文案的 i18n key。
 * 这里不碰任何状态——判定结果由调用方执行，所以可以直接单测（见
 * test/client/online-failure-policy.test.mjs）。
 *
 * 分类由 Host 的 /online/stream-info 给出；本表只决定怎么应对。
 */
var PlayerOnlineFailure = (function () {
  // Folia 的失败分类（services/onlineMusic/failure/onlineFailureCase.ts）：
  // stops 是停在失败上，unplayable 是「无法播放时自动跳过」打开时也跳过的那几种。
  var RULES = {
    unreachable: { stops: false, retry: true },
    'local-service-stopped': { stops: false, retry: true },
    'retry-later': { stops: false, retry: false },
    'sign-in-needed': { stops: true, retry: false },
    'account-refused': { stops: true, retry: false },
    'subscription-required': { stops: true, retry: false, unplayable: true },
    'purchase-required': { stops: true, retry: false, unplayable: true },
    'entitlement-required': { stops: true, retry: false, unplayable: true },
    'preview-only': { stops: true, retry: false, unplayable: true },
    'region-restricted': { stops: true, retry: false, unplayable: true },
    'not-configured': { stops: true, retry: false },
    'taken-down': { stops: false, retry: false },
    'no-audio': { stops: false, retry: false },
    'lx-platform': { stops: true, retry: false },
    'lx-blocked': { stops: true, retry: false },
    'lx-timeout': { stops: false, retry: false },
    'lx-quality': { stops: false, retry: false },
    'lx-address': { stops: false, retry: false },
    'lx-script': { stops: false, retry: false },
    'lx-short': { stops: false, retry: false },
    'lx-non-audio': { stops: false, retry: false },
    'lx-refused': { stops: false, retry: false },
    'lx-upstream': { stops: false, retry: false },
    'lx-browser': { stops: true, retry: false },
    'audio-unplayable': { stops: false, retry: false },
    'not-public': { stops: false, retry: false },
    refused: { stops: false, retry: true },
    unknown: { stops: false, retry: true },
  }

  var TEXT = {
    'sign-in-needed': 'online.failSignIn',
    'account-refused': 'online.failAccountRefused',
    'subscription-required': 'online.failSubscription',
    'purchase-required': 'online.failPurchase',
    'entitlement-required': 'online.failEntitlement',
    'preview-only': 'online.previewOnly',
    'region-restricted': 'online.failRegion',
    'not-configured': 'online.failNotConfigured',
    'taken-down': 'online.failTakenDown',
    'no-audio': 'online.failNoAudio',
    'lx-platform': 'online.failLxPlatform',
    'lx-blocked': 'online.failLxBlocked',
    'lx-timeout': 'online.failLxTimeout',
    'lx-quality': 'online.failLxQuality',
    'lx-address': 'online.failLxAddress',
    'lx-script': 'online.failLxScript',
    'lx-short': 'online.failLxShort',
    'lx-non-audio': 'online.failLxNonAudio',
    'lx-refused': 'online.failLxRefused',
    'lx-upstream': 'online.failLxUpstream',
    'lx-browser': 'online.failLxBrowser',
    'audio-unplayable': 'online.failAudioUnplayable',
    refused: 'online.failRefused',
    unreachable: 'online.failUnreachable',
    'retry-later': 'online.failRetryLater',
    'local-service-stopped': 'online.failServiceStopped',
    unknown: 'online.failUnknown',
  }

  /**
   * 失败提示停留多久再跳下一首（毫秒）。
   *
   * Folia 的做法：不可播放的歌不立刻跳，先把提示留在屏幕上（上游默认 5 秒），
   * 否则一串不可播放的歌会把列表一路刷下去。这里按本插件的交互节奏取 3 秒。
   */
  var SKIP_DELAY_MS = 3000

  /** 连续自动跳过超过这个数就停住（Folia 的 MAX_UNAVAILABLE_AUTO_SKIP_COUNT）。 */
  var MAX_CONSECUTIVE_SKIPS = 2

  /** 没见过的分类一律按 unknown 处理，永远有兜底。 */
  function ruleOf(caseId) {
    return RULES[caseId] || RULES.unknown
  }

  /** 供 `t()` 翻译的文案 key；调用方负责真正的翻译。 */
  function keyOf(caseId) {
    return TEXT[caseId] || TEXT.unknown
  }

  /**
   * 一次失败该怎么应对。纯函数：同样的输入永远同样的输出。
   *
   * @param {string} caseId Host 分类出的失败 id
   * @param {{autoSkip?: boolean}} [options] 「无法播放时自动跳过」的当前设置
   * @returns {{stops: boolean, retry: boolean, unplayable: boolean, shouldStop: boolean}}
   */
  function decide(caseId, options) {
    var rule = ruleOf(caseId)
    var autoSkip = options !== null && options !== undefined && options.autoSkip === true
    return {
      stops: rule.stops === true,
      retry: rule.retry === true,
      unplayable: rule.unplayable === true,
      shouldStop: rule.stops === true && !(autoSkip && rule.unplayable === true),
    }
  }

  /**
   * 一次失败之后是停住还是排队跳下一首。判断集中在表里，调用方只执行。
   *
   * @param {string} caseId
   * @param {{autoSkip?: boolean, streak?: number, queueLength?: number}} [options]
   *   streak 是这次失败之后的连续失败数，queueLength 是队列长度
   * @returns {{action: 'stop' | 'skip'}}
   */
  function afterFailure(caseId, options) {
    var opt = options !== null && options !== undefined ? options : {}
    if (decide(caseId, { autoSkip: opt.autoSkip === true }).shouldStop) return { action: 'stop' }
    if ((Number(opt.queueLength) || 0) <= 1) return { action: 'stop' }
    if ((Number(opt.streak) || 0) > MAX_CONSECUTIVE_SKIPS) return { action: 'stop' }
    return { action: 'skip' }
  }

  return {
    RULES: RULES,
    keyOf: keyOf,
    decide: decide,
    afterFailure: afterFailure,
    SKIP_DELAY_MS: SKIP_DELAY_MS,
    MAX_CONSECUTIVE_SKIPS: MAX_CONSECUTIVE_SKIPS,
  }
})()

// Folia's request policy is bundled from its TypeScript. Only the transport,
// cancellation and status messages depend on the DSH Host.
function createOnlineRequests(policy, notify) {
  var generation = 0
  function reset() {
    generation += 1
    if (policy) policy.resetOnlineRequestCooldowns()
  }
  function cooling(provider, scope) {
    return policy && policy.onlineRequestCooldown(provider, scope)
  }
  function wait(ms, signal) {
    return new Promise(function (resolve) {
      function done() {
        clearTimeout(timer)
        if (signal) signal.removeEventListener('abort', done)
        resolve()
      }
      var timer = setTimeout(done, ms)
      if (signal) signal.addEventListener('abort', done, { once: true })
    })
  }
  async function run(provider, options, request) {
    var signal = options.signal
    var scope = options.prefetch ? 'prefetch' : 'play'
    var version = generation
    var delays = null
    var slow = options.prefetch ? null : setTimeout(function () {
      if (version === generation && !(signal && signal.aborted)) notify('online.preparingStream')
    }, 1500)
    try {
      for (var attempt = 0; ; attempt++) {
        if (signal && signal.aborted) throw signal.reason || new DOMException('Cancelled', 'AbortError')
        var limit = !options.cached && cooling(provider, scope)
        if (limit) return { ok: false, case: 'retry-later', retryAfterMs: limit.remainingMs }
        var result
        try {
          result = await request()
        } catch (error) {
          if (error.name === 'AbortError' || (signal && signal.aborted)) throw error
          result = { ok: false, case: 'unreachable', code: error.name === 'TimeoutError' ? 'timeout' : 'network' }
        }
        if (signal && signal.aborted) {
          if (result && result.body && result.body.cancel) void result.body.cancel().catch(function () {})
          throw signal.reason || new DOMException('Cancelled', 'AbortError')
        }
        if (!result || result.ok !== false || !policy || version !== generation) {
          if (attempt && version === generation && result && result.ok !== false) notify('online.streamRecovered')
          return result
        }
        var shown = { providerId: provider, case: result.case, facts: {
          httpStatus: result.status, retryAfterMs: result.retryAfterMs,
          timedOut: result.code === 'timeout' || result.code === 'ETIMEDOUT' || result.timedOut === true,
        } }
        policy.noteOnlineRequestCooldown(shown)
        if (options.prefetch) return result
        delays = delays || policy.autoRetryDelaysMs(shown)
        if (!policy.autoRetryDelaysMs(shown).length || attempt >= delays.length) return result
        clearTimeout(slow)
        notify('online.retryingStream', { seconds: delays[attempt] / 1000 })
        await wait(delays[attempt], signal)
      }
    } finally {
      clearTimeout(slow)
    }
  }
  return { run: run, reset: reset, cooling: cooling }
}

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
    'audio-unplayable': 'online.failAudioUnplayable',
    refused: 'online.failRefused',
    unreachable: 'online.failUnreachable',
    'retry-later': 'online.failRetryLater',
    'local-service-stopped': 'online.failServiceStopped',
    unknown: 'online.failUnknown',
  }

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

  return { RULES: RULES, keyOf: keyOf, decide: decide }
})()
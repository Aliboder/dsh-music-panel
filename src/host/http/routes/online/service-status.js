/** 进程内音源的状态与登录能力全部从注册表取得。 */
/**
 * @param {{omni: {summaries: () => Array<{id: string, kind?: string, capabilities?: object}>}}} deps
 */
export function createServiceStatus(deps) {
  /** 可寻址的在线源来自注册表，绝不写死清单。 */
  function isOnlineSource(id) {
    return deps.omni.summaries().some((source) => source.id === id && source.kind === 'online')
  }

  /** 扫码登录是音源的能力，不是平台名。 */
  function supportsQrLogin(id) {
    const source = deps.omni.summaries().find((entry) => entry.id === id)
    return source !== undefined && source.capabilities !== undefined && source.capabilities.loginQr === true
  }

  // 所有内置后端都由模组管理，没有需要 HTTP 单独启停的进程。
  async function localServiceStatus(provider) {
    return { available: isOnlineSource(provider), failed: false, error: null, restarting: false }
  }

  return { isOnlineSource, supportsQrLogin, localServiceStatus, restartLocalService: localServiceStatus }
}

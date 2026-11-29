/** Folia 登录窗的纯规则：插件只实现窗口用到的两个时间函数。 */
export const retryWaitEndsAt = (failure: any): number =>
  Number(failure?.at || 0) + Number(failure?.facts?.retryAfterMs || 0)
export const secondsLeft = (at: number): number => Math.max(0, Math.ceil((Number(at) - Date.now()) / 1000))
export const isLoginUnderWay = (login: any): boolean => Boolean(login && (login.phase === 'waiting' || login.phase === 'scanned'))
export const LOGIN_REPORT_ELSEWHERE_COPY = {}

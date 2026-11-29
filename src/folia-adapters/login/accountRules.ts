/** 替身上游：folia/src/library/core/account/accountRules.ts
 * 登录会话控制器只用到 describeLoginError；其余账户规则由插件 UI 自己拥有。 */
export const describeLoginError = (error: unknown): string => (error instanceof Error ? error.message : String(error ?? ''))

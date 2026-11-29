/** Folia 登录窗只问平台名/记号/表单；插件没有这些实现时回退空。 */
export const omni = {
  getLoginForm: () => null,
  getProviderMark: () => null,
  getProviderLabel: () => '',
}

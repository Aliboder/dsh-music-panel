// Folia 的登录会话控制器：Host 端原样使用，插件只注入 auth 端口与持久化。
export {
  createProviderLoginSession,
  PROVIDER_LOGIN_POLL_INTERVAL_MS,
  PROVIDER_LOGIN_SCANNED_LIMIT_MS,
  PROVIDER_LOGIN_TRANSIENT_POLL_LIMIT,
} from '../../folia/src/library/core/account/providerLoginSession.service'

// src/render/folia/shims/i18n.ts
// Folia uses react-i18next. The plugin's dictionary is the one that has these keys, so the
// ported renderers ask it through `MP_FOLIA_T` (set next to `MP_LOGIN_T` in 05-i18n).
// A key the dictionary does not know renders as nothing rather than as the raw key: those
// are settings-panel labels whose panels are stubbed out here, and the one label the
// renderers really do show — `ui.waitingForMusic` — is deliberately empty in Folia (the
// visualizer shows no placeholder while a song's lyrics are still loading).

interface PluginTranslate {
    (key: string, vars?: Record<string, unknown>): unknown;
}

// Folia 登录窗的 key 不在插件字典里时用这套中文兜底；视觉器自己的 key 仍走插件 t。
const LOGIN_FALLBACK: Record<string, string> = {
    'login.title': '登录在线账号',
    'login.rowSignedIn': '已登录',
    'login.rowSignedOut': '未登录',
    'login.rowChecking': '正在检查…',
    'login.rowRanOut': '登录已失效',
    'login.searchPlatforms': '搜索平台',
    'login.noPlatformMatch': '没有匹配的平台',
    'login.noSourceEnabled': '没有可用的平台',
    'login.noSourceInstall': '没有可用的平台',
    'login.installSourceMod': '安装音源模组',
    'login.openBrowser': '打开浏览器',
    'login.methodPending': '正在获取二维码…',
    'login.case.code-expired': '二维码已过期',
    'home.loginToProvider': '登录 {provider}',
    'home.closeLogin': '关闭',
    'home.loginSuccess': '登录成功',
    'home.loginMethodPending': '正在获取二维码…',
    'home.providerNoAccount': '该平台不需要账号',
    'home.providerNotConfigured': '该平台不可用',
}

const fallbackOf = (key: string, vars?: Record<string, unknown>): string => {
    const template = LOGIN_FALLBACK[key]
    if (typeof template !== 'string') return ''
    return template.replace(/\{(\w+)\}/g, (_, name) => String(vars?.[name] ?? ''))
}

const pluginTranslate = (key: string, vars?: Record<string, unknown>): string => {
    const translate = (globalThis as { MP_FOLIA_T?: PluginTranslate }).MP_FOLIA_T;
    if (typeof translate === 'function') {
        try {
            const text = translate(key, vars);
            if (typeof text === 'string' && text !== key && text !== '') return text;
        } catch {
            // fall through to the local dictionary
        }
    }
    return fallbackOf(key, vars)
};

export const useTranslation = () => ({
    t: pluginTranslate,
    i18n: { language: 'zh', changeLanguage: async () => undefined },
});

export const Trans = (props: { children?: unknown }) => (props && props.children) || null;

export default { t: pluginTranslate, language: 'zh' };

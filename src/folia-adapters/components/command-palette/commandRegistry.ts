// 替身上游：src/components/command-palette/commandRegistry.ts
// DSH 只注册音乐面板能定位的设置。沿用 Folia 检索器的 settingsTarget 契约。
// 别名不参与显示，标题、分组名和层级由客户端词典提供。
import { normalizeSearchText } from '../../../../folia/src/components/command-palette/search/normalize'

const targets = [
    ['appearance', 'settings.visualizerFrameRate', 'fps hz frame rate 帧率 刷新率'],
    ['appearance', 'settings.lyricRenderScale', 'resolution 画质 清晰度 像素'],
    ['appearance', 'sheet.lyricStyle', 'visualizer 歌词样式 舞台 样式切换'],
    ['appearance', 'sheet.background', 'background 壁纸 背景图'],
    ['appearance', 'settings.themeAccent', '主题色 配色 accent color'],
    ['lyrics', 'settings.lyricGlobalOffset', 'offset 延迟 同步 对齐 歌词快慢'],
    ['lyrics', 'settings.lyricMatchPriority', '匹配 歌词源 lyrics source'],
    ['lyrics', 'page.translation', 'translation 翻译 译文 双语'],
    ['playback', 'settings.automix', 'automix auto mix 智能混音 自动混音'],
    ['playback', 'settings.transition', 'crossfade 渐变 淡入淡出 交叉淡入'],
    ['playback', 'settings.replayGain', 'replaygain replay gain 音量均衡 响度 音频增益 智能平衡'],
    ['playback', 'settings.outputDevice', 'output device 扬声器 耳机 音频输出 声卡'],
    ['playback', 'settings.onlineQuality', 'bitrate 无损 音质 码率'],
    ['playback', 'settings.sleepTimer', 'sleep timer 定时关闭 倒计时 睡眠'],
    ['playback', 'settings.hifiEnabled', 'mpv hifi hi-fi 原生播放'],
    ['online', 'online.groupAccounts', '账号 登录 login cookie 扫码'],
    ['online', 'lx.name', 'lxmusic 洛雪 音源 脚本'],
    ['library', 'settings.foldersTitle', 'folder 本地路径 添加文件夹 扫描目录'],
    ['library', 'v2.trash', 'trash 恢复 删除 回收站'],
    ['cache', 'data.backupRow', 'backup 导出设置 导入设置 恢复设置 迁移'],
    ['cache', 'data.groupDetails', 'clear cache 清理缓存 清空缓存'],
    ['about', 'update.rowLabel', 'version 版本 检查更新'],
]

export const COMMAND_PALETTE_COMMANDS = targets.map(([subview, anchorId, aliases]) => ({
    settingsTarget: { subview, anchorId }, aliases: normalizeSearchText(aliases),
}))

export function matchCommandsExactly(query: string, commands: typeof COMMAND_PALETTE_COMMANDS) {
    const text = normalizeSearchText(query)
    return commands.filter(command => command.aliases.includes(text))
}

<div align="center">

<img src="https://raw.githubusercontent.com/Aliboder/dsh-music-panel/main/icon.svg" alt="dsh-music-panel" width="96" height="96" />

# dsh-music-panel

**在 DeepSeek Harness 里，把本地曲库、在线音乐和自建服务器装进一台播放器。**

本地音乐 · 网易云 · QQ 音乐 · 酷狗 · 波点 · 汽水 · 洛雪音源 · 飞牛音乐 · Navidrome / Subsonic · 网易云播客<br>
歌词 · Folia 歌词舞台 · 在线歌单 · 播放统计 · 音量均衡 · 均衡器

[![npm](https://img.shields.io/npm/v/dsh-music-panel.svg?color=%235686fe)](https://www.npmjs.com/package/dsh-music-panel)
[![release](https://img.shields.io/badge/release-0.52.0-5686fe)](https://github.com/Aliboder/dsh-music-panel/releases)
[![CI](https://github.com/Aliboder/dsh-music-panel/actions/workflows/ci.yml/badge.svg)](https://github.com/Aliboder/dsh-music-panel/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/dsh-music-panel.svg)](LICENSE)

<img src="https://raw.githubusercontent.com/Aliboder/dsh-music-panel/main/docs/screenshots/qq-group.webp" alt="dsh-music-panel 交流群二维码" width="180" />

<sub>QQ 交流群 495049439 · 扫码加入交流</sub>

[安装](#安装) · [功能](#功能) · [截图](#截图) · [隐私](#隐私与边界) · [English](#english)

<img src="https://raw.githubusercontent.com/Aliboder/dsh-music-panel/main/docs/screenshots/library-grid.webp" alt="dsh-music-panel library" width="100%" />

</div>

---

## 为什么是它

大多数音乐插件只做到“能播”。dsh-music-panel 想做的是一台**真正属于 DSH 的播放器**：本地曲库、在线平台、歌词舞台、缓存和播放统计共享同一套界面与队列，不用在应用之间来回切换。

- **一个队列，所有来源**：硬盘、网易云、QQ、酷狗、波点、汽水、飞牛音乐、Navidrome 的歌可以排在一起，切来源不会清空正在播放的队列。
- **像播放器，不像文件列表**：专辑网格、可拖拽队列、断点续播、播放统计、深浅色宿主主题、键盘快捷键。
- **歌词舞台** 支持 19 种样式，默认「流光」，可切换到像素歌词「调谐」。支持逐字时间线、翻译、罗马音、封面取色和动态背景。
- **在线歌单像本地一样顺**：扫码登录后浏览云端歌单、喜欢、最近播放、推荐和云盘；歌单缓存、预取、后台刷新都在。
- **曲库能自己维护**：在线匹配标签和封面、校准歌词、检测重复。选中本地歌曲后点「移除…」，「从曲库移除」保留磁盘原件，「删除磁盘文件」需再次确认才会将原件移到插件回收站。
- **数据留在本机**：Cookie、缓存和播放记录由 Host 保存在本地，浏览器端不直连外部域名。

> 歌词舞台、背景、歌词解析与部分在线架构大量参考并移植自 **[Folia](https://github.com/chthollyphile/folia-major)**。完整归属见 [Credits](#credits)。

## 功能

| 模块 | 你能做什么 |
| :--- | :--- |
| **本地音乐** | 多目录 SQLite 媒体库，重启先显示已保存的歌曲，后台增量更新。支持歌曲 / 专辑 / 歌手 / 文件夹 / 喜欢 / 统计、续播、回收站、右键查看详细信息。 |
| **智能整理** | 在本地歌曲页预览并统一歌手和专辑名，补齐缺失信息，可撤销。支持分层 `.foliaignore`、M3U / M3U8 导入和 M3U8 导出。 |
| **播放队列** | 按歌名、歌手、专辑或序号查找，批量移位、移除。可将当前队列存为本地歌单，或将整个队列、选中的曲目导出为 Folia 歌单。 |
| **收听统计** | 在本地音乐的「统计」页查看本地和在线歌曲的周、月、年及全部排行，按时长、次数或最近收听排序，查看常听歌手、24 小时分布和播放日志。单击歌曲榜或日志中的歌曲即可播放。 |
| **在线音乐** | 网易云、QQ、酷狗、波点、汽水；扫码登录、云端歌单、推荐页（电台卡片）与探索页（平台推荐流）、云盘、VIP 识别。搜索可保留关键词切换音源。在线歌单支持后台分页和同平台多选加歌。 |
| **洛雪音源** | 按 Folia 的方式导入自备的洛雪自定义源脚本。可在脚本支持的酷我、酷狗、QQ 音乐、网易云之间切换，搜歌、看榜单和播放。 |
| **飞牛音乐** | 用服务器地址或 FN ID 连接飞牛音乐，支持浏览、搜索、播放、歌词、封面与歌单。 |
| **Navidrome** | 连接自建 Navidrome / Subsonic，搜索、播放、歌词、封面、收藏与歌单。可单独开启播放上报。 |
| **原生 HiFi** | Windows / macOS 可选 mpv 输出：本地曲库与 Navidrome 支持 WASAPI / Core Audio 独占、设备选择、DSD 转 PCM / DoP 与软件音量；在线仍走 Web Audio。 |
| **歌词** | LRC / KRC / QRC / YRC / TTML / VTT、逐字高亮、翻译、罗马音、偏移与字号。可导出 Folia 无损 .fia 与增强 LRC。 |
| **Folia 舞台** | 19 种歌词样式，含像素歌词「调谐」。支持封面取色、动态背景、逐字时钟、随机轮换、聊天背景和待机全屏。可调整字幕布局、音译与和声，7 款样式支持可选的轻量节拍特效。 |
| **播放体验** | 10 段均衡器、AutoEQ、EBU R128 音量均衡、智能过渡、音频焦点避让；侧栏、队列与播放页均可调音量，音量条支持滚轮 5% 微调。 |
| **整理** | 在线补全标签、替换封面、匹配歌词、重复检测、批量收藏 / 歌单。 |
| **DSH 原生** | 侧栏入口、输入框上方歌词条、会话内播放、宿主主题与设置页。 |

在 **设置 → 外观与布局 → 聊天与待机** 可以分别开启「在聊天背景显示歌词」和「待机时全屏显示歌词」，默认关闭。待机延时默认 30 秒（1–600 秒可调）；退出待机用的第一次输入会被吞掉，不会误触到下面看不见的界面。

## 安装

**要求：DSH Web / Desktop。** 插件需要浏览器载体播放音频，并依赖 DSH 提供的网络与存储；原生 HiFi 仅 Desktop（Windows / macOS），使用应用下载或系统提供的 mpv。

### 插件市场（推荐）

在 DSH **插件市场**搜索 **dsh-music-panel**，或让 Agent 执行：

```text
plugin_manager install_bundle dsh-music-panel
```

### npm

在 DSH profile 目录下：

```bash
pnpm add dsh-music-panel
```

安装后**完整退出并重启 DSH**。npm 包：<https://www.npmjs.com/package/dsh-music-panel>

## 快速开始

**本地音乐**

从左侧栏打开音乐，在「设置 → 音乐库」添加文件夹，首次建库完成后双击歌曲播放。之后打开会先显示已保存的曲库。新文件可用「增量更新」导入，标签有误时可选「重建索引」。

**在线音乐**：顶栏切到网易云 / QQ / 酷狗 / 波点 / 汽水 → 设置 → 在线 → 扫码登录。未登录也可以播放平台免费曲目。

**洛雪音源** 默认关闭。在「设置 → 在线与账号 → 洛雪音源」中启用，选择可信的本地脚本，确认「导入并运行」。在顶部音源菜单选择「洛雪音源」，点顶栏的平台名称即可切换，搜索词会保留。需要本机有 Edge、Chrome 或 Chromium。详见[使用详情](./docs/使用详情.md)。

**飞牛音乐** 在设置的在线平台页连接。输入自己的服务器地址或 FN ID、用户名和密码，连接后从顶部音源菜单选择飞牛音乐。

**Navidrome**：设置 → 在线 → Navidrome → 填写服务器地址与账号 → 连接。

**原生 HiFi（可选）**：设置 → 播放控制 → 原生 HiFi（mpv）→ 启用并确认 mpv 运行时可用；选择真实声卡 / USB DAC 后播放本地或 Navidrome 歌曲。独占模式会绕过系统混音器，期间其他程序可能没有声音；DSD 保持「DSD 转 PCM」最稳，DAC 支持时再试 DoP。  
需要完整曲库时勾选「保存密码，启用完整曲库」；默认使用随机采样的全部歌曲。

## 截图

| 本地曲库 | 播放页 |
| :---: | :---: |
| <img src="https://raw.githubusercontent.com/Aliboder/dsh-music-panel/main/docs/screenshots/library-grid.webp" alt="Local library" /> | <img src="https://raw.githubusercontent.com/Aliboder/dsh-music-panel/main/docs/screenshots/now-playing-lyrics.webp" alt="Now playing" /> |

| 播放队列 | Folia 歌词舞台 |
| :---: | :---: |
| <img src="https://raw.githubusercontent.com/Aliboder/dsh-music-panel/main/docs/screenshots/queue.webp" alt="Queue" /> | <img src="https://raw.githubusercontent.com/Aliboder/dsh-music-panel/main/docs/screenshots/folia-stage.webp" alt="Folia stage" /> |

## 隐私与边界

- Cookie、token、缓存和播放记录保存在 ~/.dsh/music/；在线请求由 Host 代理。
- 原生 HiFi 的 mpv 运行时下载到 ~/.dsh/music/hifi-runtime/，播放时由 Host 启动独立的 mpv 进程；在线音频仍由 Host / Web Audio 处理。
- 飞牛音乐的认证由 Host 处理。会话保存在本机，音频不进入共享缓存。仅连接可信服务器。
- 智能整理默认在本地预览。主动选择在线补齐并点击查找时，会把歌曲信息和时长提交给选定音源。
- 下一首本地或 Navidrome 曲目需要匹配歌词时，插件可能提前向歌词源查询歌名、歌手等信息。导出 Folia 文件时会包含曲目信息和匹配线索，分享前请检查。
- 外部歌词和 Navidrome 上报默认关闭。前者只从本机 Now Playing 服务读取显示数据，后者向已连接的服务器发送播放状态和有效播放记录。
- Navidrome 默认只保存盐化 token；勾选「保存密码，启用完整曲库」会把密码额外写入本机，请只在可信设备上使用。
- 洛雪脚本可通过受控接口访问公网。只导入你信任的文件。脚本原文保存在本机音乐数据目录的 `lxmusic/` 下，停用会保留脚本，移除脚本或清空插件所有数据会删除对应副本。
- 在线歌曲的红心会同步到当前登录的平台账号。平台确认后，「我喜欢」会直接增删对应歌曲，播放队列保持不变。在其他设备调整收藏后，可在「我喜欢」页点「重新加载」核对最新列表。
- 在线平台使用非官方接口，可能失效、限流或改版；失败会在界面提示，不影响本地播放。
- 在「设置 → 播放控制 → Folia 智能过渡」打开过渡后，可选择普通交叉淡入淡出或智能混音（Automix）。智能混音在本机分析节拍和响度，按曲目自动确定切入点和时长，不下载模型。暂不提供独立人声、鼓、贝斯分轨混音。播客、超过 12 分钟的曲目以及渐进播放的长音频沿用常规切换。
- 平台图标仅用于平台识别，商标归各平台所有。

## 开发

```bash
npm test                  # 全量测试
npm run test:visualizers  # Chromium 运行 19 款歌词样式，可用 DSH_CHROME_PATH 指定浏览器
npm run test:visualizers:cold    # 19 款逐一冷启动、分包失败重试
npm run test:visualizers:stress  # 连续换歌、切样式、调整视口、迁移与恢复自定义图片
npm run check
node scripts/build-library.mjs
node scripts/build-source-info.mjs
node scripts/build-likes.mjs
node scripts/build-client.mjs
node scripts/build-client.mjs --check
```

Host 在 index.js + src/host/**；客户端由 src/client/** 分片构建成入口 `client.js` 与按需 chunk `client.<name>.js`（视觉包不进入口）；folia/src/** 是 Folia 上游源码镜像，src/folia-adapters/** 是插件适配，src/folia-build/** 是构建入口与 bundle。

更多： [主题与组件规范](A_other/docs/主题与组件开发规范.md) · [Folia 移植规范](A_other/docs/Folia移植规范.md) · [移植差距清单](A_other/docs/上游移植差距清单.md) · [移植完成情况](A_other/docs/上游移植完成情况.md) · [踩坑记录](A_other/docs/踩坑记录.md) · [发布流程](A_other/docs/发布手册.md)

## Credits

本项目**大量参考并移植了 [Folia](https://github.com/chthollyphile/folia-major)**（folia-major-main，AGPL-3.0-only）的代码：

- folia/src/**：按上游路径移植的歌词舞台、背景与逐字歌词渲染；src/folia-adapters/** 适配 DSH，src/folia-build/** 产出 bundle；
- src/client/utils/lyrics/**：歌词解析、staff / 副歌 / 行过滤、icu-folia 分词；
- 本地媒体库复用 Folia 的目录快照、增量比对和文件夹监听逻辑，DSH 负责文件读取与 SQLite 索引。
- 在线层的能力位、注册表、统一门面和失败分类参考了 Folia 的架构；
- 移植只改宿主边界（React props、播放时钟、主题、音频带、存储 / worker shim），渲染与解析尽量保持上游原样。

平台接口、AutoEQ 数据和其他第三方来源见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。

## License

[AGPL-3.0-only](LICENSE) © Aliboder。  
因为包含 Folia 的 AGPL 移植代码，本项目整体保持 AGPL-3.0-only。

---

## English

**A real music player for DeepSeek Harness — local files, online providers, and your own Navidrome / Subsonic server in one queue.**

- Local library, NetEase, NetEase podcasts, QQ Music, KuGou, Bodian, Qishui, FnMusic and Navidrome / Subsonic.
- Organize tracks without writing file tags. Import M3U or M3U8 playlists and export M3U8. See the [guide](./docs/使用详情-英文.md).
- The local library opens from a saved SQLite index and checks for changes in the background. Click a song in the listening charts or play log to play it.
- [LX Music](./docs/使用详情-英文.md) is opt-in. Import a trusted custom source script in Settings → Online & accounts. Requires a local installation of Edge, Chrome or Chromium.
- 19 Folia lyric stages including Tune pixel lyrics, word-level timing, translations, cover-derived themes, and dynamic backgrounds.
- Cloud playlists, recommendations, cloud drive, cache, EQ, ReplayGain-style leveling, and smart transitions.
- Private by design: cookies, cache, and history stay on your machine.

**Install:** search **dsh-music-panel** in the DSH plugin marketplace, or run **pnpm add dsh-music-panel** inside your DSH profile. Fully restart DSH afterwards.

**Credits:** the lyric stages, backgrounds, and lyric pipeline are largely ported from [Folia](https://github.com/chthollyphile/folia-major) (AGPL-3.0-only). See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).

**License:** [AGPL-3.0-only](LICENSE).

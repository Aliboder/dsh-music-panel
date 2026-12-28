<div align="center">

# DSH 音乐

**在 DeepSeek Harness 里，把本地歌曲、在线歌单和自建音乐库放进同一个播放队列。**

[![npm](https://img.shields.io/npm/v/dsh-music-panel.svg?color=237d77)](https://www.npmjs.com/package/dsh-music-panel)
[![Release](https://img.shields.io/badge/release-0.55.2-5269c7)](https://github.com/Aliboder/dsh-music-panel/releases/latest)
[![CI](https://github.com/Aliboder/dsh-music-panel/actions/workflows/ci.yml/badge.svg)](https://github.com/Aliboder/dsh-music-panel/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-AGPL--3.0--only-526070)](https://github.com/Aliboder/dsh-music-panel/blob/main/LICENSE)

[**安装**](#安装) · [**歌词舞台**](#歌词舞台) · [**使用指南**](https://github.com/Aliboder/dsh-music-panel/blob/main/docs/使用详情.md) · [**更新记录**](https://github.com/Aliboder/dsh-music-panel/releases) · [**English**](#english)

<img src="https://raw.githubusercontent.com/Aliboder/dsh-music-panel/main/docs/screenshots/stage-machi-title.webp" width="100%" alt="DSH 音乐的町景歌词舞台，雨夜街角的霓虹招牌随歌词变化" />

<sub>封面由播放器的「町景」样式实时渲染。播放时，招牌上会出现正在唱的那一句。</sub>

</div>

**DSH 音乐** 支持 Desktop 和 Web。你可以先放一张硬盘里的专辑，再把在线歌单里的几首歌排到后面。切回对话，歌词就在输入框上方。打开全屏，同一句歌词可以写在雾气蒙蒙的车窗上，也可以跟着像素飞机飞过夜空。

## 安装

1. 在 **插件市场** 搜索 `dsh-music-panel` 并安装。
2. 完全退出并重新启动 DSH，从左侧栏打开 **音乐**。
3. 在 **设置 → 音乐库** 添加音乐文件夹，或到 **设置 → 在线与账号** 连接音源。双击一首歌开始播放。本地播放无需登录。

<details>
<summary>通过 DSH Agent 或命令行安装</summary>

让 DSH Agent 执行下面的安装指令。

```text
plugin_manager install_bundle dsh-music-panel
```

手动安装时，在目标 DSH profile 目录中运行以下命令，然后完整重启 DSH。

```bash
pnpm add dsh-music-panel
```

[查看 npm 包](https://www.npmjs.com/package/dsh-music-panel) · [安装与升级问题](https://github.com/Aliboder/dsh-music-panel/issues)

</details>

> **[0.55.2 更新](https://github.com/Aliboder/dsh-music-panel/releases/tag/v0.55.2)**　修复本地歌曲添加到歌单时报错、聊天区播放队列挡住搜索框的问题。小窗口里也能搜索和批量整理队列，返回时保留浏览位置。在线账号面板同步改版，扫码进度和登录状态更清楚。更新后请完全退出并重启 DSH。

## 歌词舞台

在播放页的 **歌词** 或 **外观** 中选 **打开歌词样式面板**。只调背景时，从 **外观 → 背景类型** 可直达背景设置。先用内置示例挑选动画和背景，切到 **实时** 就能看当前歌曲的效果。暂停预览时，音乐继续播放。主歌词和字幕可以各自选择字体、字重和字号。

面板提供 **20 款样式**，也可以把喜欢的几款加入随机轮换。下面四张图使用同一句示例歌词，展示不同样式的实际画面。

| 雾笺 · 雪夜车窗 | 调谐 · 像素飞行 |
| :---: | :---: |
| ![雾笺在覆雪的车窗上写出歌词](https://raw.githubusercontent.com/Aliboder/dsh-music-panel/main/docs/screenshots/stage-nebbia.webp) | ![调谐的像素角色驾着飞机穿过歌词](https://raw.githubusercontent.com/Aliboder/dsh-music-panel/main/docs/screenshots/stage-tune.webp) |
| **镜台 · 水面倒影** | **花火 · 随拍推镜** |
| ![镜台的文字在水面上方展开](https://raw.githubusercontent.com/Aliboder/dsh-music-panel/main/docs/screenshots/stage-diorama.webp) | ![花火的歌词与镜头光效](https://raw.githubusercontent.com/Aliboder/dsh-music-panel/main/docs/screenshots/stage-hanabi.webp) |

- **看懂每一句。** 在「歌词 → 歌词显示」分别调整原文与副字幕字号。按歌词提供的内容，组合译文、音译、和声与下一句预览，最多排三行。
- **让画面跟上节拍。** 开启「智能动感」后，7 款样式共提供 8 项特效。可以只开花火的「随拍开花」，关掉「随拍推镜」。分析在本机完成，无需下载额外模型。
- **让歌词写在纸上。** 米偌可以把译文写在主行，也能换成雪夜街景。雾笺支持在柔焦玻璃上直接手写。
- **调出喜欢的画面。** 莫奈可以拖动封面，町景可以调整取景，雾笺可以改变雪地亮度。六款背景支持各自的调节选项，13 款样式可以单独保存画质。
- **回到对话也能看歌词。** 打开「设置 → 歌词 → 插件 → 输入框歌词」，打字时动效会减弱。聊天背景和待机全屏可在「设置 → 外观与布局 → 聊天与待机」分别开启，聊天背景还能单独限帧。

[字幕与背景设置](https://github.com/Aliboder/dsh-music-panel/blob/main/docs/使用详情.md#歌词舞台与字幕) · [像素歌词](https://github.com/Aliboder/dsh-music-panel/blob/main/docs/使用详情.md#调谐像素歌词) · [跟随外部播放器](https://github.com/Aliboder/dsh-music-panel/blob/main/docs/使用详情.md#跟随外部播放器)

## 音乐来源

| 来源 | 从哪里开始 |
| :--- | :--- |
| **本地曲库** | 添加多个目录，按专辑、歌手或文件夹浏览。重启先显示已有曲库，后台再检查文件变化。支持 M3U / M3U8 歌单导入与 M3U8 导出。 |
| **在线音乐与播客** | 在顶部切换网易云音乐、QQ 音乐、酷狗、波点、汽水。搜索时可保留关键词换平台。网易云还支持播客。歌单、推荐、云盘和收藏等能力因平台而异。 |
| **Navidrome / Subsonic** | 填写服务器地址和账号，浏览自己的曲库、收藏和歌单。播放上报默认关闭。 |
| **飞牛音乐** | 用服务器地址或 FN ID 连接，按歌曲、专辑和歌单浏览。[连接指南](https://github.com/Aliboder/dsh-music-panel/blob/main/docs/使用详情.md#连接飞牛音乐) |
| **洛雪自定义源** | 默认关闭，需自备可信脚本和 Edge、Chrome 或 Chromium。支持逐个平台检测与单项重试，可用曲目和音质取决于脚本及其服务。[导入与检测指南](https://github.com/Aliboder/dsh-music-panel/blob/main/docs/使用详情.md#使用洛雪音源) |

在线服务使用非官方接口。曲目能否播放、音质和会员权益由对应平台决定。插件不提供音源脚本或音乐资源。

### 整理一张跨来源歌单

1. 打开在线歌单，点 **转存为本地歌单**。预览曲目数量后保存，原歌单保持不变。
2. 在本地曲库或其他平台选中歌曲，右键添加到这张歌单。你可以把本地文件、在线歌曲和自建音乐库的曲目排在一起。
3. 需要更新时，打开本地副本，点 **从原歌单刷新**。手工加入的歌曲会保留，原歌单移除的歌曲也会留在副本中。

转存保存曲目信息和来源。播放在线歌曲仍需访问原平台，并满足相应的账号与音质权限。[查看转存与修复指南](docs/使用详情.md#转存与维护混合歌单)

## 功能

| 本地专辑库 | 收听统计 |
| :---: | :---: |
| ![深色主题下按封面浏览本地专辑](https://raw.githubusercontent.com/Aliboder/dsh-music-panel/main/docs/screenshots/library-grid.webp) | ![查看听歌时长、播放次数与常听曲目](https://raw.githubusercontent.com/Aliboder/dsh-music-panel/main/docs/screenshots/listening-stats.webp) |

### 整理队列与曲库

**保存今晚的播放队列。** 打开队列，点放大镜，用歌名、歌手或专辑筛选。输入 `@artist:歌手名` 可批量找到同一位歌手的曲目。选择「将队列存为本地歌单」即可一起保存本地和在线歌曲。在线歌曲保留来源引用，再次播放仍需对应音源。

**整理多年积累的音乐文件。** 智能整理可以统一歌手和专辑名，先预览再应用，改动可撤销。需要把标签、封面或歌词写回文件时，使用 MP3 / FLAC 标签编辑器。「从曲库移除」会保留磁盘原件。

**给曲库补上封面（开发版）。** 智能整理可以一次查找多首歌的封面，逐首核对后再保存。专辑、歌单和文件夹也可以单独选图，原音频文件保持不变。

**找回上周听过的歌。** 打开当前音源的「统计」，选「近一周」。本地音乐只列本地文件，在线平台按账号分开。记不清在哪听的？切到「全部音乐」，从歌曲榜或播放日志里点一下就能重播。

[队列搜索与批量整理](https://github.com/Aliboder/dsh-music-panel/blob/main/docs/使用详情.md#搜索和整理队列) · [标签与嵌入歌词](https://github.com/Aliboder/dsh-music-panel/blob/main/docs/使用详情.md#编辑标签和写入歌词) · [收听统计](https://github.com/Aliboder/dsh-music-panel/blob/main/docs/使用详情.md#查看收听统计)

### 播放与音质

- **音量均衡** 支持 ReplayGain 单曲、专辑增益和基于 EBU R128 的智能平衡。另有 10 段均衡器、AutoEQ 和音频焦点避让。
- **智能混音 Automix** 在「设置 → 播放控制 → Folia 智能过渡」开启。它会根据节拍和响度安排歌曲交接。播客、超过 12 分钟的曲目和渐进加载的长音频沿用常规切换。
- **原生 HiFi** 可在 Windows 和 macOS 桌面端通过 mpv 播放本地与 Navidrome 歌曲，支持设备选择、独占输出和 DSD 转 PCM / DoP。其他在线歌曲使用 Web Audio。独占期间，其他应用可能无法通过同一设备发声。

<details>
<summary>歌词格式、在线收藏和播放限制</summary>

- 支持 LRC、KRC、QRC、YRC、TTML 和 VTT。逐字高亮需要对应时间信息。可在 FIA 编辑器中拖动词块、按毫秒校时、改词和循环试听单句。可导出保留逐字时间、分词与偏移的 `.fia` 文件，或带译文和音译的增强 LRC。
- 在线红心同步到当前平台账号。平台确认后，「我喜欢」会更新，当前队列保持不变。在其他设备修改过收藏时，可点「重新加载」核对。
- 「智能动感」驱动画面，「智能混音」控制两首歌之间的音频过渡，两项可以分别启用。普通播放可用实时频谱估拍，原生 HiFi 只使用已有的曲目分析。
- 原生 HiFi 可使用系统提供的 mpv，也可在设置中安装运行时。使用 USB DAC 前请先核对设备支持的输出模式。

</details>

## 隐私与边界

本地播放无需登录。在线平台请求由 DSH Host 处理。账号会话、媒体缓存和播放记录保存在本机。自定义舞台图片随设置备份一起导出，分享备份前请检查图片和目录信息。

<details>
<summary>哪些操作会访问网络或保存凭据</summary>

- 音乐数据默认位于 `~/.dsh/music/`。mpv 运行时保存在 `hifi-runtime/`，由 Host 启动独立进程。浏览器侧的偏好与自定义图片保存在当前 DSH 环境中。
- 启用在线歌词匹配后，播放器可能提前查询下一首本地或 Navidrome 曲目的歌名、歌手等信息。智能整理选择在线补齐时，会把歌曲信息和时长提交给选定音源。导出的歌单与歌词文件可能包含曲目信息和匹配线索。
- Navidrome 默认保存盐化令牌。选择「保存密码，启用完整曲库」会额外保存密码，请仅在可信设备上使用。开启播放上报后，服务器会收到播放状态和有效播放记录。
- 飞牛音乐的会话保存在本机，音频跳过共享缓存。请只连接可信服务器。
- 洛雪脚本可访问公网，脚本原文保存在音乐数据目录的 `lxmusic/` 下。停用会保留副本，移除脚本或清空插件数据会删除副本。嵌入网页背景会加载你设置的网页。
- 跟随外部播放器默认关闭。开启后只从本机 Now Playing 服务读取歌曲信息、歌词和进度，外部歌曲不会写入队列和收听统计。

</details>

## 反馈与交流

[提交问题或建议](https://github.com/Aliboder/dsh-music-panel/issues/new) · [查看已有反馈](https://github.com/Aliboder/dsh-music-panel/issues) · [更新记录](https://github.com/Aliboder/dsh-music-panel/releases)

反馈时请附上 **插件版本、DSH 版本、操作系统、音源和复现步骤**。遇到播放或歌词问题，也请写明具体样式和发生时间。发送日志或截图前，请遮盖账号、凭据和私人路径。

<details>
<summary>加入 QQ 交流群 · 495049439</summary>

<img src="https://raw.githubusercontent.com/Aliboder/dsh-music-panel/main/docs/screenshots/qq-group.webp" alt="DSH 音乐 QQ 交流群二维码，群号 495049439" width="180" />

</details>

## 开发

<details>
<summary>本地构建、回归测试与代码结构</summary>

在仓库根目录安装开发依赖后，运行全量测试与构建检查。

```bash
pnpm install
npm test
npm run check
```

修改客户端片段后重建入口与按需分包。浏览器测试使用 Chromium，可通过 `DSH_CHROME_PATH` 指定可执行文件。

```bash
node scripts/build-client.mjs
node scripts/build-client.mjs --check
npm run test:visualizers
npm run test:visualizers:cold
npm run test:visualizers:stress
```

- `index.js` 和 `src/host/` 处理媒体库、在线平台、缓存与数据服务。
- `src/client/` 包含面板、播放器和歌词舞台。视觉组件按需加载。
- `folia/` 按上游相对路径保留源码镜像，`src/folia-adapters/` 处理宿主差异，`src/folia-build/` 提供构建入口。

[组件规范](https://github.com/Aliboder/dsh-music-panel/blob/main/A_other/docs/主题与组件开发规范.md) · [移植规范](https://github.com/Aliboder/dsh-music-panel/blob/main/A_other/docs/Folia移植规范.md) · [移植进度](https://github.com/Aliboder/dsh-music-panel/blob/main/A_other/docs/上游移植完成情况.md) · [发布手册](https://github.com/Aliboder/dsh-music-panel/blob/main/A_other/docs/发布手册.md)

</details>

## English

**DSH Music** brings local files, online playlists and self-hosted libraries into one playback queue in DeepSeek Harness. Browse albums, save a mixed queue as a playlist, or follow synchronized lyrics while you chat.

Search for **`dsh-music-panel`** in the DSH plugin marketplace, install it and fully restart DSH. Open **Music** in the sidebar, then add a local folder or connect a provider. Desktop and Web are supported. Native mpv output is available on Windows and macOS desktops for local files and Navidrome.

Choose from 20 lyric styles, customize translations and phonetic readings, or enable lightweight beat effects. Local playback requires no account. Online availability depends on the provider and your account.

[English guide](https://github.com/Aliboder/dsh-music-panel/blob/main/docs/使用详情-英文.md) · [Releases](https://github.com/Aliboder/dsh-music-panel/releases) · [Report an issue](https://github.com/Aliboder/dsh-music-panel/issues/new)

## Credits

歌词舞台、动态背景、逐字歌词解析和节拍时钟大量移植自 **[Folia](https://github.com/chthollyphile/folia-major)**。本地曲库复用了其目录快照与增量比对逻辑，在线音源架构也参考了 Folia 的实现。感谢上游作者和所有贡献者。

The lyric stages, backgrounds, lyric processing and beat clock are largely ported from [Folia](https://github.com/chthollyphile/folia-major). See [THIRD_PARTY_NOTICES.md](https://github.com/Aliboder/dsh-music-panel/blob/main/THIRD_PARTY_NOTICES.md) for credits and third-party licenses.

平台名称和图标仅用于识别，商标归各自所有者。

## License

[AGPL-3.0-only](https://github.com/Aliboder/dsh-music-panel/blob/main/LICENSE) © Aliboder

import { resolve } from 'node:path'
import { build } from 'esbuild'
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const result = await build({
  absWorkingDir: fileURLToPath(new URL('../', import.meta.url)),
  entryPoints: ['src/folia-build/library-entry.ts'],
  platform: 'browser', format: 'iife', globalName: 'tools', bundle: true,
  treeShaking: true, write: false, target: 'es2022', minify: true, legalComments: 'none',
  plugins: [{
    name: 'unused-desktop-imports',
    setup(build) {
      // 只取起播序号，不启动 Folia 桌面端的播放状态与媒体桥。
      build.onLoad({ filter: /hifiTrackStore\.ts$/ }, async ({ path }) => {
        const source = await readFile(path, 'utf8')
        const attempts = source.match(/^let attemptId = 0;[^]*?^export const isCurrentHifiAttempt = .*;$/m)
        if (!attempts || !attempts[0].includes('export const nextHifiAttempt')) throw Error('请复核 Folia HiFi 起播序号')
        return { loader: 'ts', contents: attempts[0] }
      })
      // HTTP 与桌面推送共用时钟延迟补偿。状态和时钟由 DSH 在同一个轮询回复里合并。
      build.onLoad({ filter: /hifiTrackDriver\.ts$/ }, async ({ path }) => {
        const source = await readFile(path, 'utf8')
        const age = source.match(/^const clockUpdateAgeSec = [^]*?^\};/m)
        if (!age) throw Error('请复核 Folia HiFi 时钟延迟补偿')
        return { loader: 'ts', contents: "import { MAX_EXTRAPOLATION_SEC } from './hifiClock'\nexport " + age[0] }
      })
      // 直接使用 Folia 的音量曲线与配置选择器。DSH 自己管理偏好，不能初始化上游的 Zustand 存储。
      build.onLoad({ filter: /useHifiSettingsStore\.ts$/ }, async ({ path }) => {
        const source = await readFile(path, 'utf8')
        const device = source.match(/^const DEFAULT_AUDIO_DEVICE = .*;$/m)
        const clamp = source.match(/^const clampUnit = .*;$/m)
        const select = source.match(/^export const selectHifiEngineConfig = [^]*?^\}\);/m)
        if (!device || !clamp || !select) throw Error('请复核 Folia HiFi 配置选择器')
        return { loader: 'ts', contents: [device[0], clamp[0], select[0]].join('\n') }
      })
      // 群唱的存档读取是纯函数，后面的图片包操作依赖桌面端资源库和通知。
      build.onLoad({ filter: /[\\/]cappella[\\/]tuning\.ts$/ }, async ({ path }) => {
        const source = await readFile(path, 'utf8')
        const rule = source.match(/^[^]*?export const resolveStoredCappellaTuning = [^]*?\n\}\);/)
        if (!rule) throw Error('请复核 Folia 群唱设置读取规则')
        return { loader: 'ts', contents: rule[0] }
      })
      // 设置检索保留 Folia 的分组、可见性和排序，只把桌面命令表换成音乐插件的设置别名。
      build.onResolve({ filter: /\/command-palette\/commandRegistry$/ }, ({ importer }) => {
        if (importer.endsWith('settingsNavSearch.ts')) {
          return { path: fileURLToPath(new URL('../src/folia-adapters/components/command-palette/commandRegistry.ts', import.meta.url)) }
        }
      })
      // 只保留上游批量匹配的严格验收与近似候选判断，评分在 Host 已完成，避免把桌面数据库和词典打进页面。
      build.onLoad({ filter: /onlineMetadataSearchService\.ts$/ }, async ({ path }) => {
        const source = await readFile(path, 'utf8')
        const rule = source.match(/export const acceptsAutomaticMetadataCandidate = [^]*?\n};/)
        const near = source.match(/export const isNearAutomaticMetadataCandidate = [^]*?\n\);/)
        const threshold = (await readFile(new URL('../folia/src/utils/lyrics/matchScore.ts', import.meta.url), 'utf8'))
          .match(/export const AUTO_MATCH_MIN_SCORE = [0-9.]+;/)
        if (!rule || !near || !threshold) throw Error('请复核 Folia 自动匹配规则')
        return { loader: 'ts', contents: threshold[0] + '\n' + rule[0] + '\n' + near[0] }
      })
      // Folia 写出本地替代项的 originalKey，但默认读回时只给在线项保留它。
      // DSH 支持原歌换成本地文件，沿用下一行相同的 ENTRY_KEY 校验。
      build.onLoad({ filter: /foliaPlaylistFile\.ts$/ }, async ({ path }) => {
        const text = await readFile(path, 'utf8')
        const gate = "if (song.source === 'local') return { ...song, ...common };"
        if (!text.includes(gate)) throw Error('请复核 Folia 本地替代项解析')
        return { loader: 'ts', contents: text.replace(gate, '') }
      })
      build.onResolve({ filter: /^\.\/db$/ }, ({ path, importer }) =>
        importer.endsWith('localLibraryDirectoryTree.ts') ? { path, external: true, sideEffects: false } : undefined)
      // 复用原版记录算法，沿用 DSH 的存储键和清理范围。
      build.onLoad({ filter: /recentPlays\.ts$/ }, async ({ path }) => ({
        loader: 'ts', contents: (await readFile(path, 'utf8')).replace("'folia_recent_plays'", "'dsh-music:recent-plays'"),
      }))
      build.onResolve({ filter: /onlineMusic\/songMetadata$/ }, () => ({
        path: resolve(fileURLToPath(new URL('../src/folia-adapters/services/onlineMusic/songMetadata.ts', import.meta.url))),
      }))
      // DSH 经 Host 请求详情，取原版的目标定位与引用校验，摇掉桌面端请求。
      build.onLoad({ filter: /catalogRefs\.ts$/ }, async ({ path }) => ({
        contents: await readFile(path, 'utf8') + '\nexport { catalogRefOf }',
        loader: 'ts',
      }))
      // 仅连接浏览器可读的能力表，Host 的歌词匹配注册表不可进入客户端。
      build.onResolve({ filter: /\/(omni|providerRegistry|sourceStates|navidromeService)$/ }, ({ path, importer }) => {
        if (!/(catalogRefs|playableSong|trackSourceState|sourceReadiness|songAvailability)\.ts$/.test(importer)) return
        const name = path.endsWith('/navidromeService') ? 'navidromeService' :
          'onlineMusic/' + (path.endsWith('/sourceStates') ? 'sourceStates' : 'omni')
        return { path: fileURLToPath(new URL('../src/folia-adapters/services/' + name + '.ts', import.meta.url)) }
      })
      build.onResolve({ filter: /i18n\/config$/ }, ({ path, importer }) =>
        importer.endsWith('songAvailability.ts') ? { path, external: true, sideEffects: false } : undefined)
      // 只调用 crossSource 的纯函数 resolveParticipants，账号和启用状态来自 DSH Host。
      build.onResolve({ filter: /\/(providerRegistry|sourceReadiness|useOnlineProviderAccountStore|lyricSources|sourceDeclarations)$/ },
        ({ path, importer }) => importer.endsWith('crossSource.ts') ? { path, external: true, sideEffects: false } : undefined)
      // Folia 桌面端入库和下载函数会被摇掉，不需要引入应用数据库或整个播放器。
      build.onResolve({ filter: /\/(blobGuards|foliaPlaylistService|playbackSongMeta)$/ },
        ({ path }) => ({ path, external: true, sideEffects: false }))
    },
  }],
})
const text = result.outputFiles[0].text
if (text.includes('Dynamic require') || /\brequire\(/.test(text)) throw Error('曲库纯函数包仍依赖桌面服务')
const output = '// Generated by scripts/build-library.mjs\nfunction createLibraryTools() {\n' + text + 'return tools\n}\n'
const path = new URL('../src/client/components/library/tools.bundle.js', import.meta.url)
if (process.argv.includes('--check')) {
  if (output !== (await readFile(path, 'utf8')).replaceAll('\r\n', '\n')) throw Error('运行 node scripts/build-library.mjs 重建曲库工具')
} else await writeFile(path, output)

/**
 * 上游所有扫描函数都在浏览器服务的私有作用域里。仅取完整的声明区间，
 * 不改函数体，避免把 Dexie、React、Worker 和在线服务打进 Node Host。
 */
import { build } from 'esbuild'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = join(root, 'src/host/vendor/local-library-folia/scan.bundle.mjs')
const source = readFileSync(join(root, 'folia/src/services/localMusicService.ts'), 'utf8')
const autoScan = readFileSync(join(root, 'folia/src/services/localLibraryAutoScan.ts'), 'utf8')
function declarations(start, end, sourceText = source) {
  const source = sourceText
  const from = source.indexOf(start)
  const to = source.indexOf(end, from + start.length)
  if (from < 0 || to < 0 || source.lastIndexOf(start) !== from) throw Error('请复核 Folia 扫描实现 ' + start)
  return source.slice(from, to)
}
const service = [
  "import { createFoliaIgnoreMatcher, isIgnoredByFoliaMatchers } from '../utils/foliaIgnore'",
  "import { resolveExplicitFileTimedLyricFormat } from '../utils/lyrics/formatDetection'",
  "import { getLocalLyricFilePriority, isSameLocalLyricFormatOrder, normalizeLocalLyricFormatOrder } from '../utils/lyrics/localLyricFormatOrder'",
  "import { getSnapshotFileKind, i18n } from '../../../src/folia-adapters/services/localMusicService'",
  declarations('export const EMBEDDED_METADATA_VERSION', 'interface ImportPreparationMetrics'),
  declarations('export class LocalFolderUnavailableError', 'interface SnapshotTraversalFile'),
  declarations('const fileHandleMap =', 'const localCoverAssetRequestMap'),
  declarations('const KNOWN_AUDIO_EXTENSIONS =', 'export const LOCAL_MUSIC_UPDATED_EVENT'),
  declarations('const SNAPSHOT_HASH_SEED =', 'function formatImportDuration'),
  declarations('function getFolderCoverPriority(', 'function getSnapshotFileKind('),
  declarations('function buildFileSignature(', 'function getDurationFromParsedMetadata('),
  declarations('async function mapWithConcurrency<', 'async function extractEmbeddedMetadata('),
  declarations('async function buildSnapshotTree(', 'async function buildImportedSong('),
  declarations('const QUIET_PERIOD_MS =', 'const ROOT_REFRESH_DEBOUNCE_MS =', autoScan),
  'export function createWatchTimers(flushWatch) {',
  declarations('const clearWatchTimers =', 'const flushWatch =', autoScan),
  declarations('const scheduleWatchFlush =', 'const detachWatch =', autoScan),
  'return { clearWatchTimers, scheduleWatchFlush } }',
  'export { buildFileSignature, collectImportDiffPlan, mapWithConcurrency, IMPORT_CONCURRENCY, fileHandleMap, getFolderCoverPriority }',
].join('\n')
const result = await build({
  absWorkingDir: root, entryPoints: ['src/folia-build/local-library.ts'],
  platform: 'node', target: 'node20', format: 'esm', bundle: true, write: false,
  plugins: [{
    name: 'folia-local-scan',
    setup(builder) {
      builder.onLoad({ filter: /localSongFieldPlan\.ts$/ }, ({ path }) => ({
        contents: declarations('export const canFillFromOnlineMetadata', '/**', readFileSync(path, 'utf8')),
        loader: 'ts',
      }))
      // Host 自行读媒体时长并保存歌词状态，抽取上游无浏览器依赖的判定。
      builder.onLoad({ filter: /foliaPlaylistEntries\.ts$/ }, ({ path }) => {
        const source = readFileSync(path, 'utf8')
        const start = source.indexOf('export const removeFoliaPlaylistEntries')
        if (start < 0) throw Error('请复核 Folia 歌单顺序校验')
        return { loader: 'ts', contents: source.slice(start) }
      })
      builder.onLoad({ filter: /localLibraryFolderIgnore\.ts$/ }, ({ path }) => ({
        loader: 'ts', contents: declarations('export const isLocalFolderIgnored', 'export async function setLocalFolderIgnored', readFileSync(path, 'utf8')),
      }))
      // 原样取出 Folia 的 PlayScope 与身份规则，保留 DSH 自己的长期统计存储。
      builder.onLoad({ filter: /recentPlays\.ts$/ }, ({ path }) => ({
        loader: 'ts', contents: declarations('const scopeOf =', 'const isSong =', readFileSync(path, 'utf8'))
          + 'export { keyOfScope }',
      }))
      builder.onLoad({ filter: /wholeSongCheck\.ts$/ }, ({ path }) => {
        const text = readFileSync(path, 'utf8')
        return { loader: 'ts', contents: declarations('const NOT_THE_SONG_SHARE', '// How long a fetched', text)
          + declarations('export type SongAudioLength', '/** Holds `blob`', text) + 'export { holdPlayLength }' }
      })
      builder.onLoad({ filter: /localLyricSearchStop\.ts$/ }, ({ path }) => ({
        contents: declarations('export const LOCAL_LYRIC_SEARCH_MISS_LIMIT', 'let clearCount =', readFileSync(path, 'utf8')),
        loader: 'ts',
      }))
      // Folia's socket reconnect timer runs in the Node host.
      builder.onLoad({ filter: /nowPlayingProvider\.ts$/ }, ({ path }) => ({
        contents: readFileSync(path, 'utf8').replaceAll('window.setTimeout', 'globalThis.setTimeout')
          .replaceAll('window.clearTimeout', 'globalThis.clearTimeout'), loader: 'ts',
      }))
      builder.onLoad({ filter: /[\\/]folia[\\/]src[\\/]services[\\/]localMusicService\.ts$/ }, () => ({
        contents: service, loader: 'ts',
      }))
    },
  }],
})
const repair = await build({
  absWorkingDir: root, entryPoints: ['folia/src/utils/flacMetadataRepair.ts'],
  platform: 'node', target: 'node20', format: 'esm', bundle: true, write: false,
  // 与 Folia 一样在运行时加载 file-type，避免 npm 和 pnpm 解析出的传递依赖被写入产物。
  external: ['file-type/core'],
  legalComments: 'eof', minify: true,
})
for (const [file, buildResult] of [[output, result], [join(dirname(output), 'flac.bundle.mjs'), repair]]) {
  const bytes = buildResult.outputFiles[0].contents
  if (process.argv.includes('--check')) {
    if (!readFileSync(file).equals(bytes)) throw Error('请运行 node scripts/build-local-library.mjs')
  } else {
    mkdirSync(dirname(output), { recursive: true })
    writeFileSync(file, bytes)
  }
  console.log('Folia local library OK (' + bytes.length + ' bytes)')
}

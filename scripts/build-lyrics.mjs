#!/usr/bin/env node
/**
 * Build Folia's lyric pipeline into an IIFE for the plugin's client.
 *
 * The ported sources live at src/client/utils/lyrics/** (verbatim Folia) and import
 * ../../types, which resolves to src/shared/types.ts (the same module as
 * folia/src/types.ts).
 *
 * Usage: node scripts/build-lyrics.mjs
 *
 * The upstream `shared/lyricSegmentationPrompt.mjs` lives under A_other/shared in
 * this repository; the alias below keeps the verbatim Folia import working.
 */

import { build } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')

// The lyric worker is inline here: the bundle is one script with no worker asset.
// Folia's icu-folia engines import two Vite virtual modules. The plugin never takes that
// path (it loads the same data from the Host and passes a loader to loadIcuFolia), so the
// ids resolve to empty stubs and the dynamic import stays harmless.
const icuFoliaStubs = {
  name: 'icu-folia-virtual-stubs',
  setup(pluginBuild) {
    pluginBuild.onResolve({ filter: /^virtual:icu-folia-(dict|hmm)$/ }, (args) => ({ path: args.path, namespace: 'icu-folia-stub' }))
    pluginBuild.onLoad({ filter: /.*/, namespace: 'icu-folia-stub' }, (args) => ({
      contents: args.path.endsWith('dict')
        ? 'export const DICT_WORDS = ""; export const DICT_FREQS = ""; export const DICT_TOTAL = 0;'
        : 'export const HMM_START = {}; export const HMM_TRANS = {}; export const HMM_EMIT = {}; export const T2S_PAIRS = "";',
      loader: 'js',
    }))
  },
}

// Folia's parser imports its shared segmentation prompt from the upstream
// `shared/` directory. The plugin keeps that non-plugin source under A_other/shared.
const sharedPrompt = {
  name: 'folia-shared-prompt',
  setup(pluginBuild) {
    pluginBuild.onResolve({ filter: /shared\/lyricSegmentationPrompt\.mjs$/ }, () => ({
      path: join(root, 'A_other', 'shared', 'lyricSegmentationPrompt.mjs'),
    }))
  },
}

// DSH 的窗口使用宿主控件和播放时钟。只导出 Folia 预览的纯函数，
// 让 esbuild 摇掉桌面端 React 组件、网络请求和播放器服务。
const matchPreview = {
  name: 'folia-match-preview',
  setup(builder) {
    builder.onLoad({ filter: /LyricPreviewPanel\.tsx$/ }, ({ path }) => ({
      contents: readFileSync(path, 'utf8') + '\nexport { resolveDisplay, buildGradient, clampProgress, getLineKey }',
      loader: 'tsx',
    }))
    builder.onResolve({ filter: /.*/ }, ({ path, importer }) => {
      if (!/(LyricPreviewPanel\.tsx|appPlaybackHelpers\.ts)$/.test(importer)) return
      if (path.endsWith('/appPlaybackHelpers')) return
      return { path, external: true, sideEffects: false }
    })
  },
}

const inlineWorker = {
  name: 'inline-lyric-worker',
  setup(pluginBuild) {
    pluginBuild.onResolve({ filter: /^(\.\.\/|\.\/)workerClient$/ }, () => ({ path: join(root, 'src', 'client', 'render', 'lyrics', 'worker-inline.ts') }))
  },
}

// 复用播放时的解析器和文档格式。FIA 的客户端入口直接转出镜像的实现。
const exportParsers = {
  name: 'shared-lyric-export-parsers',
  setup(pluginBuild) {
    pluginBuild.onResolve({ filter: /\/(enhancedLrcSerializer|foliaLyricDocument)$/ }, ({ path, importer }) => {
      if (!importer.endsWith('lyricExportFiles.ts')) return
      return { path: join(root, 'src', 'client', 'utils', 'lyrics', 'parse', path.split('/').pop() + '.ts') }
    })
  },
}

await build({
  entryPoints: [join(root, 'src', 'client', 'render', 'lyrics', 'entry.ts')],
  bundle: true,
  format: 'iife',
  globalName: 'MPFoliaLyrics',
  platform: 'browser',
  target: ['chrome120'],
  legalComments: 'none',
  outfile: join(root, 'src', 'client', 'render', 'lyrics', 'lyrics.bundle.js'),
  plugins: [sharedPrompt, inlineWorker, icuFoliaStubs, exportParsers, matchPreview],
  logLevel: 'info',
})

// Folia parses in workers/lyricsParser.worker.ts. The plugin has no separate
// worker asset, so bundle that entry into a string and let worker-inline.ts
// create a Blob worker from it. The string is part of client.js, not a second
// network request.
const worker = await build({
  entryPoints: [join(root, 'folia', 'src', 'workers', 'lyricsParser.worker.ts')],
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['chrome120'],
  legalComments: 'none',
  minify: true,
  write: false,
  plugins: [sharedPrompt, inlineWorker, icuFoliaStubs],
  logLevel: 'info',
})
writeFileSync(
  join(root, 'src', 'client', 'render', 'lyrics', 'worker-source.js'),
  'var MP_LYRIC_WORKER_SOURCE = ' + JSON.stringify(worker.outputFiles[0].text) + '\n',
)
console.log('lyrics worker source written: ' + worker.outputFiles[0].text.length + ' chars')




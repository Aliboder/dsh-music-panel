#!/usr/bin/env node
/**
 * Bundle the ported Folia shell backgrounds into one fragment.
 *
 * Same boundary rules as the Pendolo build: the six entry modules and their renderers
 * are Folia's files; React/framer-motion/lucide come from the plugin client; the
 * settings-window cards (not hosted yet) resolve to a no-op; Paper Shaders and twgl
 * are vendored packages.
 */
import { build } from 'esbuild'
import { writeFileSync, readFileSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'src/folia-build/backgrounds.bundle.js')

const aliases = [
  [/services\/fontStrokes$/, 'src/folia-adapters/services/fontStrokes/index.ts'],
  [/^lucide-react\/dynamicIconImports$/, 'src/folia-adapters/shims/theme-icons.ts'],
  [/^\.\/customPacks$/, 'src/folia-adapters/components/visualizer/cappella/customPacks.ts'],
  [/^@chenglou\/pretext\/rich-inline$/, 'src/folia-adapters/vendor/pretext/dist/rich-inline.js'],
  [/^\.\/backgrounds\/VisualizerBackgroundRenderer$/, 'src/folia-adapters/components/visualizer/backgrounds/VisualizerBackgroundRenderer.tsx'],
  [/stageLayers$/, 'src/folia-adapters/shims/mods.ts'],
  [/appSurface$/, 'src/folia-adapters/utils/appSurface.ts'],
  [/videoLayer\/VideoLayer$/, 'src/folia-adapters/shims/mods.ts'],
  [/^react-i18next$/, 'src/folia-adapters/shims/i18n.ts'],
  [/^@chenglou\/pretext$/, 'src/folia-adapters/vendor/pretext/dist/layout.js'],
  [/^react$/, 'src/client/vendor/react-shim.js'],
  [/^react\/jsx-runtime$/, 'src/client/vendor/jsx-runtime-shim.js'],
  [/^framer-motion$/, 'src/folia-adapters/shims/framer-motion.js'],
  [/^lucide-react$/, 'src/folia-adapters/shims/lucide-react.js'],
  [/^@paper-design\/shaders-react$/, 'src/folia-adapters/vendor/paper-shaders-react/dist/index.js'],
  [/^@paper-design\/shaders$/, 'src/folia-adapters/vendor/paper-shaders/dist/index.js'],
  [/^twgl\.js$/, 'src/folia-adapters/vendor/twgl/dist/7.x/twgl-full.module.js'],
  [/BackgroundSettingsCard$/, 'src/folia-adapters/shims/settings-card.tsx'],
  [/monet\/monetBackgroundPipeline$/, 'src/folia-adapters/components/visualizer/backgrounds/monet/monetBackgroundPipeline.ts'],
]

try {
  const result = await build({
    entryPoints: [join(ROOT, 'src/folia-build/backgrounds-entry.tsx')],
    write: false,
    bundle: true,
    format: 'iife',
    globalName: 'MPFoliaBackgrounds',
    platform: 'browser',
    target: ['chrome120'],
    jsx: 'automatic',
    minify: false,
    logLevel: 'silent',
    loader: { '.tsx': 'tsx', '.ts': 'ts', '.css': 'text' },
    define: {
      'import.meta.env.DEV': 'false',
      'import.meta.env.PROD': 'true',
      'import.meta.env.MODE': '"production"',
      'import.meta.env.SSR': 'false',
    },
    plugins: [
      {
        name: 'folia-aliases',
        setup(context) {
          context.onResolve({ filter: /^\.\/registry$/ }, args => {
            if (args.importer.endsWith('VisualizerRenderer.tsx') || args.importer.endsWith('beatClockTargets.ts')) return { path: join(ROOT, 'src/folia-adapters/components/visualizer/registry.tsx') }
          })
          context.onResolve({ filter: /^\.\/imageUpload$/ }, args => {
            if (/[\\/]backgrounds[\\/]monet[\\/]tuning\.ts$/.test(args.importer)) {
              return { path: join(ROOT, 'src/folia-adapters/components/visualizer/backgrounds/monet/imageUpload.ts') }
            }
          })
          // 只替换 React 挂载器的入口，样式、调色和两个着色器仍来自同一份 vendor。
          context.onResolve({ filter: /^@paper-design\/shaders$/ }, ({ importer }) => {
            if (importer.endsWith('shader-mount.js')) return { path: join(ROOT, 'src/folia-adapters/components/visualizer/backgrounds/latent/previewShader.js') }
          })
          // 封面缩至 50×50 后只读像素，避免同步等待正在绘制背景的 GPU。
          context.onLoad({ filter: /[\\/]utils[\\/]colorExtractor\.ts$/ }, ({ path }) => {
            const source = readFileSync(path, 'utf8')
            const contents = source.replace("canvas.getContext('2d')", "canvas.getContext('2d', { willReadFrequently: true })")
            if (source === contents) throw Error('请复核 Folia 封面取色的画布创建方式')
            return { loader: 'ts', contents }
          })
          // 对应 Vite 的 eager glob，只加载舞台用到的样式 tuning，不加载任何设置窗口。
          context.onLoad({ filter: /[\\/]visualizer[\\/]tuningRegistry\.ts$/ }, ({ path }) => {
            const dir = dirname(path)
            const files = readdirSync(dir).filter(id => existsSync(join(dir, id, 'tuning.ts'))).sort()
            const entries = files.map(id => id + ': require("./' + id + '/tuning.ts")').join(',')
            const contents = readFileSync(path, 'utf8').replace(/import\.meta\.glob<.*?>\('([^']+)'.*?\);/g, (_, glob) =>
              glob === './*/tuning.ts' ? '({' + entries + '});' : '{};')
            return { loader: 'ts', contents }
          })
          for (const [filter, target] of aliases) {
            context.onResolve({ filter }, () => ({ path: join(ROOT, target) }))
          }
        },
      },
    ],
  })
  const js = result.outputFiles[0]
  if (!js) {
    console.log('outputs=' + result.outputFiles.map((file) => file.path).join(','))
    throw new Error('no JavaScript output')
  }
  const text = js.text
  const indented = text.replace(/\n(?!\n  \/\/ )/g, '\n  ')
  writeFileSync(
    OUT,
    'function __mpBackgroundsBundle() {\n  ' + indented + '\n  return typeof MPFoliaBackgrounds === "undefined" ? null : MPFoliaBackgrounds\n}\n',
    'utf8',
  )
  console.log('BACKGROUNDS BUNDLE OK bytes=' + text.length)
} catch (error) {
  const errors = error.errors || []
  console.log('ERRORS ' + errors.length)
  if (errors.length === 0) console.log(String(error && error.message ? error.message : error))
  console.log(
    errors
      .slice(0, 30)
      .map((item) => (item.location ? item.location.file.split('folia/').pop() + ':' + item.location.line + ' ' : '') + item.text)
      .join('\n'),
  )
  process.exitCode = 1
}


// Folia Studio 原版界面。与歌词舞台分开加载，渲染交由已经装载的视觉分包。
import { build } from 'esbuild'
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const read = path => readFileSync(path, 'utf8').replace(/\r\n/g, '\n')
const out = join(root, 'src/folia-build/studio.bundle.js')
const components = join(root, 'folia/src/components')
const visualizer = join(components, 'visualizer')
const bridge = join(root, 'src/folia-adapters/shims/studio.ts')
const aliases = [
  [/^lucide-react\/dynamicIconImports$/, 'src/folia-adapters/shims/theme-icons.ts'],
  [/^@chenglou\/pretext$/, 'src/folia-adapters/vendor/pretext/dist/layout.js'],
  [/^@chenglou\/pretext\/rich-inline$/, 'src/folia-adapters/vendor/pretext/dist/rich-inline.js'],
  [/^@paper-design\/shaders-react$/, 'src/folia-adapters/vendor/paper-shaders-react/dist/index.js'],
  [/^@paper-design\/shaders$/, 'src/folia-adapters/vendor/paper-shaders/dist/index.js'],
  [/^twgl\.js$/, 'src/folia-adapters/vendor/twgl/dist/7.x/twgl-full.module.js'],
  [/monet\/monetBackgroundPipeline$/, 'src/folia-adapters/components/visualizer/backgrounds/monet/monetBackgroundPipeline.ts'],
  [/^\.\.\/\.\.\/services\/beatFx\/beatEffects$/, 'src/folia-adapters/services/beatFx/beatEffects.ts'],
  [/^react$/, 'src/client/vendor/react-shim.js'],
  [/^react\/jsx-runtime$/, 'src/client/vendor/jsx-runtime-shim.js'],
  [/^framer-motion$/, 'src/folia-adapters/shims/framer-motion.js'],
  [/^zustand\/react\/shallow$/, 'src/folia-adapters/shims/zustand-shallow.ts'],
  [/^\.\/customPacks$/, 'src/folia-adapters/components/visualizer/cappella/customPacks.ts'],
  [/^\.\/avatarImages$/, 'src/folia-adapters/components/visualizer/cappella/avatarImages.ts'],
  [/^\.\/emoImages$/, 'src/folia-adapters/components/visualizer/cappella/emoImages.ts'],
  [/\/temperaLayerImages$/, 'src/folia-adapters/services/temperaLayerImages.ts'],
  [/utils\/appSurface$/, 'src/folia-adapters/utils/appSurface.ts'],
]

// Folia 通过 Vite 同步发现样式、参数和独立背景设置。只允许这四种目录模式。
function eagerEntries(path) {
  const imports = []
  const source = read(path).replace(/import\.meta\.glob<[^>\n]+>\('(\.\/(?:backgrounds\/)?)\*\/(entry\.tsx|tuning\.ts|settings\.ts)', \{ eager: true \}\)/g, (_, dir, file) => {
    const entries = []
    for (const sub of readdirSync(join(visualizer, dir)).sort()) {
      const key = dir + sub + '/' + file
      if (!existsSync(join(visualizer, key))) continue
      const id = 'entry' + imports.length
      imports.push('import * as ' + id + ' from ' + JSON.stringify(key))
      entries.push(JSON.stringify(key) + ':' + id)
    }
    return '{' + entries.join(',') + '}'
  })
  if (!imports.length || source.includes('import.meta.glob<')) throw Error('请复核 Folia 发现规则 ' + path)
  return imports.join('\n') + '\n' + source
}

// 只带面板实际用到的命名空间和组件引用的提示，其他页面的文案不进分包。
function messages(locale) {
  const raw = read(join(root, 'folia/src/i18n/locales/' + locale + '.ts'))
  const data = JSON.parse(raw.split('export default ')[1].split(' as const;')[0].replace(/,(\s*[}\]])/g, '$1'))
  const strings = {}
  function visit(value, key) {
    if (typeof value === 'string') {
      if (/^(options|common|settings|notifications|status|visualizer|ui|player)\./.test(key)) strings[key] = value
    } else if (value) {
      for (const [k, v] of Object.entries(value)) visit(v, key ? key + '.' + k : k)
    }
  }
  visit(data, '')
  // 插件的节拍源是本机分析和实时频谱。移除 Folia 桌面版专用的模型说明。
  strings['options.smartBeatDesc_on'] = locale === 'zh-CN'
    ? '优先使用本机已有的节拍分析。没有分析结果时，使用实时频谱跟拍。每款样式的动感效果可以单独开关和调节。'
    : 'Use existing beat analysis when available, or follow the live spectrum. Tune each effect in the style settings.'
  strings['options.randomPoolDesc'] = locale === 'zh-CN'
    ? '每首歌按选中的样式均分时长。拖动下方样式或用方向键调整顺序。'
    : 'Selected styles get equal time within each song. Drag the styles below or use the arrow keys to reorder them.'
  return strings
}

const result = await build({
  absWorkingDir: root, entryPoints: ['src/folia-build/studio-entry.tsx'],
  write: false, bundle: true, format: 'iife', globalName: 'MPStudio',
  platform: 'browser', target: 'chrome120', jsx: 'automatic', charset: 'utf8',
  minify: true, legalComments: 'none', logLevel: 'silent',
  define: { 'import.meta.env.DEV': 'false', 'import.meta.env.PROD': 'true', 'import.meta.env.BASE_URL': '"/"' },
  loader: { '.css': 'text' },
  plugins: [{
    name: 'folia-studio',
    setup(ctx) {
      ctx.onResolve({ filter: /^\.\.\/random\/RandomPoolGroup$/ }, () => ({
        path: join(root, 'src/folia-adapters/components/visualizer/random/RandomPoolGroup.tsx'),
      }))
      ctx.onResolve({ filter: /\/registry$/ }, args => {
        if (args.importer.startsWith(components) && join(args.resolveDir, args.path) === join(visualizer, 'backgrounds/registry')) {
          return { path: join(root, 'src/folia-adapters/components/visualizer/backgrounds/registry.tsx') }
        }
      })
      // 保持 Folia 的窗口、布局、设置行、预览和状态。控件按原路径接 DSH。
      const kit = join(components, 'modal/settings/kit')
      const kitAdapters = join(root, 'src/folia-adapters/components/modal/settings/kit')
      ctx.onResolve({ filter: /\/(?:Button|Toggle|Tabs|TextField|Segmented|Select|Tooltip|kitTheme)$/ }, args => {
        const source = join(args.resolveDir, args.path)
        if (dirname(source) !== kit || dirname(args.importer) === kitAdapters) return
        return { path: join(kitAdapters, source.slice(kit.length + 1) + (source.endsWith('kitTheme') ? '.ts' : '.tsx')) }
      })
      // Folia 的原生 range 保留刻度吸附、输入事件与数值格式，共用插件滑杆外观。
      ctx.onLoad({ filter: /[\\/]kit[\\/]Slider\.tsx$/ }, args => {
        const source = read(args.path)
        const contents = source.replace(/const RANGE_CLASS = \[[\s\S]*?\]\.join\(' '\);/,
          "const RANGE_CLASS = 'mp-range min-w-0 max-w-full';")
        if (contents === source) throw Error('请复核歌词样式滑杆的类名')
        return { contents, loader: 'tsx' }
      })
      // 凝彩图片弹窗有独立的 range；保留原版的拖动提交、取消与格式化。
      ctx.onLoad({ filter: /[\\/]tempera[\\/]TemperaSettingsControls\.tsx$/ }, args => {
        const source = read(args.path)
        const contents = source.replace('className={rangeInputClass}',
          'className="mp-range mp-tempera-range" aria-label={label} aria-valuetext={formatValue(value)} style={{ "--mp-fill": studioHost.rangeFill(value, min, max) }}')
        if (contents === source) throw Error('请复核凝彩图片滑杆')
        return { contents, loader: 'tsx' }
      })
      // 大预览的原始坐标和鼠标换算仍由 Folia 管理，复用其 frameStage 结果，不再另测 DOM。
      ctx.onLoad({ filter: /[\\/]VisPlaygroundSampleStage\.tsx$/ }, args => {
        const source = read(args.path)
        const contents = source.replace('{children}</MotionConfig>',
          '<studioHost.PreviewScale.Provider value={scale}>{children}</studioHost.PreviewScale.Provider></MotionConfig>')
        if (contents === source) throw Error('请复核 Folia 预览舞台的缩放因子')
        return { contents, loader: 'tsx' }
      })
      // 两处使用 window 读取布局的原版模块共享音乐工作区尺寸。
      ctx.onLoad({ filter: /[\\/](?:LyricPreviewContext\.tsx|useMediaQuery\.ts)$/ }, args => ({
        contents: 'const window = studioHost.viewport;\n' + read(args.path), loader: 'tsx',
      }))
      ctx.onLoad({ filter: /[\\/]visualizer[\\/](?:registry\.tsx|tuningRegistry\.ts)$/ },
        args => ({ contents: eagerEntries(args.path), loader: 'tsx' }))
      ctx.onResolve({ filter: /^\.\/pictureImages$/ }, args => {
        if (args.importer.endsWith('LivePicture.tsx')) return { path: join(root, 'src/folia-adapters/components/visualizer/preview/pictureImages.ts') }
      })
      for (const [filter, target] of aliases) ctx.onResolve({ filter }, () => ({ path: join(root, target) }))
      ctx.onResolve({ filter: /^studio-messages$/ }, () => ({ path: 'locale', namespace: 'studio' }))
      ctx.onResolve({ filter: /^i18next$/ }, () => ({ path: 'translate', namespace: 'studio' }))
      ctx.onLoad({ filter: /.*/, namespace: 'studio' }, args => ({
        contents: args.path === 'locale' ? 'export default ' + JSON.stringify({ zh: messages('zh-CN'), en: messages('en') }) : 'export { i18n as default } from "./studio"',
        resolveDir: dirname(bridge),
      }))
      ctx.onResolve({ filter: /^\.\/imageUpload$/ }, args => {
        if (args.importer.endsWith('tuning.ts')) return {path:join(root,'src/folia-adapters/components/visualizer/backgrounds/monet/imageUpload.ts')}
      })
      ctx.onResolve({filter:/^react-dom$|^react-i18next$|^i18next$|^@\/mods\/|\/stores\/(?:motionSignals|use\w+Store)$|\/(useSmartBeatAvailability|monetBackgroundImage|VisualizerRenderer)$/}, () => ({path:bridge}))
      ctx.onResolve({filter:/^\.\/Visualizer\w*$|^\.\/nebbiaShaderWarmup$/}, args => {
        if (args.importer.endsWith('entry.tsx')) return { path: bridge }
      })
      ctx.onResolve({filter:/\/placeholder_cover(?:-2)?\.jpg$/}, args => ({path:args.path, namespace:'preview-cover'}))
      ctx.onLoad({filter:/.*/,namespace:'preview-cover'}, args => ({contents:'export default studioHost.cover(' + (args.path.endsWith('-2.jpg')?2:1) + ')'}))
    },
  }],
}).catch(e => {
  if (!e.errors) throw e
  for (const err of e.errors.slice(0,70)) console.error((err.location?.file || '?').replace(/^folia\/src\/components\//,'') + ':'+err.location?.line+' '+err.text)
  process.exit(1)
})

const js = result.outputFiles[0].text
// 每次打开独享时钟、草稿、缩略图和组件状态；关闭即可整体回收，切歌不重建。
const text = 'function __mpStudioBundle() {\n  return function createStudio(studioHost) {\n    ' +
  js.trim() + '\n    return MPStudio\n  }\n}\n'
if (process.argv.includes('--check')) {
  if (!existsSync(out) || read(out) !== text) throw new Error('请运行 node scripts/build-studio.mjs')
} else writeFileSync(out,text)
console.log('Folia Studio OK (' + Buffer.byteLength(text) + ' bytes)')

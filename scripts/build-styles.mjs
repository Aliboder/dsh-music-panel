#!/usr/bin/env node
/**
 * Bundle the ported Folia lyric styles (DOM/Canvas/Pixi/WebGL) into one fragment.
 * Mirrors scripts/build-pendolo.mjs; settings/preview UI resolves to boundary stubs.
 */
import { build } from 'esbuild'
import sharp from 'sharp'
import { adaptPreviewScale } from './folia-preview-scale.mjs'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'src/folia-build/styles.bundle.js')
const FOLIA = 'src/folia'
const FOLIA_ADAPTERS = 'src/folia-adapters'

const aliases = [
  [/visualizerSettingsPersistence$/, 'src/folia-adapters/stores/visualizerSettingsPersistence.ts'],
  [/services\/fontStrokes$/, 'src/folia-adapters/services/fontStrokes/index.ts'],
  [/^lucide-react\/dynamicIconImports$/, 'src/folia-adapters/shims/theme-icons.ts'],
  [/useVisualizerSettingsStore$/, 'src/folia-adapters/stores/useVisualizerSettingsStore.ts'],
  [/usePlayerBottomBarBottomPx$/, 'src/folia-adapters/hooks/usePlayerBottomBarBottomPx.ts'],
  [/^react$/, 'src/client/vendor/react-shim.js'],
  [/^react\/jsx-runtime$/, 'src/client/vendor/jsx-runtime-shim.js'],
  [/^framer-motion$/, `${FOLIA_ADAPTERS}/shims/framer-motion.js`],
  [/^lucide-react$/, `${FOLIA_ADAPTERS}/shims/lucide-react.js`],
  [/^@chenglou\/pretext$/, `${FOLIA_ADAPTERS}/vendor/pretext/dist/layout.js`],
  [/^@chenglou\/pretext\/rich-inline$/, `${FOLIA_ADAPTERS}/vendor/pretext/dist/rich-inline.js`],
  [/^pixi\.js$/, `${FOLIA_ADAPTERS}/vendor/pixi/pixi.min.mjs`],
  [/^pixi\.js\/advanced-blend-modes$/, `${FOLIA_ADAPTERS}/vendor/pixi/pixi.min.mjs`],
  [/^@react-three\/fiber$/, `${FOLIA_ADAPTERS}/vendor/r3f/r3f9.mjs`],
  [/^three$/, 'src/client/vendor/three.esm.js'],
  [/^three\/examples\/jsm\/controls\/OrbitControls\.js$/, 'src/client/vendor/three-examples/controls/OrbitControls.js'],
  [/^three\/examples\/jsm\/postprocessing\/Pass\.js$/, 'src/client/vendor/three-examples/postprocessing/Pass.js'],
  [/^three\/examples\/jsm\/postprocessing\/EffectComposer\.js$/, 'src/client/vendor/three-examples/postprocessing/EffectComposer.js'],
  [/^three\/examples\/jsm\/postprocessing\/UnrealBloomPass\.js$/, 'src/client/vendor/three-examples/postprocessing/UnrealBloomPass.js'],
  [/^three\/examples\/jsm\/postprocessing\/FXAAPass\.js$/, 'src/client/vendor/three-examples/postprocessing/FXAAPass.js'],
  [/^three\/examples\/jsm\/postprocessing\/SMAAPass\.js$/, 'src/client/vendor/three-examples/postprocessing/SMAAPass.js'],
  [/^three\/examples\/jsm\/utils\/BufferGeometryUtils\.js$/, 'src/client/vendor/three-examples/utils/BufferGeometryUtils.js'],
  [/^three\/examples\/jsm\/geometries\/RoundedBoxGeometry\.js$/, 'src/client/vendor/three-examples/geometries/RoundedBoxGeometry.js'],
  [/^@applemusic-like-lyrics\/ttml$/, `${FOLIA_ADAPTERS}/shims/ttml.ts`],
  [/^@xmldom\/xmldom$/, `${FOLIA_ADAPTERS}/shims/ttml.ts`],
  [/^react-dom\/server$/, `${FOLIA_ADAPTERS}/shims/react-dom-server.ts`],
  [/BackgroundSettingsCard$/, `${FOLIA_ADAPTERS}/shims/settings-card.tsx`],
  [/SettingsCard$/, `${FOLIA_ADAPTERS}/shims/settings-card.tsx`],
  [/BackgroundSettingsCard$/, `${FOLIA_ADAPTERS}/shims/settings-card.tsx`],
  [/MachiSettingsPanel$/, `${FOLIA_ADAPTERS}/shims/settings-panel-stub.tsx`],
  [/SettingsPanel$/, `${FOLIA_ADAPTERS}/shims/settings-panel-stub.tsx`],
  [/settingsPanels$/, `${FOLIA_ADAPTERS}/shims/settings-panel-stub.tsx`],
  [/panelRows$/, `${FOLIA_ADAPTERS}/shims/settings-panel-stub.tsx`],
  [/modal\/settings\/kit/, `${FOLIA_ADAPTERS}/shims/settings-card.tsx`],
  [/^react-i18next$/, `${FOLIA_ADAPTERS}/shims/i18n.ts`],
  [/^i18next$/, `${FOLIA_ADAPTERS}/shims/i18n.ts`],
  [/^@\/mods\//, `${FOLIA_ADAPTERS}/shims/mods.ts`],
  [/^zustand\/react\/shallow$/, `${FOLIA_ADAPTERS}/shims/zustand-shallow.ts`],
  [/usePlayerChromeSettingsStore$/, `${FOLIA_ADAPTERS}/shims/player-chrome-settings.ts`],
  [/useVideoLayerSettingsStore$/, `${FOLIA_ADAPTERS}/stores/useVideoLayerSettingsStore.ts`],
  [/utils\/appSurface$/, `${FOLIA_ADAPTERS}/utils/appSurface.ts`],
  [/playback\/surface\/surfaceShowing$/, `${FOLIA_ADAPTERS}/components/app/playback/surface/surfaceShowing.ts`],
  [/services\/temperaImageArchive$/, `${FOLIA_ADAPTERS}/shims/tempera-images.ts`],
  [/utils\/blobGuards$/, `${FOLIA_ADAPTERS}/shims/download-files.ts`],
  [/utils\/downloadFileName$/, `${FOLIA_ADAPTERS}/shims/download-files.ts`],
  [/shared\/ThemedDialog$/, `${FOLIA_ADAPTERS}/shims/themed-dialog.tsx`],
  [/^\.\/avatarImages$/, `${FOLIA_ADAPTERS}/components/visualizer/cappella/avatarImages.ts`],
  [/^\.\/emoImages$/, `${FOLIA_ADAPTERS}/components/visualizer/cappella/emoImages.ts`],
  // Cappella: floor the bubble frame at fit-content so the measured width can never make
  // the rendered text wrap into a clipped second line (see 踩坑记录 #142).
  [/CappellaBubbleParts$/, `${FOLIA_ADAPTERS}/components/visualizer/cappella/CappellaBubbleParts.tsx`],
]

try {
  const result = await build({
    entryPoints: [join(ROOT, 'src/folia-build/styles-entry.tsx')],
    write: false,
    bundle: true,
    format: 'iife',
    globalName: 'MPFoliaStyles',
    platform: 'browser',
    target: ['chrome120'],
    jsx: 'automatic',
    minify: false,
    logLevel: 'silent',
    loader: { '.tsx': 'tsx', '.ts': 'ts', '.css': 'text', '.png': 'dataurl', '.jpg': 'dataurl', '.webp': 'dataurl' },
    define: {
      'import.meta.env.DEV': 'false',
      'import.meta.env.PROD': 'true',
      'import.meta.env.MODE': '"production"',
      'import.meta.env.SSR': 'false',
      'import.meta.env.BASE_URL': '"/"',
    },
    plugins: [
      {
        name: 'folia-aliases',
        setup(context) {
          adaptPreviewScale(context)
          // 群唱的内置图片仍按原文件名和顺序导入，只改变内联编码。保留透明像素的 RGB。
          context.onLoad({ filter: /[\\/]cappella[\\/](avatar|emo)[\\/][^\\/]+\.png$/ }, async ({ path }) => {
            const png = readFileSync(path)
            const meta = await sharp(png).metadata()
            if (meta.hasProfile || meta.pages > 1 || meta.depth !== 'uchar' || meta.orientation) return
            const webp = await sharp(png).webp({ lossless: true, exact: true, effort: 6 }).toBuffer()
            if (webp.length >= png.length) return
            return { loader: 'text', contents: 'data:image/webp;base64,' + webp.toString('base64') }
          })
          // 调谐自行创建与缩放 Pixi 画布。初始化与 resize 必须使用同一倍率。
          context.onLoad({ filter: /[\\/]tune[\\/]runtime\.ts$/ }, ({ path }) => {
            const source = readFileSync(path, 'utf8')
            const ratio = 'Math.min(2, window.devicePixelRatio || 1)'
            if (source.split(ratio).length !== 3 || !source.includes('antialias: false')) throw Error('复核调谐画布初始化')
            return { loader: 'ts', contents: source.replaceAll(ratio, '(window.__mpTuneQuality?.().density ?? ' + ratio + ')')
              .replace('antialias: false', 'antialias: window.__mpTuneQuality?.().aa ?? false') }
          })
          // Vite 的 ?url 由插件静态资源路由接管，字库不进客户端脚本。
          context.onLoad({ filter: /fusion-pixel-10px\.fpx$/ }, ({ path }) => {
            const dir = join(ROOT, 'src/host/assets/tune')
            mkdirSync(dir, { recursive: true })
            writeFileSync(join(dir, 'fusion-pixel-10px.fpx.gz'), gzipSync(readFileSync(path), { level: 9 }))
            return { loader: 'text', contents: 'music/assets/tune/fusion-pixel-10px.fpx' }
          })
          context.onResolve({ filter: /modal\/settings\/kit$/ }, args => {
            if (args.importer.endsWith('MachiCameraBar.tsx') || args.importer.endsWith('styles-entry.tsx')) return { path: join(ROOT, FOLIA_ADAPTERS, 'components/modal/settings/kit/index.tsx') }
          })
          for (const [filter, target] of aliases) {
            context.onResolve({ filter }, () => ({ path: join(ROOT, target) }))
          }
        },
      },
    ],
  })
  const js = result.outputFiles[0]
  let text = js.text
  // R3F 9 bundles a CJS reconciler that `require("react")`s. The host React is a
  // global in the plugin client, so resolve that one id through it instead of throwing.
  text = text.replace(
    `throw Error('Dynamic require of "' + x4 + '" is not supported');`,
    `if (x4 === 'react') return globalThis.__MP_REACT__; if (x4 === 'react-dom') return globalThis.__MP_REACT_DOM__ || {}; if (x4 === 'react/jsx-runtime') return globalThis.__MP_REACT__; throw Error('Dynamic require of "' + x4 + '" is not supported');`,
  )
  const indented = text.replace(/\n/g, '\n  ')
  writeFileSync(
    OUT,
    'function __mpStylesBundle() {\n  ' + indented + '\n  return typeof MPFoliaStyles === "undefined" ? null : MPFoliaStyles\n}\n',
    'utf8',
  )
  console.log('STYLES BUNDLE OK bytes=' + text.length)
} catch (error) {
  const errors = error.errors || []
  console.log('ERRORS ' + errors.length)
  if (errors.length === 0) console.log(String(error && error.message ? error.message : error))
  console.log(
    errors
      .slice(0, 40)
      .map((item) => (item.location ? item.location.file.split('folia/').pop() + ':' + item.location.line + ' ' : '') + item.text)
      .join('\n'),
  )
  process.exitCode = 1
}

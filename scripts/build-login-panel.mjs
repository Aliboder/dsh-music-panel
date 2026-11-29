#!/usr/bin/env node
/** Build Folia's login panel (PlatformColumn + LoginTile + LoginMessage). */
import { build } from 'esbuild'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'src/folia-build/login-panel.bundle.js')
const SHIMS = join(ROOT, 'src/folia-adapters/login')
const results = []

const aliases = [
  [/settings\/kit(\/.*)?$/, join(SHIMS, 'ui-kit.tsx')],
  [/services\/onlineMusic\/omni$/, join(SHIMS, 'omni.ts')],
  [/i18n\/providerName$|providerName$/, join(SHIMS, 'utils.ts')],
  [/library\/core\/account\/accountRules$|accountRules$/, join(SHIMS, 'account-rules.ts')],
  [/utils\/system\/clipboard$|utils\/system\/outsideLink$/, join(SHIMS, 'utils.ts')],
]

try {
  const result = await build({
    entryPoints: [join(ROOT, 'src/folia-build/login-panel-entry.tsx')],
    write: false,
    bundle: true,
    format: 'iife',
    globalName: 'MPFoliaLogin',
    platform: 'browser',
    target: ['chrome120'],
    jsx: 'automatic',
    minify: false,
    logLevel: 'silent',
    loader: { '.tsx': 'tsx', '.ts': 'ts', '.css': 'text' },
    plugins: [{
      name: 'login-ui-aliases',
      setup(context) {
        for (const [filter, path] of aliases) context.onResolve({ filter }, () => ({ path }))
      },
    }],
    define: { 'import.meta.env.DEV': 'false', 'import.meta.env.PROD': 'true', 'import.meta.env.MODE': '"production"' },
    alias: {
      react: join(ROOT, 'src/client/vendor/react-shim.js'),
      'react/jsx-runtime': join(ROOT, 'src/client/vendor/jsx-runtime-shim.js'),
      'react-i18next': join(ROOT, 'src/folia-adapters/shims/i18n.ts'),
      'lucide-react': join(ROOT, 'src/folia-adapters/login/lucide.tsx'),
    },
  })
  const text = result.outputFiles[0].text.replace(/\r\n/g, '\n')
  if (process.argv.includes('--check')) {
    let current = ''
    try { current = readFileSync(OUT, 'utf8') } catch { current = '' }
    if (current !== text) { console.log('STALE login-panel'); process.exitCode = 1 }
    else console.log('OK login-panel (' + text.length + ' bytes)')
  } else {
    mkdirSync(dirname(OUT), { recursive: true })
    writeFileSync(OUT, text, 'utf8')
    console.log('BUILT login-panel (' + text.length + ' bytes)')
  }
} catch (error) {
  console.log('ERRORS ' + ((error && error.errors) || []).length)
  for (const item of ((error && error.errors) || []).slice(0, 20)) console.log(item.text, item.location ? item.location.file + ':' + item.location.line : '')
  process.exitCode = 1
}

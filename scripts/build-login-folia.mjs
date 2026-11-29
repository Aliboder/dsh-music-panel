#!/usr/bin/env node
/**
 * Build the Folia login-session controller for the Host.
 * The service is mirrored verbatim from Folia; only accountRules/errorText and
 * the source-kit timeout predicate are plugin adapters.
 */
import { build } from 'esbuild'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'src/host/vendor/login-folia/session.bundle.mjs')
const SHIMS = join(ROOT, 'src/folia-adapters/login')

const aliases = [
  [/^\.\/accountRules$/, join(SHIMS, 'accountRules.ts')],
  [/utilities?\/errorText$|\/utils\/errorText$/, join(SHIMS, 'errorText.ts')],
  [/^@folia\/folium-source-kit$/, join(SHIMS, 'kit.ts')],
]

const result = await build({
  entryPoints: [join(ROOT, 'src/folia-build/login-host-entry.ts')],
  write: false,
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: ['node20'],
  minify: false,
  sourcemap: false,
  logLevel: 'silent',
  legalComments: 'none',
  plugins: [
    {
      name: 'folia-login-aliases',
      setup(context) {
        for (const [filter, path] of aliases) {
          context.onResolve({ filter }, () => ({ path }))
        }
      },
    },
  ],
})

const text = result.outputFiles[0].text.replace(/\r\n/g, '\n')
if (process.argv.includes('--check')) {
  let current = ''
  try { current = readFileSync(OUT, 'utf8') } catch { current = '' }
  if (current !== text) { console.log('STALE login-folia'); process.exitCode = 1 }
  else console.log('OK login-folia (' + text.length + ' bytes)')
} else {
  mkdirSync(dirname(OUT), { recursive: true })
  writeFileSync(OUT, text, 'utf8')
  console.log('BUILT login-folia (' + text.length + ' bytes)')
}

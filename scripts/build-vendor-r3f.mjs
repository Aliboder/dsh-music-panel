#!/usr/bin/env node
/**
 * Bundle @react-three/fiber into one committed fragment, like three and pixi.
 *
 *   node scripts/build-vendor-r3f.mjs                       # deps in ./node_modules
 *   FOLIA_R3F_DEPS=<dir> node scripts/build-vendor-r3f.mjs  # deps in a prepared tree
 *
 * Folia pins @react-three/fiber ^9.8 (React 19 era) and the host provides React 19,
 * so the vendored major must match: v8's reconciler reads React 18's
 * __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, which React 19 removed, and
 * every three-based style (diorama / metaphor / machi) threw
 * "Cannot read properties of undefined (reading 'ReactCurrentBatchConfig')" and fell
 * back to plain lyrics.
 *
 * Dependencies to install first (not declared in package.json, same as the three /
 * pixi vendors):
 *   npm i --no-save @react-three/fiber@9 zustand its-fine suspend-react scheduler \
 *     react-use-measure debounce use-sync-external-store
 */
import { build } from 'esbuild'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DEPS = resolve(process.env.FOLIA_R3F_DEPS || join(ROOT, 'node_modules'))
const VENDOR = join(ROOT, 'src/folia-adapters/vendor/r3f')
const SHIM = join(VENDOR, 'use-sync-external-store-with-selector.mjs')
const OUT = join(VENDOR, 'r3f9.mjs')

const work = mkdtempSync(join(tmpdir(), 'folia-r3f-'))
const entry = join(work, 'entry.mjs')
writeFileSync(entry, "export * from '@react-three/fiber'\n", 'utf8')

try {
  const result = await build({
    entryPoints: [entry],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'browser',
    target: ['chrome120'],
    jsx: 'automatic',
    minify: true,
    legalComments: 'eof',
    external: ['react', 'react/jsx-runtime', 'react-dom', 'three'],
    nodePaths: [DEPS],
    plugins: [{
      name: 'use-sync-external-store-shim',
      setup(context) {
        context.onResolve({ filter: /^use-sync-external-store\/shim(\/with-selector(\.js)?)?$/ }, () => ({ path: SHIM }))
      },
    }],
    logLevel: 'silent',
  })
  const text = result.outputFiles[0].text
  if (text.includes('Dynamic require')) throw new Error('bundle kept a dynamic require')
  if (text.includes('__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED')) {
    throw new Error('bundle still targets React 18 internals')
  }
  writeFileSync(OUT, text, 'utf8')
  console.log('r3f9.mjs: ' + String(text.length) + ' bytes')
} catch (error) {
  const errors = error.errors || []
  console.log('ERRORS ' + errors.length)
  console.log(errors.length
    ? errors.map((item) => (item.location ? item.location.file + ':' + item.location.line + ' ' : '') + item.text).join('\n')
    : String(error.message || error))
  process.exitCode = 1
} finally {
  rmSync(work, { recursive: true, force: true })
}

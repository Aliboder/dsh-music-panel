#!/usr/bin/env node
/**
 * Bundle one generation of @react-three/fiber from a prepared node_modules.
 *
 *   node scripts/build-vendor-r3f.mjs                       # deps in ./node_modules
 *   FOLIA_R3F_DEPS=<dir> node scripts/build-vendor-r3f.mjs  # deps in a prepared tree
 *
 * Folia uses v9 on React 19. Older DSH hosts need v8 on React 18. Build each
 * against its own dependencies and leave React and Three.js to the client.
 *
 * Dependencies to install first (not declared in package.json, same as the three /
 * pixi vendors):
 *   npm i --prefix <dir> @react-three/fiber@9.8.2 react@19.3.1 react-dom@19.3.1 three@0.185.1
 *   npm i --prefix <legacy> @react-three/fiber@8.18.0 react@18.3.1 react-dom@18.3.1 three@0.185.1
 *   FOLIA_R3F_DEPS=<legacy>/node_modules node scripts/build-vendor-r3f.mjs --react18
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
const legacy = process.argv.includes('--react18')
const name = legacy ? 'r3f8.mjs' : 'r3f9.mjs'
const OUT = join(VENDOR, name)

const work = mkdtempSync(join(tmpdir(), 'folia-r3f-'))
const entry = join(work, 'entry.mjs')
const reactBridge = join(work, 'react.cjs')

try {
  const exports = legacy ? '{ Canvas, useFrame, useThree }' : '*'
  writeFileSync(entry, `export ${exports} from '@react-three/fiber'\n`)
  // react-reconciler 0.27 uses require('react'). Return the host default
  // object with its shared dispatcher, not the shim's named ESM exports.
  if (legacy) writeFileSync(reactBridge, "import React from 'react'\nmodule.exports = React\n")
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
        if (legacy) context.onResolve({ filter: /^react$/ }, args =>
          args.kind === 'require-call' ? { path: reactBridge } : undefined)
        context.onResolve({ filter: /^use-sync-external-store\/shim(\/with-selector(\.js)?)?$/ }, () => ({ path: SHIM }))
      },
    }],
    logLevel: 'silent',
  })
  const text = result.outputFiles[0].text
  if (text.includes('Dynamic require')) throw new Error('bundle kept a dynamic require')
  if (text.includes('__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED') !== legacy ||
      text.includes('__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE') === legacy) {
    throw new Error('wrong React reconciler for ' + name + ', check FOLIA_R3F_DEPS')
  }
  writeFileSync(OUT, text, 'utf8')
  console.log(name + ': ' + Buffer.byteLength(text) + ' bytes')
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

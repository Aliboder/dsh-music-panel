/**
 * Folia mpv runtime installer adapter.
 *
 * The download, SHA256 check and archive extraction are the verbatim Folia module.
 * The only host substitution is the data directory Electron's app.getPath('userData')
 * used to provide.
 */
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { createMpvRuntimeInstaller } = require('../../vendor/folia-hifi/mpvRuntimeInstaller.cjs')
const manifest = require('../../vendor/folia-hifi/mpvRuntimeManifest.json')

export function createHifiInstaller({ dataDir, onProgress } = {}) {
  if (typeof dataDir !== 'string' || dataDir === '') throw new Error('hifi installer needs a data directory')
  return createMpvRuntimeInstaller({
    manifest,
    getUserDataPath: () => dataDir,
    onProgress,
    systemVersion: process.platform === 'darwin' ? process.getSystemVersion?.() : null,
  })
}

/** Folia 洛雪：直接沿用上游 main、音源定义与 RPC，DSH 提供存储、沙箱窗口和受控媒体读口。 */
export { default as activate } from '../../folia/sources/lxmusic/main/index'
import { createLxSource as createSource } from '../../folia/sources/lxmusic/client/lxProvider'
import manifest from '../../folia/sources/lxmusic/mod.json'
import { createSourceRegistration } from '../folia-adapters/mods/folium/registries/sources'

export { manifest }
export function createLxSource(env: Parameters<typeof createSource>[0]) {
  const registration = createSourceRegistration(manifest)
  const definition = createSource(env)
  registration.register([definition])
  return definition
}

export { createLxTransport } from '../../folia/sources/lxmusic/client/lxTransport'
export { searchQQSongs } from '../../folia/sources/qq/core/qqLyricProvider'
export { MAX_SCRIPT_BYTES, createScriptLibrary } from '../../folia/sources/lxmusic/main/scripts'
export { parseSongId } from '../../folia/sources/lxmusic/main/catalog'
export { pickLxQuality, QUALITY_TO_LX, LX_TO_QUALITY } from '../../folia/sources/lxmusic/main/musicInfo'
export { createSourceError } from '../folia-adapters/source-host/errors'
export { createLxWindows } from '../folia-adapters/source-host/lx-window'
export { withUpload } from '../folia-adapters/source-host/lx-upload'

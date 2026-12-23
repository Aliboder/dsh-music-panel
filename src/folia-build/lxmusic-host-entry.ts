/** Folia 洛雪：直接沿用上游 main、音源定义与 RPC，DSH 提供存储、沙箱窗口和受控媒体读口。 */
export { default as activate } from '../../folia/sources/lxmusic/main/index'
export { createLxSource } from '../../folia/sources/lxmusic/client/lxProvider'
export { createLxTransport } from '../../folia/sources/lxmusic/client/lxTransport'
export { searchQQSongs } from '../../folia/sources/qq/core/qqLyricProvider'
export { MAX_SCRIPT_BYTES } from '../../folia/sources/lxmusic/main/scripts'
export { createSourceError } from '../folia-adapters/source-host/errors'
export { createLxWindows } from '../folia-adapters/source-host/lx-window'
export { withUpload } from '../folia-adapters/source-host/lx-upload'

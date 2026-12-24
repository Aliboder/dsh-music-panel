/**
 * Folia 视觉包（styles / backgrounds / pendolo）的加载边界。
 *
 * 三个 bundle 已从 client.js 移到 client.visual.js（见 A_other/docs/客户端分包方案.md）。
 * 启动阶段这里全是 null，只登记元数据；第一次真正渲染歌词舞台/背景时调用
 * loadFoliaVisual()，组件通过 useMpChunkVersion() 在到达后自动重渲染。
 */

var FOLIA_STYLES = null
var FOLIA_BG = null
var FOLIA_PENDOLO = null
var foliaVisualPromise = null

function applyFoliaVisual(exports) {
  if (exports === null || exports === undefined) return
  if (exports.setFrameScheduler) exports.setFrameScheduler({ request: mpRequestVisualFrame, cancel: mpCancelVisualFrame })
  if (FOLIA_STYLES === null && exports.styles) FOLIA_STYLES = exports.styles
  if (FOLIA_BG === null && exports.backgrounds) FOLIA_BG = exports.backgrounds
  if (FOLIA_PENDOLO === null && exports.pendolo) FOLIA_PENDOLO = exports.pendolo
}

/** 幂等：三个 bundle 都就绪后不再请求。 */
function loadFoliaVisual() {
  if (FOLIA_STYLES !== null && FOLIA_BG !== null && FOLIA_PENDOLO !== null) {
    return Promise.resolve({ styles: FOLIA_STYLES, backgrounds: FOLIA_BG, pendolo: FOLIA_PENDOLO })
  }
  if (foliaVisualPromise === null) {
    foliaVisualPromise = mpLoadChunk('visual').then(function (exports) {
      applyFoliaVisual(exports)
      return { styles: FOLIA_STYLES, backgrounds: FOLIA_BG, pendolo: FOLIA_PENDOLO }
    })
  }
  return foliaVisualPromise
}

function foliaVisualLoaded() {
  return FOLIA_STYLES !== null && FOLIA_BG !== null && FOLIA_PENDOLO !== null
}

/** 歌词样式就绪（同时触发加载）。 */
function useFoliaStylesReady() {
  useMpChunkVersion()
  var ready = FOLIA_STYLES !== null
  React.useEffect(function () {
    if (!ready) loadFoliaVisual()
  }, [ready])
  return ready
}

/** 背景就绪（同一个 chunk）。 */
function useFoliaBackgroundReady() {
  useMpChunkVersion()
  var ready = FOLIA_BG !== null
  React.useEffect(function () {
    if (!ready) loadFoliaVisual()
  }, [ready])
  return ready
}

/** 时计就绪（同一个 chunk）。 */
function useFoliaPendoloReady() {
  useMpChunkVersion()
  var ready = FOLIA_PENDOLO !== null
  React.useEffect(function () {
    if (!ready) loadFoliaVisual()
  }, [ready])
  return ready
}

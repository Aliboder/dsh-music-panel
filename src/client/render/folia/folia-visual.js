/** 舞台、背景、时计按实际使用分别装载。 */
var FOLIA_STYLES = null
var FOLIA_BG = null
var FOLIA_PENDOLO = null
var foliaVisualRequests = {}

function applyFoliaVisual(exports) {
  if (exports === null || exports === undefined) return
  if (exports.setFrameScheduler) exports.setFrameScheduler({ request: mpRequestVisualFrame, cancel: mpCancelVisualFrame })
  if (FOLIA_STYLES === null && exports.styles) FOLIA_STYLES = exports.styles
  if (FOLIA_BG === null && exports.backgrounds) FOLIA_BG = exports.backgrounds
  if (FOLIA_PENDOLO === null && exports.pendolo) FOLIA_PENDOLO = exports.pendolo
}

function loadFoliaPart(name) {
  if (!foliaVisualRequests[name]) {
    foliaVisualRequests[name] = mpLoadChunk(name).then(function (value) {
      applyFoliaVisual(value)
      if (!value) {
        delete foliaVisualRequests[name]
        delete MP_CHUNK_STATE[name]
      } else mpChunkNotify()
      return value
    })
  }
  return foliaVisualRequests[name]
}

// 显式预热和测试使用。普通页面只加载它需要的视觉组件。
function loadFoliaVisual() {
  return Promise.all(['visual', 'backgrounds', 'pendolo'].map(loadFoliaPart)).then(function () {
    return { styles: FOLIA_STYLES, backgrounds: FOLIA_BG, pendolo: FOLIA_PENDOLO }
  })
}

function foliaVisualLoaded() {
  return FOLIA_STYLES !== null && FOLIA_BG !== null && FOLIA_PENDOLO !== null
}

/** 歌词样式就绪（同时触发加载）。 */
function useFoliaStylesReady() {
  useMpChunkVersion()
  var ready = FOLIA_STYLES !== null
  React.useEffect(function () {
    if (!ready) loadFoliaPart('visual')
  }, [ready])
  return ready
}

/** 背景就绪。 */
function useFoliaBackgroundReady() {
  useMpChunkVersion()
  var ready = FOLIA_BG !== null
  React.useEffect(function () {
    if (!ready) loadFoliaPart('backgrounds')
  }, [ready])
  return ready
}

/** 时计就绪。 */
function useFoliaPendoloReady() {
  useMpChunkVersion()
  var ready = FOLIA_PENDOLO !== null
  React.useEffect(function () {
    if (!ready) loadFoliaPart('pendolo')
  }, [ready])
  return ready
}

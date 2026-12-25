/** 舞台、背景、时计按实际使用分别装载。 */
var FOLIA_STYLES = null
var FOLIA_BG = null
var FOLIA_PENDOLO = null
var foliaVisualRequests = {}

function applyFoliaVisual(exports) {
  if (exports === null || exports === undefined) return
  if (exports.setFrameScheduler) exports.setFrameScheduler({ request: mpRequestVisualFrame, cancel: mpCancelVisualFrame })
  if (FOLIA_STYLES === null && exports.styles) {
    FOLIA_STYLES = exports.styles
    if (FOLIA_STYLES.connectCameraControls) FOLIA_STYLES.connectCameraControls({
      Button: Button, Range: TuningRange, Switch: Switch, Segmented: KitSegmented,
    })
  }
  if (FOLIA_BG === null && exports.backgrounds) FOLIA_BG = exports.backgrounds
  if (FOLIA_PENDOLO === null && exports.pendolo) FOLIA_PENDOLO = exports.pendolo
  // 两个分包可以任意先后抵达。跨包只共享组件定义，不共享舞台实例。
  if (FOLIA_BG && FOLIA_BG.registerStyles) {
    if (FOLIA_PENDOLO) FOLIA_BG.registerStyles({ pendolo: foliaPendoloEntry() })
    if (FOLIA_STYLES) FOLIA_BG.registerStyles(FOLIA_STYLES.FOLIA_STYLE_ENTRIES, FOLIA_STYLES.FirstFrameContext)
  }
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

function foliaStyleChunk(mode) {
  return mode === 'pendolo' ? 'pendolo' : 'visual'
}

// 失败后加载器会清掉请求供下次打开重试。本次挂载等自己的请求结束，
// 才能把「还没到」与「确实不可用」区分开，不能用全局空值判断失败。
function useFoliaStylePending(mode) {
  var name = mode === 'backgrounds' ? 'backgrounds' : foliaStyleChunk(mode)
  var ready = name === 'backgrounds' ? FOLIA_BG !== null : name === 'pendolo' ? FOLIA_PENDOLO !== null : FOLIA_STYLES !== null
  var pair = React.useState(null)
  var settled = pair[0]
  var setSettled = pair[1]
  React.useEffect(function () {
    if (ready) return
    var active = true
    loadFoliaPart(name).then(function () {
      if (active) setSettled(name)
    })
    return function () { active = false }
  }, [name, ready])
  return !ready && settled !== name
}

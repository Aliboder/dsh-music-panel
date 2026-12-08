/**
 * 均衡器控制：把一次 setEq 的入参归一化成「该存的那份」，再落盘、下发图、必要时建图。
 *
 * 从 player/core.js 提出（批次 3）。归一化规则很多（频段裁剪、预设解析、效果链、
 * 自定义槽位、设备预设），以前和播放状态机挤在一个闭包里，改一条规则要在 3000 行
 * 里找；现在它是一个独立的工厂，deps 只有七个口子。
 *
 * @param {{
 *   get: () => object,
 *   set: (next: object) => void,
 *   savePrefs: (patch: object) => void,
 *   ensureAnalyser: () => void,
 *   applyEq: (immediate: boolean) => void,
 *   graphReady: () => boolean,
 *   canRoute: () => boolean,
 * }} deps
 */
/** 浏览器能不能承载 Web Audio 图：不能的话均衡器是惰性的，面板要据实显示。 */
function eqSupported() {
  return typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext)
}

function createEqControl(deps) {
  /**
   * 一次改动怎么变成下一份状态。纯计算，不落盘也不动图。
   *
   * @param {object} patch 调用方给的局部改动
   * @param {object} current 当前状态
   */
  function nextOf(patch, current) {
    var source = patch !== null && typeof patch === 'object' ? patch : {}
    var bands = source.bands === undefined ? current.bands.slice() : normalizeEqBands(source.bands)
    var preset
    if (source.preset === undefined) {
      // A band edit without an explicit preset still has to name its curve.
      preset = source.bands === undefined ? current.preset : eqPresetForBands(bands)
    } else if (source.preset === 'custom') {
      preset = 'custom'
    } else if (source.preset === 'device') {
      preset = 'device'
    } else if (isEqSoundPreset(source.preset)) {
      preset = String(source.preset)
    } else if (isEqCustomSlotId(source.preset)) {
      preset = String(source.preset)
    } else {
      preset = eqPresetById(source.preset) === null ? 'flat' : String(source.preset)
    }
    return {
      enabled: source.enabled === undefined ? current.enabled : source.enabled === true,
      preset: preset,
      bands: bands,
      effects:
        source.effects === undefined ? normalizeEqEffects(current.effects) : normalizeEqEffects(source.effects),
      slots:
        source.slots === undefined ? normalizeEqSlots(current.slots) : normalizeEqSlots(source.slots),
      device:
        source.device === undefined
          ? preset === 'device'
            ? current.device
            : ''
          : String(source.device || ''),
    }
  }

  /** 存盘 + 生效。`ensureAnalyser` 必须在用户手势的这次调用里跑，否则图起不来。 */
  function set(patch) {
    var next = nextOf(patch, deps.get())
    deps.set(next)
    deps.savePrefs({
      eqEnabled: next.enabled,
      eqPreset: next.preset,
      eqBands: next.bands,
      eqEffects: next.effects,
      eqSlots: next.slots,
      // Any EQ change also re-writes the layout tag, so a library upgrade can
      // tell which band grid the stored bands belong to.
      eqLayout: EQ_LAYOUT,
      eqDevice: next.device,
    })
    if (next.enabled && !deps.graphReady()) deps.ensureAnalyser()
    deps.applyEq(next.enabled !== true)
    return next
  }

  /** 面板要读的那一份（band 数组给副本，免得调用方改到状态里）。 */
  function get() {
    var current = deps.get()
    return {
      enabled: current.enabled,
      preset: current.preset,
      bands: current.bands.slice(),
      effects: normalizeEqEffects(current.effects),
      slots: normalizeEqSlots(current.slots),
      device: current.device,
      /** False when the browser cannot host the graph (EQ is inert then). */
      available: eqSupported() && (deps.graphReady() || deps.canRoute()),
    }
  }

  return { nextOf: nextOf, set: set, get: get }
}

/**
 * 输出音量与 duck：决定「实际出声多大」，并把结果写到宿主 gain 图或媒体元素上。
 *
 * duck 的两个量（系数、斜坡）只属于这里，外边只能经 setDuck 改；音量与增益、
 * 均衡分开算。
 *
 * @param {{
 *   getState: () => object,
 *   getAudio: () => HTMLAudioElement|null,
 *   getAudioB: () => HTMLAudioElement|null,
 *   getGraph: () => object|null,
 *   getMasterGain: () => AudioNode|null,
 *   getAppliedGainDb: () => number,
 *   emit: () => void,
 * }} deps
 */
function createOutput(deps) {
  var duckFactor = 1
  var duckRampSeconds = 0.3

  function gainDbToLinear(db) {
    var value = Number(db)
    return Number.isFinite(value) ? Math.pow(10, value / 20) : 1
  }

  /** Element volume when no Web Audio graph exists to hold the deck's own gain. */
  function effectiveVolume() {
    if (deps.getMasterGain() !== null) return 1
    var state = deps.getState()
    var trim = Math.min(1, gainDbToLinear(deps.getAppliedGainDb()))
    return Math.min(1, Math.max(0, state.volume * trim * duckFactor))
  }

  /** 把当前的音量/静音/duck 落到图上（有图）或媒体元素上（没图）。 */
  function apply(fadeSeconds) {
    var fade = fadeSeconds === undefined ? 0.015 : Math.max(0, Number(fadeSeconds) || 0)
    var state = deps.getState()
    var graph = deps.getGraph()
    var target = Math.min(1, Math.max(0, state.volume * duckFactor))
    var audio = deps.getAudio()
    var audioB = deps.getAudioB()
    if (deps.getMasterGain() !== null && graph !== null) {
      graph.setVolume(target, fade)
      graph.setMuted(state.muted, fade)
      // Folia App.syncOutputGain：主增益接手后，两个元素都要解除之前的静音。
      if (audio) { audio.volume = 1; audio.muted = false }
      if (audioB) { audioB.volume = 1; audioB.muted = false }
      return
    }
    var linear = effectiveVolume()
    if (audio) { audio.volume = linear; audio.muted = state.muted }
    if (audioB) { audioB.volume = linear; audioB.muted = state.muted }
  }

  /**
   * 压低实际音量而不改保存的音量（宿主音频焦点 / TTS 用）。
   *
   * @param {number} level 剩余音量
   * @param {number} fadeMs 斜坡毫秒
   * @returns {number} 生效后的系数
   */
  function setDuck(level, fadeMs) {
    var next = Number(level)
    if (!Number.isFinite(next)) return duckFactor
    next = Math.min(1, Math.max(0, next))
    var fade = Number(fadeMs)
    if (!Number.isFinite(fade) || fade < 0) fade = 300
    fade = Math.min(5000, Math.max(0, Math.round(fade))) / 1000
    if (next === duckFactor && fade === duckRampSeconds) return duckFactor
    duckFactor = next
    duckRampSeconds = fade
    apply(fade)
    deps.emit()
    return duckFactor
  }

  function getDuck() {
    return duckFactor
  }

  return {
    apply: apply,
    effectiveVolume: effectiveVolume,
    gainDbToLinear: gainDbToLinear,
    setDuck: setDuck,
    getDuck: getDuck,
    /** 当前 duck 系数（内部与其他模块读）。 */
    duck: function () { return duckFactor },
  }
}

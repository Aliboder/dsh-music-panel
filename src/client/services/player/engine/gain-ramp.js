/**
 * 把线性增益写进一个 ReplayGain 节点（Folia 的 `rampGain`）。
 *
 * 从 player/core.js 提出（批次 3）。它只碰一个 AudioParam 和一个时间点，因此把 `now`
 * 也作为参数——这样它是纯的，可以用假的 AudioParam 直接测那些容易写错的规则：
 *
 * - 优先 `cancelAndHoldAtTime`（保住当前值），旧实现没有才退回 `cancelScheduledValues`；
 * - 暂停、无斜坡、斜坡为 0 时**直接落值**，不排斜坡；
 * - 否则从当前值线性斜坡到目标（不是从旧的目标值）；
 * - 任何异常都兜底成 `gain.value = linear`，绝不让一次增益写在异常里丢掉。
 */
function applyTrimGainAt(node, linear, paused, rampSec, now) {
  if (node === null || node.gain === null || node.gain === undefined) return
  try {
    var ramp = Number(rampSec)
    if (typeof node.gain.cancelAndHoldAtTime === 'function') node.gain.cancelAndHoldAtTime(now)
    else node.gain.cancelScheduledValues(now)
    if (paused || !isFinite(ramp) || ramp <= 0) {
      node.gain.setValueAtTime(linear, now)
      return
    }
    node.gain.setValueAtTime(node.gain.value, now)
    node.gain.linearRampToValueAtTime(linear, now + ramp)
  } catch (error) {
    node.gain.value = linear
  }
}

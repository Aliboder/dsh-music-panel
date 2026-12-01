/**
 * Performance check arithmetic, ported from Folia src/components/perfCheck/perfCheckPlan.ts.
 * The plugin runs one measured pass and applies the first recommended ladder step.
 */
function mpTargetIntervalMs(frameRate, refreshMs) {
  if (frameRate === 'off') return refreshMs
  var refreshes = Math.max(1, Math.ceil((1000 / frameRate - 1) / refreshMs - 1e-6))
  return refreshes * refreshMs
}

function mpBuildPerfCheckLadder(current, context) {
  var refreshMs = context.refreshMs
  var autoAntialias = context.autoAntialias !== false
  var steps = [{ settings: Object.assign({}, current), changes: [] }]
  function next(patch) {
    var last = steps[steps.length - 1].settings
    var changes = Object.keys(patch).filter(function (key) { return patch[key] !== last[key] })
    if (changes.length) steps.push({ settings: Object.assign({}, last, patch), changes: changes })
  }
  var antialiased = current.antialias === 'on' || (current.antialias === 'auto' && autoAntialias)
  if (antialiased) next({ antialias: 'off' })
  if (current.scale > 0.75) next({ scale: 0.75 })
  if (mpTargetIntervalMs(60, refreshMs) > mpTargetIntervalMs(current.frameRate, refreshMs) + 0.5) next({ frameRate: 60 })
  if (steps[steps.length - 1].settings.scale > 0.5) next({ scale: 0.5 })
  return steps
}

function mpFrameStats(intervals, targetMs) {
  var targetFps = 1000 / targetMs
  if (!intervals.length) return { fps: 0, lowFps: 0, droppedShare: 1, targetFps: targetFps }
  var total = intervals.reduce(function (sum, ms) { return sum + ms }, 0)
  var sorted = intervals.slice().sort(function (a, b) { return a - b })
  var slowest = sorted.slice(Math.floor(sorted.length * 0.99))
  var slowMean = slowest.reduce(function (sum, ms) { return sum + ms }, 0) / slowest.length
  var dropped = intervals.filter(function (ms) { return ms > targetMs * 1.5 }).length
  return {
    fps: intervals.length * 1000 / total,
    lowFps: 1000 / slowMean,
    droppedShare: dropped / intervals.length,
    targetFps: targetFps,
  }
}

function mpFramesSmooth(frames) {
  return frames.fps >= frames.targetFps * 0.9 && frames.droppedShare <= 0.05
}

function mpRecommendStep(steps, currentSettings) {
  for (var index = 0; index < steps.length; index += 1) {
    if (steps[index].changes.length === 0) continue
    if (steps[index].settings.scale !== currentSettings.scale || steps[index].settings.antialias !== currentSettings.antialias || steps[index].settings.frameRate !== currentSettings.frameRate) return index
  }
  return -1
}

function mpSampleFrameIntervals(durationMs) {
  return new Promise(function (resolve) {
    if (typeof window === 'undefined' || typeof requestAnimationFrame !== 'function' || (typeof document !== 'undefined' && document.visibilityState === 'hidden')) {
      resolve([])
      return
    }
    var intervals = []
    var start = 0
    var last = 0
    var frame = 0
    var done = false
    function tick(now) {
      if (done) return
      if (start === 0) start = now
      if (last !== 0) intervals.push(now - last)
      last = now
      if (now - start >= durationMs) {
        done = true
        resolve(intervals)
        return
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    setTimeout(function () {
      if (done) return
      done = true
      cancelAnimationFrame(frame)
      resolve(intervals)
    }, durationMs + 400)
  })
}

function mpCurrentPerfSettings(prefs) {
  return {
    frameRate: prefs.visualizerFrameRate === 'off' || prefs.visualizerFrameRate === undefined ? 'off' : Number(prefs.visualizerFrameRate),
    scale: mpNormalizeLyricRenderScale(prefs.lyricRenderScale),
    antialias: mpNormalizeLyricAntialias(prefs.lyricAntialias),
  }
}

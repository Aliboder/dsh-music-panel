/**
 * 画像分析 worker 的生命周期：懒建、代际 id、在飞请求表、超时与降级。
 *
 * 这是「怎么把分析放到别的线程」的部分，
 * 和响度算术分开演进——worker 在哪跑属于宿主能力，算术属于领域。
 */
var profileAnalysisCache = null

function profileAnalysisApi() {
  if (profileAnalysisCache !== null) return profileAnalysisCache
  if (typeof __mpProfileBundle !== 'function') return null
  try {
    profileAnalysisCache = __mpProfileBundle()
    return profileAnalysisCache
  } catch (error) {
    return null
  }
}

var profileWorker = null
var profileWorkerId = 0
var profileWorkerPending = {}

function profileWorkerFor() {
  if (profileWorker !== null) return profileWorker
  if (typeof Worker !== 'function' || typeof Blob !== 'function' || typeof URL === 'undefined') return null
  if (typeof __mpProfileBundle !== 'function') return null
  try {
    var source = __mpProfileBundle.toString()
    var code = source + '\n' + profileMidSide.toString() + '\nvar __api = __mpProfileBundle(); self.onmessage = function (event) {'
      + ' var data = event.data; profileMidSide(data.mono, data.side); Promise.resolve(__api.analyseTrack(data.mono, data.sampleRate, { partial: data.partial, side: data.side }))'
      + ' .then(function (profile) { self.postMessage({ id: data.id, profile: profile }); })'
      + ' .catch(function (error) { self.postMessage({ id: data.id, error: String(error && error.message ? error.message : error) }); }); };'
    var url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }))
    var worker = new Worker(url)
    URL.revokeObjectURL(url)
    worker.onmessage = function (event) {
      var pending = profileWorkerPending[event.data.id]
      if (!pending) return
      delete profileWorkerPending[event.data.id]
      if (event.data.error) pending.reject(new Error(event.data.error))
      else pending.resolve(event.data.profile)
    }
    worker.onerror = function (event) {
      Object.keys(profileWorkerPending).forEach(function (id) {
        var pending = profileWorkerPending[id]
        delete profileWorkerPending[id]
        pending.reject(new Error(event.message || 'profile worker failed'))
      })
      try { worker.terminate() } catch (error) {}
      profileWorker = null
    }
    profileWorker = worker
    return worker
  } catch (error) {
    profileWorker = null
    return null
  }
}

function fullProfileInWorker(mono, side, sampleRate, partial) {
  var worker = profileWorkerFor()
  if (worker === null) return null
  var id = (profileWorkerId += 1)
  return new Promise(function (resolve, reject) {
    profileWorkerPending[id] = { resolve: resolve, reject: reject }
    try {
      var transfer = [mono.buffer]
      if (side !== null) transfer.push(side.buffer)
      worker.postMessage({ id: id, mono: mono, side: side, sampleRate: sampleRate, partial: partial }, transfer)
    } catch (error) {
      delete profileWorkerPending[id]
      reject(error)
    }
  })
}

// Folia trackAudio.toMidSide 的计算，复用已转移声道的存储，不修改 AudioBuffer。
function profileMidSide(mid, side) {
  if (side === null) return
  for (var index = 0; index < mid.length; index += 1) {
    var l = mid[index]
    var r = side[index]
    mid[index] = (l + r) / 2
    side[index] = (l - r) / 2
  }
}

function fullProfileOfBuffer(buffer, partial) {
  var api = profileAnalysisApi()
  if (!api || typeof api.analyseTrack !== 'function') return Promise.resolve(null)
  var left = buffer.getChannelData(0)
  var right = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : null
  function fallback() {
    var mid = left.slice()
    var side = right === null ? null : right.slice()
    profileMidSide(mid, side)
    return api.analyseTrack(mid, buffer.sampleRate, { partial: partial === true, side: side })
  }
  if (!profileWorkerFor()) return fallback()
  // 只在 Worker 出错时重新从原始声道复制，不提前常驻两份备用数据。
  var pending = fullProfileInWorker(left.slice(), right && right.slice(), buffer.sampleRate, partial === true)
  return pending ? pending.catch(fallback) : fallback()
}

/**
 * 画像分析 worker 的生命周期：懒建、代际 id、在飞请求表、超时与降级。
 *
 * 从 effects/loudness.js 拆出（批次 2）：这是「怎么把分析放到别的线程」的部分，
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
    var code = source + '\nvar __api = __mpProfileBundle(); self.onmessage = function (event) {'
      + ' var data = event.data; Promise.resolve(__api.analyseTrack(data.mono, data.sampleRate, { partial: data.partial, side: data.side }))'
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

/** Folia's full track profile, from the same decoded buffer the loudness uses. */
function fullProfileOfBuffer(buffer, partial) {
  var api = profileAnalysisApi()
  if (!api || typeof api.analyseTrack !== 'function') return Promise.resolve(null)
  var left = buffer.getChannelData(0)
  var mid = new Float32Array(buffer.length)
  var side = buffer.numberOfChannels > 1 ? new Float32Array(buffer.length) : null
  var right = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : null
  for (var index = 0; index < buffer.length; index += 1) {
    var l = left[index]
    var r = right === null ? l : right[index]
    mid[index] = (l + r) / 2
    if (side !== null) side[index] = (l - r) / 2
  }
  var options = { partial: partial === true, side: side }
  var workerSide = side === null ? null : side.slice()
  var workerCall = fullProfileInWorker(mid.slice(), workerSide, buffer.sampleRate, partial === true)
  if (workerCall !== null) {
    return workerCall.catch(function () {
      return api.analyseTrack(mid, buffer.sampleRate, options)
    })
  }
  return api.analyseTrack(mid, buffer.sampleRate, options)
}


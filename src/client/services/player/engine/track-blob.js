/**
 * 把一首歌变成可解码的音频字节：在线直链或 Host 的取流端点。
 *
 * 从 player/core.js 提出（批次 3）。这三步（取字节、解码、量出过渡所需的包络）原先
 * 夹在交叉淡入的 400 行里，但它们与「双 deck 谁在响」无关，只与「字节从哪来」有关。
 *
 * 依赖四个口子，构造时注入一次：
 *   onlineUrlFor(item)            在线歌曲的直链（没有就返回空串）
 *   streamUrl(path)               Host 的取流端点
 *   loudnessContext()             解码用的 OfflineAudioContext（可能为 null）
 *   analyzeTransitionBuffer(buf)  包络分析
 */

function createTrackBlobReader(deps) {
  var onlineUrlFor = deps.onlineUrlFor
  var streamUrl = deps.streamUrl
  var loudnessContext = deps.loudnessContext
  var analyzeTransitionBuffer = deps.analyzeTransitionBuffer

  function fetchTrackBlob(item, signal, onHeaders) {
    var options = signal === undefined || signal === null ? {} : { signal: signal }
    var report = function (response) {
      if (typeof onHeaders === 'function' && response && response.headers) onHeaders(response.headers)
    }
    var resolvedOnlineUrl = onlineUrlFor(item)
    if (resolvedOnlineUrl !== '') {
      return fetch(resolvedOnlineUrl, options).then(function (response) {
        report(response)
        if (!response.ok) throw new Error('HTTP ' + response.status)
        return response.blob()
      })
    }
    return fetch(streamUrl(item.path), options).then(function (response) {
      report(response)
      if (response.ok) return response.blob()
      return response
        .json()
        .catch(function () {
          return null
        })
        .then(function (body) {
          var reason = body && body.error && typeof body.error.message === 'string' ? body.error.message : ''
          throw new Error(reason || 'HTTP ' + response.status)
        })
    })
  }

  function decodeBlob(blob) {
    var decoder = loudnessContext()
    if (decoder === null) return Promise.reject(new Error('no audio decoder'))
    return blob.arrayBuffer().then(function (bytes) {
      return decoder.decodeAudioData(bytes)
    })
  }

  /**
   * Decode once and return what the transition needs: the level envelope. The gain is
   * not measured here — the song's 音频增益 mode owns it (Folia's applyReplayGain), and
   * the incoming deck is written with the mode's decision instead.
   */
  function analyzeTransitionBlob(blob) {
    return decodeBlob(blob).then(function (buffer) {
      return { envelope: analyzeTransitionBuffer(buffer) }
    })
  }


  return {
    fetchTrackBlob: fetchTrackBlob,
    decodeBlob: decodeBlob,
    analyzeTransitionBlob: analyzeTransitionBlob,
  }
}

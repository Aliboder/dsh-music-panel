/**
 * 把一首歌变成可解码的音频字节：在线直链或 Host 的取流端点。
 *
 * 这三步（取字节、解码、量出过渡所需的包络）与「双 deck 谁在响」无关，
 * 只与「字节从哪来」有关，因此不放在交叉淡入里。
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
        // A transition must never turn a long progressive stream into a full download.
        var total = mpStreamTotalBytes(response.headers)
        if (total === null || total > MP_MSE_MAX_STREAM_BYTES || response.headers.get('x-music-preview') === '1') {
          if (response.body) void response.body.cancel().catch(function () {})
          throw new Error('progressive stream')
        }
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
  function analyzeTransitionBlob(blob, track, smart, current) {
    return decodeBlob(blob).then(async function (buffer) {
      if (!current()) return null
      if (track.onlineProvider && track.durationSec > 0 && buffer.duration < track.durationSec * 0.5) return null
      var envelope = analyzeTransitionBuffer(buffer)
      var profile = profileFor(track.path, track)
      if (smart && (!profile || profile.partial) && buffer.duration <= 720) {
        try {
          profile = await fullProfileOfBuffer(buffer, false)
          if (profile && current()) noteProfile(track.path, profile)
        } catch (error) { /* The envelope alone is still usable. */ }
      }
      return { envelope: envelope, profile: profile }
    })
  }


  return {
    fetchTrackBlob: fetchTrackBlob,
    decodeBlob: decodeBlob,
    analyzeTransitionBlob: analyzeTransitionBlob,
  }
}

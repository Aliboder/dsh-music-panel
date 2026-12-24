/**
 * Host 路由的 URL 构造：本地取流/封面、在线取流与流信息、Subsonic 封面、HiFi 运维。
 *
 * 这里只拼字符串、发请求，不做形状映射；
 * 平台字段怎么变都不该改到这个文件。
 */

function streamUrl(path) {
  return API + 'stream?path=' + encodeURIComponent(path)
}

function coverUrl(path) {
  return API + 'cover?path=' + encodeURIComponent(path)
}

function onlineStreamUrl(provider, id, quality, direct) {
  var level =
    typeof quality === 'string' && quality !== ''
      ? quality
      : (readPrefs().onlineQuality || 'standard')
  return (
    API +
    'online/stream?provider=' +
    encodeURIComponent(provider) +
    '&id=' +
    encodeURIComponent(id) +
    '&quality=' +
    encodeURIComponent(level) +
    (direct === true ? '&direct=1' : '')
  )
}

/**
 * Folia's `getAudioSource` answer, asked before playback: this account gets the whole
 * song, a preview clip, or no stream at all — and which failure case the Host told.
 * The player uses it for the preview notice and for the stop/skip rule.
 */
function onlineStreamInfo(provider, id, quality, options) {
  var level =
    typeof quality === 'string' && quality !== ''
      ? quality
      : (readPrefs().onlineQuality || 'standard')
  return getJson(
    API +
      'online/stream-info?provider=' +
      encodeURIComponent(provider) +
      '&id=' +
      encodeURIComponent(id) +
      '&quality=' +
      encodeURIComponent(level) + (options && options.prefetch ? '&prefetch=1' : '') +
      (options && options.renew ? '&renew=1' : ''),
    { signal: options && options.signal, acceptFailure: true },
  )
}

/**
 * Cover art for a self-hosted Navidrome/Subsonic server.
 *
 * The generic /online/cover route only allows the public provider CDNs, and a
 * Subsonic cover needs the stored salted token, so the Host proxies it from
 * the coverArt id alone.
 */
function subsonicCoverUrl(coverArtId) {
  if (typeof coverArtId !== 'string' || coverArtId === '') return ''
  return API + 'online/subsonic-cover?provider=navidrome&id=' + encodeURIComponent(coverArtId)
}

/** HiFi runtime status; refresh=1 asks the Host to probe mpv again. */
function hifiStatus(refresh) {
  return getJson(API + 'hifi/status' + (refresh === true ? '?refresh=1' : ''))
}

/** Start the Folia mpv runtime download; the caller polls hifiStatus. */
function hifiInstall() {
  return postJson(API + 'hifi/install', {})
}

function hifiInstallCancel() {
  return postJson(API + 'hifi/install/cancel', {})
}

/** The copyable prompt for a machine whose mpv download keeps failing. */
function hifiInstallHelp() {
  return getJson(API + 'hifi/install-help')
}

/** Push the output device/exclusive/DSD settings to the running mpv. */
function hifiConfigure(config) {
  return postJson(API + 'hifi/config', config)
}

function hifiDevices() {
  return getJson(API + 'hifi/devices')
}

/**
 * Media Session 的封面流水线：按封面源抓取、缩到 512px、按源缓存，交给卡片发布。
 *
 * 这一半是「拿图、缩图、什么时候换图」，
 * 另一半是「系统卡片上显示什么、媒体键怎么响应」——两者的失败模式与调试手段不同：
 * 卡片出问题看 session 那半，图不显示看这半。
 *
 * @param {{currentKey: () => string, publish: (item: object, art: object) => void}} deps
 *   currentKey：当前已发布的 metadata key（用来丢弃迟到的图）
 *   publish：拿到图后重新发布卡片（由 media-session 负责顺序与播放状态）
 */
function createMediaArtwork(deps) {
var MEDIA_ARTWORK_MAX = 512
var MEDIA_ARTWORK_DELAY_MS = 1500
var MEDIA_ARTWORK_CACHE_MAX = 24
// 这四个是流水线的状态量。从 core 里抽成单独文件时漏了声明：任何一条带封面的在线歌
// 走到 artworkPipeline.cached()/cancel() 都会抛 ReferenceError，被上层的 try 吞掉，
// 表现就是「系统卡片只剩网页标题」——本地内嵌封面走 isDirect 分支，所以只有在线歌中招。
var mediaArtworkToken = 0
var mediaArtworkTimer = 0
var mediaArtworkController = null
var mediaArtworkCache = new Map()
function mediaArtworkSrc(item) {
  if (item === null || typeof item !== 'object') return ''
  // Online tracks deliberately have hasCover=false: their art is a provider URL or a
  // self-hosted coverArtId, both resolved by trackCoverSrc(). Checking hasCover alone
  // dropped all online artwork from Windows SMTC (the panel still showed it).
  var src = typeof trackCoverSrc === 'function'
    ? trackCoverSrc(item)
    : item.hasCover === true && item.path ? coverUrl(item.path) : ''
  if (typeof src !== 'string' || src === '') return ''
  try {
    return new URL(src, window.location.href).href
  } catch (error) {
    return src
  }
}

function mediaArtworkIsDirect(item, src) {
  // Local embedded covers already work as /music/cover URLs. Provider proxies do not:
  // SMTC's image loader fails on the long proxy URL even though it returns image bytes.
  return /^data:/i.test(src) || (!item.onlineProvider && item.hasCover === true)
}
function cancelMediaArtwork() {
  mediaArtworkToken += 1
  if (mediaArtworkTimer !== 0) {
    window.clearTimeout(mediaArtworkTimer)
    mediaArtworkTimer = 0
  }
  if (mediaArtworkController !== null) {
    try { mediaArtworkController.abort() } catch (error) { /* already gone */ }
    mediaArtworkController = null
  }
}

function rememberMediaArtwork(src, art) {
  mediaArtworkCache.delete(src)
  mediaArtworkCache.set(src, art)
  while (mediaArtworkCache.size > MEDIA_ARTWORK_CACHE_MAX) {
    var oldest = mediaArtworkCache.keys().next().value
    if (oldest === undefined) break
    mediaArtworkCache.delete(oldest)
  }
}

function imageFromBlob(blob) {
  if (typeof createImageBitmap === 'function') {
    return createImageBitmap(blob).then(function (bitmap) {
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        close: function () { if (typeof bitmap.close === 'function') bitmap.close() },
      }
    })
  }
  return new Promise(function (resolve, reject) {
    var objectUrl = URL.createObjectURL(blob)
    var image = new Image()
    image.onload = function () {
      resolve({
        source: image,
        width: image.naturalWidth || image.width,
        height: image.naturalHeight || image.height,
        close: function () { URL.revokeObjectURL(objectUrl) },
      })
    }
    image.onerror = function () {
      URL.revokeObjectURL(objectUrl)
      reject(new Error('artwork decode failed'))
    }
    image.src = objectUrl
  })
}

async function artworkDataFromBlob(blob) {
  var image = await imageFromBlob(blob)
  try {
    var width = Number(image.width) || 0
    var height = Number(image.height) || 0
    if (width <= 0 || height <= 0) throw new Error('empty artwork')
    var scale = Math.min(1, MEDIA_ARTWORK_MAX / Math.max(width, height))
    var canvasWidth = Math.max(1, Math.round(width * scale))
    var canvasHeight = Math.max(1, Math.round(height * scale))
    var canvas = document.createElement('canvas')
    canvas.width = canvasWidth
    canvas.height = canvasHeight
    var context = canvas.getContext('2d')
    if (context === null) throw new Error('canvas unavailable')
    context.drawImage(image.source, 0, 0, canvasWidth, canvasHeight)
    return {
      src: canvas.toDataURL('image/jpeg', 0.86),
      sizes: String(canvasWidth) + 'x' + String(canvasHeight),
    }
  } finally {
    if (typeof image.close === 'function') image.close()
  }
}

function scheduleMediaArtwork(item, src, key) {
  cancelMediaArtwork()
  var token = mediaArtworkToken
  mediaArtworkTimer = window.setTimeout(function () {
    mediaArtworkTimer = 0
    if (token !== mediaArtworkToken || deps.currentKey() !== key) return
    var controller = typeof AbortController === 'function' ? new AbortController() : null
    mediaArtworkController = controller
    var timeout = window.setTimeout(function () {
      if (controller !== null) {
        try { controller.abort() } catch (error) { /* already gone */ }
      }
    }, 12000)
    fetch(src, {
      credentials: 'include',
      ...(controller === null ? {} : { signal: controller.signal }),
    })
      .then(function (response) {
        if (response.ok !== true) throw new Error('artwork HTTP ' + response.status)
        return response.blob()
      })
      .then(artworkDataFromBlob)
      .then(function (art) {
        if (token !== mediaArtworkToken || deps.currentKey() !== key) return
        rememberMediaArtwork(src, art)
        try {
          deps.publish(item, art)
        } catch (error) {
          // Media Session is best effort.
        }
      })
      .catch(function () {
        // Leave the no-artwork metadata rather than handing SMTC a URL it cannot load.
      })
      .finally(function () {
        window.clearTimeout(timeout)
        if (mediaArtworkController === controller) mediaArtworkController = null
      })
  }, MEDIA_ARTWORK_DELAY_MS)
}

  return {
    srcOf: mediaArtworkSrc,
    isDirect: mediaArtworkIsDirect,
    cancel: cancelMediaArtwork,
    cached: function (src) { return mediaArtworkCache.get(src) },
    schedule: scheduleMediaArtwork,
  }
}
